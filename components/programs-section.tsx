import { Dumbbell, Video, Zap, Check } from "lucide-react"

const programs = [
  {
    title: "FORMULE START",
    subtitle: "POUR DÉBUTER",
    description: "Idéale pour débuter avec un accompagnement personnalisé",
    icon: Zap,
    features: [
      "3 séances de coaching individuel",
      "Accès à la salle 3 fois par semaine",
      "Séance offerte de bilan et d'objectifs",
      "Analyse du poids, de la taille et du mode de vie",
      "Définition des objectifs (prise de masse, perte de poids, recomposition)",
      "Programme d'entraînement 100% personnalisé",
      "Suivi plan alimentaire personnalisé",
      "Accompagnement aux courses",
      "Séances de 1h à 1h30, entièrement dédiées à toi",
      "Exercices adaptés à ta morphologie et à ton niveau",
      "Accès au groupe privé motivation & conseils",
    ],
    price: "180€",
    popular: false,
  },
  {
    title: "FORMULE TRANSFORMATION",
    subtitle: "CHANGEMENT DURABLE",
    description: "Pour un réel changement physique et durable",
    icon: Dumbbell,
    features: [
      "4 séances de coaching individuel",
      "Accès à la salle inclus",
      "Suivi alimentaire quotidien et ajusté en continu",
      "Suivi plan alimentaire personnalisé",
      "Accompagnement aux courses",
      "Programme d'entraînement personnalisé",
      "Séances de 1h à 1h30, accompagnement exclusif",
      "Ajustements réguliers selon ta progression",
      "Accès au groupe privé motivation & conseils",
      "Cadre structuré et suivi renforcé pour maximiser les résultats",
    ],
    price: "280€",
    popular: true,
  },
  {
    title: "FORMULE ONLINE COACHING",
    subtitle: "À DISTANCE",
    description: "Coaching à distance, suivi sérieux",
    icon: Video,
    features: [
      "Programme d'entraînement personnalisé",
      "Suivi plan alimentaire personnalisé",
      "Coaching en visioconférence",
      "Vidéos explicatives des exercices",
      "Corrections techniques via vidéos",
      "Adaptation du programme selon l'évolution",
      "Suivi, motivation et échanges à distance",
    ],
    price: "150€",
    popular: false,
  },
]

export function ProgramsSection() {
  return (
    <section id="programs" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] text-sm mb-4">CHOISIS TON CHEMIN</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl tracking-tight mb-6 text-balance">
            TA <span className="text-gradient">TRANSFORMATION</span> COMMENCE ICI
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-[family-name:var(--font-body)]">
            {"Don't matter where you at right now. What matters is where you goin'."}
          </p>
        </div>

        {/* Programs grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`relative bg-card border ${program.popular ? "border-primary" : "border-border/50"} p-6 md:p-8 flex flex-col h-full group hover:border-primary/50 transition-all duration-300`}
            >
              {/* Popular badge */}
              {program.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 text-sm tracking-wider">
                  LE PLUS POPULAIRE
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <program.icon className="w-10 h-10 text-primary mb-4" />
                <p className="text-primary text-sm tracking-[0.2em] mb-1">{program.subtitle}</p>
                <h3 className="text-2xl md:text-3xl tracking-wide text-foreground">{program.title}</h3>
              </div>

              {/* Description */}
              <p className="text-muted-foreground font-[family-name:var(--font-body)] mb-6">{program.description}</p>

              {/* Price - moved up for better visibility */}
              <div className="mb-6">
                <p className="text-4xl md:text-5xl text-foreground font-bold">{program.price}</p>
              </div>

              {/* Features - updated with check icons */}
              <ul className="space-y-3 flex-grow">
                {program.features.map((feature, fIndex) => (
                  <li
                    key={fIndex}
                    className="flex items-start gap-3 text-sm text-muted-foreground font-[family-name:var(--font-body)]"
                  >
                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
