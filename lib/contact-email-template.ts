/**
 * HTML email template for contact form submissions.
 * Matches Kraken Hosting website vibe: dark (#13191d), accent (#bff747).
 */

export function getContactEmailHtml(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const escapedName = escapeHtml(data.name);
  const escapedEmail = escapeHtml(data.email);
  const escapedSubject = escapeHtml(data.subject);
  const escapedMessage = escapeHtml(data.message).replace(/\n/g, "<br>");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #0b0f11;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: linear-gradient(135deg, #13191d 0%, #0b0f11 100%); min-height: 100vh;">
    <tr>
      <td style="padding: 40px 24px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background: #161b20; border-radius: 24px; border: 1px solid rgba(255,255,255,0.05); overflow: hidden;">
          <!-- Header -->
          <tr>
            <td style="padding: 32px 40px; border-bottom: 1px solid rgba(255,255,255,0.05); text-align: center;">
              <h1 style="margin: 0; font-size: 28px; font-weight: 700; color: #ffffff;">
                New <span style="color: #bff747;">Contact</span> Submission
              </h1>
              <p style="margin: 8px 0 0; font-size: 14px; color: #9ca3af;">krakenhosting.io</p>
            </td>
          </tr>
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="padding: 16px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <span style="font-size: 11px; font-weight: 600; letter-spacing: 0.05em; color: #6b7280; text-transform: uppercase;">From</span>
                    <p style="margin: 4px 0 0; font-size: 16px; font-weight: 600; color: #ffffff;">${escapedName}</p>
                    <p style="margin: 2px 0 0; font-size: 14px; color: #bff747;">${escapedEmail}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 16px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <span style="font-size: 11px; font-weight: 600; letter-spacing: 0.05em; color: #6b7280; text-transform: uppercase;">Subject</span>
                    <p style="margin: 4px 0 0; font-size: 16px; font-weight: 600; color: #bff747;">${escapedSubject}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 16px 0;">
                    <span style="font-size: 11px; font-weight: 600; letter-spacing: 0.05em; color: #6b7280; text-transform: uppercase;">Message</span>
                    <div style="margin: 12px 0 0; padding: 20px; background: #0b0f11; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05);">
                      <p style="margin: 0; font-size: 15px; line-height: 1.7; color: #d1d5db;">${escapedMessage}</p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding: 24px 40px; background: rgba(191, 247, 71, 0.05); border-top: 1px solid rgba(191, 247, 71, 0.2); text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #9ca3af;">This message was sent via the contact form at krakenhosting.io</p>
              <p style="margin: 4px 0 0; font-size: 12px; color: #bff747;">We usually respond within 24 hours.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return str.replace(/[&<>"']/g, (char) => map[char] ?? char);
}
