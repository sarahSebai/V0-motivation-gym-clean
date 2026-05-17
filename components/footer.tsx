import {
  Diamond,
  Instagram,
  Youtube,
  MessageCircle,
  Music2,
} from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 md:py-16 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">

          {/* BRAND */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Diamond className="w-8 h-8 text-primary" />
              <span className="text-2xl tracking-wider text-foreground">
                SHADOWVOIID
              </span>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed">
              On forge des champions. C’est pas que du fitness. C’est un mode de vie.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-5">

              <a
                href="https://instagram.com/shadowvoiid1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-pink-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="https://www.tiktok.com/@shadowvoiid1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-white transition-colors"
              >
                <Music2 className="w-5 h-5" />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-red-500 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>

              <a
                href="https://wa.me/33667099361"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-green-500 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

            </div>
          </div>

          {/* PROGRAMMES */}
          <div>
            <h4 className="text-foreground tracking-wider mb-4">
              PROGRAMMES
            </h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li className="hover:text-foreground transition-colors cursor-pointer">Débutant</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Intermédiaire</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Élite</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Coaching individuel</li>
            </ul>
          </div>

          {/* ENTREPRISE */}
          <div>
            <h4 className="text-foreground tracking-wider mb-4">
              ENTREPRISE
            </h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li className="hover:text-foreground transition-colors cursor-pointer">À propos</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Témoignages</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Blog</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* LÉGAL */}
          <div>
            <h4 className="text-foreground tracking-wider mb-4">
              LÉGAL
            </h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li className="hover:text-foreground transition-colors cursor-pointer">Mentions légales</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">CGU</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Confidentialité</li>
            </ul>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-muted-foreground text-sm">
            © 2026 SHADOWVOIID. TOUS DROITS RÉSERVÉS.
          </p>

          {/* LOGO ZSM DIGITAL */}
          <img
            src="/logo.png"
            alt="ZSM Digital"
            className="h-10 md:h-12 w-auto opacity-80 hover:opacity-100 transition-opacity"
          />

        </div>

      </div>
    </footer>
  )
}