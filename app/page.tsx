import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MarqueeTicker } from "@/components/marquee-ticker"
import { ServicesSection } from "@/components/services-section"
import { AboutSection } from "@/components/about-section"
import { ToolsSection } from "@/components/tools-section"
import { ProjectsSection } from "@/components/projects-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <MarqueeTicker />
      <ServicesSection />
      <AboutSection />
      <ToolsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
