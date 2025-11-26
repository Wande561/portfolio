import { Code2, Smartphone, Globe, Database, Cloud, Palette, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces using React, Next.js, and modern CSS frameworks.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Creating robust server-side applications with Node.js, Express, and database management systems.",
    color: "bg-secondary/20 text-secondary-foreground",
  },
  {
    icon: Globe,
    title: "Full Stack Solutions",
    description: "End-to-end web application development from concept to deployment with scalable architecture.",
    color: "bg-chart-3/20 text-chart-3",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Responsive web applications optimized for all devices with progressive web app capabilities.",
    color: "bg-chart-4/20 text-chart-4",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Deployment and management on AWS, Vercel, and other cloud platforms with CI/CD pipelines.",
    color: "bg-chart-5/20 text-chart-5",
  },
  {
    icon: Palette,
    title: "UI/UX Implementation",
    description: "Translating design mockups into pixel-perfect, accessible, and performant web interfaces.",
    color: "bg-primary/10 text-primary",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-[2px] bg-secondary" />
              <span className="text-sm font-medium text-secondary uppercase tracking-wider">Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              <span className="text-secondary">Services</span> <span className="text-foreground">I Provide</span>
            </h2>
          </div>
          <Button
            variant="outline"
            className="rounded-full px-6 py-5 border-foreground/20 hover:bg-primary hover:text-primary-foreground hover:border-primary self-start sm:self-auto gap-2 bg-transparent"
          >
            View All Services
            <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
              <ArrowRight size={14} className="text-secondary-foreground" />
            </span>
          </Button>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-secondary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-5`}>
                <service.icon size={26} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-secondary/80 transition-colors"
              >
                Learn more
                <Sparkles size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Sparkles({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 3L13.5 8.5L19 10L13.5 11.5L12 17L10.5 11.5L5 10L10.5 8.5L12 3Z" fill="currentColor" />
      <path d="M19 15L19.75 17.25L22 18L19.75 18.75L19 21L18.25 18.75L16 18L18.25 17.25L19 15Z" fill="currentColor" />
    </svg>
  )
}
