import type { ReactNode } from "react"

import { BrandIcon, hasBrandIcon } from "@/components/brand-icon"
import type { FieldDef } from "@/components/admin/form-fields"
import type { EntityName, EntityRecord } from "@/lib/admin-api"

export type ColumnDef = {
  label: string
  render: (item: EntityRecord) => ReactNode
  className?: string
}

export type EntityConfig = {
  entity: EntityName
  title: string
  singular: string
  description: string
  columns: ColumnDef[]
  fields: FieldDef[]
  emptyValues: Record<string, string>
  serialize: (item: EntityRecord) => Record<string, string>
  parse: (form: Record<string, string>) => Record<string, unknown>
}

const asString = (value: unknown) => (value == null ? "" : String(value))

const numberField = (name = "sortOrder"): FieldDef => ({
  name,
  label: "Sort order",
  type: "number",
  min: 0,
  max: 10000,
  help: "Lower numbers appear first.",
})

const projectConfig: EntityConfig = {
  entity: "projects",
  title: "Projects",
  singular: "project",
  description: "Portfolio cards shown in the Projects section.",
  columns: [
    {
      label: "Project",
      render: (item) => (
        <div className="flex items-center gap-3">
          <img
            src={asString(item.imageUrl)}
            alt=""
            className="h-11 w-16 shrink-0 rounded-lg border border-border object-cover"
          />
          <div>
            <p className="font-semibold text-foreground">{asString(item.title)}</p>
            <p className="text-xs text-muted-foreground">/{asString(item.slug)}</p>
          </div>
        </div>
      ),
    },
    {
      label: "Tags",
      render: (item) => {
        const tags = Array.isArray(item.tags) ? (item.tags as string[]) : []
        return (
          <div className="flex max-w-xs flex-wrap gap-1">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full bg-secondary/10 px-2 py-0.5 text-xs text-foreground">
                {tag}
              </span>
            ))}
            {tags.length > 3 && <span className="text-xs text-muted-foreground">+{tags.length - 3}</span>}
          </div>
        )
      },
    },
    { label: "Order", render: (item) => <span className="text-sm text-muted-foreground">{asString(item.sortOrder ?? 0)}</span>, className: "w-16" },
  ],
  fields: [
    { name: "title", label: "Title", placeholder: "Messaging App" },
    { name: "slug", label: "Slug", placeholder: "messaging-app", help: "Lowercase letters, numbers, and hyphens." },
    { name: "description", label: "Description", type: "textarea", placeholder: "What the project does…" },
    { name: "imageUrl", label: "Image URL", placeholder: "/project.jpeg", help: "A path in /public or an http(s) URL." },
    { name: "liveUrl", label: "Live URL", placeholder: "https://example.com" },
    { name: "githubUrl", label: "GitHub URL", placeholder: "https://github.com/…" },
    {
      name: "videoUrl",
      label: "Walkthrough video",
      placeholder: "https://youtube.com/watch?v=…",
      help: "YouTube, Vimeo, Loom, or a direct MP4 path such as /videos/engage.mp4.",
      wide: true,
    },
    { name: "tags", label: "Tags", type: "tags", placeholder: "React, TypeScript, PostgreSQL", help: "Comma separated, up to 8." },
    numberField(),
  ],
  emptyValues: {
    title: "",
    slug: "",
    description: "",
    imageUrl: "",
    liveUrl: "#",
    githubUrl: "#",
    videoUrl: "",
    tags: "",
    sortOrder: "0",
  },
  serialize: (item) => ({
    title: asString(item.title),
    slug: asString(item.slug),
    description: asString(item.description),
    imageUrl: asString(item.imageUrl),
    liveUrl: asString(item.liveUrl),
    githubUrl: asString(item.githubUrl),
    videoUrl: asString(item.videoUrl),
    tags: Array.isArray(item.tags) ? (item.tags as string[]).join(", ") : "",
    sortOrder: asString(item.sortOrder ?? 0),
  }),
  parse: (form) => ({
    title: form.title,
    slug: form.slug,
    description: form.description,
    imageUrl: form.imageUrl,
    liveUrl: form.liveUrl,
    githubUrl: form.githubUrl,
    videoUrl: form.videoUrl,
    tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    sortOrder: Number(form.sortOrder || 0),
  }),
}

