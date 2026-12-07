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

function getTechnologyMark(name: string) {
  return name
    .split(/[\s.+/#-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

export function TechnologyIcon({ name }: { name: string }) {
  const icon = technologyIcons[name];

  if (!icon) {
    return (
      <span className="tech-stack-mark tech-stack-mark--fallback" aria-hidden="true">
        {getTechnologyMark(name)}
      </span>
    );
  }

  return (
    <span className="tech-stack-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: `#${icon.hex}` }}>
        <path d={icon.path} />
      </svg>
    </span>
  );
}
