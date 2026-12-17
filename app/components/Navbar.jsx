"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Ancre from "./Ancre";

/* La barre de navigation, en haut de l'écran.

   Elle était en bas, flottante, comme sur Ashenstar ; mais sur iPhone,
   Safari pose désormais sa propre barre au même endroit, et les deux se
   chevauchaient. En haut, rien ne la gêne.

   Tout en haut de la page, elle se fond dans le crème. Dès qu'on défile,
   elle prend un fond flouté ; elle s'efface quand on descend, pour laisser
   la place au contenu, et revient dès qu'on remonte. */
export default function Navbar() {
  const pathname = usePathname();
  const [defile, setDefile] = useState(false);
  const [cache, setCache] = useState(false);

  useEffect(() => {
    let dernier = window.scrollY;
    const surDefilement = () => {
      const y = window.scrollY;
      setDefile(y > 8);
      if (Math.abs(y - dernier) > 6) {
        setCache(y > dernier && y > 160);
        dernier = y;
      }
    };
    surDefilement();
    addEventListener("scroll", surDefilement, { passive: true });
    return () => removeEventListener("scroll", surDefilement);
  }, []);

  // Une nouvelle page s'ouvre toujours avec la barre visible.
  const [page, setPage] = useState(pathname);
  if (page !== pathname) {
    setPage(pathname);
    setCache(false);
  }

  const individuel = pathname === "/accompagnement-individuel";

  return (
    <header className="nav" data-defile={defile || undefined} data-cache={cache || undefined}>
      <div className="nav-barre">
        <Link href="/" className="nav-logo" aria-label="Haut et Fort, accueil">
          <img src="/assets/images/logo.png" alt="" width="44" height="44" />
        </Link>
        <nav className="nav-liens" aria-label="Navigation principale">
          <Ancre href="/#offres" className="nav-lien">Ateliers</Ancre>
          <Link
            href="/accompagnement-individuel"
            className="nav-lien"
            aria-current={individuel ? "page" : undefined}
          >
            Individuel
          </Link>
          <a href="#contact" className="nav-contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
