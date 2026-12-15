import { useState } from "react"

import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { VideoModal } from "@/components/video-modal"
import type { Project } from "@/lib/api"

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [activeVideo, setActiveVideo] = useState<Project | null>(null)

  return (
    <section id="projects" className="bg-[#e8dac7]/45 px-4 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="h-[2px] w-6 bg-secondary" />
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">Selected work</span>
            </div>
            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              <span className="text-secondary">Projects</span> <span className="text-foreground">with a closer look</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-right">
            Explore selected builds and try their live demos.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const liveUrl = project.liveUrl && project.liveUrl !== "#" ? project.liveUrl : null

            return (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-cream/90 shadow-[0_26px_55px_-48px_rgba(59,36,21,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-float"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} project preview`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  {project.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveVideo(project)}
                      className="absolute right-4 top-4 rounded-full border border-white/70 bg-cream/95 px-3 py-1.5 text-xs font-semibold text-espresso shadow-sm transition-transform hover:scale-105"
                    >
                      Watch walkthrough
                    </button>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h3 className={`text-xl font-bold text-foreground transition-colors group-hover:text-secondary ${project.title === "ATLASVELD" ? "font-michroma text-lg tracking-[0.08em] sm:text-xl" : ""}`}>
                      {project.title}
                    </h3>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary" aria-hidden="true" />
                  </div>
                  <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-full border-0 bg-secondary/10 px-3 py-1 text-xs font-medium text-foreground hover:bg-secondary/15"
                      >
                        {tag}
                      </Badge>
                    ))}
                    {project.tags.length > 3 && (
                      <Badge className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                        +{project.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="mt-auto border-t border-border/70 pt-5">
                    {liveUrl ? (
                      <Button asChild className="h-10 w-full rounded-xl bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
                        <a href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo`}>
                          <ExternalLink className="h-4 w-4" />
                          Live demo
                        </a>
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        disabled
                        className="h-10 w-full rounded-xl bg-primary font-semibold text-primary-foreground"
                        title="Add a live URL in the project settings to enable this button."
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live demo
                      </Button>
                    )}

                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-cream/70 hover:text-secondary">
            Have a project in mind?
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <VideoModal
        open={Boolean(activeVideo)}
        title={activeVideo?.title ?? ""}
        url={activeVideo?.videoUrl ?? ""}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  )
}
