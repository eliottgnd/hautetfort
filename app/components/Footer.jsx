import Link from "next/link";
import Ancre from "./Ancre";

const contacts = [
  { type: "Mail", valeur: "kevinvavasseur1@gmail.com", href: "mailto:kevinvavasseur1@gmail.com" },
  { type: "Téléphone", valeur: "06 80 67 24 69", href: "tel:+33680672469" },
  { type: "WhatsApp", valeur: "Écrire un message", href: "https://wa.me/33680672469", externe: true },
  { type: "Facebook", valeur: "Haut et Fort Éloquence", href: "https://www.facebook.com/profile.php?id=61551003727237", externe: true },
];

export default function Footer() {
  return (
    <footer id="contact" className="pied">
      <div className="pied-carte">
        <div className="pied-haut">
          <div>
            <p className="label">Contact</p>
            <h2 className="pied-accroche">
              Envie de prendre
              <br />
              la parole ?<span>Parlons-en.</span>
            </h2>
            <p className="pied-intro">
              Un atelier, une formation, une séance individuelle : Kévin vous
              répond. Basés à Biarritz, au Pays Basque.
            </p>
          </div>

          <ul className="pied-liens">
            {contacts.map((c) => (
              <li key={c.type}>
                <a
                  className="pied-lien"
                  href={c.href}
                  {...(c.externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className="pied-lien-type">{c.type}</span>
                  <span className="pied-lien-valeur">{c.valeur}</span>
                  <span className="pied-lien-fleche" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pied-bas">
          <Link href="/" className="pied-logo" aria-label="Haut et Fort, accueil">
            <img src="/assets/images/logo.png" alt="" width="64" height="64" />
          </Link>
          <nav className="pied-nav" aria-label="Pied de page">
            <Ancre href="/#apropos">À propos</Ancre>
            <Ancre href="/#offres">Ateliers</Ancre>
            <Link href="/accompagnement-individuel">Accompagnement individuel</Link>
            <Ancre href="/#fondateurs">Fondateurs</Ancre>
          </nav>
          <div className="pied-legal">
            <p>© {new Date().getFullYear()} Haut et Fort · Association loi 1901</p>
            <p>
              Site conçu par{" "}
              <a href="https://ashenstar.fr" target="_blank" rel="noopener noreferrer">ashenstar.fr</a>
              , codé avec Next.js
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
