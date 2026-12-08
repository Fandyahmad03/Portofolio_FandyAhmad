"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FeaturedProjectCard } from "./components/projects/ProjectCard";
import { SiteFooter } from "./components/shared/SiteFooter";
import { SiteHeader } from "./components/shared/SiteHeader";
import { InteractiveLanyard } from "./components/home/InteractiveLanyard";
import { CosmicBackground } from "./components/home/CosmicBackground";
import { WelcomeLoader } from "./components/home/WelcomeLoader";
import { CertificatesCarousel } from "./components/home/CertificatesCarousel";
import { ExperienceTimeline } from "./components/home/ExperienceTimeline";
import { FocusShowcase } from "./components/home/FocusShowcase";
import { ProjectsCarousel } from "./components/projects/ProjectsCarousel";
import { TechStackOrbit } from "./components/home/TechStackOrbit";
import { TypingRole } from "./components/home/TypingRole";
import { useLanguage } from "./components/providers/LanguageProvider";
import {
  areasOfInterest,
  featuredProjectIds,
  portfolioCertificates,
  portfolioProjects,
  portfolioTechStack,
  projectExperience,
  type PortfolioCertificate,
  type ProjectCategory,
} from "../lib/portfolio-data";

type PortfolioTab = "projects" | "certificates" | "skills";

