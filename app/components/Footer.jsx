import Link from "next/link";
import Ancre from "./Ancre";

export default function Footer() {
  return (
    <footer id="contact" className="pied">
      <div className="pied-carte">
        <div className="pied-haut">
          <p className="pied-accroche">
            Envie de prendre
            <br />
            <em>la parole ?</em>
          </p>
          <div className="pied-boutons">
            <a className="pastille pastille--pleine" href="mailto:kevinvavasseur1@gmail.com">
              Écrire à Kévin
            </a>
            <a className="pastille" href="https://wa.me/33680672469" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a className="pastille" href="tel:+33680672469">
              06 80 67 24 69
            </a>
          </div>
        </div>

        <div className="pied-colonnes">
          <div>
            <p className="pied-label">Haut et Fort</p>
            <ul className="pied-liste">
              <li>Association d'éloquence et de théâtre</li>
              <li>Biarritz, Pays Basque</li>
              <li><a href="mailto:kevinvavasseur1@gmail.com">kevinvavasseur1@gmail.com</a></li>
            </ul>
          </div>

          <div>
            <p className="pied-label">Le site</p>
            <ul className="pied-liste">
              <li><Ancre href="/#apropos">À propos</Ancre></li>
              <li><Ancre href="/#offres">Nos ateliers</Ancre></li>
              <li><Link href="/accompagnement-individuel">Accompagnement individuel</Link></li>
              <li><Ancre href="/#fondateurs">Fondateurs</Ancre></li>
            </ul>
          </div>

          <div>
            <p className="pied-label">Suivre</p>
            <ul className="pied-liste">
              <li>
                <a href="https://www.facebook.com/profile.php?id=61551003727237" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/k%C3%A9vin-vavasseur-10b8a563/" target="_blank" rel="noopener noreferrer">
                  LinkedIn de Kévin
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/dylan-masson-298375b8/" target="_blank" rel="noopener noreferrer">
                  LinkedIn de Dylan
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pied-bas">
          <Link href="/" className="pied-logo" aria-label="Haut et Fort, accueil">
            <img src="/assets/images/logo.png" alt="" width="56" height="56" />
          </Link>
          <p>© {new Date().getFullYear()} Haut et Fort · Association loi 1901</p>
          <p className="pied-credit">
            Site conçu par{" "}
            <a href="https://ashenstar.fr" target="_blank" rel="noopener noreferrer">ashenstar.fr</a>
            , codé avec Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
