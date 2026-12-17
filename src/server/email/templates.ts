/**
 * Transactional email templates. Plain HTML with inline styles so they render
 * in Gmail and Outlook. Every user-supplied value goes through escapeHtml.
 */

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type Rendered = { subject: string; html: string; text: string };

function layout({
  heading,
  body,
  cta,
}: {
  heading: string;
  body: string;
  cta: { label: string; url: string };
}) {
  const url = escapeHtml(cta.url);
  return `<!doctype html>
<html lang="en"><body style="margin:0;background:#faf8f4;font-family:Inter,Helvetica,Arial,sans-serif;color:#34312f">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf8f4;padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:1px solid #e5ded6;border-radius:16px">
        <tr><td style="padding:32px 32px 8px;font-family:Georgia,'Times New Roman',serif;font-size:24px">
          Hitsim <span style="color:#8a5553;font-style:italic">Studio</span>
        </td></tr>
        <tr><td style="padding:8px 32px 0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2">${heading}</td></tr>
        <tr><td style="padding:16px 32px 0;font-size:15px;line-height:1.6">${body}</td></tr>
        <tr><td style="padding:28px 32px">
          <a href="${url}" style="display:inline-block;background:#9e6664;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:999px;font-size:15px">${cta.label}</a>
        </td></tr>
        <tr><td style="padding:0 32px 28px;font-size:13px;line-height:1.6;color:#756d68">
          If the button doesn't work, copy this link into your browser:<br>
          <a href="${url}" style="color:#8a5553;word-break:break-all">${url}</a>
        </td></tr>
      </table>
      <p style="font-size:12px;color:#756d68;margin-top:16px">You received this because someone used this address on Hitsim Studio.</p>
    </td></tr>
  </table>
</body></html>`;
}

export function verifyEmailTemplate({ name, url }: { name: string; url: string }): Rendered {
  const first = escapeHtml(name.split(" ")[0] ?? name);
  return {
    subject: "Confirm your email for Hitsim Studio",
    html: layout({
      heading: `Welcome, ${first}`,
      body: "Please confirm this is your email address so we can keep your wedding details safe. The link works for one hour.",
      cta: { label: "Confirm my email", url },
    }),
    text: `Welcome to Hitsim Studio.\n\nConfirm your email (link valid for one hour):\n${url}\n\nIf you didn't sign up, you can ignore this email.`,
  };
}

export function resetPasswordTemplate({ url }: { url: string }): Rendered {
  return {
    subject: "Reset your Hitsim Studio password",
    html: layout({
      heading: "Reset your password",
      body: "We received a request to reset your password. The link works for one hour. If you didn't ask for this, you can safely ignore this email; your password won't change.",
      cta: { label: "Choose a new password", url },
    }),
    text: `Reset your Hitsim Studio password (link valid for one hour):\n${url}\n\nIf you didn't ask for this, ignore this email.`,
  };
}

export function passwordChangedTemplate({ url }: { url: string }): Rendered {
  return {
    subject: "Your Hitsim Studio password was changed",
    html: layout({
      heading: "Your password was changed",
      body: "Your password was just reset and you were signed out everywhere. If this wasn't you, reset it again straight away and contact us.",
      cta: { label: "Sign in", url },
    }),
    text: `Your Hitsim Studio password was just changed and all sessions were signed out.\nIf this wasn't you, reset it again: ${url}`,
  };
}
