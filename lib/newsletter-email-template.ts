/**
 * HTML email template for newsletter signup from footer.
 */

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

export function getNewsletterSignupHtml(email: string): string {
  const escapedEmail = escapeHtml(email);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Newsletter Signup</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0b0f11;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: #13191d; min-height: 100vh;">
    <tr>
      <td style="padding: 40px 24px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 480px; margin: 0 auto; background: #161b20; border-radius: 16px; border: 1px solid rgba(255,255,255,0.05);">
          <tr>
            <td style="padding: 32px 40px; text-align: center;">
              <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #ffffff;">
                New <span style="color: #bff747;">Newsletter</span> Signup
              </h1>
              <p style="margin: 8px 0 0; font-size: 13px; color: #9ca3af;">krakenhosting.io footer</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 40px; border-top: 1px solid rgba(255,255,255,0.05);">
              <p style="margin: 0 0 8px; font-size: 11px; font-weight: 600; letter-spacing: 0.05em; color: #6b7280; text-transform: uppercase;">Email</p>
              <a href="mailto:${escapedEmail}" style="font-size: 18px; font-weight: 600; color: #bff747; text-decoration: none;">${escapedEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 16px 40px 32px; font-size: 12px; color: #9ca3af; text-align: center;">
              Collected via footer signup form
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
