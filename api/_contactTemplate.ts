// HTML email sent to you for each contact-form message.
// Edit the markup below freely. Email clients only support inline styles and table layouts.
// Files in api/ starting with "_" are helpers, not routes.

export type ContactMessage = {
  name: string
  email: string
  message: string
  time: string
  page: string
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

export function renderContactSubject(m: ContactMessage) {
  return `Portfolio message from ${m.name}`
}

export function renderContactHtml(m: ContactMessage) {
  const name = escapeHtml(m.name)
  const email = escapeHtml(m.email)
  const message = escapeHtml(m.message).replace(/\r?\n/g, '<br>')
  const time = escapeHtml(m.time)
  const page = escapeHtml(m.page)

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New portfolio message</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background:linear-gradient(90deg,#6366f1,#06b6d4);background-color:#6366f1;padding:24px 28px;">
              <p style="margin:0;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#e0e7ff;">Portfolio contact form</p>
              <h1 style="margin:6px 0 0;font-size:22px;color:#ffffff;">New message from ${name}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;">
                <tr>
                  <td style="padding:6px 0;width:80px;color:#6b7280;">Name</td>
                  <td style="padding:6px 0;font-weight:600;">${name}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#6b7280;">Email</td>
                  <td style="padding:6px 0;"><a href="mailto:${email}" style="color:#4f46e5;text-decoration:none;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#6b7280;">Time</td>
                  <td style="padding:6px 0;">${time}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#6b7280;">Page</td>
                  <td style="padding:6px 0;word-break:break-all;">${page}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 24px;">
              <p style="margin:0 0 8px;font-size:13px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;">Message</p>
              <div style="background:#f9fafb;border-left:4px solid #6366f1;border-radius:6px;padding:16px;font-size:15px;line-height:1.6;">${message}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 28px;">
              <a href="mailto:${email}?subject=${encodeURIComponent('Re: your message on my portfolio')}" style="display:inline-block;background:#4f46e5;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:8px;">Reply to ${name}</a>
            </td>
          </tr>
        </table>
        <p style="margin:16px 0 0;font-size:12px;color:#9ca3af;">Sent from the contact form on your portfolio.</p>
      </td>
    </tr>
  </table>
</body>
</html>`
}

// Plain-text version for email clients that don't show HTML.
export function renderContactText(m: ContactMessage) {
  return `New portfolio message

Name:  ${m.name}
Email: ${m.email}
Time:  ${m.time}
Page:  ${m.page}

Message:
${m.message}
`
}
