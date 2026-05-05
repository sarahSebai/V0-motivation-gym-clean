"use client"

<<<<<<< HEAD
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
=======
import { useState } from "react"
import { Send } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    email: "",
    objectif: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData)
    setSubmitted(true)
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
  }

  if (submitted) {
    return (
      <section id="contact" className="py-20 md:py-32 bg-secondary/30 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send className="w-10 h-10 text-primary" />
            </div>
<<<<<<< HEAD

            <h2 className="text-3xl md:text-4xl tracking-tight mb-4">
              MESSAGE ENVOYÉ
            </h2>

            <p className="text-muted-foreground text-lg">
=======
            <h2 className="text-3xl md:text-4xl tracking-tight mb-4">MESSAGE ENVOYÉ</h2>
            <p className="text-muted-foreground font-[family-name:var(--font-body)] text-lg">
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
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
<<<<<<< HEAD

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-primary tracking-[0.3em] text-sm mb-4">
            PRÊT(E) À COMMENCER ?
          </p>

          <h2 className="text-4xl md:text-6xl tracking-tight mb-6 text-balance">
            CONTACTE-<span className="text-gradient">MOI</span>
          </h2>

          <p className="text-muted-foreground text-lg">
=======
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-primary tracking-[0.3em] text-sm mb-4">PRÊT(E) À COMMENCER ?</p>
          <h2 className="text-4xl md:text-6xl tracking-tight mb-6 text-balance">
            CONTACTE-<span className="text-gradient">MOI</span>
          </h2>
          <p className="text-muted-foreground text-lg font-[family-name:var(--font-body)]">
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
            Remplis le formulaire et je te recontacte sous 24h.
          </p>
        </div>

<<<<<<< HEAD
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
=======
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Prénom */}
            <div>
              <label htmlFor="prenom" className="block text-sm tracking-wider text-foreground mb-2">
                PRÉNOM
              </label>
              <input
                type="text"
                id="prenom"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                required
                className="w-full bg-background border border-border/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors font-[family-name:var(--font-body)]"
                placeholder="Ton prénom"
              />
            </div>

            {/* Nom */}
            <div>
              <label htmlFor="nom" className="block text-sm tracking-wider text-foreground mb-2">
                NOM
              </label>
              <input
                type="text"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                required
                className="w-full bg-background border border-border/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors font-[family-name:var(--font-body)]"
                placeholder="Ton nom"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm tracking-wider text-foreground mb-2">
              EMAIL
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-background border border-border/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors font-[family-name:var(--font-body)]"
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
              placeholder="ton@email.com"
            />
          </div>

<<<<<<< HEAD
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
=======
          {/* Objectif - Dropdown */}
          <div>
            <label htmlFor="objectif" className="block text-sm tracking-wider text-foreground mb-2">
              TON OBJECTIF
            </label>
            <select
              id="objectif"
              name="objectif"
              value={formData.objectif}
              onChange={handleChange}
              required
              className="w-full bg-background border border-border/50 px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors font-[family-name:var(--font-body)] appearance-none cursor-pointer"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 12px center",
                backgroundSize: "20px",
              }}
            >
              <option value="" disabled>
                Sélectionne ton objectif
              </option>
              <option value="perte-de-poids">Perte de poids</option>
              <option value="prise-de-masse">Prise de masse</option>
              <option value="maintien">Maintien</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm tracking-wider text-foreground mb-2">
              MESSAGE
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full bg-background border border-border/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-none font-[family-name:var(--font-body)]"
              placeholder="Parle-moi de toi, de tes objectifs, de ta situation actuelle..."
            />
          </div>

          {/* Submit button */}
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-4 text-lg tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-3"
          >
            ENVOYER
            <Send className="w-5 h-5" />
          </button>
<<<<<<< HEAD

        </form>

      </div>
    </section>
  )
}
=======
        </form>
      </div>
    </section>
  )
}
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
