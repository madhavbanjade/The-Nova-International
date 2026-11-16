export type InquiryEmailData = {
  inquiryType: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
  receivedAt: string;
};

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

export function renderInquiryNotification(data: InquiryEmailData) {
  const safe = {
    inquiryType: escapeHtml(data.inquiryType),
    name: escapeHtml(data.name),
    email: escapeHtml(data.email),
    company: escapeHtml(data.company?.trim() || "Not provided"),
    phone: escapeHtml(data.phone?.trim() || "Not provided"),
    message: escapeHtml(data.message),
    receivedAt: escapeHtml(data.receivedAt),
  };
  const mailto = `mailto:${data.email}`;
  const telephone = data.phone?.replace(/[^0-9+]/g, "") ?? "";
  const replySubject = encodeURIComponent(`Re: ${data.inquiryType}`);

  const detailRow = (label: string, value: string, href?: string) => `
    <tr>
      <td class="detail-label" valign="top">${label}</td>
      <td class="detail-value" valign="top">${href ? `<a href="${escapeHtml(href)}" style="color:#0B57B0;text-decoration:none;">${value}</a>` : value}</td>
    </tr>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>New inquiry from ${safe.name}</title>
  <style>
    body { margin:0; padding:0; background:#F2F6FA; color:#1F2937; font-family:Arial,'Noto Sans JP',sans-serif; }
    table { border-collapse:collapse; }
    a { color:#0B57B0; }
    .email-shell { width:100%; background:#F2F6FA; padding:36px 16px; }
    .email-card { width:100%; max-width:640px; background:#FFFFFF; border-radius:12px; overflow:hidden; box-shadow:0 8px 30px rgba(20,49,82,.08); }
    .brand-header { padding:28px 36px; background:#0B57B0; }
    .brand-name { margin:0; color:#FFFFFF; font-family:Georgia,'Noto Serif JP',serif; font-size:20px; line-height:1.2; letter-spacing:.02em; }
    .brand-jp { color:#B9D8F8; font-size:10px; letter-spacing:.14em; }
    .green-rule { width:52px; height:3px; background:#6DB33F; }
    .content { padding:38px 36px 34px; }
    .kicker { margin:0 0 10px; color:#4F8D29; font-size:11px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; }
    .title { margin:0; color:#172235; font-family:Georgia,'Noto Serif JP',serif; font-size:29px; line-height:1.25; }
    .intro { margin:14px 0 30px; color:#64748B; font-size:14px; line-height:1.7; }
    .type-pill { display:inline-block; padding:7px 12px; border-radius:999px; background:#EAF4E3; color:#3F7620; font-size:11px; font-weight:700; }
    .received { color:#7A889B; font-size:11px; text-align:right; }
    .detail-table { width:100%; margin-top:22px; border-top:1px solid #DCE6F0; }
    .detail-label { width:132px; padding:15px 10px 15px 0; border-bottom:1px solid #DCE6F0; color:#6B7788; font-size:12px; font-weight:700; }
    .detail-value { padding:15px 0; border-bottom:1px solid #DCE6F0; color:#1F2937; font-size:14px; line-height:1.55; }
    .message-title { margin:30px 0 10px; color:#172235; font-family:Georgia,'Noto Serif JP',serif; font-size:18px; }
    .message-box { margin:0; padding:20px; border-left:3px solid #6DB33F; border-radius:0 7px 7px 0; background:#F5F8FC; color:#344256; font-size:14px; line-height:1.75; white-space:pre-wrap; overflow-wrap:anywhere; }
    .reply-button { display:inline-block; margin-top:28px; padding:13px 22px; border-radius:6px; background:#0B57B0; color:#FFFFFF !important; font-size:13px; font-weight:700; text-decoration:none; }
    .note { margin:25px 0 0; color:#8793A3; font-size:10px; line-height:1.6; }
    .footer { padding:24px 36px; background:#101D31; color:#AAB7C7; font-size:10px; line-height:1.7; }
    .footer strong { color:#FFFFFF; font-family:Georgia,'Noto Serif JP',serif; font-size:12px; }
    @media only screen and (max-width:620px) {
      .email-shell { padding:0; }
      .email-card { border-radius:0; }
      .brand-header,.content,.footer { padding-left:22px !important; padding-right:22px !important; }
      .title { font-size:25px !important; }
      .received { display:block; padding-top:10px; text-align:left !important; }
      .detail-label { width:98px !important; }
    }
  </style>
</head>
<body>
  <table role="presentation" width="100%" class="email-shell">
    <tr><td align="center">
      <table role="presentation" class="email-card">
        <tr><td class="brand-header">
          <table role="presentation" width="100%"><tr>
            <td><p class="brand-name">NOVA INTERNATIONAL</p><span class="brand-jp">株式会社</span></td>
            <td align="right"><div class="green-rule"></div></td>
          </tr></table>
        </td></tr>
        <tr><td class="content">
          <p class="kicker">Website inquiry / お問い合わせ</p>
          <h1 class="title">New inquiry from ${safe.name}</h1>
          <p class="intro">A new message has arrived through the Nova International website.</p>
          <table role="presentation" width="100%"><tr>
            <td><span class="type-pill">${safe.inquiryType}</span></td>
            <td class="received">${safe.receivedAt}</td>
          </tr></table>
          <table role="presentation" class="detail-table">
            ${detailRow("Name / お名前", safe.name)}
            ${detailRow("Email / メール", safe.email, mailto)}
            ${detailRow("Company / 会社名", safe.company)}
            ${detailRow("Phone / 電話", safe.phone, telephone ? `tel:${telephone}` : undefined)}
          </table>
          <h2 class="message-title">Message / お問い合わせ内容</h2>
          <p class="message-box">${safe.message}</p>
          <a class="reply-button" href="${mailto}?subject=${replySubject}">Reply to ${safe.name} →</a>
          <p class="note">Please verify the sender before sharing confidential information. This notification was generated automatically from the website inquiry form.</p>
        </td></tr>
        <tr><td class="footer">
          <strong>Nova International 株式会社</strong><br>
          〒323-0029 栃木県小山市城北6丁目27-1 キャッスル小山 203<br>
          0285-42-5589 · Mon–Sat 8:00–17:00
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
