import { useEffect } from "react"
import { Loader2, RefreshCw } from "lucide-react"
import { useLocation } from "react-router-dom"

import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { MarqueeTicker } from "@/components/marquee-ticker"
import { Navigation } from "@/components/navigation"
import { ProjectsSection } from "@/components/projects-section"
import { ServicesSection } from "@/components/services-section"
import { ToolsSection } from "@/components/tools-section"
import { useContent } from "@/hooks/use-content"

export function PublicSite() {
  const { content, error, loading, retry } = useContent()
  const location = useLocation()

  useEffect(() => {
    if (loading || !content || !location.hash) return
    const sectionId = decodeURIComponent(location.hash.slice(1))
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [content, loading, location.hash])

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background px-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
          <span className="text-lg font-bold text-primary-foreground">M</span>
        </div>
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-sm font-medium">Loading portfolio…</span>
        </div>
      </div>
    )
  }

  if (error || !content) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background px-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
          <span className="text-lg font-bold text-primary-foreground">M</span>
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold text-foreground">The portfolio could not load</h1>
          <p className="max-w-md text-sm text-muted-foreground">{error ?? "Unknown error."}</p>
        </div>
        <button
          type="button"
          onClick={() => void retry()}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      </div>
    )
  }

  return (
    <main className="app-frame">
      <Navigation />
      <HeroSection profile={content.profile} />
      <MarqueeTicker skills={content.skills} />
      <ServicesSection services={content.services} />
      <ToolsSection tools={content.tools} />
      <ProjectsSection projects={content.projects} />
      <ContactSection profile={content.profile} />
      <Footer />
    </main>
  )
}
