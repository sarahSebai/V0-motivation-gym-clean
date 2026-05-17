"use client"

import { useState, useRef } from "react"
import { Send } from "lucide-react"
import emailjs from "@emailjs/browser"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!formRef.current) return

    emailjs
      .sendForm(
        "service_ngser6f",
        "template_d86az6o",
        formRef.current,
        "B3Idh0AdEs9aUYKJm"
      )
      .then((res) => {
        console.log("SUCCESS:", res.status, res.text)
        setSubmitted(true)
        formRef.current?.reset()
      })
      .catch((error) => {
        console.log("EMAIL ERROR:", error)
      })
  }

  if (submitted) {
    return (
      <section id="contact" className="py-20 md:py-32 bg-secondary/30 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send className="w-10 h-10 text-primary" />
            </div>

            <h2 className="text-3xl md:text-4xl tracking-tight mb-4">
              MESSAGE ENVOYÉ
            </h2>

            <p className="text-muted-foreground text-lg">
              Merci pour ton message ! Je te recontacte très vite.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary/30 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-primary tracking-[0.3em] text-sm mb-4">
            PRÊT(E) À COMMENCER ?
          </p>

          <h2 className="text-4xl md:text-6xl tracking-tight mb-6 text-balance">
            CONTACTE-<span className="text-gradient">MOI</span>
          </h2>

          <p className="text-muted-foreground text-lg">
            Remplis le formulaire et je te recontacte sous 24h.
          </p>
        </div>

        {/* FORM */}
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">

          {/* NAME */}
          <div>
            <label className="block text-sm tracking-wider mb-2">
              PRÉNOM
            </label>

            <input
              type="text"
              name="name"
              required
              className="w-full bg-background border border-border/50 px-4 py-3 text-foreground"
              placeholder="Ton prénom"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm tracking-wider mb-2">
              EMAIL
            </label>

            <input
              type="email"
              name="email"
              required
              className="w-full bg-background border border-border/50 px-4 py-3 text-foreground"
              placeholder="ton@email.com"
            />
          </div>

          {/* MESSAGE */}
          <div>
            <label className="block text-sm tracking-wider mb-2">
              MESSAGE
            </label>

            <textarea
              name="message"
              required
              rows={5}
              className="w-full bg-background border border-border/50 px-4 py-3 text-foreground resize-none"
              placeholder="Parle-moi de toi..."
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-4 text-lg tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-3"
          >
            ENVOYER
            <Send className="w-5 h-5" />
          </button>

        </form>

      </div>
    </section>
  )
}
