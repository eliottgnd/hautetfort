import Link from "next/link";
import Ancre from "./Ancre";

// La barre noire flottante en bas de l'écran : les trois seules
// destinations du site.
export default function Quai() {
  return (
    <nav className="quai" aria-label="Navigation principale">
      <Ancre href="/#offres" className="quai-mot">Ateliers</Ancre>
      <span className="quai-separation" aria-hidden="true" />
      <Link href="/accompagnement-individuel" className="quai-mot">Individuel</Link>
      <span className="quai-separation" aria-hidden="true" />
      <a href="#contact" className="quai-mot">Contact</a>
    </nav>
  );
}
