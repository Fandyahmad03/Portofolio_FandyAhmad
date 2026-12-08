"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "../shared/SiteFooter";
import { SiteHeader } from "../shared/SiteHeader";
import { useLanguage } from "../providers/LanguageProvider";
import type { PortfolioProject } from "../../../lib/portfolio-data";

const categoryLabels = {
  personal: { id: "Proyek Personal", en: "Personal Project" },
  academic: { id: "Proyek Akademik", en: "Academic Project" },
  team: { id: "Proyek Tim", en: "Team Project" },
};

type ProjectDetailViewProps = {
  project: PortfolioProject;
};

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const { language } = useLanguage();

  return (
    <main className="min-h-screen text-white">
      <SiteHeader />
      <section className="px-6 pb-24 pt-36 sm:px-10 sm:pt-40 lg:pb-32">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="mobile-hit-target inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
          >
            <span aria-hidden="true">←</span>
            {language === "id" ? "Kembali ke beranda" : "Back to home"}
          </Link>

          <header className="mt-10 max-w-4xl" data-aos="fade-up">
            <p className="section-eyebrow">{categoryLabels[project.category][language]}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
              {project.description[language]}
            </p>
          </header>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
            <div className={`project-cover relative isolate flex min-h-[20rem] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 p-5 sm:min-h-[30rem] sm:p-8 ${project.category === "personal" ? "project-cover" : project.category === "team" ? "project-cover-teal" : "project-cover-violet"}`}>
              {project.image && (
                <Image
                  src={project.image}
                  alt={language === "id" ? `Tangkapan layar ${project.title}` : `${project.title} screenshot`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b16]/90 via-[#080b16]/20 to-[#080b16]/30" />
              <span className="relative w-fit rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-white/75 backdrop-blur-md">
                {categoryLabels[project.category][language]}
              </span>
              <span className="relative mt-auto pt-8 font-mono text-[9px] uppercase tracking-[0.2em] text-white/65">
                {language === "id" ? "Pratinjau proyek" : "Project preview"}
              </span>
            </div>

            <aside className="glass-panel flex flex-col rounded-[1.75rem] p-6 sm:p-8">
              <div>
                <p className="section-eyebrow">{language === "id" ? "Kontribusi saya" : "My contribution"}</p>
                <p className="mt-4 text-base font-medium text-white/85">{project.role[language]}</p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-white/70">
                  {project.contributions.map((contribution) => (
                    <li key={contribution.id} className="flex gap-2">
                      <span className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-[#aebfff]" aria-hidden="true" />
                      <span>{contribution[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.status && (
                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    {language === "id" ? "Status" : "Status"}
                  </p>
                  <p className="mt-2 text-sm text-[#c5d5ff]">{project.status[language]}</p>
                </div>
              )}

              {project.technologies.length > 0 && (
                <div className="mt-auto border-t border-white/10 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    {language === "id" ? "Teknologi yang digunakan" : "Technologies used"}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={language === "id" ? "Teknologi" : "Technologies"}>
                    {project.technologies.map((technology) => (
                      <li key={technology} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/65">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5678e8] to-[#4261ca] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:brightness-110">
              {language === "id" ? "Lihat semua proyek" : "View all projects"}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/70 transition hover:border-white/35 hover:text-white">
              {language === "id" ? "Hubungi saya" : "Get in touch"}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter language={language} />
    </main>
  );
}
