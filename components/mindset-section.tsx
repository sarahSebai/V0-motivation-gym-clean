import { Brain, Flame, Target, Zap } from "lucide-react"

const mindsetPrinciples = [
  {
    icon: Brain,
    title: "MENTAL WARFARE",
    description: "Your body won't go where your mind doesn't push it. Train your mind first, the gains will follow.",
  },
  {
    icon: Flame,
    title: "BURN THE EXCUSES",
    description: "Every excuse is a lie you tell yourself. Champions don't make excuses, they make progress.",
  },
  {
    icon: Target,
    title: "LOCK IN",
    description: "Focus ain't optional. When you step in the gym, the world outside don't exist no more.",
  },
  {
    icon: Zap,
    title: "OUTWORK EVERYONE",
    description: "While they sleep, you grind. While they party, you train. That's the difference.",
  },
]

export function MindsetSection() {
  return (
    <section id="mindset" className="py-20 md:py-32 relative">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage: `url('/subtle-dark-geometric-pattern.jpg')`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header - translated to French */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] text-sm mb-4">C'EST PAS QUE DU SPORT</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl tracking-tight mb-6 text-balance">
            {"C'EST UN"} <span className="text-gradient">ÉTAT D'ESPRIT</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-[family-name:var(--font-body)]">
            Every winner is just a loser who tried one more time. This ain't about sports. This is about becoming who
            you were meant to be.
          </p>
        </div>

        {/* Principles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mindsetPrinciples.map((principle, index) => (
            <div
              key={index}
              className="group bg-card border border-border/50 p-6 md:p-8 hover:border-primary/50 transition-all duration-300 hover:bg-card/80"
            >
              <principle.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl md:text-2xl mb-3 tracking-wide text-foreground">{principle.title}</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-body)] text-sm md:text-base leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        {/* Big quote */}
        <div className="mt-20 text-center">
          <blockquote className="text-2xl md:text-4xl lg:text-5xl text-foreground/90 tracking-wide leading-tight max-w-4xl mx-auto">
            {'"THE IRON WILL HUMBLE YOU. IT WILL TEACH YOU. IT WILL CHANGE YOUR WHOLE DAMN LIFE."'}
          </blockquote>
        </div>
      </div>
    </section>
  )
}
