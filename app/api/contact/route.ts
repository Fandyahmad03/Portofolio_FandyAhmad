const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_TO_EMAIL = "fandyfebrian7@gmail.com";
const DEFAULT_FROM_EMAIL = "Portfolio Contact <onboarding@resend.dev>";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildContactEmailHtml({
  name,
  email,
  message,
  sentAt,
}: {
  name: string;
  email: string;
  message: string;
  sentAt: string;
}): string {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const safeSentAt = escapeHtml(sentAt);

  return `
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body style="margin: 0; padding: 24px 12px; background-color: #0b1020; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #e2e8f0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 580px; margin: 0 auto; background-color: #11182d; border: 1px solid #233056; border-radius: 16px; overflow: hidden;">
      <tr>
        <td style="padding: 24px 28px; background: linear-gradient(135deg, #1b274b 0%, #11182d 100%); border-bottom: 1px solid #233056;">
          <div style="display: inline-block; padding: 4px 10px; border-radius: 999px; background-color: rgba(86, 120, 232, 0.18); border: 1px solid rgba(159, 184, 255, 0.3); color: #9fb8ff; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;">
            Portfolio Contact
          </div>
          <h1 style="margin: 12px 0 4px; font-size: 20px; line-height: 1.3; color: #ffffff; font-weight: 700;">
            Pesan Baru dari ${safeName}
          </h1>
          <p style="margin: 0; font-size: 13px; color: #94a3b8;">
            Dikirim melalui fandyahmad.vercel.app/contact
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding: 24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0b1020; border: 1px solid #1e2949; border-radius: 12px; margin-bottom: 20px;">
            <tr>
              <td style="padding: 12px 16px; border-bottom: 1px solid #1e2949; width: 90px; font-size: 12px; color: #94a3b8; font-weight: 600;">
                Nama
              </td>
              <td style="padding: 12px 16px; border-bottom: 1px solid #1e2949; font-size: 14px; color: #f8fafc; font-weight: 500;">
                ${safeName}
              </td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; border-bottom: 1px solid #1e2949; font-size: 12px; color: #94a3b8; font-weight: 600;">
                Email
              </td>
              <td style="padding: 12px 16px; border-bottom: 1px solid #1e2949; font-size: 14px;">
                <a href="mailto:${safeEmail}" style="color: #8eaaff; text-decoration: none;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; font-size: 12px; color: #94a3b8; font-weight: 600;">
                Waktu
              </td>
              <td style="padding: 12px 16px; font-size: 13px; color: #cbd5e1;">
                ${safeSentAt} WIB
              </td>
            </tr>
          </table>

          <div style="font-size: 12px; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px;">
            Isi Pesan
          </div>
          <div style="padding: 16px 18px; background-color: #0b1020; border: 1px solid #1e2949; border-left: 3px solid #5678e8; border-radius: 10px; font-size: 14px; line-height: 1.7; color: #f1f5f9; white-space: pre-wrap;">${safeMessage}</div>

          <div style="margin-top: 22px;">
            <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: Pesan dari ${name} - Portofolio Fandy Ahmad`)}" style="display: inline-block; padding: 11px 20px; background-color: #5678e8; color: #ffffff; font-size: 13px; font-weight: 600; text-decoration: none; border-radius: 999px;">
              Balas ke ${safeName}
            </a>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding: 14px 28px; background-color: #0d1326; border-top: 1px solid #1e2949; font-size: 11px; color: #64748b; text-align: center;">
          Fandy Ahmad &bull; Portfolio Contact Notification
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        success: false,
        message: "Konfigurasi email server belum lengkap (RESEND_API_KEY belum diatur).",
      },
      { status: 500 },
    );
  }

  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { success: false, message: "Format permintaan tidak valid." },
      { status: 400 },
    );
  }

  if (!isNonEmptyString(body.name) || !isNonEmptyString(body.email) || !isNonEmptyString(body.message)) {
    return Response.json(
      { success: false, message: "Nama, email, dan pesan wajib diisi." },
      { status: 400 },
    );
  }

  const name = body.name.trim().slice(0, 100);
  const email = body.email.trim().slice(0, 254);
  const message = body.message.trim().slice(0, 3000);

  if (!EMAIL_REGEX.test(email)) {
    return Response.json(
      { success: false, message: "Alamat email tidak valid." },
      { status: 400 },
    );
  }

  const toEmail = (process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL).trim().toLowerCase();
  const fromEmail = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const sentAt = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });

  try {
    const upstream = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      signal: AbortSignal.timeout(15000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Pesan dari ${name} - Portofolio Fandy Ahmad`,
        text: `Nama: ${name}\nEmail: ${email}\nWaktu: ${sentAt} WIB\n\nPesan:\n${message}`,
        html: buildContactEmailHtml({ name, email, message, sentAt }),
      }),
    });

    const result = (await upstream.json().catch(() => null)) as
      | { id?: string; message?: string; name?: string }
      | null;

    if (!upstream.ok || !result?.id) {
      return Response.json(
        {
          success: false,
          message:
            result?.message ||
            `Gagal mengirim email melalui Resend (status ${upstream.status}).`,
        },
        { status: upstream.status >= 400 ? upstream.status : 502 },
      );
    }

    return Response.json({ success: true, id: result.id });
  } catch (error) {
    console.error("Error saat mengirim email melalui Resend:", error);
    const isTimeout = error instanceof Error && error.name === "TimeoutError";
    return Response.json(
      {
        success: false,
        message: isTimeout
          ? "Layanan email tidak merespons (timeout). Coba lagi beberapa saat."
          : "Gagal menghubungi layanan email.",
      },
      { status: isTimeout ? 504 : 502 },
    );
  }
}
