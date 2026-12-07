"use client";

import { useState } from "react";
import { BorderGlow } from "../shared/BorderGlow";
import type { BilingualText, Language } from "../../../lib/portfolio-data";

export type ExperienceItem = {
  label: BilingualText;
  title: BilingualText;
  description: BilingualText;
};

function ExperienceIcon({ index }: { index: number }) {
  switch (index % 4) {
    case 0:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      );
    case 1:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 2:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      );
  }
}

export function ExperienceTimeline({
  items,
  language,
}: {
  items: ExperienceItem[];
  language: Language;
}) {
  const [mobileActive, setMobileActive] = useState(0);
  const activeItem = items[mobileActive] ?? items[0];

  const stepMobile = (delta: number) => {
    setMobileActive((prev) => (prev + delta + items.length) % items.length);
  };

  return (
    <div>
      {/* Mobile Compact Stepper + 1 Active Card */}
      <div className="space-y-4 md:hidden">
        <div
          className="projects-carousel-track flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label={language === "id" ? "Daftar pengalaman proyek" : "Project experience steps"}
        >
          {items.map((item, index) => {
            const isActive = index === mobileActive;
            return (
              <button
                key={item.label.en}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMobileActive(index)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "border-[#38bdf8]/60 bg-[#122042] text-white shadow-[0_0_16px_rgba(56,189,248,0.22)]"
                    : "border-white/10 bg-[#0a1024]/80 text-white/60 hover:border-white/25 hover:text-white"
                }`}
              >
                <span className="whitespace-nowrap">{item.label[language]}</span>
              </button>
            );
          })}
        </div>

        <BorderGlow
          borderRadius={20}
          speed={3600}
          backgroundColor="#0a1024"
          className="shadow-[0_18px_46px_rgba(6,12,30,0.65)]"
          innerClassName="rounded-[inherit] overflow-hidden"
        >
          <article
            key={activeItem.label.en}
            className="portfolio-tab-content relative flex flex-col justify-between overflow-hidden rounded-[inherit] border border-white/10 bg-gradient-to-br from-[#0f1933]/95 to-[#070c1c]/98 p-5"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#38bdf8]/35 bg-[#38bdf8]/10 text-[#38bdf8]">
                  <ExperienceIcon index={mobileActive} />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9fb8ff]">
                  {activeItem.label[language]}
                </span>
              </div>

              <h3 className="mt-3.5 text-lg font-bold tracking-tight text-white">
                {activeItem.title[language]}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {activeItem.description[language]}
              </p>
            </div>

            {/* Bottom Controls inside card */}
            <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/[0.08] pt-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/35">
                {language === "id" ? "Pengalaman Proyek" : "Project Experience"}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepMobile(-1)}
                  aria-label={language === "id" ? "Pengalaman sebelumnya" : "Previous experience"}
                  className="mobile-hit-target inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-[#38bdf8]/50 hover:bg-[#131d3b] hover:text-white"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => stepMobile(1)}
                  aria-label={language === "id" ? "Pengalaman berikutnya" : "Next experience"}
                  className="mobile-hit-target inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-[#38bdf8]/50 hover:bg-[#131d3b] hover:text-white"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        </BorderGlow>
      </div>

      {/* Desktop Glowing Zig-Zag Timeline */}
      <div className="relative hidden md:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-1/2 top-2 w-px -translate-x-1/2 bg-gradient-to-b from-[#38bdf8]/75 via-[#8da7ff]/45 to-transparent"
        />

        <div className="space-y-10">
        {items.map((item, index) => {
          const isLeft = index % 2 === 0;
          const stepNumber = String(index + 1).padStart(2, "0");

          return (
            <div
              key={item.label.en}
              data-aos="fade-up"
              data-aos-delay={index * 70}
              className="relative grid grid-cols-[28px_1fr] items-center gap-3 md:grid-cols-2 md:gap-10"
            >
              {/* Glowing Node on the Beam */}
              <div
                aria-hidden="true"
                className="relative z-10 flex h-7 w-7 items-center justify-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
              >
                <span className="h-3.5 w-3.5 rounded-full border-2 border-[#7dd3fc] bg-[#0a142d] shadow-[0_0_16px_rgba(56,189,248,0.85)]" />
              </div>

              {/* Card Container (alternates left/right on md+) */}
              <div
                className={
                  isLeft
                    ? "md:col-start-1 md:pr-4"
                    : "md:col-start-2 md:pl-4"
                }
              >
                <BorderGlow
                  borderRadius={20}
                  speed={3600 + index * 380}
                  backgroundColor="#0a1024"
                  className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_46px_rgba(56,189,248,0.2)]"
                  innerClassName="rounded-[inherit] overflow-hidden"
                >
                  <article className="relative overflow-hidden rounded-[inherit] border border-white/10 bg-gradient-to-br from-[#0f1933]/95 to-[#070c1c]/98 p-5 transition-colors group-hover:border-[#38bdf8]/40 sm:p-6">
                    {/* Watermark Step Number */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-2 select-none font-mono text-4xl font-black tracking-tighter text-white/[0.04] sm:text-5xl"
                    >
                      {stepNumber}
                    </span>

                    <div className="relative z-10 flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#38bdf8]/35 bg-[#38bdf8]/10 text-[#38bdf8]">
                        <ExperienceIcon index={index} />
                      </span>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9fb8ff]">
                        {stepNumber} · {item.label[language]}
                      </span>
                    </div>

                    <h3 className="relative z-10 mt-3.5 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#38bdf8] sm:text-xl">
                      {item.title[language]}
                    </h3>

                    <p className="relative z-10 mt-2 text-sm leading-relaxed text-white/62">
                      {item.description[language]}
                    </p>
                  </article>
                </BorderGlow>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
}