export default function Home() {
  const { language } = useLanguage();
  const [lanyardIntroStarted, setLanyardIntroStarted] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "all">("all");
  const [activePortfolioTab, setActivePortfolioTab] = useState<PortfolioTab>("projects");
  const [selectedCert, setSelectedCert] = useState<PortfolioCertificate | null>(null);

  const handleWelcomeExitStart = useCallback(() => {
    setLanyardIntroStarted(true);
  }, []);

  useEffect(() => {
    if (!window.location.hash || window.location.hash === "#hero") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
      }
    };
    if (selectedCert) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  const featuredProjects = portfolioProjects.filter((project) => featuredProjectIds.includes(project.id));
  const visibleProjects = featuredProjects.filter(
    (project) => activeCategory === "all" || project.category === activeCategory,
  );

  const portraitStageRef = useRef<HTMLDivElement>(null);

  const handlePortraitPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = portraitStageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const tiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const tiltX = -((e.clientY - rect.top) / rect.height - 0.5) * 14;

    stage.style.setProperty("--hover-x", `${x.toFixed(1)}%`);
    stage.style.setProperty("--hover-y", `${y.toFixed(1)}%`);
    stage.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    stage.classList.add("cyber-hovered");
    stage.dataset.cyberVisible = "true";
  };

  const handlePortraitPointerLeave = () => {
    const stage = portraitStageRef.current;
    if (!stage) return;
    delete stage.dataset.cyberVisible;
    stage.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    stage.classList.remove("cyber-hovered");
  };

  return (
    <main className="relative overflow-hidden text-white">
      <WelcomeLoader onExitStart={handleWelcomeExitStart} />
      <SiteHeader />
      <CosmicBackground />

      <section id="hero" className="hero-root-section">
        {/* Background 3D Interactive Lanyard (z-index: 5, sits underneath the hero text!) */}
        <InteractiveLanyard language={language} intro={lanyardIntroStarted} />

        <div className="hero-container-inner">
          <div data-aos="fade-right" className="hero-text-col">
            {/* Headings */}
            <div className="hero-heading-group">
              <h1 className="hero-h1-gradient">
                {language === "id" ? "Selamat Datang di" : "Welcome to"}
              </h1>
              <h1 className="hero-h1-white">
                {language === "id" ? "Portofolio Saya" : "My Portfolio"}
              </h1>
            </div>

            {/* Typewriter Row */}
            <TypingRole key={language} language={language} />

            {/* Description Copy */}
            <p className="hero-description-copy">
              {language === "id"
                ? "Mahasiswa semester 5 S1 Teknik Informatika di Universitas Negeri Surabaya dengan minat mendalam di rekayasa perangkat lunak. Berpengalaman dalam pengembangan web modern, pengujian QA, hingga data analytics—selalu berusaha menciptakan sesuatu yang bukan cuma keren dilihat, tapi juga presisi dan nyaman digunakan."
                : "A fifth-semester Informatics Engineering student at Universitas Negeri Surabaya with a deep passion for software engineering. Experienced in modern web development, QA testing, and data workflows—aiming to build digital experiences that are not only visually engaging, but also solid, precise, and effortless to use."}
            </p>

            {/* Action CTA Buttons */}
            <div className="hero-action-row">
              <Link href="#portfolio" className="hero-btn-primary">
                <span>{language === "id" ? "Lihat Projek" : "Explore projects"}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link href="/contact" className="hero-btn-secondary">
                <span>{language === "id" ? "Hubungi Saya" : "Get in touch"}</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </Link>
            </div>

            {/* Find me Social Links */}
            <div className="hero-find-me-wrap">
              <span className="hero-find-me-label">
                {language === "id" ? "Temukan saya" : "Find me"}
              </span>
              <div className="hero-social-buttons">
                <a
                  href="https://github.com/Fandyahmad03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-icon-btn"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/fandyahmad_____/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-icon-btn"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/fandy-ahmad-fabrian"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-icon-btn"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Spacer */}
          <div data-aos="fade-left" className="hero-lanyard-col" aria-hidden="true" />
        </div>
      </section>

      {/* ============================================================
          ABOUT ME (3-COLUMN LAYOUT MATCHING AL-FARI YUSUF)
          ============================================================ */}
      <section id="about" className="about-root-section scroll-mt-20" aria-labelledby="about-section-heading">
        <h2 className="section-display-title" id="about-section-heading">
          {language === "id" ? "Tentang Saya" : "About Me"}
        </h2>

        <div className="about-container-inner">
          {/* Left Column: Greeting, Name, Primary Contact CTA */}
          <div className="about-intro" data-aos="fade-right">
            <h2 className="about-title" id="about-title">
              <span className="about-title-greeting">
                {language === "id" ? "Halo, Saya" : "Hi, I'm"}
              </span>
              <span className="about-title-name">
                Fandy Ahmad
                <br />
                Febrian
              </span>
            </h2>
            <Link href="/contact" className="about-action about-action-primary">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>{language === "id" ? "Hubungi Saya" : "Get in Touch"}</span>
            </Link>
          </div>

          {/* Center Column: Portrait Stage with orbital accents and interactive portrait */}
          <div
            ref={portraitStageRef}
            onPointerMove={handlePortraitPointerMove}
            onPointerLeave={handlePortraitPointerLeave}
            className="about-portrait-stage"
            data-aos="zoom-in"
            aria-label="Fandy Ahmad Febrian portrait with Spider-Man hover effect"
          >
            {/* Ambient Backlight Glow */}
            <div className="about-portrait-glow" aria-hidden="true" />

            {/* Orbiting Ring One with Satellite */}
            <span className="about-portrait-orbit about-portrait-orbit-one" aria-hidden="true">
              <span className="about-orbit-satellite" />
            </span>

            {/* Orbiting Ring Two with Satellite */}
            <span className="about-portrait-orbit about-portrait-orbit-two" aria-hidden="true">
              <span className="about-orbit-satellite" />
            </span>

            {/* Portrait Cutout Images */}
            <div className="about-portrait">
              {/* Base Photo Cutout */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/about/fandy-portrait.png"
                alt="Fandy Ahmad Febrian"
                className="about-person-image"
                loading="lazy"
              />
              {/* Spider-Man overlay revealed around the pointer */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/about/spiderman.png?v=2"
                alt=""
                aria-hidden="true"
                className="about-cyber-image"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Bio Paragraphs and Secondary Projects CTA */}
          <div className="about-bio" data-aos="fade-left">
            <p>
              {language === "id" ? (
                <>
                  Saya adalah seorang <strong>Software Engineer</strong> yang berfokus pada pengembangan teknologi yang fungsional sekaligus menarik. Saya senang memadukan kode, arsitektur sistem, dan pengalaman visual interaktif untuk membangun produk digital berstandar tinggi.
                </>
              ) : (
                <>
                  I am a <strong>Software Engineer</strong> focused on building functional, reliable, and engaging digital solutions. I enjoy combining clean code, solid system architecture, and modern interactive experiences to build high-standard digital products.
                </>
              )}
            </p>
            <p>
              {language === "id"
                ? "Dengan Next.js, React, Three.js, dan teknologi web modern, saya mengubah ide menjadi pengalaman digital yang intuitif, responsif, dan berdampak."
                : "With Next.js, React, Three.js, and modern web technologies, I transform ideas into intuitive, responsive, and impactful digital experiences."}
            </p>
            <a href="#portfolio" className="about-action about-action-secondary">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
              <span>{language === "id" ? "Lihat Projek" : "View Projects"}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          AREA EKSPLORASI / WHAT I WORK ON (CYBER HIGH-TECH CARDS)
          ============================================================ */}
      <section id="focus" className="scroll-mt-28 px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center" data-aos="fade-up">
            <h2 className="section-display-title">
              {language === "id" ? "Bidang Yang Saya Kerjakan" : "What I Work On"}
            </h2>
            <p className="mx-auto -mt-3 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
              {language === "id"
                ? "Bidang yang pernah saya sentuh dan ingin terus kembangkan—bukan daftar jasa profesional."
                : "Areas I have worked on and want to keep developing—not a list of professional services."}
            </p>
          </div>
          <FocusShowcase areas={areasOfInterest} language={language} />
        </div>
      </section>

      <section id="portfolio" className="scroll-mt-28 px-6 py-24 sm:px-10 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center" data-aos="fade-up">
            <h2 className="section-display-title">
              {language === "id" ? "Portofolio" : "Portfolio"}
            </h2>
            <p className="mx-auto -mt-3 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
              {language === "id"
                ? "Proyek nyata, sertifikasi terverifikasi, dan teknologi yang pernah saya gunakan."
                : "Real projects, verified credentials, and technologies I have used."}
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="mx-auto mb-8 flex w-fit max-w-full items-center justify-center gap-1 rounded-2xl border border-white/10 bg-[#0a0f20]/90 p-1 shadow-2xl backdrop-blur-xl sm:mb-10 sm:gap-2.5 sm:p-2"
            role="tablist"
            aria-label={language === "id" ? "Tampilan portfolio" : "Portfolio view"}
          >
            {[
              {
                id: "projects" as const,
                label: language === "id" ? "Proyek" : "Projects",
                icon: (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                ),
              },
              {
                id: "certificates" as const,
                label: language === "id" ? "Sertifikat" : "Certificates",
                icon: (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                ),
              },
              {
                id: "skills" as const,
                label: language === "id" ? "Teknologi" : "Tech Stack",
                icon: (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <rect x="9" y="9" width="6" height="6" />
                    <line x1="9" y1="1" x2="9" y2="4" />
                    <line x1="15" y1="1" x2="15" y2="4" />
                    <line x1="9" y1="20" x2="9" y2="23" />
                    <line x1="15" y1="20" x2="15" y2="23" />
                    <line x1="20" y1="9" x2="23" y2="9" />
                    <line x1="20" y1="14" x2="23" y2="14" />
                    <line x1="1" y1="9" x2="4" y2="9" />
                    <line x1="1" y1="14" x2="4" y2="14" />
                  </svg>
                ),
              },
            ].map((tab) => {
              const isActive = activePortfolioTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePortfolioTab(tab.id)}
                  className={`mobile-hit-target inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-[11px] font-semibold transition-all duration-200 cursor-pointer sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm ${
                    isActive
                      ? "bg-[#2c67ed] text-white shadow-[0_0_20px_rgba(44,103,237,0.55)]"
                      : "text-[#94a3b8] hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div data-aos="fade-up" data-aos-delay="140">
            {activePortfolioTab === "projects" && (
              <div className="portfolio-tab-content" key="projects">
                <ProjectsCarousel projects={portfolioProjects} language={language} />
              </div>
            )}

            {activePortfolioTab === "certificates" && (
              <div className="portfolio-tab-content" key="certificates" aria-label={language === "id" ? "Daftar Sertifikat Terverifikasi" : "Verified Certificates"}>
                <p className="mb-7 text-center text-sm text-white/45">
                  {language === "id"
                    ? "Sertifikat resmi di bidang AI, data, cloud, jaringan, pengembangan web, dan mobile."
                    : "Official certificates in AI, data, cloud, networking, web development, and mobile."}
                </p>
                <CertificatesCarousel
                  certificates={portfolioCertificates}
                  language={language}
                  onSelectCert={setSelectedCert}
                />
              </div>
            )}

            {activePortfolioTab === "skills" && (
              <div className="portfolio-tab-content" key="skills" aria-label={language === "id" ? "Teknologi yang pernah digunakan" : "Technologies used"}>
                <p className="mb-4 text-center text-sm text-white/45">
                  {language === "id"
                    ? "Dikelompokkan menurut pengalaman proyek, bukan tingkat kemahiran."
                    : "Grouped by project experience, not by proficiency level."}
                </p>
                <TechStackOrbit technologies={portfolioTechStack} language={language} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-28 px-6 py-10 sm:px-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center" data-aos="fade-up">
            <h2 className="section-display-title">
              {language === "id" ? "Pengalaman Proyek" : "Project Experience"}
            </h2>
            <p className="mx-auto -mt-3 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
              {language === "id"
                ? "Pengalaman berikut berasal dari proyek personal, akademik, dan tim yang pernah saya kerjakan."
                : "Experience gained from personal, academic, and team projects I have worked on."}
            </p>
          </div>
          <ExperienceTimeline items={projectExperience} language={language} />
        </div>
      </section>

      <section className="px-6 pb-14 pt-6 sm:px-10 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12">
        <div data-aos="fade-up" className="contact-cta mx-auto max-w-6xl px-1 py-4 sm:px-2">
          <p className="section-eyebrow">{language === "id" ? "Terbuka untuk terhubung" : "Open to connecting"}</p>
          <div className="mt-4 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
              {language === "id" ? "Punya ide atau ingin berdiskusi?" : "Have an idea or want to talk?"}
            </h2>
            <Link href="/contact" className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#5678e8] to-[#4261ca] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:brightness-110">
              {language === "id" ? "Hubungi saya" : "Contact me"}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Fullscreen Certificate Viewer Modal */}
      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title[language]}
        >
          <div
            className="cert-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-header">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {selectedCert.title[language]}
                </h3>
              </div>
              <button
                type="button"
                className="cert-modal-close-btn mobile-hit-target"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup pratinjau sertifikat"
                title="Tutup (Esc)"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="cert-modal-image-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedCert.image}
                alt={selectedCert.title[language]}
                className="cert-modal-image"
              />
            </div>

            <div className="cert-modal-footer">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="portfolio-cert-cat">
                    {selectedCert.category[language]}
                  </span>
                  <span className="text-xs text-white/50">· {selectedCert.year}</span>
                </div>
                <p className="text-xs text-white/70">
                  <strong className="text-white/90">{language === "id" ? "Diterbitkan:" : "Issued:"}</strong>{" "}
                  {selectedCert.issuedAt[language]}
                </p>
                <p className="text-xs text-white/70">
                  <strong className="text-white/90">{language === "id" ? "Penerbit:" : "Issuer:"}</strong>{" "}
                  {selectedCert.issuer}
                </p>
                <p className="max-w-2xl text-sm leading-6 text-white/70">
                  {selectedCert.description[language]}
                </p>
                {(selectedCert.validUntil || selectedCert.duration) && (
                  <p className="text-xs text-white/70">
                    {selectedCert.validUntil && (
                      <>
                        <strong className="text-white/90">{language === "id" ? "Berlaku hingga:" : "Valid until:"}</strong>{" "}
                        {selectedCert.validUntil[language]}
                      </>
                    )}
                    {selectedCert.validUntil && selectedCert.duration && " · "}
                    {selectedCert.duration && (
                      <>
                        <strong className="text-white/90">{language === "id" ? "Durasi:" : "Duration:"}</strong>{" "}
                        {selectedCert.duration[language]}
                      </>
                    )}
                  </p>
                )}
                {selectedCert.credentialId && (
                  <p className="font-mono text-[11px] text-white/50">
                    Credential ID: <span className="text-[#38bdf8]">{selectedCert.credentialId}</span>
                  </p>
                )}
              </div>

              <div className="cert-modal-actions flex items-center gap-3">
                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-hit-target inline-flex items-center gap-2 rounded-xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-4 py-2 text-xs font-semibold text-[#7dd3fc] transition hover:border-[#38bdf8]/60 hover:bg-[#38bdf8]/20"
                  >
                    <span>{language === "id" ? "Verifikasi" : "Verify"}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="mobile-hit-target inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#38bdf8]/50 hover:bg-[#38bdf8]/15"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>{language === "id" ? "Unduh / Buka Gambar" : "Open / Download"}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="mobile-hit-target rounded-xl bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
                >
                  {language === "id" ? "Tutup" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <SiteFooter language={language} />
    </main>
  );
}
