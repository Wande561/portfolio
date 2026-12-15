import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { section: "", label: "Home", active: true },
  { section: "services", label: "Services" },
  { section: "projects", label: "Projects" },
]

export function Navigation({ page = "home" }: { page?: "home" | "caseStudy" }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const sectionHref = (section: string) => {
    if (page === "caseStudy") return section ? `/#${section}` : "/"
    return section ? `#${section}` : "#"
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[94%] max-w-6xl">
      <div
        className={cn(
          "flex h-16 items-center justify-between px-4 sm:px-6 rounded-full border transition-all duration-300 backdrop-blur-md",
          scrolled
            ? "bg-cream/90 border-white/60 shadow-[0_18px_40px_-28px_rgba(59,36,21,0.55)]"
            : "bg-cream/65 border-white/40 shadow-[0_10px_30px_-24px_rgba(59,36,21,0.4)]",
        )}
      >
        <a href={sectionHref("")} className="text-xl font-bold text-foreground flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">M</span>
          </div>
          <span className="hidden sm:inline">Mawande.</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.section || link.label}
              href={sectionHref(link.section)}
              className={cn(
                "text-sm font-medium px-4 py-2.5 rounded-full transition-all",
                link.active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/50",
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            asChild
            size="sm"
            className="rounded-full px-6 h-9 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <a href={page === "caseStudy" ? "/#contact" : "#contact"}>Contact Me</a>
          </Button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden mt-2 py-4 px-4 rounded-3xl border border-white/60 bg-cream/95 shadow-soft backdrop-blur-md">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.section || link.label}
                href={sectionHref(link.section)}
                className={cn(
                  "text-sm font-medium px-4 py-3 rounded-2xl transition-colors",
                  link.active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button asChild size="sm" className="rounded-full mt-2 bg-primary text-primary-foreground">
              <a href={page === "caseStudy" ? "/#contact" : "#contact"} onClick={() => setIsOpen(false)}>
                Contact Me
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
