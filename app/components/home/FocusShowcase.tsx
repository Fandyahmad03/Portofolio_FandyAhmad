"use client";

import { useRef, useState } from "react";
import { BorderGlow } from "../shared/BorderGlow";
import type { BilingualText, Language } from "../../../lib/portfolio-data";

export type FocusAreaItem = {
  number: string;
  title: BilingualText;
  description: BilingualText;
};

const FOCUS_TAGS: string[][] = [
  ["Architecture", "Clean Code", "Design Patterns"],
  ["Next.js", "React", "TypeScript", "Tailwind"],
  ["Node.js", "REST APIs", "PostgreSQL", "Firebase"],
  ["Unit Testing", "Integration QA", "SLA Verification"],
  ["Python", "Pandas", "Model Evaluation", "Analytics"],
];

function FocusAreaIcon({ index, size = 18 }: { index: number; size?: number }) {
  switch (index % 5) {
    case 0:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 1:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case 2:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    case 3:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
  }
}

export function FocusShowcase({
  areas,
  language,
}: {
  areas: FocusAreaItem[];
  language: Language;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const activeArea = areas[activeIndex] ?? areas[0];
  const activeTags = FOCUS_TAGS[activeIndex % FOCUS_TAGS.length];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const panel = panelRef.current;
    const spotlight = spotlightRef.current;
    if (!panel || !spotlight) return;

    const rect = panel.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const tiltY = ((x / rect.width) - 0.5) * 7;
    const tiltX = -((y / rect.height) - 0.5) * 7;

    panel.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    spotlight.style.opacity = "1";
    spotlight.style.background = `radial-gradient(360px circle at ${x.toFixed(0)}px ${y.toFixed(0)}px, rgba(56, 189, 248, 0.16), transparent 65%)`;
  };

  const handlePointerLeave = () => {
    const panel = panelRef.current;
    const spotlight = spotlightRef.current;
    if (panel) {
      panel.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
    if (spotlight) {
      spotlight.style.opacity = "0";
    }
  };

  const stepArea = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + areas.length) % areas.length);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
      {/* Mobile compact pill selector */}
      <div
        className="projects-carousel-track flex gap-2 overflow-x-auto pb-1 lg:hidden"
        role="tablist"
        aria-label={language === "id" ? "Daftar bidang" : "Focus areas"}
      >
        {areas.map((area, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={area.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all ${
                isActive
                  ? "border-[#38bdf8]/60 bg-[#122042] text-white shadow-[0_0_18px_rgba(56,189,248,0.22)]"
                  : "border-white/10 bg-[#0a1024]/80 text-white/60 hover:border-white/25 hover:text-white"
              }`}
            >
              <span className={isActive ? "text-[#38bdf8]" : "text-white/45"}>
                <FocusAreaIcon index={index} size={15} />
              </span>
              <span className="font-mono text-[10px] text-[#38bdf8]">{area.number}</span>
              <span className="whitespace-nowrap">{area.title[language]}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop interactive 5-item Bento selector */}
      <div
        className="hidden flex-col justify-between gap-2.5 lg:flex"
        role="tablist"
        aria-label={language === "id" ? "Daftar bidang" : "Focus areas"}
        data-aos="fade-right"
      >
        {areas.map((area, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={area.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`group relative flex w-full cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-250 ${
                isActive
                  ? "border-[#38bdf8]/50 bg-gradient-to-r from-[#111e3d] via-[#0d1732] to-[#0a1024] shadow-[0_12px_30px_rgba(56,189,248,0.16)]"
                  : "border-white/10 bg-[#0a1024]/70 hover:border-white/20 hover:bg-[#0e1630]"
              }`}
            >
              {/* Left active indicator bar */}
              <span
                className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full transition-all duration-250 ${
                  isActive
                    ? "bg-[#38bdf8] shadow-[0_0_12px_#38bdf8]"
                    : "bg-transparent"
                }`}
                aria-hidden="true"
              />

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  isActive
                    ? "border-[#38bdf8]/45 bg-[#38bdf8]/15 text-[#38bdf8]"
                    : "border-white/10 bg-white/[0.04] text-white/55 group-hover:text-[#38bdf8]"
                }`}
              >
                <FocusAreaIcon index={index} size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#38bdf8]">
                    {area.number}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
                  <h3
                    className={`truncate text-sm font-bold tracking-tight transition-colors sm:text-base ${
                      isActive ? "text-white" : "text-white/75 group-hover:text-white"
                    }`}
                  >
                    {area.title[language]}
                  </h3>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={`text-sm transition-transform duration-200 ${
                  isActive
                    ? "translate-x-0 text-[#38bdf8]"
                    : "-translate-x-1 text-white/25 group-hover:translate-x-0 group-hover:text-white/60"
                }`}
              >
                →
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Spotlight + 3D Tilt Detail Showcase */}
      <div
        ref={panelRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        data-aos="fade-left"
        style={{ transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <BorderGlow
          borderRadius={24}
          speed={3800}
          backgroundColor="#0a1024"
          className="h-full shadow-[0_24px_60px_rgba(6,12,30,0.75)]"
          innerClassName="h-full rounded-[inherit] overflow-hidden"
        >
          <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden p-6 sm:p-8">
            {/* Cursor Spotlight Overlay */}
            <div
              ref={spotlightRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            />

            {/* Large Background Watermark Number */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-4 select-none font-mono text-[6.5rem] font-black leading-none tracking-tighter text-white/[0.04] sm:text-[8.5rem]"
            >
              {activeArea.number}
            </span>

            {/* Animated Content Body */}
            <div key={activeArea.number} className="portfolio-tab-content relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="focus-number-badge">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
                  {activeArea.number}{" "}
                  <span className="font-mono text-white/35">
                    / {String(areas.length).padStart(2, "0")}
                  </span>
                </span>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#38bdf8]/35 bg-[#38bdf8]/10 text-[#38bdf8] shadow-[0_0_24px_rgba(56,189,248,0.18)]">
                  <FocusAreaIcon index={activeIndex} size={22} />
                </div>
              </div>

              <h3 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {activeArea.title[language]}
              </h3>

              <p className="mt-3.5 text-sm leading-relaxed text-white/68 sm:text-base sm:leading-7">
                {activeArea.description[language]}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#38bdf8]/25 bg-[#38bdf8]/[0.07] px-3 py-1 font-mono text-xs text-[#9fdcff]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/[0.08] pt-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/35">
                {language === "id" ? "Bidang Eksplorasi" : "Focus Area"}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepArea(-1)}
                  aria-label={language === "id" ? "Bidang sebelumnya" : "Previous focus area"}
                  className="mobile-hit-target inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-[#38bdf8]/50 hover:bg-[#131d3b] hover:text-white"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => stepArea(1)}
                  aria-label={language === "id" ? "Bidang berikutnya" : "Next focus area"}
                  className="mobile-hit-target inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-[#38bdf8]/50 hover:bg-[#131d3b] hover:text-white"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </BorderGlow>
      </div>
    </div>
  );
}
