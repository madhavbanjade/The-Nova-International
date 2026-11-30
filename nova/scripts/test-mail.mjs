// Usage: node --env-file=.env.local scripts/test-mail.mjs [recipient]
import nodemailer from "nodemailer";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
const port = Number(SMTP_PORT);
const to = process.argv[2] || MAIL_TO;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port,
  secure: port === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

await transporter.verify();
console.log(`SMTP login OK (${SMTP_USER} @ ${SMTP_HOST}:${port})`);

const info = await transporter.sendMail({
  from: `"Nova International" <${MAIL_FROM}>`,
  to,
  subject: "Test email from Nova International",
  text: `This is a test email sent via ${SMTP_HOST} at ${new Date().toISOString()}.`,
  html: `<p>This is a <strong>test email</strong> from the Nova International website mail setup.</p><p>Sent via ${SMTP_HOST} at ${new Date().toISOString()}.</p>`,
});
console.log(`Sent to ${to} — messageId: ${info.messageId}, response: ${info.response}`);
