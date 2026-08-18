function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char] || char);
}

export function generateCongratulationsEmail(name: string): string {
  const safeName = escapeHtml(name.trim());

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>Congratulations, ${safeName}!</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:#050509;font-family:'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#050509;">
    <tr>
      <td align="center" style="padding:40px 16px 60px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:520px;">

          <!-- Top spacing with subtle branding -->
          <tr>
            <td align="center" style="padding:20px 0 40px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width:8px;height:8px;border-radius:50%;background-color:#6366f1;"></td>
                  <td style="width:12px;"></td>
                  <td style="font-size:13px;color:rgba(255,255,255,0.3);letter-spacing:3px;text-transform:uppercase;font-weight:600;">CELEBRATE</td>
                  <td style="width:12px;"></td>
                  <td style="width:8px;height:8px;border-radius:50%;background-color:#6366f1;"></td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main card -->
          <tr>
            <td style="background-color:#0e0e18;border-radius:20px;border:1px solid rgba(255,255,255,0.06);overflow:hidden;">

              <!-- Gradient accent bar -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td style="height:3px;background:linear-gradient(90deg,#6366f1,#22d3ee,#6366f1);"></td>
                </tr>
              </table>

              <!-- Success icon area -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td align="center" style="padding:48px 40px 0;">
                    <!-- Circle with checkmark -->
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" style="width:80px;height:80px;border-radius:50%;background-color:rgba(16,185,129,0.1);border:2px solid rgba(16,185,129,0.2);">
                          <span style="font-size:36px;line-height:80px;">✓</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Content -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td align="center" style="padding:32px 40px 0;">
                    <h1 style="margin:0;font-size:28px;font-weight:700;color:#ffffff;line-height:1.3;">
                      Congratulations, ${safeName}!
                    </h1>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:16px 40px 0;">
                    <p style="margin:0;font-size:16px;color:rgba(255,255,255,0.55);line-height:1.7;">
                      Your reel was posted successfully. The world is about to see something great.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td style="padding:32px 40px;">
                    <div style="height:1px;background-color:rgba(255,255,255,0.06);"></div>
                  </td>
                </tr>
              </table>

              <!-- Thank you message -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td align="center" style="padding:0 40px 40px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="background-color:rgba(99,102,241,0.08);border-radius:12px;border:1px solid rgba(99,102,241,0.12);">
                      <tr>
                        <td style="padding:20px 28px;">
                          <p style="margin:0;font-size:14px;color:rgba(255,255,255,0.5);line-height:1.6;text-align:center;">
                            Thank you for being part of this moment.<br/>
                            Great things are on the way.
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding:32px 0 0;">
              <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.2);line-height:1.6;">
                Made for moments worth remembering.
              </p>
              <p style="margin:8px 0 0;font-size:11px;color:rgba(255,255,255,0.12);line-height:1.6;">
                This is an automated confirmation email. Please do not reply.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
