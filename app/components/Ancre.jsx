"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/* Un lien vers une section (« /#offres »).

   Depuis une autre page, c'est une navigation ordinaire. Sur la page même,
   on empêche Next de sauter d'un coup jusqu'à la section : Lenis, qui
   écoute les clics sur les ancres, y glisse en douceur. Sans Lenis
   (animations réduites), on y va directement. */
export default function Ancre({ href, children, ...props }) {
  const pathname = usePathname();

  const surClic = (e) => {
    const [chemin, id] = href.split("#");
    const cible = id && document.getElementById(id);
    if (!cible || (chemin || "/") !== pathname) return;
    e.preventDefault();
    history.replaceState(null, "", `#${id}`);
    if (!document.documentElement.classList.contains("lenis")) cible.scrollIntoView();
  };

  return (
    <Link href={href} onClick={surClic} {...props}>
      {children}
    </Link>
  );
}
