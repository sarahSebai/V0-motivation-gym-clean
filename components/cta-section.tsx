import { Diamond } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/dark-gym-weights-heavy-dumbbells-fog-smoke-dramati.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Diamond className="w-16 h-16 text-primary mx-auto mb-8" />

        <h2 className="text-4xl md:text-6xl lg:text-7xl tracking-tight mb-6 text-balance">
          ARRÊTE D'<span className="text-gradient">ATTENDRE</span>.
          <br />
          COMMENCE À <span className="text-gradient">DEVENIR</span>.
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground font-[family-name:var(--font-body)] max-w-2xl mx-auto mb-10">
          Every day you put it off is another day you stay the same. The best time to start was yesterday. The second
          best time is right now.
        </p>

        <p className="mt-8 text-sm text-muted-foreground tracking-wider">
          SANS ENGAGEMENT • ANNULATION À TOUT MOMENT • RÉSULTATS GARANTIS
        </p>
      </div>
    </section>
  )
}
