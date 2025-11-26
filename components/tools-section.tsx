const tools = [
  { name: "React", color: "#61DAFB", letter: "Re" },
  { name: "Next.js", color: "#000000", letter: "Nx", textColor: "white" },
  { name: "TypeScript", color: "#3178C6", letter: "TS", textColor: "white" },
  { name: "Node.js", color: "#339933", letter: "No", textColor: "white" },
  { name: "PostgreSQL", color: "#4169E1", letter: "Pg", textColor: "white" },
  { name: "MongoDB", color: "#47A248", letter: "Mg", textColor: "white" },
  { name: "AWS", color: "#FF9900", letter: "AW" },
  { name: "Docker", color: "#2496ED", letter: "Do", textColor: "white" },
  { name: "Git", color: "#F05032", letter: "Gt", textColor: "white" },
  { name: "Figma", color: "#F24E1E", letter: "Fg", textColor: "white" },
]

export function ToolsSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-6 h-[2px] bg-secondary" />
            <span className="text-sm font-medium text-secondary uppercase tracking-wider">My Favorite Tools</span>
            <div className="w-6 h-[2px] bg-secondary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="text-secondary">Exploring the Tools</span>
            <br />
            <span className="text-foreground">Behind My Code</span>
          </h2>
        </div>

        {/* Tools Grid */}
        <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
          {tools.map((tool) => (
            <div key={tool.name} className="group flex flex-col items-center gap-3">
              <div
                className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300"
                style={{ backgroundColor: tool.color }}
              >
                <span className="font-bold text-lg lg:text-xl" style={{ color: tool.textColor || "#000000" }}>
                  {tool.letter}
                </span>
              </div>
              <span className="text-sm text-muted-foreground font-medium">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