const serviceConfig: EntityConfig = {
  entity: "services",
  title: "Services",
  singular: "service",
  description: "The service cards in the Services section.",
  columns: [
    {
      label: "Service",
      render: (item) => (
        <div>
          <p className="font-semibold text-foreground">{asString(item.title)}</p>
          <p className="text-xs text-muted-foreground">
            {asString(item.icon)} · {asString(item.accent)}
          </p>
        </div>
      ),
    },
    {
      label: "Description",
      render: (item) => <p className="max-w-md text-sm text-muted-foreground line-clamp-2">{asString(item.description)}</p>,
    },
    { label: "Order", render: (item) => <span className="text-sm text-muted-foreground">{asString(item.sortOrder ?? 0)}</span>, className: "w-16" },
  ],
  fields: [
    { name: "title", label: "Title", placeholder: "Frontend Development" },
    {
      name: "icon",
      label: "Icon",
      type: "select",
      options: ["Code2", "Database", "Globe", "Smartphone", "Cloud", "Palette"].map((icon) => ({ label: icon, value: icon })),
    },
    { name: "description", label: "Description", type: "textarea" },
    {
      name: "accent",
      label: "Accent",
      type: "select",
      options: ["primary", "secondary", "chart-3", "chart-4", "chart-5"].map((accent) => ({ label: accent, value: accent })),
    },
    numberField(),
  ],
  emptyValues: {
    title: "",
    icon: "Code2",
    description: "",
    accent: "primary",
    sortOrder: "0",
  },
  serialize: (item) => ({
    title: asString(item.title),
    icon: asString(item.icon),
    description: asString(item.description),
    accent: asString(item.accent),
    sortOrder: asString(item.sortOrder ?? 0),
  }),
  parse: (form) => ({
    title: form.title,
    icon: form.icon,
    description: form.description,
    accent: form.accent,
    sortOrder: Number(form.sortOrder || 0),
  }),
}

const toolConfig: EntityConfig = {
  entity: "tools",
  title: "Tools",
  singular: "tool",
  description: "The tool badges in the “Exploring the Tools” strip.",
  columns: [
    {
      label: "Tool",
      render: (item) => (
        <div className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold"
            style={{ backgroundColor: `${asString(item.color)}18`, color: asString(item.textColor) || asString(item.color) }}
          >
            {hasBrandIcon(asString(item.name)) ? (
              <BrandIcon name={asString(item.name)} color={asString(item.color)} className="h-6" />
            ) : (
              asString(item.letter)
            )}
          </span>
          <span className="font-semibold text-foreground">{asString(item.name)}</span>
        </div>
      ),
    },
    { label: "Color", render: (item) => <code className="text-xs text-muted-foreground">{asString(item.color)}</code> },
    { label: "Order", render: (item) => <span className="text-sm text-muted-foreground">{asString(item.sortOrder ?? 0)}</span>, className: "w-16" },
  ],
  fields: [
    { name: "name", label: "Name", placeholder: "React", help: "Known names (React, Next.js, TypeScript, AWS, Figma…) show their brand logo." },
    { name: "letter", label: "Letter", placeholder: "Re", help: "1–3 characters shown in the badge." },
    { name: "color", label: "Background", type: "color" },
    {
      name: "textColor",
      label: "Text color",
      type: "select",
      options: [
        { label: "Automatic (black)", value: "" },
        { label: "White", value: "white" },
        { label: "Black", value: "black" },
      ],
    },
    numberField(),
  ],
  emptyValues: {
    name: "",
    letter: "",
    color: "#61DAFB",
    textColor: "",
    sortOrder: "0",
  },
  serialize: (item) => ({
    name: asString(item.name),
    letter: asString(item.letter),
    color: asString(item.color),
    textColor: asString(item.textColor),
    sortOrder: asString(item.sortOrder ?? 0),
  }),
  parse: (form) => ({
    name: form.name,
    letter: form.letter,
    color: form.color,
    textColor: form.textColor === "" ? null : form.textColor,
    sortOrder: Number(form.sortOrder || 0),
  }),
}

const skillConfig: EntityConfig = {
  entity: "skills",
  title: "Skills",
  singular: "skill",
  description: "Items in the scrolling skills ticker.",
  columns: [
    { label: "Skill", render: (item) => <span className="font-semibold text-foreground">{asString(item.name)}</span> },
    { label: "Order", render: (item) => <span className="text-sm text-muted-foreground">{asString(item.sortOrder ?? 0)}</span>, className: "w-16" },
  ],
  fields: [
    { name: "name", label: "Name", placeholder: "TypeScript" },
    numberField(),
  ],
  emptyValues: { name: "", sortOrder: "0" },
  serialize: (item) => ({ name: asString(item.name), sortOrder: asString(item.sortOrder ?? 0) }),
  parse: (form) => ({ name: form.name, sortOrder: Number(form.sortOrder || 0) }),
}

const statConfig: EntityConfig = {
  entity: "stats",
  title: "Stats",
  singular: "stat",
  description: "The numbers displayed in the About section.",
  columns: [
    { label: "Value", render: (item) => <span className="text-lg font-bold text-secondary">{asString(item.value)}</span> },
    { label: "Label", render: (item) => <span className="text-sm text-foreground">{asString(item.label)}</span> },
    { label: "Order", render: (item) => <span className="text-sm text-muted-foreground">{asString(item.sortOrder ?? 0)}</span>, className: "w-16" },
  ],
  fields: [
    { name: "value", label: "Value", placeholder: "50+" },
    { name: "label", label: "Label", placeholder: "Projects Completed" },
    numberField(),
  ],
  emptyValues: { value: "", label: "", sortOrder: "0" },
  serialize: (item) => ({ value: asString(item.value), label: asString(item.label), sortOrder: asString(item.sortOrder ?? 0) }),
  parse: (form) => ({ value: form.value, label: form.label, sortOrder: Number(form.sortOrder || 0) }),
}

export const entityConfigs = {
  projects: projectConfig,
  services: serviceConfig,
  tools: toolConfig,
  skills: skillConfig,
  stats: statConfig,
} satisfies Record<EntityName, EntityConfig>
