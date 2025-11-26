import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const floatingSkills = [
  { name: "React.js", position: "top-8 -left-4 lg:left-0" },
  { name: "Node.js", position: "top-24 -left-8 lg:-left-4" },
  { name: "TypeScript", position: "top-40 -left-4 lg:left-2" },
  { name: "Next.js", position: "bottom-32 -left-6 lg:left-0" },
  { name: "PostgreSQL", position: "bottom-16 -left-2 lg:left-4" },
  { name: "AWS", position: "top-12 -right-4 lg:right-0" },
  { name: "MongoDB", position: "top-32 -right-8 lg:-right-4" },
  { name: "Docker", position: "bottom-24 -right-4 lg:right-2" },
]

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "30+", label: "Happy Clients" },
  { value: "5+", label: "Years of Experience" },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-primary overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Main circular image */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-secondary">
                <img src="/Mawande.jpeg" alt="Mawande Hlangu" className="w-full h-full object-cover" />
              </div>

              {/* Floating skill tags */}
              {floatingSkills.map((skill, i) => (
                <div
                  key={skill.name}
                  className={`absolute ${skill.position} z-10 ${i % 2 === 0 ? "animate-float" : "animate-float-delayed"}`}
                >
                  <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap">
                    {skill.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-[2px] bg-secondary" />
              <span className="text-sm font-medium text-secondary uppercase tracking-wider">About Me</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Who is <span className="text-secondary">Mawande Hlangu</span>?
            </h2>

            <p className="text-primary-foreground/80 leading-relaxed mb-8 text-base lg:text-lg">
              I&apos;m a passionate full-stack developer with expertise in building scalable web applications. I specialize
              in React, Next.js, Node.js, and cloud technologies. My goal is to create elegant solutions that solve
              real-world problems and deliver exceptional user experiences.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl lg:text-5xl font-bold text-secondary">{stat.value}</div>
                  <div className="text-primary-foreground/70 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA and Signature */}
            <div className="flex flex-wrap items-center gap-6">
              <Button
                asChild
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full pl-6 pr-4 py-6 text-base font-semibold gap-2"
              >
                <a href="/cv.pdf" download>
                  Download CV
                  <span className="w-8 h-8 rounded-full bg-foreground/20 flex items-center justify-center ml-1">
                    <ArrowRight size={16} />
                  </span>
                </a>
              </Button>

              {/* Signature */}
              <div className="font-serif text-2xl lg:text-3xl text-primary-foreground/60 italic">Mawande Hlangu</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
