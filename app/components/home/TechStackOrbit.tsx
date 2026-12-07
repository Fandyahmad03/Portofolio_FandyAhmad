"use client";

import { useEffect, useRef, useState } from "react";
import {
  siApachespark,
  siCss,
  siFirebase,
  siFlutter,
  siHtml5,
  siJavascript,
  siMariadb,
  siMongodb,
  siMysql,
  siNextdotjs,
  siPhp,
  siPython,
  siReact,
  siSpringboot,
  siSupabase,
  siTailwindcss,
  siVite,
  type SimpleIcon,
} from "simple-icons";
import type { BilingualText, Language } from "../../../lib/portfolio-data";

export type TechStackItem = {
  name: string;
  category: BilingualText;
};

const technologyIcons: Record<string, SimpleIcon | undefined> = {
  "Apache Spark": siApachespark,
  CSS: siCss,
  Firebase: siFirebase,
  Firestore: siFirebase,
  Flutter: siFlutter,
  HTML: siHtml5,
  JavaScript: siJavascript,
  MariaDB: siMariadb,
  MongoDB: siMongodb,
  MySQL: siMysql,
  "Next.js": siNextdotjs,
  "PHP REST API": siPhp,
  Python: siPython,
  PySpark: siApachespark,
  React: siReact,
  "Spring Boot": siSpringboot,
  Supabase: siSupabase,
  "Tailwind CSS": siTailwindcss,
  Vite: siVite,
};

// High-contrast color overrides so dark brand colors stay crisp on #050510
const darkBgColorOverrides: Record<string, string> = {
  "Next.js": "#ffffff",
  Flutter: "#42a5f5",
  CSS: "#8b5cf6",
  "PHP REST API": "#8f94d4",
  MySQL: "#5ea3d0",
  Python: "#4b9cd3",
  Firebase: "#ff8f00",
  Vite: "#a855f7",
};

function getIconColor(name: string, icon?: SimpleIcon): string {
  if (darkBgColorOverrides[name]) {
    return darkBgColorOverrides[name];
  }
  return icon ? `#${icon.hex}` : "#93c5fd";
}

