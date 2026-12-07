"use client";

import Link from "next/link";

interface SiteFooterProps {
  language: "id" | "en";
}

export function SiteFooter({ language }: SiteFooterProps) {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 w-full border-t border-white/10 bg-[#040610]/95 px-6 py-12 sm:px-10 sm:py-16 backdrop-blur-2xl">
      <div data-aos="fade-up" className="mx-auto max-w-6xl">
        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Column 1: Brand & Subtitle (spans 2 cols on desktop) */}
          <div className="flex flex-col lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-lg font-bold text-[#38bdf8]">&gt;_</span>
              <span className="text-xl font-extrabold tracking-tight text-white">Fandy.dev</span>
            </div>
            <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-[#94a3b8]">
              {language === "id"
                ? "Membangun pengalaman web modern dengan presisi kode, tipografi tajam, dan dimensi 3D interaktif."
                : "Building modern web experiences with precise code, sharp typography, and interactive 3D dimensions."}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col">
            <span className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-[#60a5fa]">
              {language === "id" ? "NAVIGASI" : "NAVIGATION"}
            </span>
            <div className="flex flex-col gap-2.5">
              <a
                href="#hero"
                className="mobile-hit-target w-fit text-sm text-[#cbd5e1] transition-colors hover:text-[#38bdf8]"
              >
                {language === "id" ? "Beranda" : "Home"}
              </a>
              <a
                href="#about"
                className="mobile-hit-target w-fit text-sm text-[#cbd5e1] transition-colors hover:text-[#38bdf8]"
              >
                {language === "id" ? "Tentang Saya" : "About Me"}
              </a>
              <a
                href="#portfolio"
                className="mobile-hit-target w-fit text-sm text-[#cbd5e1] transition-colors hover:text-[#38bdf8]"
              >
                {language === "id" ? "Portofolio" : "Portfolio"}
              </a>
              <Link
                href="/contact"
                className="mobile-hit-target w-fit text-sm text-[#cbd5e1] transition-colors hover:text-[#38bdf8]"
              >
                {language === "id" ? "Kontak" : "Contact"}
              </Link>
            </div>
          </div>

          {/* Column 3: Connected / Social */}
          <div className="flex flex-col">
            <span className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-[#60a5fa]">
              {language === "id" ? "TERHUBUNG" : "CONNECT"}
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Fandyahmad03"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="mobile-hit-target flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#94a3b8] transition-all hover:-translate-y-0.5 hover:border-[#2c67ed]/60 hover:bg-[#2c67ed]/20 hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/fandyahmad_____/"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                aria-label="Instagram"
                className="mobile-hit-target flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#94a3b8] transition-all hover:-translate-y-0.5 hover:border-[#2c67ed]/60 hover:bg-[#2c67ed]/20 hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/fandy-ahmad-fabrian"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="mobile-hit-target flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#94a3b8] transition-all hover:-translate-y-0.5 hover:border-[#2c67ed]/60 hover:bg-[#2c67ed]/20 hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
          <p className="m-0 text-xs text-[#64748b]">
            © {new Date().getFullYear()} FandyDev. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="mobile-hit-target inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-semibold text-[#cbd5e1] transition-all hover:-translate-y-0.5 hover:border-[#38bdf8]/40 hover:bg-white/10 hover:text-white"
            aria-label={language === "id" ? "Kembali ke Atas" : "Back to Top"}
          >
            <span>{language === "id" ? "Kembali ke Atas" : "Back to Top"}</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
