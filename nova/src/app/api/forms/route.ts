import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { renderInquiryNotification } from "@/src/lib/inquiry-email-template";

const inquiryTypes = {
  companies: "Company inquiry",
  jobSeekers: "Job seeker inquiry",
  contact: "Contact inquiry",
} as const;

const asString = (value: unknown) => typeof value === "string" ? value.trim() : "";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  if (asString(data.website)) return NextResponse.json({ ok: true });

  const type = asString(data.type) as keyof typeof inquiryTypes;
  const name = asString(data.name);
  const email = asString(data.email);
  const message = asString(data.message);
  const company = asString(data.company);
  const phone = asString(data.phone);
  const inquiryType = asString(data.inquiryType);

  if (
    !Object.hasOwn(inquiryTypes, type) ||
    !name || name.length > 120 ||
    !/^[^\s<>()[\],;:"\\]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email) || email.length > 254 ||
    !message || message.length > 5000 ||
    company.length > 200 || phone.length > 40 || inquiryType.length > 120 ||
    data.privacyConsent !== true
  ) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  const port = Number(SMTP_PORT);
  if (!SMTP_HOST || !Number.isInteger(port) || port < 1 || port > 65535 || !SMTP_USER || !SMTP_PASS || !MAIL_FROM || !MAIL_TO) {
    console.error("Mail service is not configured.");
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  const receivedAt = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Tokyo" });
  const categoryLabels: Record<string, string> = {
    hiring: "Hiring foreign workers",
    "job-seeking": "Job seeker support",
    other: "Other",
  };
  const notificationType = inquiryType
    ? `${inquiryTypes[type]} — ${categoryLabels[inquiryType] ?? inquiryType}`
    : inquiryTypes[type];
  const textBody = [
    `Received: ${receivedAt}`,
    `Inquiry type: ${notificationType}`,
    `Name: ${name}`,
    `Email: ${email}`,
    ...(company ? [`Company: ${company}`] : []),
    ...(phone ? [`Phone: ${phone}`] : []),
    `Message:\n${message}`,
  ].join("\n\n");

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Nova International Website" <${MAIL_FROM}>`,
      to: MAIL_TO,
      replyTo: email,
      subject: `[${notificationType.replace(/[\r\n]/g, " ")}] New inquiry from ${name.replace(/[\r\n]/g, " ")}`,
      html: renderInquiryNotification({
        inquiryType: notificationType,
        name,
        email,
        company,
        phone,
        message,
        receivedAt,
      }),
      text: textBody,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Unable to send website inquiry email.", error);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 500 });
  }
}