function getFallbackMark(name: string) {
  return name
    .split(/[\s.+/#-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

const TILT_RAD = (-7.5 * Math.PI) / 180;
const COS_TILT = Math.cos(TILT_RAD);
const SIN_TILT = Math.sin(TILT_RAD);
const AUTO_SPEED = 0.22; // radians per second (clockwise)

function computeOrbitMetrics(width: number) {
  const safeWidth = Math.max(width, 280);
  const isCompact = safeWidth < 640;
  const rx = Math.min(safeWidth * (isCompact ? 0.41 : 0.42), 450);
  const ry = rx * (isCompact ? 0.68 : 0.33);
  const height = isCompact
    ? Math.max(320, Math.round(ry * 2 + 135))
    : Math.max(380, Math.round(ry * 2 + 170));
  return { rx, ry, height, isCompact };
}

function computeItemLayout(
  theta: number,
  rx: number,
  ry: number,
  isCompact: boolean,
) {
  const x0 = Math.cos(theta) * rx;
  const y0 = Math.sin(theta) * ry;
  const x = x0 * COS_TILT - y0 * SIN_TILT;
  const y = x0 * SIN_TILT + y0 * COS_TILT;

  // sin(theta): -1 (back/top) -> +1 (front/bottom)
  const sinT = Math.sin(theta);
  const depth = (sinT + 1) * 0.5;
  const scale = isCompact ? 0.54 + depth * 0.36 : 0.64 + depth * 0.46;
  const opacity = isCompact ? 0.36 + depth * 0.64 : 0.46 + depth * 0.54;
  const zIndex = sinT >= 0 ? 25 + Math.round(depth * 20) : Math.round(depth * 14);

  return { x, y, scale, opacity, zIndex };
}

export function TechStackOrbit({
  technologies,
  language,
}: {
  technologies: TechStackItem[];
  language: Language;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const angleRef = useRef(0);
  const velocityRef = useRef(AUTO_SPEED);
  const isDraggingRef = useRef(false);
  const isHoveringItemRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const lastPointerXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [metrics, setMetrics] = useState(() => computeOrbitMetrics(960));

  const metricsRef = useRef(computeOrbitMetrics(960));

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;
    if (mediaQuery.matches) {
      velocityRef.current = 0;
    }

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches && !isDraggingRef.current) {
        velocityRef.current = 0;
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    const stage = stageRef.current;
    if (!stage) {
      return () => mediaQuery.removeEventListener("change", handleMotionChange);
    }

    const updateSize = () => {
      const nextMetrics = computeOrbitMetrics(stage.clientWidth);
      metricsRef.current = nextMetrics;
      setMetrics(nextMetrics);
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    let prevTime = performance.now();
    const count = technologies.length;

    const applyPositions = () => {
      const { rx, ry, isCompact } = metricsRef.current;
      const baseAngle = angleRef.current;

      for (let i = 0; i < count; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const theta = baseAngle + (i / count) * Math.PI * 2;
        const { x, y, scale, opacity, zIndex } = computeItemLayout(
          theta,
          rx,
          ry,
          isCompact,
        );

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (!isDraggingRef.current) {
        const targetSpeed =
          reducedMotionRef.current || isHoveringItemRef.current ? 0 : AUTO_SPEED;
        // Exponential smoothing from manual fling inertia back to slow clockwise orbit
        const blend = 1 - Math.exp(-dt * 3.2);
        velocityRef.current += (targetSpeed - velocityRef.current) * blend;
        angleRef.current += velocityRef.current * dt;
      }

      applyPositions();
      rafId = requestAnimationFrame(tick);
    };

    applyPositions();
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [technologies.length]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    activePointerIdRef.current = e.pointerId;
    isDraggingRef.current = true;
    setIsDragging(true);
    lastPointerXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== e.pointerId) return;

    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max((now - lastMoveTimeRef.current) / 1000, 0.008);

    // Dragging right (dx > 0) moves front items right, which corresponds to decreasing theta
    const sensitivity = 1 / Math.max(metricsRef.current.rx * 0.72, 120);
    const dTheta = -dx * sensitivity;

    angleRef.current += dTheta;
    // Clamp instantaneous fling velocity so release feels natural and controlled
    const instantVelocity = Math.max(-4.5, Math.min(4.5, dTheta / dt));
    velocityRef.current = velocityRef.current * 0.35 + instantVelocity * 0.65;

    lastPointerXRef.current = e.clientX;
    lastMoveTimeRef.current = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    activePointerIdRef.current = null;
    isDraggingRef.current = false;
    setIsDragging(false);

    // If pointer stayed still before releasing, avoid sudden residual jump
    if (performance.now() - lastMoveTimeRef.current > 90) {
      velocityRef.current = reducedMotionRef.current ? 0 : AUTO_SPEED;
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const sensitivity = 1 / Math.max(metricsRef.current.rx * 0.9, 140);
    const dTheta = e.deltaX * sensitivity;
    angleRef.current += dTheta;
    velocityRef.current = Math.max(-3.5, Math.min(3.5, dTheta * 18));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      angleRef.current -= 0.35;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      angleRef.current += 0.35;
    }
  };

  const count = technologies.length;

  return (
    <div className="tech-orbit-wrapper">
      <div
        ref={stageRef}
        role="region"
        tabIndex={0}
        aria-label={
          language === "id"
            ? "Orbit interaktif Tech Stack, geser ke kiri atau kanan untuk memutar"
            : "Interactive Tech Stack orbit, drag left or right to rotate"
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        style={{ height: `${metrics.height}px` }}
        className={`tech-orbit-stage ${isDragging ? "is-dragging" : ""}`}
      >
        {/* Subtle elliptical orbital ring */}
        <svg
          className="tech-orbit-ring"
          viewBox={`-${metrics.rx + 20} -${metrics.ry + 20} ${(metrics.rx + 20) * 2} ${(metrics.ry + 20) * 2}`}
          style={{
            width: `${(metrics.rx + 20) * 2}px`,
            height: `${(metrics.ry + 20) * 2}px`,
          }}
          aria-hidden="true"
        >
          <ellipse
            cx="0"
            cy="0"
            rx={metrics.rx}
            ry={metrics.ry}
            transform="rotate(-7.5)"
            fill="none"
            stroke="url(#techOrbitStroke)"
            strokeWidth="1.25"
          />
          <defs>
            <linearGradient id="techOrbitStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(141, 167, 255, 0.08)" />
              <stop offset="35%" stopColor="rgba(141, 167, 255, 0.24)" />
              <stop offset="70%" stopColor="rgba(56, 189, 248, 0.28)" />
              <stop offset="100%" stopColor="rgba(141, 167, 255, 0.08)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center label */}
        <div className="tech-orbit-center" aria-hidden="true">
          <span className="tech-orbit-title">
            <span className="text-white">{language === "id" ? "Daftar " : "Tech "}</span>
            <span className="tech-orbit-title-accent">
              {language === "id" ? "Teknologi" : "Stack"}
            </span>
          </span>
        </div>

        {/* Orbiting technology icons */}
        {technologies.map((tech, index) => {
          const icon = technologyIcons[tech.name];
          const color = getIconColor(tech.name, icon);
          const initialTheta = (index / count) * Math.PI * 2;
          const initial = computeItemLayout(
            initialTheta,
            metrics.rx,
            metrics.ry,
            metrics.isCompact,
          );
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={tech.name}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              onPointerEnter={() => {
                isHoveringItemRef.current = true;
                setHoveredIndex(index);
              }}
              onPointerLeave={() => {
                isHoveringItemRef.current = false;
                setHoveredIndex((prev) => (prev === index ? null : prev));
              }}
              style={{
                transform: `translate3d(${initial.x.toFixed(2)}px, ${initial.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${initial.scale.toFixed(3)})`,
                opacity: initial.opacity,
                zIndex: initial.zIndex,
              }}
              className={`tech-orbit-item ${isHovered ? "is-hovered" : ""}`}
            >
              <div
                className="tech-orbit-icon"
                style={{
                  color,
                  filter: isHovered
                    ? `drop-shadow(0 0 14px ${color}aa)`
                    : `drop-shadow(0 4px 12px ${color}40)`,
                }}
                aria-hidden="true"
              >
                {icon ? (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d={icon.path} />
                  </svg>
                ) : (
                  <span className="tech-orbit-fallback">{getFallbackMark(tech.name)}</span>
                )}
              </div>

              <span className="tech-orbit-label">{tech.name}</span>

              {isHovered && !isDragging && (
                <span className="tech-orbit-category">{tech.category[language]}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
