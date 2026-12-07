"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Language } from "../../../lib/portfolio-data";

const ThreeLanyard = dynamic(() => import("./ThreeLanyard"), {
  ssr: false,
  loading: () => null,
});

/**
 * High-definition CSS 3D Lanyard matching the original reference.
 * The woven strap hangs from the top (top: 0), passing through the navbar,
 * connected via a realistic metallic clamp and ring to the 3D ID Card.
 * Runs at solid 60fps with pointer-physics tilt and drag even when WebGL is disabled in the browser.
 */
function LanyardRealistic({ isMobile, isVisible, intro }: { isMobile: boolean; isVisible: boolean; intro: boolean }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, z: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [introFinished, setIntroFinished] = useState(false);
  const tiltRef = useRef({ x: 0, y: 0, z: 0 });
  const positionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    centerX: number;
    top: number;
  } | null>(null);

  useEffect(() => {
    let frameId: number | null = null;
    let pendingVisual: {
      position: { x: number; y: number };
      tilt: { x: number; y: number; z: number };
    } | null = null;

    const queueVisual = (nextPosition: { x: number; y: number }, nextTilt: { x: number; y: number; z: number }) => {
      pendingVisual = { position: nextPosition, tilt: nextTilt };
      if (frameId !== null) return;
      frameId = requestAnimationFrame(() => {
        frameId = null;
        if (!pendingVisual) return;
        setPosition(pendingVisual.position);
        setTilt(pendingVisual.tilt);
        pendingVisual = null;
      });
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button > 0) return;
      const card = cardRef.current;
      const positionElement = positionRef.current;
      if (!card || !positionElement) return;

      const cardRect = card.getBoundingClientRect();
      const pointerX = Math.min(Math.max(event.clientX, 0), window.innerWidth);
      const pointerY = Math.min(Math.max(event.clientY, 0), window.innerHeight);
      if (
        pointerX < cardRect.left ||
        pointerX > cardRect.right ||
        pointerY < cardRect.top ||
        pointerY > cardRect.bottom
      ) {
        return;
      }
      if (
        event.target instanceof Element &&
        event.target.closest('a, button, input, textarea, select, [role="button"]') &&
        !card.contains(event.target)
      ) {
        return;
      }

      const centerX = positionElement.offsetLeft;
      const top = positionElement.offsetTop;
      dragRef.current = {
        pointerId: event.pointerId,
        startX: pointerX,
        startY: pointerY,
        lastX: pointerX,
        lastY: pointerY,
        centerX,
        top
      };
      setPosition({ x: centerX, y: top });
      setIsDragging(true);
      card.setPointerCapture(event.pointerId);
      event.preventDefault();
      event.stopPropagation();
    };

    const onPointerMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      const card = cardRef.current;
      if (!drag || drag.pointerId !== event.pointerId || !card) return;

      const rect = card.getBoundingClientRect();
      const pointerX = Math.min(Math.max(event.clientX, 0), window.innerWidth);
      const pointerY = Math.min(Math.max(event.clientY, 0), window.innerHeight);
      const deltaX = pointerX - drag.lastX;
      const deltaY = pointerY - drag.lastY;
      const centerX = drag.centerX + deltaX;
      const top = drag.top + deltaY;

      dragRef.current = {
        ...drag,
        lastX: pointerX,
        lastY: pointerY,
        centerX,
        top
      };

      const dx = (pointerX - centerX) / Math.max(rect.width / 2, 1);
      const dy = (pointerY - (rect.top + deltaY + rect.height / 2)) / Math.max(rect.height / 2, 1);
      const nextTilt = {
        x: Math.max(-28, Math.min(28, -dy * 26)),
        y: Math.max(-32, Math.min(32, dx * 30)),
        z: Math.max(-12, Math.min(12, dx * 10))
      };
      tiltRef.current = nextTilt;
      queueVisual({ x: centerX, y: top }, nextTilt);
      event.preventDefault();
      event.stopPropagation();
    };

    const onPointerUp = (event: PointerEvent, cancelled = false) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;

      dragRef.current = null;
      setIsDragging(false);
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      pendingVisual = null;
      setPosition(null);
      tiltRef.current = { x: 0, y: 0, z: 0 };
      setTilt({ x: 0, y: 0, z: 0 });
      const pointerX = Math.min(Math.max(event.clientX, 0), window.innerWidth);
      const pointerY = Math.min(Math.max(event.clientY, 0), window.innerHeight);
      if (!cancelled && Math.hypot(pointerX - drag.startX, pointerY - drag.startY) < 8) {
        setIsFlipped((prev) => !prev);
      }
      event.preventDefault();
      event.stopPropagation();
    };

    const onResize = () => {
      const drag = dragRef.current;
      if (!drag) return;
      const pointerX = Math.min(Math.max(drag.lastX, 0), window.innerWidth);
      const pointerY = Math.min(Math.max(drag.lastY, 0), window.innerHeight);
      drag.centerX += pointerX - drag.lastX;
      drag.top += pointerY - drag.lastY;
      drag.lastX = pointerX;
      drag.lastY = pointerY;
      queueVisual({ x: drag.centerX, y: drag.top }, tiltRef.current);
    };

    const onCancel = (event: PointerEvent) => onPointerUp(event, true);
    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("pointermove", onPointerMove, { capture: true, passive: false });
    window.addEventListener("pointerup", onPointerUp, true);
    window.addEventListener("pointercancel", onCancel, true);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("pointermove", onPointerMove, true);
      window.removeEventListener("pointerup", onPointerUp, true);
      window.removeEventListener("pointercancel", onCancel, true);
      window.removeEventListener("resize", onResize);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  if (typeof window === "undefined") return null;

  const anchorX = window.innerWidth * (isMobile ? 0.5 : 0.73);
  const anchorY = isMobile ? -window.innerHeight * 0.12 : 0;
  const cardCenterX = position?.x ?? anchorX;
  const cardTop = position?.y ?? (isMobile ? window.innerWidth * 0.428 : window.innerHeight * 0.33);
  const strapDeltaX = cardCenterX - anchorX;
  const strapDeltaY = cardTop - anchorY;
  const strapLength = Math.hypot(strapDeltaX, strapDeltaY);
  const strapAngle = Math.atan2(strapDeltaX, strapDeltaY) * (180 / Math.PI);
  const idleStrapLength = isMobile
    ? window.innerWidth * 0.428 + window.innerHeight * 0.12
    : window.innerHeight * 0.33;
  const strapWidth = isMobile ? 18 : 22;
  const idlePatternRepeats = idleStrapLength / (strapWidth * (8448 / 2048));

  return (
    <div
      className={`lanyard-realistic-stage ${intro && !introFinished ? "is-intro" : ""} ${isDragging ? "is-dragging" : ""} ${isVisible ? "" : "is-paused"}`}
      aria-label="Interactive ID Card (Drag to swing, click to flip)"
    >
      {/* Long Strap hanging from the very top of the window */}
      <div
        className="lanyard-realistic-strap"
        aria-hidden="true"
        style={{
          left: `${anchorX}px`,
          top: `${anchorY}px`,
          height: `${strapLength}px`,
          transform: `translateX(-50%) rotate(${strapAngle}deg)`
        }}>
        <span
          className="lanyard-realistic-strap-pattern"
          aria-hidden="true"
          style={{
            width: `${strapLength}px`,
            backgroundSize: `${100 / idlePatternRepeats}% 100%`
          }}
        />
      </div>

      {/* Clasp & Ring */}
      <div
        className="lanyard-realistic-clasp"
        aria-hidden="true"
        style={{
          left: `${cardCenterX}px`,
          top: `${cardTop - 7}px`,
          transform: `translateX(-50%) rotate(${strapAngle}deg)`
        }}
      >
        <div className="lanyard-realistic-ring" />
        <div className="lanyard-realistic-clamp" />
      </div>

      {/* 3D Hanging Card */}
      <div
        ref={positionRef}
        className="lanyard-realistic-card-position"
        style={position ? { left: `${position.x}px`, top: `${position.y}px` } : undefined}
        onAnimationEnd={(event) => {
          if (event.animationName === "lanyard-intro-card-drop") {
            setIntroFinished(true);
          }
        }}
      >
        <div
          ref={cardRef}
          className="lanyard-realistic-card-wrap"
          role="button"
          tabIndex={0}
          aria-label="Fandy Ahmad Febrian ID Badge"
          style={{
            transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y + (isFlipped ? 180 : 0)}deg) rotateZ(${tilt.z}deg)`
          }}
        >
          {/* Card Front */}
          <div className="lanyard-realistic-card-face lanyard-face-front">
            {/* Card Cutout Slot */}
            <div className="lanyard-realistic-slot" aria-hidden="true" />
            <img
              src={isMobile ? "/assets/lanyard/frontCard-mobile.webp?v=2" : "/assets/lanyard/frontCard.webp?v=2"}
              alt="Fandy Ahmad Febrian ID Card"
              className="w-full h-full object-cover select-none pointer-events-none"
              draggable={false}
            />
            <div className="lanyard-realistic-glint" aria-hidden="true" />
          </div>

          {/* Card Back */}
          <div className="lanyard-realistic-card-face lanyard-face-back">
            <div className="lanyard-realistic-slot" aria-hidden="true" />
            <img
              src={isMobile ? "/assets/lanyard/backCard-mobile.webp?v=2" : "/assets/lanyard/backCard.webp?v=2"}
              alt="Fandy Ahmad Febrian ID Card Back"
              className="w-full h-full object-cover select-none pointer-events-none"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function InteractiveLanyard({ language, intro }: { language?: Language; intro: boolean }) {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [useRealistic, setUseRealistic] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    setMounted(true);
    if (!isWebGLAvailable()) {
      setUseRealistic(true);
    }
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 767px)").matches);
    };
    checkMobile();
    const media = window.matchMedia("(max-width: 767px)");
    media.addEventListener("change", checkMobile);
    return () => media.removeEventListener("change", checkMobile);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!mounted) return null;

  if (useRealistic) {
    return (
      <div
        className="lanyard-card-container"
        style={isMobile ? { inset: "0 auto auto 0", height: "var(--mobile-lanyard-stage-height)" } : undefined}
        aria-label="Interactive ID Card"
      >
        <LanyardRealistic isMobile={isMobile} isVisible={heroVisible} intro={intro} />
      </div>
    );
  }

  return (
    <div
      className={`lanyard-card-container ${isMobile ? "is-mobile" : ""}`}
      style={isMobile ? { inset: "0 auto auto 0", height: "var(--mobile-lanyard-stage-height)" } : undefined}
      aria-label="Interactive 3D Lanyard"
    >
      <div className="lanyard-viewport">
        <ThreeLanyard
          frontImage={
            isMobile
              ? "/assets/lanyard/frontCard-mobile.webp?v=2"
              : "/assets/lanyard/frontCard.webp?v=2"
          }
          backImage={
            isMobile
              ? "/assets/lanyard/backCard-mobile.webp?v=2"
              : "/assets/lanyard/backCard.webp?v=2"
          }
          strapImage="/assets/lanyard/bandd.webp"
          cardColor="#04010e"
          imagePadding={0.035}
          strapColor="#111827"
          finish="glossy"
          anchor="center"
          orientation="portrait"
          size={isMobile ? 0.42 : 0.56}
          cornerRadius={0.25}
          strapLength={isMobile ? 0.63 : 0.7}
          strapWidth={0.7}
          gravity={1.2}
          damping={0.34}
          elasticity={0.65}
          breeze={0.08}
          interactive={true}
          autoFlip={true}
          metal="silver"
          intro={intro}
          onError={() => setUseRealistic(true)}
        />
      </div>
    </div>
  );
}
