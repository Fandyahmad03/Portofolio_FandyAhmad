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
  <body style="margin: 0; padding: 28px 14px; background-color: #f4f5f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <tr>
        <td style="height: 4px; background-color: #4f6ef7; font-size: 0; line-height: 0;">&nbsp;</td>
      </tr>
      <tr>
        <td style="padding: 24px 28px 18px;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: 600; color: #4f6ef7; letter-spacing: 0.04em;">
            FANDYAHMAD.VERCEL.APP
          </p>
          <h1 style="margin: 0; font-size: 20px; line-height: 1.35; font-weight: 700; color: #0f172a;">
            Pesan baru dari ${safeName}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding: 0 28px 20px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13.5px;">
            <tr>
              <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; width: 76px; color: #64748b; font-weight: 500;">Nama</td>
              <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 500;">Email</td>
              <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0;">
                <a href="mailto:${safeEmail}" style="color: #4f6ef7; text-decoration: none; font-weight: 500;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; color: #64748b; font-weight: 500;">Waktu</td>
              <td style="padding: 10px 14px; color: #334155;">${safeSentAt} WIB</td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding: 0 28px 26px;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
            Pesan
          </p>
          <div style="padding: 14px 16px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 14.5px; line-height: 1.65; color: #1e293b; white-space: pre-wrap;">${safeMessage}</div>
        </td>
      </tr>
      <tr>
        <td style="padding: 14px 28px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
          Balas email ini untuk langsung menghubungi ${safeName}.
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
