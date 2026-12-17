import { Link } from 'react-router-dom';

// Le logo, posé seul en haut au centre de chaque page.
export default function Marque() {
  return (
    <Link to="/" className="marque" aria-label="Haut et Fort, accueil">
      <img src="/assets/images/logo.png" alt="" width="64" height="64" />
    </Link>
  );
}
