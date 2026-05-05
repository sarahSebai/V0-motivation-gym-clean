"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const legends = [
  {
    name: "ARNOLD",
    fullName: "ARNOLD SCHWARZENEGGER",
    era: "THE OAK • 7X MR. OLYMPIA",
    quote: "The worst thing I can be is the same as everybody else. I hate that.",
  },
  {
    name: "RONNIE",
    fullName: "RONNIE COLEMAN",
    era: "THE KING • 8X MR. OLYMPIA",
    quote: "Everybody wanna be a bodybuilder but don't nobody wanna lift no heavy ass weight!",
  },
  {
    name: "TOM",
    fullName: "TOM PLATZ",
    era: "THE QUADFATHER • LEGS OF LEGEND",
    quote: "No matter what you want to do in life, the first thing is to believe in yourself.",
  },
]

export function LegendsSection() {
  const [activeLegend, setActiveLegend] = useState(0)

  return (
    <section id="legends" className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Fog overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-primary tracking-[0.3em] text-sm mb-4">ILS ONT TRACÉ LE CHEMIN</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl tracking-tight text-balance">
            APPRENDS DES <span className="text-gradient">LÉGENDES</span>
          </h2>
        </div>

        {/* Legend selector tabs */}
        <div className="flex justify-center gap-4 md:gap-8 mb-12">
          {legends.map((legend, index) => (
            <button
              key={index}
              onClick={() => setActiveLegend(index)}
              className={cn(
                "text-lg md:text-2xl lg:text-3xl tracking-wider transition-all duration-300 pb-2 border-b-2",
                activeLegend === index
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground",
              )}
            >
              {legend.name}
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="text-center max-w-4xl">
            <p className="text-primary text-sm tracking-[0.2em] mb-4">{legends[activeLegend].era}</p>
            <h3 className="text-3xl md:text-5xl lg:text-6xl tracking-tight mb-8 text-foreground">
              {legends[activeLegend].fullName}
            </h3>
            <blockquote className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-[family-name:var(--font-body)] leading-relaxed italic">
              {`"${legends[activeLegend].quote}"`}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
