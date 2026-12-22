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
        text: `Nama: ${name}\nEmail: ${email}\nWaktu: ${sentAt}\n\nPesan:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
            <h2 style="margin-bottom: 12px;">Pesan Baru dari Portofolio</h2>
            <p><strong>Nama:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Waktu:</strong> ${escapeHtml(sentAt)} WIB</p>
            <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e5e7eb;" />
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        `,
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
