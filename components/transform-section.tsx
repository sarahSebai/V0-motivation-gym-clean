"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "SARAH M.",
    location: "PARIS",
    quote:
      "J'ai perdu 15 kilos en 6 mois et surtout j'ai repris confiance en moi. Le suivi est top, les conseils sont adaptés à ma vie de maman. Je recommande à 100% !",
    rating: 5,
  },
  {
    name: "LAURA T.",
    location: "LYON",
    quote:
      "Après des années à essayer des régimes sans résultats, j'ai enfin trouvé un accompagnement qui marche. Le plan alimentaire est facile à suivre et les séances sont motivantes.",
    rating: 5,
  },
  {
    name: "AMIRA K.",
    location: "MARSEILLE",
    quote:
      "Je n'aurais jamais pensé aimer autant le sport. L'accompagnement est bienveillant, on se sent vraiment soutenue. J'ai transformé mon corps mais surtout mon mindset.",
    rating: 5,
  },
  {
    name: "JULIE D.",
    location: "BORDEAUX",
    quote:
      "Le coaching en ligne est parfait pour mon emploi du temps chargé. Les vidéos sont claires, le suivi est régulier. J'ai atteint mes objectifs en 4 mois !",
    rating: 5,
  },
  {
    name: "FATIMA B.",
    location: "LILLE",
    quote:
      "Meilleur investissement que j'ai fait pour ma santé. Le suivi alimentaire m'a appris à manger correctement sans me priver. Merci pour cette transformation !",
    rating: 5,
  },
]

export function TransformSection() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="transform" className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] text-sm mb-4">ELLES ONT FRANCHI LE PAS</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl tracking-tight text-balance">
            LEURS <span className="text-gradient">AVIS</span>
          </h2>
        </div>

        {/* Testimonials grid for desktop */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border/50 p-6 md:p-8 hover:border-primary/50 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-primary/30 mb-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-foreground font-[family-name:var(--font-body)] leading-relaxed mb-6">
                {`"${testimonial.quote}"`}
              </blockquote>
              <div>
                <p className="text-lg tracking-wide text-foreground">{testimonial.name}</p>
                <p className="text-muted-foreground text-sm tracking-wider">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile slider */}
        <div className="md:hidden">
          <div className="bg-card border border-border/50 p-6">
            <Quote className="w-10 h-10 text-primary/30 mb-4" />
            <div className="flex gap-1 mb-4">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <blockquote className="text-foreground font-[family-name:var(--font-body)] leading-relaxed mb-6">
              {`"${testimonials[current].quote}"`}
            </blockquote>
            <div className="mb-6">
              <p className="text-lg tracking-wide text-foreground">{testimonials[current].name}</p>
              <p className="text-muted-foreground text-sm tracking-wider">{testimonials[current].location}</p>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4 justify-center">
              <button
                onClick={prev}
                className="w-12 h-12 border border-muted-foreground/30 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="Précédent"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <span className="text-muted-foreground tracking-wider">
                {String(current + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </span>
              <button
                onClick={next}
                className="w-12 h-12 border border-muted-foreground/30 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="Suivant"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Additional testimonials row */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 lg:gap-8 mt-8">
          {testimonials.slice(3).map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border/50 p-6 md:p-8 hover:border-primary/50 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-primary/30 mb-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-foreground font-[family-name:var(--font-body)] leading-relaxed mb-6">
                {`"${testimonial.quote}"`}
              </blockquote>
              <div>
                <p className="text-lg tracking-wide text-foreground">{testimonial.name}</p>
                <p className="text-muted-foreground text-sm tracking-wider">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
