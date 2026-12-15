import { Github, Linkedin, Mail } from "lucide-react"

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: "mailto:sbusisiwemawande@gmail.com", label: "Email" },
]

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="py-14 px-4 bg-primary border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <a href="#" className="text-xl font-bold text-primary-foreground flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-caramel flex items-center justify-center">
              <span className="text-espresso text-sm font-bold">M</span>
            </div>
            <span>Mawande.</span>
          </a>

          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-primary-foreground/70 hover:text-caramel transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-caramel hover:text-espresso transition-all"
                aria-label={link.label}
              >
                <link.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="h-px bg-primary-foreground/15 mb-8" />

        <div className="text-center">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Mawande Hlangu. All rights reserved. Built with passion.
          </p>
        </div>
      </div>
    </footer>
  )
}
