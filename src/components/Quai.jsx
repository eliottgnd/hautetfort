import { Link } from 'react-router-dom';

// La barre noire flottante en bas de l'écran : les trois seules
// destinations du site.
export default function Quai() {
  return (
    <nav className="quai" aria-label="Navigation principale">
      <Link to="/#offres" className="quai-mot">Ateliers</Link>
      <span className="quai-separation" aria-hidden="true" />
      <Link to="/accompagnement-individuel" className="quai-mot">Individuel</Link>
      <span className="quai-separation" aria-hidden="true" />
      <a href="#contact" className="quai-mot">Contact</a>
    </nav>
  );
}
