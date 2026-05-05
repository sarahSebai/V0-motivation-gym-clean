<<<<<<< HEAD
import {
  Diamond,
  Instagram,
  Youtube,
  MessageCircle,
  Music2
} from "lucide-react"
=======
import { Diamond } from "lucide-react"
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72

export function Footer() {
  return (
    <footer className="py-12 md:py-16 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<<<<<<< HEAD

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">

=======
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Diamond className="w-8 h-8 text-primary" />
<<<<<<< HEAD

              <span className="text-2xl tracking-wider text-foreground">
                SHADOWVOIID
              </span>
            </div>

            <p className="text-muted-foreground text-sm">
              On forge des champions. C'est pas que du fitness. C'est un mode de vie.
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex gap-4 mt-4">

              {/* Instagram */}
              <a
                href="https://instagram.com/shadowvoiid1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-pink-500"
              >
                <Instagram className="w-5 h-5" />
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@shadowvoiid1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-white"
              >
                <Music2 className="w-5 h-5" />
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-red-500"
              >
                <Youtube className="w-5 h-5" />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/33667099361"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-green-500"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

            </div>
          </div>

          {/* PROGRAMMES */}
          <div>
            <h4 className="text-foreground tracking-wider mb-4">PROGRAMMES</h4>
            <ul className="space-y-2">
              <li><span className="text-muted-foreground text-sm">Débutant</span></li>
              <li><span className="text-muted-foreground text-sm">Intermédiaire</span></li>
              <li><span className="text-muted-foreground text-sm">Élite</span></li>
              <li><span className="text-muted-foreground text-sm">Coaching individuel</span></li>
            </ul>
          </div>

          {/* ENTREPRISE */}
          <div>
            <h4 className="text-foreground tracking-wider mb-4">ENTREPRISE</h4>
            <ul className="space-y-2">
              <li><span className="text-muted-foreground text-sm">À propos</span></li>
              <li><span className="text-muted-foreground text-sm">Témoignages</span></li>
              <li><span className="text-muted-foreground text-sm">Blog</span></li>
              <li><span className="text-muted-foreground text-sm">Contact</span></li>
            </ul>
          </div>

          {/* LÉGAL */}
          <div>
            <h4 className="text-foreground tracking-wider mb-4">LÉGAL</h4>
            <ul className="space-y-2">
              <li><span className="text-muted-foreground text-sm">Mentions légales</span></li>
              <li><span className="text-muted-foreground text-sm">CGU</span></li>
              <li><span className="text-muted-foreground text-sm">Confidentialité</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-muted-foreground text-sm">
            © 2026 SHADOWVOIID. TOUS DROITS RÉSERVÉS.
          </p>

          <p className="text-muted-foreground text-sm">
            ZSMDigital
          </p>

        </div>

      </div>
    </footer>
  )
}
=======
              <span className="text-2xl tracking-wider text-foreground">SHADOWVOIID</span>
            </div>
            <p className="text-muted-foreground font-[family-name:var(--font-body)] text-sm">
              On forge des champions depuis 2010. C'est pas que du fitness. C'est un mode de vie.
            </p>
          </div>

          {/* Links - translated to French */}
          <div>
            <h4 className="text-foreground tracking-wider mb-4">PROGRAMMES</h4>
            <ul className="space-y-2">
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">Débutant</span>
              </li>
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">Intermédiaire</span>
              </li>
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">Élite</span>
              </li>
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">
                  Coaching individuel
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground tracking-wider mb-4">ENTREPRISE</h4>
            <ul className="space-y-2">
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">À propos</span>
              </li>
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">Témoignages</span>
              </li>
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">Blog</span>
              </li>
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">Contact</span>
              </li>
            </ul>
          </div>

          {/* Mentions légales */}
          <div>
            <h4 className="text-foreground tracking-wider mb-4">LÉGAL</h4>
            <ul className="space-y-2">
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">
                  Mentions légales
                </span>
              </li>
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">
                  Conditions générales
                </span>
              </li>
              <li>
                <span className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">
                  Politique de confidentialité
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom - changed to Sebai Sarah */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">
            © 2026 SHADOWVOIID. TOUS DROITS RÉSERVÉS.
          </p>
          <p className="text-muted-foreground text-sm font-[family-name:var(--font-body)]">Sebai Sarah</p>
        </div>
      </div>
    </footer>
  )
}
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
