"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteHeader } from "../components/shared/SiteHeader";
import { SiteFooter } from "../components/shared/SiteFooter";
import { useLanguage } from "../components/providers/LanguageProvider";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const { language } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [validationMessage, setValidationMessage] = useState("");

  const resetStatus = () => {
    setStatus("idle");
    setValidationMessage("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationMessage("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setValidationMessage(
        language === "id"
          ? "Nama, email, dan pesan wajib diisi."
          : "Name, email, and message are required.",
      );
      setStatus("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationMessage(
        language === "id"
          ? "Masukkan alamat email yang valid."
          : "Enter a valid email address.",
      );
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const result: unknown = await response.json().catch(() => null);
      const succeeded =
        typeof result === "object" &&
        result !== null &&
        "success" in result &&
        (result.success === true || result.success === "true");

      if (!response.ok || !succeeded) {
        const serverMessage =
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : "";

        if (serverMessage) {
          setValidationMessage(serverMessage);
        }
        throw new Error(serverMessage || `Permintaan gagal dengan status ${response.status}.`);
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Gagal mengirim pesan:", error);
      setStatus("error");
    }
  };

  return (
    <main className="flex min-h-screen flex-col text-white">
      <SiteHeader />
      <section className="flex flex-1 items-center px-6 pb-20 pt-36 sm:px-10 sm:pt-40">
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="section-eyebrow">{language === "id" ? "Mari terhubung" : "Let’s connect"}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
              {language === "id" ? "Ada yang ingin dibicarakan?" : "Have something in mind?"}
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-white/55">
              {language === "id"
                ? "Kirim pesan melalui formulir ini. Pesan akan langsung masuk ke email saya."
                : "Send a message using this form. Your message will be delivered directly to my email."}
            </p>
            <Link href="/" className="mobile-hit-target mt-8 inline-flex items-center text-sm text-white/55 transition hover:text-white">
              <span aria-hidden="true">←</span>&nbsp; {language === "id" ? "Kembali ke beranda" : "Back to home"}
            </Link>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-3xl p-6 sm:p-9"
            noValidate
          >
            <div className="flex flex-col gap-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-white/75">
                  {language === "id" ? "Nama" : "Name"}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    resetStatus();
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#070a15]/90 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#9fb8ff]/70"
                  placeholder={language === "id" ? "Nama kamu" : "Your name"}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-white/75">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    resetStatus();
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#070a15]/90 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#9fb8ff]/70"
                  placeholder="email@contoh.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-white/75">
                  {language === "id" ? "Pesan" : "Message"}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  maxLength={3000}
                  rows={5}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    resetStatus();
                  }}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#070a15]/90 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#9fb8ff]/70"
                  placeholder={language === "id" ? "Tulis pesanmu di sini..." : "Write your message..."}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-full bg-gradient-to-r from-[#5678e8] to-[#4261ca] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
              >
                {status === "loading"
                  ? language === "id" ? "Mengirim..." : "Sending..."
                  : language === "id" ? "Kirim pesan" : "Send message"}
              </button>
            </div>

            {status === "success" && (
              <p role="status" aria-live="polite" className="mt-5 rounded-xl border border-emerald-300/20 bg-emerald-300/5 p-4 text-sm text-emerald-100">
                {language === "id" ? "Pesan berhasil dikirim. Terima kasih sudah menghubungi saya." : "Message sent successfully. Thank you for reaching out."}
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="mt-5 rounded-xl border border-rose-300/20 bg-rose-300/5 p-4 text-sm text-rose-100">
                {validationMessage || (language === "id"
                  ? "Pesan belum berhasil dikirim. Periksa koneksi dan coba lagi."
                  : "Your message could not be sent. Check your connection and try again.")}
              </p>
            )}
          </form>
        </div>
      </section>
      <SiteFooter language={language} />
    </main>
  );
}
