import Image from "next/image";
import Link from "next/link";
import { BorderGlow } from "../shared/BorderGlow";
import type { Language, PortfolioProject } from "../../../lib/portfolio-data";

const categoryLabels = {
  personal: { id: "Personal Project", en: "Personal Project" },
  academic: { id: "Academic Project", en: "Academic Project" },
  team: { id: "Team Project", en: "Team Project" },
};

type ProjectCardProps = {
  project: PortfolioProject;
  language: Language;
  index: number;
};

export function FeaturedProjectCard({ project, language, index }: ProjectCardProps) {
  const coverStyles = ["project-cover", "project-cover-teal", "project-cover-violet"];
  const visibleTechnologies = project.technologies.slice(0, 3);
  const remainingTechnologies = project.technologies.length - visibleTechnologies.length;

  return (
    <BorderGlow
      borderRadius={26}
      speed={4500 + index * 400}
      backgroundColor="#090d1c"
      className="featured-project-card group h-full transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_75px_rgba(16,35,90,0.35)]"
      innerClassName="flex h-full flex-col rounded-[inherit] overflow-hidden"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <div className={`project-cover relative aspect-[1.35/1] overflow-hidden p-4 sm:p-5 ${coverStyles[index % coverStyles.length]}`}>
        {project.image && (
          <Image
            src={project.image}
            alt={language === "id" ? `Tangkapan layar ${project.title}` : `${project.title} screenshot`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090d1c]/90 via-[#090d1c]/20 to-[#090d1c]/35" />
        <div className="relative flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-white/80 backdrop-blur-md">
            {categoryLabels[project.category][language]}
          </span>
          <span className="font-mono text-[10px] text-white/50">
            {String(index + 1).padStart(2, "0")} / 03
          </span>
        </div>
        <p className="absolute inset-x-5 bottom-4 text-[10px] font-medium uppercase tracking-[0.15em] text-white/65">
          {project.role[language]}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold tracking-[-0.025em] text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/60">
          {project.description[language]}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {visibleTechnologies.map((technology) => (
            <span key={technology} className="rounded-full border border-white/10 bg-white/[0.045] px-2.5 py-1 text-[10px] text-white/60">
              {technology}
            </span>
          ))}
          {remainingTechnologies > 0 && (
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-white/45">
              +{remainingTechnologies}
            </span>
          )}
        </div>
        <Link
          href={`/projects/${project.id}`}
          className="mobile-hit-target mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#c6d3ff] transition hover:gap-3 hover:text-white"
          aria-label={`${language === "id" ? "Lihat detail" : "View details"} ${project.title}`}
        >
          {language === "id" ? "Lihat detail" : "View details"}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </Link>
      </div>
    </BorderGlow>
  );
}

export function ProjectCard({ project, language, index }: ProjectCardProps) {
  const coverStyles = ["project-cover", "project-cover-warm", "project-cover-teal", "project-cover-violet"];
  const reversed = index % 2 === 1;

  return (
    <BorderGlow
      borderRadius={26}
      speed={5200 + index * 400}
      backgroundColor="#080b16"
      id={project.id}
      data-aos="fade-up"
      data-aos-delay={Math.min(index % 3, 2) * 80}
      className="group scroll-mt-32 w-full transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(0,0,0,0.35)]"
      innerClassName={`grid w-full rounded-[inherit] overflow-hidden ${reversed ? "md:grid-cols-[1.15fr_0.85fr]" : "md:grid-cols-[0.85fr_1.15fr]"}`}
    >
      <div className={`project-cover relative isolate flex min-h-80 flex-col overflow-hidden p-6 sm:p-8 ${coverStyles[index % coverStyles.length]} ${reversed ? "md:order-2" : ""}`}>
        {project.image && (
          <Image
            src={project.image}
            alt={language === "id" ? `Tangkapan layar ${project.title}` : `${project.title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b16]/95 via-[#080b16]/35 to-[#080b16]/25" />
        <div className="relative flex items-center justify-between gap-4">
          <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-white/80 backdrop-blur-md">
            {categoryLabels[project.category][language]}
          </span>
          <span className="font-mono text-xs text-white/50">
            {String(index + 1).padStart(2, "0")} / 07
          </span>
        </div>
        <div className="relative mt-auto pt-5">
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/45">
            {language === "id" ? "Pilihan proyek" : "Selected work"}
          </p>
          <h3 className="max-w-md text-3xl font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-4xl">
            {project.title}
          </h3>
        </div>
      </div>

      <div className={`flex flex-col p-6 sm:p-8 ${reversed ? "md:order-1" : ""}`}>
        <p className="text-sm leading-7 text-white/60">
          {project.description[language]}
        </p>

        <div className="mt-6 border-l border-[#9fb8ff]/65 pl-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
            {language === "id" ? "Peran & kontribusi" : "Role & contribution"}
          </p>
          <p className="mt-2 text-sm font-medium text-white/85">{project.role[language]}</p>
          <ul className="mt-2 space-y-1.5 text-sm leading-6 text-white/65">
            {project.contributions.map((contribution) => (
              <li key={contribution.id} className="flex gap-2">
                <span className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-[#aebfff]" aria-hidden="true" />
                <span>{contribution[language]}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.status && (
          <p className="mt-4 text-xs text-[#c5d5ff]">
            {project.status[language]}
          </p>
        )}

        {project.technologies.length > 0 && (
          <ul className="flex flex-wrap gap-2 pt-7" aria-label={language === "id" ? "Teknologi" : "Technologies"}>
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/55"
              >
                {technology}
              </li>
            ))}
          </ul>
        )}

        <Link
          href={`/projects/${project.id}`}
          className="mobile-hit-target mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-semibold text-[#c6d3ff] transition hover:gap-3 hover:text-white"
          aria-label={`${language === "id" ? "Lihat detail" : "View details"} ${project.title}`}
        >
          {language === "id" ? "Lihat detail proyek" : "View project details"}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </Link>
      </div>
    </BorderGlow>
  );
}

