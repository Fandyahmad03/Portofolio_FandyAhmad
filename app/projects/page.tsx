"use client";

import Link from "next/link";
import { ProjectCard } from "../components/projects/ProjectCard";
import { SiteFooter } from "../components/shared/SiteFooter";
import { SiteHeader } from "../components/shared/SiteHeader";
import { useLanguage } from "../components/providers/LanguageProvider";
import { portfolioProjects } from "../../lib/portfolio-data";

export default function Projects() {
  const { language } = useLanguage();

  return (
    <main className="min-h-screen text-white">
      <SiteHeader />
      <section className="px-6 pb-14 pt-36 sm:px-10 sm:pt-40">
        <div className="mx-auto max-w-5xl text-center">
          <p className="section-eyebrow">{language === "id" ? "Karya & kontribusi" : "Work & contributions"}</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            {language === "id" ? "Proyek yang membentuk proses belajar saya." : "Projects that shape how I learn."}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55">
            {language === "id"
              ? "Pilihan proyek personal dan tim, dilengkapi ringkasan kontribusi, teknologi, dan tangkapan layar proyek."
              : "A selection of personal and team projects, with contribution summaries, technologies, and project screenshots."}
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="mx-auto grid max-w-5xl gap-6">
          {portfolioProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} language={language} index={index} />
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-5xl">
          <Link href="/#portfolio" className="mobile-hit-target inline-flex items-center text-sm text-white/60 transition hover:text-white">
            <span aria-hidden="true">←</span> {language === "id" ? "Kembali ke beranda" : "Back to home"}
          </Link>
        </div>
      </section>
      <SiteFooter language={language} />
    </main>
  );
}
