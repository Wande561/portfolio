import { Sparkles } from "lucide-react"

import type { Skill } from "@/lib/api"

export function MarqueeTicker({ skills }: { skills: Skill[] }) {
  const items = [...skills, ...skills]

  return (
    <div className="bg-primary py-5 overflow-hidden border-y border-white/10">
      <div className="animate-marquee flex whitespace-nowrap">
        {items.map((skill, i) => (
          <div key={`${skill.id}-${i}`} className="flex items-center mx-6">
            <Sparkles size={18} className="text-caramel mr-3" />
            <span className="text-primary-foreground/95 font-semibold text-lg tracking-tight">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
