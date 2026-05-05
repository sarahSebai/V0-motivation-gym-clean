"use client"

import { useState, useEffect } from "react"
import { Diamond, Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border/50 translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Diamond className="w-8 h-8 text-primary" />
            <span className="text-2xl md:text-3xl tracking-wider text-foreground">SHADOWVOIID</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#mindset" className="text-muted-foreground hover:text-primary transition-colors tracking-wide">
              ÉTAT D'ESPRIT
            </a>
            <a href="#legends" className="text-muted-foreground hover:text-primary transition-colors tracking-wide">
              LÉGENDES
            </a>
            <a href="#programs" className="text-muted-foreground hover:text-primary transition-colors tracking-wide">
              PROGRAMMES
            </a>
            <a href="#transform" className="text-muted-foreground hover:text-primary transition-colors tracking-wide">
              TRANSFORMATIONS
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col gap-4">
              <a
                href="#mindset"
                className="text-muted-foreground hover:text-primary transition-colors tracking-wide py-2"
              >
                ÉTAT D'ESPRIT
              </a>
              <a
                href="#legends"
                className="text-muted-foreground hover:text-primary transition-colors tracking-wide py-2"
              >
                LÉGENDES
              </a>
              <a
                href="#programs"
                className="text-muted-foreground hover:text-primary transition-colors tracking-wide py-2"
              >
                PROGRAMMES
              </a>
              <a
                href="#transform"
                className="text-muted-foreground hover:text-primary transition-colors tracking-wide py-2"
              >
                TRANSFORMATIONS
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
