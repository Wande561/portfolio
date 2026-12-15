import { BrandIcon, hasBrandIcon } from "@/components/brand-icon"
import type { Tool } from "@/lib/api"

export function ToolsSection({ tools }: { tools: Tool[] }) {
  return (
    <section className="relative z-[81] py-24 px-4 bg-mocha text-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-[2px] bg-caramel" />
            <span className="text-sm font-semibold text-caramel uppercase tracking-[0.18em]">My Favorite Tools</span>
            <div className="w-6 h-[2px] bg-caramel" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="text-caramel">Exploring the Tools</span>
            <br />
            <span className="text-cream">Behind My Code</span>
          </h2>
        </div>

        <div className="rounded-[2rem] border border-white/60 bg-cream/55 p-8 sm:p-10 shadow-[0_24px_60px_-50px_rgba(59,36,21,0.5)]">
          <div className="grid grid-cols-4 justify-items-center gap-x-4 gap-y-8 sm:grid-cols-6 sm:gap-x-6 lg:grid-cols-9">
            {tools.map((tool) => (
              <div key={tool.id} className="group flex w-[4.75rem] flex-col items-center gap-3 sm:w-20">
                <div
                  className="flex h-[4.75rem] w-[4.75rem] items-center justify-center rounded-[1.4rem] border shadow-[0_16px_30px_-24px_rgba(59,36,21,0.55)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-float sm:h-20 sm:w-20"
                  style={{ backgroundColor: `${tool.color}12`, borderColor: `${tool.color}26` }}
                >
                  {hasBrandIcon(tool.name) ? (
                    <BrandIcon
                      name={tool.name}
                      color={tool.color}
                      className="h-8 transition-transform duration-300 group-hover:scale-110 sm:h-9"
                    />
                  ) : (
                    <span className="text-lg font-bold lg:text-xl" style={{ color: tool.textColor ?? tool.color }}>
                      {tool.letter}
                    </span>
                  )}
                </div>
                <span className="text-center text-sm font-medium text-muted-foreground">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
