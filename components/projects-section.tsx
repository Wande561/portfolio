import { ExternalLink, Github, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Messaging App",
    description:
      "A full-featured e-commerce solution with real-time inventory, payment processing, and admin dashboard.",
    image: "/Chaty - Messaging App.jpeg",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Services App",
    description: "Collaborative project management tool with real-time updates, drag-and-drop, and team features.",
    image: "/Skiz - Profile App UI.jpeg",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Blogs Platform",
    description: "AI-powered application for generating marketing copy, blog posts, and social media content.",
    image: "/Mobile News_ Design Digest_.jpeg",
    tags: ["Next.js", "OpenAI", "Tailwind", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Real Estate Platform",
    description: "Property listing and management platform with advanced search, maps integration, and virtual tours.",
    image: "/Ofspace UX.jpeg",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Maps API"],
    liveUrl: "#",
    githubUrl: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 lg:py-28 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-[2px] bg-secondary" />
              <span className="text-sm font-medium text-secondary uppercase tracking-wider">Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              <span className="text-secondary">My Recent</span> <span className="text-foreground">Projects</span>
            </h2>
          </div>
          <Button
            variant="outline"
            className="rounded-full px-6 py-5 border-foreground/20 hover:bg-primary hover:text-primary-foreground hover:border-primary self-start sm:self-auto gap-2 bg-transparent"
          >
            View All Projects
            <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
              <ArrowRight size={14} className="text-secondary-foreground" />
            </span>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-secondary/30 hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/90 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:scale-110 transition-transform"
                    aria-label="Live demo"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-card flex items-center justify-center text-foreground hover:scale-110 transition-transform"
                    aria-label="View code"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-secondary/10 text-foreground hover:bg-secondary/20 text-xs rounded-full"
                    >
                      {tag}
                    </Badge>
                  ))}
                  {project.tags.length > 2 && (
                    <Badge className="bg-muted text-muted-foreground text-xs rounded-full">
                      +{project.tags.length - 2}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
