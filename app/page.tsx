import { HeroSection } from "@/components/hero-section"
import { LegendsSection } from "@/components/legends-section"
import { MindsetSection } from "@/components/mindset-section"
import { ProgramsSection } from "@/components/programs-section"
import { QuotesMarquee } from "@/components/quotes-marquee"
import { TransformSection } from "@/components/transform-section"
import { ContactForm } from "@/components/contact-form"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <QuotesMarquee />
      <MindsetSection />
      <LegendsSection />
      <ProgramsSection />
      <TransformSection />
      <ContactForm />
      <CTASection />
      <Footer />
    </main>
  )
}
