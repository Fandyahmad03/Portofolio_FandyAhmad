"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../providers/LanguageProvider";

/**
 * Builds the SVG data-URI displacement map that alfari.my.id uses.
 * - Black base rect (neutral: no displacement).
 * - Horizontal red↔blue gradient rect with mix-blend-mode:difference
 *   (drives horizontal refraction via R and G channels).
 * - Inner blurred semi-transparent gray rect (creates the central clear
 *   zone + strong inward curvature at the rim).
 */
function buildDisplacementMapDataUri(
  w: number,
  h: number,
  inset: number,
  blur: number
): string {
  const rx = h / 2;
  const svgContent = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>
  <rect width='${w}' height='${h}' fill='black'/>
  <rect width='${w}' height='${h}' rx='${rx}' fill='url(%23gr)' style='mix-blend-mode:difference'/>
  <rect x='${inset}' y='${inset}' width='${w - inset * 2}' height='${h - inset * 2}' rx='${rx}' fill='hsla(0,0%,50%,0.93)' filter='url(%23gb)'/>
  <defs>
    <linearGradient id='gr' x1='100%' x2='0%'>
      <stop offset='0%' stop-color='red'/>
      <stop offset='100%' stop-color='blue'/>
    </linearGradient>
    <filter id='gb'>
      <feGaussianBlur stdDeviation='${blur}'/>
    </filter>
  </defs>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svgContent)}`;
}

interface NavItem {
  id: string;
  name: { id: string; en: string };
  href: string;
}

const navItems: NavItem[] = [
  { id: "hero", name: { id: "Beranda", en: "Home" }, href: "#hero" },
  { id: "about", name: { id: "Tentang", en: "About" }, href: "#about" },
  { id: "portfolio", name: { id: "Portofolio", en: "Portfolio" }, href: "#portfolio" },
  { id: "experience", name: { id: "Pengalaman", en: "Experience" }, href: "#experience" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { language, toggleLanguage } = useLanguage();
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = pathname === "/";

  const capsuleRef = useRef<HTMLDivElement>(null);
  const feImageRef = useRef<SVGFEImageElement>(null);
  const feImageMobileRef = useRef<SVGFEImageElement>(null);

  // ResizeObserver: rebuild displacement map whenever the capsule resizes
  useEffect(() => {
    const capsule = capsuleRef.current;
    if (!capsule) return;

    const rebuild = () => {
      const rect = capsule.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w > 0 && h > 0) {
        const inset = Math.round(0.07 * 0.5 * Math.min(w, h));
        const uri = buildDisplacementMapDataUri(w, h, inset, 14);
        // For mobile filter, use a larger inset relative to height to widen the neutral zone
        const mobileInset = Math.round(0.25 * h);
        const mobileUri = buildDisplacementMapDataUri(w, h, mobileInset, 10);
        const setHref = (el: SVGFEImageElement | null, u: string) => {
          if (!el) return;
          el.setAttribute("href", u);
          el.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", u);
        };
        setHref(feImageRef.current, uri);
        setHref(feImageMobileRef.current, mobileUri);
      }
    };

    rebuild();

    const ro = new ResizeObserver(rebuild);
    ro.observe(capsule);

    return () => {
      ro.disconnect();
    };
  }, []);

  // Scroll tracking: highlight active section + scrolled state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      if (!isHome) return;

      const sections = ["hero", "about", "portfolio", "experience"];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && isHome) {
      e.preventDefault();
      setMenuOpen(false);
      const targetId = href.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setActiveSection(targetId);
      }
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <header className={`navbar-root ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container" ref={capsuleRef}>
        <div className="navbar-mobile-brand md:hidden">
          <span className="navbar-mobile-name">Fandy Ahmad.</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="navbar-links hidden md:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = isHome && activeSection === item.id;
            const targetHref = isHome ? item.href : `/${item.href}`;
            return (
              <a
                key={item.id}
                href={targetHref}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`navbar-link-item ${isActive ? "is-active" : ""}`}
              >
                <span>{item.name[language]}</span>
                {isActive && <span className="navbar-active-pill" aria-hidden="true" />}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Lang toggle + Mobile Toggle */}
        <div className="navbar-actions">
          <button
            type="button"
            onClick={toggleLanguage}
            className="navbar-icon-btn mobile-hit-target text-xs font-semibold"
            aria-label={language === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
            title={language === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
          >
            {language === "id" ? "ID" : "EN"}
          </button>

          <button
            type="button"
            className="navbar-mobile-toggle mobile-hit-target"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`navbar-mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <div className="navbar-mobile-glass">
          <div className="navbar-mobile-inner">
            {navItems.map((item) => {
              const isActive = isHome && activeSection === item.id;
              const targetHref = isHome ? item.href : `/${item.href}`;
              return (
                <a
                  key={item.id}
                  href={targetHref}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`navbar-mobile-link ${isActive ? "is-active" : ""}`}
                >
                  <span>{item.name[language]}</span>
                  {isActive && <span className="navbar-mobile-indicator" />}
                </a>
              );
            })}
            <div className="navbar-mobile-footer">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="navbar-mobile-cta"
              >
                <span>{language === "id" ? "Hubungi Saya" : "Get in Touch"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* SVG Filters for liquid glass backdrop-filter — must be in visible DOM for Chrome */}
      <svg
        aria-hidden="true"
        focusable="false"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        <defs>
          {/* Desktop filter — strong distortion */}
          <filter
            id="navbar-liquid-glass"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              ref={feImageRef}
              result="map"
              preserveAspectRatio="none"
              x="0"
              y="0"
              width="100%"
              height="100%"
            />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-70" xChannelSelector="R" yChannelSelector="G" result="dispRed" />
            <feColorMatrix in="dispRed" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-66" xChannelSelector="R" yChannelSelector="G" result="dispGreen" />
            <feColorMatrix in="dispGreen" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-62" xChannelSelector="R" yChannelSelector="G" result="dispBlue" />
            <feColorMatrix in="dispBlue" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" result="output" />
            <feGaussianBlur in="output" stdDeviation="0.25" />
          </filter>

          {/* Mobile filter — subtle/thin distortion */}
          <filter
            id="navbar-liquid-glass-mobile"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              ref={feImageMobileRef}
              result="map"
              preserveAspectRatio="none"
              x="0"
              y="0"
              width="100%"
              height="100%"
            />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-8" xChannelSelector="R" yChannelSelector="G" result="dispRed" />
            <feColorMatrix in="dispRed" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-7" xChannelSelector="R" yChannelSelector="G" result="dispGreen" />
            <feColorMatrix in="dispGreen" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-6" xChannelSelector="R" yChannelSelector="G" result="dispBlue" />
            <feColorMatrix in="dispBlue" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" result="output" />
            <feGaussianBlur in="output" stdDeviation="0.25" />
          </filter>
        </defs>
      </svg>
    </header>
  );
}
