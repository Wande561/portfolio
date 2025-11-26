import { Github, Linkedin, Twitter, Play, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center px-4 pt-28 pb-12 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-block mb-6">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground bg-secondary/20 border border-secondary/30 px-4 py-2 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                Hello There!
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-foreground mb-6 leading-[1.1]">
              I&apos;m <span className="text-secondary">Mawande Hlangu,</span>
              <br />
              <span className="text-foreground">Full Stack Developer</span>
              <br />
              <span className="text-foreground">Based in South Africa.</span>
            </h1>

            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md text-base">
              I&apos;m an experienced Full Stack Developer with 5+ years in the field, collaborating with various companies
              and startups to build scalable web applications.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button
                asChild
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full pl-6 pr-4 py-6 text-base font-semibold gap-2"
              >
                <a href="#projects">
                  View My Portfolio
                  <span className="w-8 h-8 rounded-full bg-foreground/20 flex items-center justify-center ml-1">
                    <Play size={14} fill="currentColor" />
                  </span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full px-8 py-6 text-base font-semibold border-foreground/20 hover:bg-foreground hover:text-background bg-transparent"
              >
                <a href="#contact">Hire Me</a>
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
              {/* Social Icons */}
              <div>
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-3 block font-medium">
                  Find with me
                </span>
                <div className="flex gap-2">
                  {[
                    { icon: Github, href: "https://github.com" },
                    { icon: Twitter, href: "https://twitter.com" },
                    { icon: Linkedin, href: "https://linkedin.com" },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
                      aria-label={`Social link ${i + 1}`}
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Skill Icons */}
              <div>
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-3 block font-medium">
                  Best skill on
                </span>
                <div className="flex gap-2">
                  <div className="w-11 h-11 rounded-full bg-[#3178c6] flex items-center justify-center">
                    <span className="text-white font-bold text-xs">TS</span>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-[#f7df1e] flex items-center justify-center">
                    <span className="text-black font-bold text-xs">IC</span>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-[#61dafb] flex items-center justify-center">
                    <span className="text-black font-bold text-xs">Re</span>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-foreground flex items-center justify-center">
                    <span className="text-background font-bold text-xs">Nx</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              {/* Curved green background shape */}
              <div className="absolute -right-8 -top-8 w-[320px] h-[400px] sm:w-[380px] sm:h-[480px] lg:w-[420px] lg:h-[520px]">
                <svg viewBox="0 0 420 520" fill="none" className="w-full h-full">
                  <path
                    d="M380 0C400 0 420 20 420 50V470C420 500 390 520 360 520H100C60 520 20 490 10 450C0 410 20 350 60 320C100 290 120 240 100 200C80 160 40 140 20 100C0 60 20 20 60 10C100 0 140 0 180 0H380Z"
                    fill="currentColor"
                    className="text-primary"
                  />
                </svg>
              </div>

              {/* Main circular image */}
              <div className="relative z-10 w-64 h-72 sm:w-72 sm:h-80 lg:w-80 lg:h-[22rem]">
                <div className="w-full h-full rounded-b-full rounded-t-[40%] overflow-hidden bg-muted">
                  <img
                    src="/Wande.jpeg"
                    alt="Mawande Hlangu"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="absolute top-20 -right-4 lg:right-0 z-20 animate-float">
                <div className="bg-card shadow-lg rounded-lg px-4 py-2 border border-border">
                  <span className="text-sm font-semibold text-foreground">Full Stack Dev</span>
                </div>
              </div>

              <div className="absolute bottom-24 -left-4 lg:-left-8 z-20 animate-float-delayed">
                <div className="bg-secondary shadow-lg rounded-lg px-4 py-2">
                  <span className="text-sm font-semibold text-secondary-foreground">React Expert</span>
                </div>
              </div>

              <div className="absolute top-8 right-0 lg:-right-4 z-20">
                <div className="relative w-20 h-20 lg:w-24 lg:h-24">
                  <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                    <defs>
                      <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                    </defs>
                    <text
                      fill="currentColor"
                      className="text-foreground text-[11px] font-semibold uppercase tracking-[0.3em]"
                    >
                      <textPath xlinkHref="#circlePath">• HIRE ME • HIRE ME • HIRE ME</textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-foreground flex items-center justify-center">
                      <ArrowRight size={18} className="text-background -rotate-45" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
