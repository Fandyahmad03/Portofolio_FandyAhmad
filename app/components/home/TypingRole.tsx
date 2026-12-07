"use client";

import { useEffect, useState } from "react";
import type { Language } from "../../../lib/portfolio-data";

const roles: Record<Language, string[]> = {
  id: [
    "Software Engineer",
    "Pengembangan Web & Aplikasi",
    "Full-Stack & QA Testing",
    "Mahasiswa S1 Teknik Informatika UNESA",
    "Next.js & React Enthusiast",
  ],
  en: [
    "Software Engineer",
    "Web & Application Developer",
    "Full-Stack & QA Testing",
    "Informatics Student UNESA",
    "Next.js & React Enthusiast",
  ],
};

export function TypingRole({ language }: { language: Language }) {
  const [displayText, setDisplayText] = useState("");
  const phrases = roles[language] || roles.id;

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer: NodeJS.Timeout;

    const tick = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
        setDisplayText(currentPhrase.slice(0, charIndex));
      } else {
        charIndex += 1;
        setDisplayText(currentPhrase.slice(0, charIndex));
      }

      let speed = isDeleting ? 45 : 90;

      if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 400;
      }

      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, 200);

    return () => clearTimeout(timer);
  }, [language, phrases]);

  return (
    <div className="hero-typewriter-row">
      <span className="hero-typewriter-text">{displayText || "\u00a0"}</span>
      <span className="hero-typewriter-cursor" aria-hidden="true" />
    </div>
  );
}
