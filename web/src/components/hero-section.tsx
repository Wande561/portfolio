import { ArrowRight, Download, Github, Linkedin, Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { Profile } from "@/lib/api"

export function HeroSection({ profile }: { profile: Profile }) {
  return (
    <section className="relative min-h-screen flex items-center px-4 pt-32 pb-20 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -top-24 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-caramel/25 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-15%] h-[26rem] w-[26rem] rounded-full bg-white/40 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block mb-6">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground bg-cream/70 border border-white/60 px-4 py-2 rounded-full shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                Hello There!
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-foreground mb-6 leading-[1.06]">
              I&apos;m <span className="text-secondary">{profile.name},</span>
              <br />
              <span className="text-foreground">{profile.role}</span>
              <br />
              <span className="text-foreground">{profile.tagline}</span>
            </h1>

            <p className="text-muted-foreground leading-relaxed max-w-md text-base">{profile.heroIntro}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground/85">{profile.bio}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full pl-7 pr-4 py-6 text-base font-semibold gap-2 shadow-float"
              >
                <a href="#projects">
                  View My Portfolio
                  <span className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center ml-1">
                    <Play size={13} fill="currentColor" className="text-secondary-foreground" />
                  </span>
                </a>
              </Button>
              <Button
                asChild
                className="bg-caramel hover:bg-caramel/90 text-espresso rounded-full pl-6 pr-4 py-6 text-base font-semibold gap-2 shadow-float"
              >
                <a href={profile.resumeUrl} download>
                  Download CV
                  <span className="w-8 h-8 rounded-full bg-espresso/15 flex items-center justify-center ml-1">
                    <Download size={15} />
                  </span>
                </a>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
              >
                Hire Me
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-8 sm:gap-12">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3 block font-semibold">
                  Find with me
                </span>
                <div className="flex gap-2">
                  {[
                    { icon: Github, href: "https://github.com" },
                    { icon: Linkedin, href: "https://linkedin.com" },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-cream/70 border border-white/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-secondary/40 transition-all shadow-sm"
                      aria-label={`Social link ${i + 1}`}
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-8 rounded-full bg-caramel/30 blur-3xl" />

              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[24rem] lg:h-[24rem] rounded-full overflow-hidden border-[6px] border-caramel/80 shadow-[0_40px_80px_-40px_rgba(59,36,21,0.55)]">
                <img
                  src={profile.avatarAbout || profile.avatarHero}
                  alt={profile.name}
                  className="w-full h-full object-cover object-[50%_22%]"
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
