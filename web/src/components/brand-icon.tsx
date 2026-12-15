import {
  siApachemaven,
  siDocker,
  siFastapi,
  siGit,
  siJavascript,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siSpringboot,
  siSqlalchemy,
  siTailwindcss,
  siTypescript,
} from "simple-icons"

const brandIcons: Record<string, { path: string; title: string }> = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Docker: siDocker,
  Git: siGit,
  JavaScript: siJavascript,
  Python: siPython,
  Java: siOpenjdk,
  FastAPI: siFastapi,
  NestJS: siNestjs,
  "Spring Boot": siSpringboot,
  SQLAlchemy: siSqlalchemy,
  "Tailwind CSS": siTailwindcss,
  Maven: siApachemaven,
}

export function hasBrandIcon(name: string) {
  return name === "AWS" || name === "Figma" || Boolean(brandIcons[name])
}

/** Monochrome Simple Icons marks, plus custom AWS and multicolor Figma. */
export function BrandIcon({
  name,
  className = "h-8 w-8",
  color,
}: {
  name: string
  className?: string
  color?: string
}) {
  if (name === "AWS") {
    return (
      <span
        className={`inline-flex flex-col items-center justify-center text-[1.55rem] font-bold leading-none ${className}`}
        style={{ color }}
        aria-hidden="true"
      >
        <span className="text-[0.95em] tracking-[-0.04em]">aws</span>
        <svg viewBox="0 0 32 8" className="-mt-[0.05em] h-[0.34em] w-[1.2em]" fill="none" aria-hidden="true">
          <path d="M2 2.2c7.5 4.4 20.5 4.4 28 0" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M26.4 1l3.8 1.2-2.4 3"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    )
  }

  if (name === "Figma") {
    return (
      <svg viewBox="0 0 38 57" className={`${className} w-auto`} aria-hidden="true">
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
        <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
        <path d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0z" fill="#FF7262" />
        <path d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5z" fill="#F24E1E" />
        <path d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z" fill="#A259FF" />
      </svg>
    )
  }

  const icon = brandIcons[name]
  if (!icon) return null

  return (
    <svg viewBox="0 0 24 24" className={`${className} w-auto`} style={{ fill: color }} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}
