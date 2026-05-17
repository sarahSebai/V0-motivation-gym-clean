"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">

      {/* Background image */}
      <div
        className="absolute inset-0 z-0 opacity-80"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/image.png')`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">

        <p className="text-yellow-500 tracking-[0.4em] text-xs md:text-sm mb-6">
          DISCIPLINE IS FREEDOM
        </p>

        <h1 className="text-5xl md:text-8xl font-bold text-white mb-6">
          ONE MORE REP
        </h1>

        <p className="text-gray-300 text-base md:text-xl max-w-2xl mx-auto mb-10">
          To get something you never had, you have to do something you never did.
        </p>

        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-md">
            START DISCIPLINE
          </button>

          <button className="px-6 py-3 border border-gray-600 text-white rounded-md">
            WATCH JOURNEY
          </button>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gray-400" />
      </div>

    </section>
  )
}