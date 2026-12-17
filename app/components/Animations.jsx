"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Les animations du site, reprises d'Ashenstar.

   - Le défilement lissé (Lenis), qui bat à l'horloge de GSAP : la page et
     les animations liées au défilement avancent dans la même image.
   - [data-monte]  : le titre monte de derrière son masque.
   - [data-entre]  : le bloc apparaît en montant de 24 px, une fois.
   - [data-net]    : la photo passe du flou au net en entrant dans l'écran,
                     puis glisse un peu moins vite que la page.

   Avec « réduire les animations », rien de tout ça ne se lance et le CSS
   rend chaque bloc visible d'emblée. */

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

let lenis = null;

/** Glisse jusqu'à un élément, avec Lenis s'il tourne. */
export function glisserVers(el) {
  if (lenis) lenis.scrollTo(el, { offset: -24 });
  else el.scrollIntoView({ behavior: "smooth" });
}

const reduit = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Animations() {
  const pathname = usePathname();

  // Le défilement lissé, une fois pour tout le site.
  useEffect(() => {
    if (reduit()) return;
    const l = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { offset: -24 } });
    lenis = l;
    l.on("scroll", ScrollTrigger.update);
    const battre = (t) => l.raf(t * 1000);
    gsap.ticker.add(battre);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(battre);
      l.destroy();
      lenis = null;
    };
  }, []);

  // Les apparitions, rejouées à chaque page.
  useEffect(() => {
    if (reduit()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-monte]",
        { yPercent: 110, autoAlpha: 1 },
        { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.06, delay: 0.15 }
      );

      gsap.utils.toArray("[data-entre]").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        );
      });

      gsap.utils.toArray("[data-net]").forEach((cadre) => {
        const img = cadre.querySelector("img");
        gsap.fromTo(
          img,
          { filter: "blur(9px)", scale: 1.08 },
          {
            filter: "blur(0px)",
            scale: 1.04,
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: cadre, start: "top 90%", once: true },
          }
        );
        gsap.fromTo(
          img,
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
            ease: "none",
            scrollTrigger: { trigger: cadre, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      // Le pied de page : ses colonnes arrivent l'une après l'autre.
      gsap.fromTo(
        ".pied-grille > div, .pied-bas",
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ".pied", start: "top 85%", once: true },
        }
      );
    });

    // Les photos changent la hauteur de la page en se chargeant.
    const rafraichir = () => ScrollTrigger.refresh();
    addEventListener("load", rafraichir);
    return () => {
      removeEventListener("load", rafraichir);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
