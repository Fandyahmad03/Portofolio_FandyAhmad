"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../providers/LanguageProvider";

interface WelcomeLoaderProps {
  onComplete?: () => void;
  onExitStart?: () => void;
}

function convergingLetters(text: string, lineDelay: number) {
  const letters = Array.from(text);
  const center = (letters.length - 1) / 2;
  const maxDistance = center;

  return letters.map((letter, index) => {
    const distance = Math.abs(index - center);
    const direction = index < center ? "left" : index > center ? "right" : "center";
    const delay = lineDelay + (maxDistance - distance) * 38;

    return (
      <span
        key={`${text}-${index}`}
        className={`welcome-letter welcome-letter-from-${direction}`}
        style={{ animationDelay: `${delay}ms, 1s` }}
      >
        {letter === " " ? "\u00a0" : letter}
      </span>
    );
  });
}

// Module-level flag: resets on full page load/refresh, persists across Next.js client navigations
let hasPlayedWelcome = false;

export function WelcomeLoader({ onComplete, onExitStart }: WelcomeLoaderProps) {
  const { language } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const [finished, setFinished] = useState(() => hasPlayedWelcome);
  const completedRef = useRef(false);

  useEffect(() => {
    if (hasPlayedWelcome) {
      onExitStart?.();
      onComplete?.();
      return;
    }

    // Lock body scroll during intro
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Preload Lanyard textures
    const assetsToPreload = [
      "/assets/lanyard/frontCard.webp?v=2",
      "/assets/lanyard/backCard.webp?v=2",
      "/assets/lanyard/bandd.webp",
      "/assets/lanyard/frontCard-mobile.webp?v=2",
      "/assets/lanyard/backCard-mobile.webp?v=2",
    ];

    let loadedCount = 0;
    assetsToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount += 1;
      };
      img.onerror = () => {
        loadedCount += 1;
      };
    });

    const startTime = performance.now();
    const duration = 1400; // 1.4 seconds smooth counter

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100 && !completedRef.current) {
        completedRef.current = true;
        clearInterval(interval);

        // Notify exit start (for curtain slide-up)
        onExitStart?.();
        setTimeout(() => {
          setIsLeaving(true);
        }, 150);

        // Remove from DOM after exit transition
        setTimeout(() => {
          hasPlayedWelcome = true;
          document.body.style.overflow = originalOverflow;
          setFinished(true);
          onComplete?.();
        }, 850);
      }
    }, 25);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = originalOverflow;
    };
  }, [onComplete, onExitStart]);

  if (finished) return null;

  return (
    <div
      className={`welcome-screen-root ${isLeaving ? "is-leaving" : ""}`}
      aria-hidden={isLeaving ? "true" : undefined}
    >
      <div className="welcome-orbit welcome-orbit-one" aria-hidden="true" />
      <div className="welcome-orbit welcome-orbit-two" aria-hidden="true" />
      <div className="welcome-loader">
        <div className="welcome-copy">
          <p className="welcome-kicker">
            {language === "id" ? "Selamat datang di portofolio" : "Welcome to my portfolio"}
          </p>
          <h1 className="welcome-title" aria-label="Fandy Ahmad Febrian">
            <span className="welcome-title-line" aria-hidden="true">
              {convergingLetters("Fandy Ahmad", 0)}
            </span>
            <span className="welcome-title-line welcome-title-accent" aria-hidden="true">
              {convergingLetters("Febrian", 120)}
            </span>
          </h1>
          <p className="welcome-subtitle">
            Software Engineer
          </p>
        </div>
        <div className="welcome-progress">
          <div className="welcome-progress-meta">
            <span>{language === "id" ? "Menyiapkan portofolio" : "Preparing your portfolio"}</span>
            <span
              className="welcome-loader-number"
              role="status"
              aria-live="polite"
              aria-label={`Loading ${progress}%`}
            >
              {progress}<span>%</span>
            </span>
          </div>
          <div
            className="welcome-progress-track"
            role="progressbar"
            aria-label={language === "id" ? "Memuat portofolio" : "Loading portfolio"}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <span className="welcome-loader-count">
            {language === "id"
              ? "MEMUAT ASSETS PORTOFOLIO..."
              : "LOADING PORTFOLIO ASSETS..."}
          </span>
        </div>
      </div>
    </div>
  );
}
