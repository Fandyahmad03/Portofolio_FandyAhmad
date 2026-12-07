"use client";

import React, { useEffect, useRef } from "react";

export interface BorderGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  borderRadius?: number;
  backgroundColor?: string;
  animated?: boolean;
  speed?: number; // duration in ms for 1 full rotation
}

export function BorderGlow({
  children,
  className = "",
  innerClassName = "relative z-10 h-full w-full rounded-[inherit] overflow-hidden",
  borderRadius = 24,
  backgroundColor = "#080d1a",
  animated = true,
  speed = 4200,
  style,
  ...props
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !animated) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId: number;
    // Add small random offset so cards don't all rotate in exact identical lockstep
    const offset = Math.random() * speed;
    const startTime = performance.now() - offset;

    const loop = (now: number) => {
      const progress = ((now - startTime) % speed) / speed;
      const angle = progress * 360;
      card.style.setProperty("--cursor-angle", `${angle.toFixed(2)}deg`);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(rafId);
  }, [animated, speed]);

  return (
    <div
      ref={cardRef}
      className={`border-glow-card ${className}`}
      style={
        {
          "--card-bg": backgroundColor,
          "--border-radius": `${borderRadius}px`,
          borderRadius: `${borderRadius}px`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <span className="edge-light" aria-hidden="true" />
      <div className={innerClassName}>{children}</div>
    </div>
  );
}
