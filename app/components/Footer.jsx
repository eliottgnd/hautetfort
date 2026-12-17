import Link from 'next/link';
import Ancre from './Ancre';

export default function Footer() {
  return (
    <footer id="contact" className="pied">
      <div className="pied-grille">
        <div>
          <p className="label label--clair">Haut et Fort</p>
          <p className="pied-texte">
            L'association d'éloquence qui vous aide à trouver votre voix et à
            vous exprimer avec impact, au Pays Basque.
          </p>
        </div>

        <div>
          <p className="label label--clair">Contact</p>
          <ul className="pied-liste">
            <li><a href="mailto:kevinvavasseur1@gmail.com">kevinvavasseur1@gmail.com</a></li>
            <li><a href="tel:+33680672469">+33 6 80 67 24 69</a></li>
            <li><a href="https://wa.me/33680672469" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li>Biarritz, Pays Basque</li>
          </ul>
        </div>

        <div>
          <p className="label label--clair">Le site</p>
          <ul className="pied-liste">
            <li><Ancre href="/#apropos">À propos</Ancre></li>
            <li><Ancre href="/#offres">Nos ateliers</Ancre></li>
            <li><Link href="/accompagnement-individuel">Accompagnement individuel</Link></li>
            <li><Ancre href="/#fondateurs">Fondateurs</Ancre></li>
            <li>
              <a href="https://www.facebook.com/profile.php?id=61551003727237" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="pied-bas">
        <p>© {new Date().getFullYear()} Haut et Fort · Association loi 1901</p>
        <p>
          Site conçu par{' '}
          <a href="https://ashenstar.fr" target="_blank" rel="noopener noreferrer">ashenstar.fr</a>
          , codé avec Next.js
        </p>
      </div>
    </footer>
  );
}
