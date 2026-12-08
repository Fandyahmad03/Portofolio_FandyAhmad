"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { BorderGlow } from "../shared/BorderGlow";
import type { Language, PortfolioProject } from "../../../lib/portfolio-data";

function getCircularOffset(index: number, current: number, total: number) {
  let diff = (((index - current) % total) + total) % total;
  if (diff > total / 2) {
    diff -= total;
  }
  return diff;
}

export function ProjectsCarousel({
  projects,
  language,
}: {
  projects: PortfolioProject[];
  language: Language;
}) {
  const count = projects.length;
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
            ? "Carousel proyek interaktif, geser kiri atau kanan"
            : "Interactive project carousel, drag left or right"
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
        className={`relative mx-auto h-[415px] w-full overflow-x-clip overflow-y-visible outline-none sm:h-[455px] ${
          isDragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{ perspective: "1200px", touchAction: "pan-y" }}
      >
        {projects.map((project, index) => {
          const offset = getCircularOffset(index, activeFloat, count);
          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 2.35;
          const isCenter = absOffset < 0.35;

          const translateXPercent = offset * 56;
          const scale = Math.max(0.68, 1 - absOffset * 0.15);
          const rotateY = Math.max(-22, Math.min(22, -offset * 11));
          const opacity = !isVisible
            ? 0
            : Math.max(0, 1 - absOffset * 0.32);
          const zIndex = Math.round(40 - absOffset * 10);
          const blurPx = absOffset > 0.4 ? Math.min(1.8, (absOffset - 0.4) * 1.1) : 0;

          return (
            <div
              key={project.id}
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
              className={`absolute left-1/2 top-1/2 w-[min(80vw,360px)] sm:w-[390px] ${
                !isCenter && isVisible ? "cursor-pointer" : ""
              }`}
            >
              <BorderGlow
                borderRadius={18}
                speed={3800 + index * 300}
                backgroundColor="#070c1a"
                className={`group h-full transition-shadow duration-300 ${
                  isCenter
                    ? "shadow-[0_24px_60px_rgba(8,14,34,0.85)] hover:shadow-[0_26px_65px_rgba(56,189,248,0.28)]"
                    : "shadow-[0_18px_45px_rgba(4,8,20,0.8)]"
                }`}
                innerClassName="h-full rounded-[inherit] overflow-hidden"
              >
                <article
                  className={`flex h-full flex-col overflow-hidden rounded-[inherit] border bg-gradient-to-br from-[#121c2e] to-[#0a101d] p-4 transition-colors sm:p-5 ${
                    isCenter
                      ? "border-[#38bdf8]/35"
                      : "border-white/10"
                  }`}
                >
                  {/* 16:9 Thumbnail Image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#040814]">
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={
                          language === "id"
                            ? `Tangkapan layar ${project.title}`
                            : `${project.title} screenshot`
                        }
                        fill
                        sizes="(max-width: 640px) 82vw, 390px"
                        draggable={false}
                        className={`object-cover transition-transform duration-500 ${
                          isCenter ? "group-hover:scale-105" : ""
                        }`}
                      />
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col pt-4">
                    <h3
                      className={`text-xl font-bold tracking-tight text-white transition-colors ${
                        isCenter ? "group-hover:text-[#38bdf8]" : ""
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#9fb8ff]">
                      {project.role[language]}
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#b2b4c7]">
                      {project.description[language]}
                    </p>
                    <div className="mt-auto pt-5">
                      <Link
                        href={project.url || `/projects/${project.id}`}
                        draggable={false}
                        tabIndex={isCenter ? 0 : -1}
                        onClick={(e) => {
                          if (!isCenter) {
                            e.preventDefault();
                          }
                        }}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-[#e7e7f1] transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/15 hover:text-white"
                      >
                        <span>{language === "id" ? "Detail proyek" : "Project details"}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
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
            aria-label={language === "id" ? "Proyek sebelumnya" : "Previous project"}
            className="mobile-hit-target inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#0a0f20]/90 text-white transition hover:border-[#38bdf8]/50 hover:bg-[#131d3b]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label={language === "id" ? "Proyek berikutnya" : "Next project"}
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
          aria-label={language === "id" ? "Navigasi slide proyek" : "Project slide navigation"}
        >
          {projects.map((project, index) => {
            const isActive = index === normalizedActive;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => jumpToIndex(index)}
                aria-label={project.title}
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

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white/85 transition hover:border-[#38bdf8]/45 hover:bg-white/[0.1] hover:text-white"
        >
          <span>{language === "id" ? "Lihat Semua Proyek" : "View All Projects"}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
