import { ArrowRight, Cloud, Code2, Database, Globe, Palette, Smartphone, type LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { Service } from "@/lib/api"

const icons: Record<string, LucideIcon> = {
  Code2,
  Database,
  Globe,
  Smartphone,
  Cloud,
  Palette,
}

const accents: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/15 text-secondary",
  "chart-3": "bg-chart-3/15 text-chart-3",
  "chart-4": "bg-chart-4/15 text-chart-4",
  "chart-5": "bg-chart-5/15 text-chart-5",
}

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="services" className="py-24 px-4 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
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
            className="rounded-full px-6 py-5 border-primary/20 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary self-start sm:self-auto gap-2 bg-cream/40"
          >
            View All Services
            <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
              <ArrowRight size={14} className="text-secondary-foreground" />
            </span>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = icons[service.icon] ?? Code2
            const accent = accents[service.accent] ?? accents.primary
            return (
              <div
                key={service.id}
                className="group bg-cream/70 backdrop-blur-sm rounded-3xl p-7 border border-white/60 shadow-[0_24px_50px_-42px_rgba(59,36,21,0.55)] hover:border-secondary/30 hover:shadow-float hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl ${accent} flex items-center justify-center mb-6`}>
                  <Icon size={26} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 tracking-tight">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-secondary/80 transition-colors"
                >
                  Learn more
                  <Sparkles size={14} />
                </a>
              </div>
            )
          })}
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
