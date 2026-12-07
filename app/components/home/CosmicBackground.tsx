"use client";

import { useEffect, useRef, useState } from "react";

const METEORS = [
  { top: "-8%", left: "8%", duration: "8.5s", delay: "-3s" },
  { top: "-12%", left: "35%", duration: "10.5s", delay: "-8.5s" },
  { top: "12%", left: "-10%", duration: "9.5s", delay: "-5.5s" },
  { top: "28%", left: "4%", duration: "11.5s", delay: "-9.5s" },
  { top: "-14%", left: "54%", duration: "9.8s", delay: "-1.8s" },
  { top: "-6%", left: "78%", duration: "11.2s", delay: "-6.8s" },
  { top: "8%", left: "18%", duration: "10.2s", delay: "-4.8s" },
  { top: "22%", left: "-8%", duration: "8.8s", delay: "-7.8s" },
  { top: "-10%", left: "92%", duration: "12.5s", delay: "-10.8s" },
  { top: "36%", left: "-12%", duration: "10.8s", delay: "-3.8s" },
];

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 767px)").matches);
    };
    checkMobile();
    const media = window.matchMedia("(max-width: 767px)");
    media.addEventListener("change", checkMobile);
    return () => media.removeEventListener("change", checkMobile);
  }, []);

  // Mouse Spotlight Effect
  useEffect(() => {
    if (isMobile) return;
    const spotlight = spotlightRef.current;
    if (!spotlight) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const updateSpotlight = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (spotlight) {
        spotlight.style.background = `radial-gradient(700px circle at ${currentX}px ${currentY}px, rgba(56, 189, 248, 0.07), rgba(37, 99, 235, 0.03) 40%, transparent 75%)`;
      }
      rafId = requestAnimationFrame(updateSpotlight);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(updateSpotlight);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [isMobile]);

  // Starfield Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let mouseX = -1000;
    let mouseY = -1000;

    const handleCanvasMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    if (!isMobile) {
      window.addEventListener("mousemove", handleCanvasMouseMove, { passive: true });
    }

    const count = isMobile ? 65 : 140;
    const particles = Array.from({ length: count }, () => {
      const z = Math.random(); // depth 0 (far) to 1 (near)
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: z > 0.8 ? Math.random() * 1.8 + 1.2 : Math.random() * 1.2 + 0.4,
        speedY: z * 0.35 + 0.1,
        speedX: (Math.random() - 0.5) * 0.12,
        baseAlpha: z * 0.5 + 0.25,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        isBlue: Math.random() > 0.6,
      };
    });

    let time = 0;
    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw delicate constellation connection threads
      if (!isMobile) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];
          // Connect to nearby cursor
          const distToMouse = Math.hypot(p1.x - mouseX, p1.y - mouseY);
          if (distToMouse < 130) {
            const mouseAlpha = (1 - distToMouse / 130) * 0.38;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = `rgba(56, 189, 248, ${mouseAlpha})`;
            ctx.stroke();
          }

          // Connect to nearby stars
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (dist < 65) {
              const lineAlpha = (1 - dist / 65) * 0.15;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = p1.isBlue
                ? `rgba(56, 189, 248, ${lineAlpha})`
                : `rgba(165, 180, 252, ${lineAlpha})`;
              ctx.stroke();
            }
          }
        }
      }

      // 2. Draw stars
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speedY;
        p.x += p.speedX;

        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        const currentAlpha =
          p.baseAlpha * (0.65 + 0.35 * Math.sin(time * p.twinkleSpeed));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.isBlue
          ? `rgba(147, 197, 253, ${currentAlpha})`
          : `rgba(255, 255, 255, ${currentAlpha})`;

        if (p.size > 1.3) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.isBlue ? "#38bdf8" : "#93c5fd";
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (!isMobile) {
        window.removeEventListener("mousemove", handleCanvasMouseMove);
      }
    };
  }, [isMobile]);

  return (
    <>
      {/* Interactive Cursor Spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Cyber Horizon Perspective Grid at bottom */}
      <div className="cyber-horizon-grid" aria-hidden="true" />

      {/* Ambient Glowing Orbs */}
      <div className="gsap-ambient" aria-hidden="true">
        <span className="gsap-ambient-orb gsap-ambient-orb-one" />
        <span className="gsap-ambient-orb gsap-ambient-orb-two" />
        <span className="gsap-ambient-orb gsap-ambient-orb-three" />
      </div>

      {/* Canvas Particle Stars */}
      <canvas
        ref={canvasRef}
        className="particles-background"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          width: "100%",
          height: "100%",
        }}
        aria-hidden="true"
      />

      {/* Falling Meteors with Light Trails */}
      <div className="meteor-background" aria-hidden="true">
        {METEORS.map((m, index) => (
          <span
            key={index}
            className="meteor"
            style={
              {
                "--meteor-top": m.top,
                "--meteor-left": m.left,
                "--meteor-duration": m.duration,
                "--meteor-delay": m.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </>
  );
}
