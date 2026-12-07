"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BorderGlow } from "../shared/BorderGlow";
import type { Language, PortfolioCertificate } from "../../../lib/portfolio-data";

function getCircularOffset(index: number, current: number, total: number) {
  let diff = (((index - current) % total) + total) % total;
  if (diff > total / 2) {
    diff -= total;
  }
  return diff;
}

export function CertificatesCarousel({
  certificates,
  language,
  onSelectCert,
}: {
  certificates: PortfolioCertificate[];
  language: Language;
  onSelectCert: (cert: PortfolioCertificate) => void;
}) {
  const count = certificates.length;
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeFloat, setActiveFloat] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragActiveRef = useRef(false);
  const startXRef = useRef(0);
  const startFloatRef = useRef(0);
  const currentFloatRef = useRef(0);
  const movedRef = useRef(false);

  const snapTo = useCallback((targetFloat: number) => {
    currentFloatRef.current = targetFloat;
    setActiveFloat(targetFloat);
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      const next = Math.round(currentFloatRef.current) + delta;
      snapTo(next);
    },
    [snapTo],
  );

  const jumpToIndex = useCallback(
    (targetIndex: number) => {
      const current = currentFloatRef.current;
      const offset = getCircularOffset(targetIndex, current, count);
      snapTo(Math.round(current + offset));
    },
    [count, snapTo],
  );

  useEffect(() => {
    currentFloatRef.current = activeFloat;
  }, [activeFloat]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if ((e.target as HTMLElement).closest("a, button")) return;

    dragActiveRef.current = true;
    movedRef.current = false;
    startXRef.current = e.clientX;
    startFloatRef.current = currentFloatRef.current;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragActiveRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) {
      if (!movedRef.current && !e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      movedRef.current = true;
    }

    const stageWidth = stageRef.current?.clientWidth || 800;
    const dragStepPx = Math.min(340, Math.max(200, stageWidth * 0.34));
    const nextFloat = startFloatRef.current - dx / dragStepPx;
    currentFloatRef.current = nextFloat;
    setActiveFloat(nextFloat);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragActiveRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragActiveRef.current = false;
    setIsDragging(false);

    const deltaFromStart = currentFloatRef.current - startFloatRef.current;
    let snapped: number;
    if (Math.abs(deltaFromStart) > 0.16) {
      snapped =
        deltaFromStart > 0
          ? Math.ceil(startFloatRef.current + 0.01)
          : Math.floor(startFloatRef.current - 0.01);
    } else {
      snapped = Math.round(currentFloatRef.current);
    }

    snapTo(snapped);
    requestAnimationFrame(() => {
      movedRef.current = false;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    }
  };

  const normalizedActive = ((Math.round(activeFloat) % count) + count) % count;

  return (
    <div className="relative">
      {/* 3D Layered Infinite Stage */}
      <div
        ref={stageRef}
        role="region"
        tabIndex={0}
        aria-label={
          language === "id"
            ? "Carousel sertifikat interaktif, geser kiri atau kanan"
            : "Interactive certificates carousel, drag left or right"
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        onClickCapture={(e) => {
          if (movedRef.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className={`relative mx-auto h-[495px] w-full overflow-x-clip overflow-y-visible outline-none sm:h-[550px] ${
          isDragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{ perspective: "1200px", touchAction: "pan-y" }}
      >
        {certificates.map((cert, index) => {
          const offset = getCircularOffset(index, activeFloat, count);
          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 2.35;
          const isCenter = absOffset < 0.35;

          const translateXPercent = offset * 56;
          const scale = Math.max(0.68, 1 - absOffset * 0.15);
          const rotateY = Math.max(-22, Math.min(22, -offset * 11));
          const opacity = !isVisible ? 0 : Math.max(0, 1 - absOffset * 0.32);
          const zIndex = Math.round(40 - absOffset * 10);
          const blurPx = absOffset > 0.4 ? Math.min(1.8, (absOffset - 0.4) * 1.1) : 0;

          return (
            <div
              key={cert.id}
              onClick={() => {
                if (!isCenter && !movedRef.current && isVisible) {
                  jumpToIndex(index);
                }
              }}
              style={{
                transform: `translate3d(-50%, -50%, 0) translateX(${translateXPercent.toFixed(2)}%) scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(2)}deg)`,
                opacity: opacity.toFixed(3),
                zIndex,
                filter: blurPx > 0 ? `blur(${blurPx.toFixed(2)}px)` : "none",
                pointerEvents: isVisible ? "auto" : "none",
                transition: isDragging
                  ? "none"
                  : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, filter 420ms ease",
              }}
              className={`absolute left-1/2 top-1/2 w-[min(80vw,365px)] sm:w-[420px] ${
                !isCenter && isVisible ? "cursor-pointer" : ""
              }`}
            >
              <BorderGlow
                borderRadius={20}
                speed={3600 + index * 400}
                backgroundColor="#070d1e"
                className={`group h-full transition-shadow duration-300 ${
                  isCenter
                    ? "shadow-[0_24px_60px_rgba(8,14,34,0.85)] hover:shadow-[0_26px_65px_rgba(56,189,248,0.25)]"
                    : "shadow-[0_18px_45px_rgba(4,8,20,0.8)]"
                }`}
                innerClassName="h-full rounded-[inherit] overflow-hidden"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-[inherit] border border-white/10 bg-gradient-to-br from-[#0e172a] to-[#060b18] p-4 sm:p-5">
                  <div
                    className="group/preview relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#040814]"
                    onClick={() => {
                      if (isCenter) {
                        onSelectCert(cert);
                      }
                    }}
                    role="button"
                    tabIndex={isCenter ? 0 : -1}
                    onKeyDown={(e) => {
                      if (isCenter && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        onSelectCert(cert);
                      }
                    }}
                    aria-label={`${cert.title[language]} - Klik untuk perbesar`}
                  >
                    {/* Ambient blurred backdrop so portrait/white certificates blend naturally */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-xl saturate-150"
                      loading="lazy"
                      draggable={false}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040814]/35 via-transparent to-[#040814]/65" />

                    {/* Crisp framed certificate */}
                    <div className="relative z-10 flex h-full w-full items-center justify-center p-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cert.image}
                        alt={cert.title[language]}
                        className="max-h-full max-w-full rounded-md object-contain shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover/preview:scale-[1.03]"
                        loading="lazy"
                        draggable={false}
                      />
                    </div>

                    <div className="portfolio-cert-overlay z-20">
                      <span className="portfolio-cert-zoom-btn">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          <line x1="11" y1="8" x2="11" y2="14" />
                          <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                        <span>{language === "id" ? "Perbesar" : "Enlarge"}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col pt-4">
                    <div className="portfolio-cert-meta">
                      <span className="portfolio-cert-cat">{cert.category[language]}</span>
                      <span className="portfolio-cert-year">{cert.year}</span>
                    </div>

                    <h3 className="portfolio-cert-title line-clamp-2 min-h-[2.85rem]">{cert.title[language]}</h3>

                    <p className="portfolio-cert-issuer">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <span>{cert.issuer}</span>
                    </p>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-6 text-white/55">
                      {cert.description[language]}
                    </p>

                    <div className="portfolio-cert-footer mt-auto">
                      {cert.credentialId && (
                        <span className="portfolio-cert-cred max-w-[48%] truncate" title="Credential ID">
                          ID: {cert.credentialId}
                        </span>
                      )}
                      <button
                        type="button"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={() => {
                          if (isCenter) {
                            onSelectCert(cert);
                          }
                        }}
                        className="portfolio-cert-open-btn"
                        aria-label={`Lihat sertifikat ${cert.title[language]}`}
                      >
                        <span>{language === "id" ? "Lihat Sertifikat" : "View Credential"}</span>
                        <span aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </div>
                </article>
              </BorderGlow>
            </div>
          );
        })}
      </div>

      {/* Navigation Controls & Infinite Pagination */}
      <div className="mt-5 flex flex-col items-center gap-3.5 sm:mt-4 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label={language === "id" ? "Sertifikat sebelumnya" : "Previous certificate"}
            className="mobile-hit-target inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#0a0f20]/90 text-white transition hover:border-[#38bdf8]/50 hover:bg-[#131d3b]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label={language === "id" ? "Sertifikat berikutnya" : "Next certificate"}
            className="mobile-hit-target inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#0a0f20]/90 text-white transition hover:border-[#38bdf8]/50 hover:bg-[#131d3b]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Dot Indicators */}
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label={language === "id" ? "Navigasi slide sertifikat" : "Certificate slide navigation"}
        >
          {certificates.map((cert, index) => {
            const isActive = index === normalizedActive;
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => jumpToIndex(index)}
                aria-label={cert.title[language]}
                aria-current={isActive ? "true" : undefined}
                className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                  isActive
                    ? "w-7 bg-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.6)]"
                    : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            );
          })}
        </div>

        <span className="font-mono text-xs text-white/45">
          {String(normalizedActive + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
