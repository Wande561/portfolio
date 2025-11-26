import { Sparkles } from "lucide-react"

const skills = [
  "Full Stack Development",
  "React & Next.js",
  "Node.js & Express",
  "TypeScript",
  "Database Design",
  "API Development",
  "Cloud Services",
  "UI/UX Implementation",
]

export function MarqueeTicker() {
  return (
    <div className="bg-primary py-4 overflow-hidden">
      <div className="animate-marquee flex whitespace-nowrap">
        {[...skills, ...skills].map((skill, i) => (
          <div key={i} className="flex items-center mx-6">
            <Sparkles size={20} className="text-secondary mr-3" />
            <span className="text-primary-foreground font-semibold text-lg">{skill}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
