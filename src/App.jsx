import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Accompagnement from './pages/Accompagnement';
import Quai from './components/Quai';
import Footer from './components/Footer';

// À chaque changement de page : on remonte en haut, ou on descend jusqu'à
// l'ancre demandée (#offres, #contact…), puis on fait apparaître les blocs.
function usePageChange() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const cible = hash && document.getElementById(hash.slice(1));
    if (cible) cible.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    const blocs = document.querySelectorAll('.reveal:not([data-shown])');
    const observer = new IntersectionObserver(
      (entrees) =>
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.shown = 'true';
            observer.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -10% 0px' }
    );
    blocs.forEach((b) => observer.observe(b));
    return () => observer.disconnect();
  }, [pathname]);
}

export default function App() {
  usePageChange();

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/accompagnement-individuel" element={<Accompagnement />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <Quai />
    </>
  );
}
