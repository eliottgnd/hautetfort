"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Les animations du site, reprises d'Ashenstar.

   - Le défilement lissé (Lenis), qui bat à l'horloge de GSAP.
   - Le passage d'une page à l'autre : un rideau d'encre monte, la page
     change derrière lui et repart tout en haut, le rideau s'en va par le
     haut et la nouvelle page joue son ouverture.
   - [data-monte]  : le titre monte de derrière son masque.
   - [data-entre]  : le bloc apparaît en montant de 24 px, une fois.
   - [data-net]    : la photo passe du flou au net en entrant dans l'écran.
   - [data-parallaxe] : la photo glisse un peu moins vite que la page.
   - .galerie      : les photos de la bande arrivent l'une après l'autre.
   - <details>     : une offre qu'on déplie s'ouvre en douceur.

   Avec « réduire les animations », rien de tout ça ne se lance et le CSS
   rend chaque bloc visible d'emblée. */

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

let lenis = null;

/** Glisse jusqu'à un élément, avec Lenis s'il tourne. */
export function glisserVers(el) {
  if (lenis) lenis.scrollTo(el, { offset: -24 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/** Saute sans animation en haut de page, ou à l'ancre de l'adresse. */
function placer() {
  const id = decodeURIComponent(location.hash.slice(1));
  const cible = id && document.getElementById(id);
  if (lenis) {
    lenis.start();
    lenis.scrollTo(cible || 0, { immediate: true, force: true, offset: cible ? -24 : 0 });
  } else if (cible) {
    cible.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

const reduit = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Animations() {
  const pathname = usePathname();
  const router = useRouter();
  const rideau = useRef(null);
  const enTransition = useRef(false);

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

  /* Les déclencheurs au défilement sont des positions calculées une fois.
     Dès que la page change de hauteur — une photo qui se charge, une offre
     qu'on déplie — ceux qui sont plus bas sont décalés, et les dernières
     photos de la page ne se déclenchaient plus. On les recalcule donc à
     chaque changement de hauteur. */
  useEffect(() => {
    let attente = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(attente);
      attente = setTimeout(() => ScrollTrigger.refresh(), 100);
    });
    ro.observe(document.body);
    return () => {
      ro.disconnect();
      clearTimeout(attente);
    };
  }, []);

  // Le départ : tout lien vers une autre page du site passe sous le rideau.
  useEffect(() => {
    if (reduit()) return;
    const surClic = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const lien = e.target.closest("a[href]");
      if (!lien || lien.target === "_blank" || lien.hasAttribute("download")) return;
      const url = new URL(lien.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;

      // Next.js voit le clic déjà pris en charge et ne navigue pas seul.
      e.preventDefault();
      if (enTransition.current) return;
      enTransition.current = true;
      lenis?.stop();

      gsap
        .timeline()
        .set(rideau.current, { display: "flex", yPercent: 100 })
        .to(rideau.current, { yPercent: 0, duration: 0.7, ease: "expo.inOut" }, 0)
        .to("main", { y: -80, duration: 0.7, ease: "expo.inOut" }, 0)
        .call(() => router.push(url.pathname + url.hash, { scroll: false }));
    };
    document.addEventListener("click", surClic, true);
    return () => document.removeEventListener("click", surClic, true);
  }, [router]);

  // L'arrivée, et les apparitions de la page, rejouées à chaque page.
  useEffect(() => {
    const transition = enTransition.current;
    if (transition) {
      gsap.set("main", { clearProps: "transform" });
      placer();
    }
    if (reduit()) return;

    // Derrière le rideau, le titre attend qu'il se lève.
    const ouverture = transition ? 0.55 : 0.15;

    if (transition) {
      gsap.to(rideau.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "expo.inOut",
        delay: 0.1,
        onComplete: () => {
          gsap.set(rideau.current, { display: "none" });
          enTransition.current = false;
        },
      });
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-monte]",
        { yPercent: 110, autoAlpha: 1 },
        { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.07, delay: ouverture }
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
        gsap.fromTo(
          cadre.querySelector("img"),
          { filter: "blur(9px)", scale: 1.12 },
          {
            filter: "blur(0px)",
            scale: 1.04,
            duration: 1.4,
            ease: "expo.out",
            delay: cadre.closest(".hero, .page > [data-parallaxe]") ? ouverture : 0,
            scrollTrigger: { trigger: cadre, start: "top 95%", once: true },
          }
        );
      });

      // Le parallaxe joue sur le cadre intérieur : il ne se mêle pas au
      // flou → net, qui anime l'image elle-même.
      gsap.utils.toArray("[data-parallaxe]").forEach((cadre) => {
        gsap.fromTo(
          cadre.querySelector("img"),
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: { trigger: cadre, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      gsap.utils.toArray(".galerie").forEach((bande) => {
        gsap.fromTo(
          bande.querySelectorAll("img"),
          { autoAlpha: 0, x: 80, filter: "blur(9px)" },
          {
            autoAlpha: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: bande, start: "top 90%", once: true },
          }
        );
      });

      gsap.fromTo(
        ".pied-haut, .pied-colonnes > div, .pied-bas",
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

    // Une offre qu'on déplie s'ouvre au lieu d'apparaître d'un coup.
    const surOuverture = (e) => {
      const offre = e.target;
      if (!(offre instanceof HTMLDetailsElement) || !offre.open) return;
      const corps = offre.querySelector(".offre-corps");
      gsap.fromTo(corps, { height: 0, autoAlpha: 0 }, { height: "auto", autoAlpha: 1, duration: 0.7, ease: "expo.out" });
      gsap.fromTo(
        corps.querySelector("img"),
        { filter: "blur(9px)", scale: 1.1 },
        { filter: "blur(0px)", scale: 1, duration: 1.1, ease: "expo.out" }
      );
    };
    document.addEventListener("toggle", surOuverture, true);

    return () => {
      document.removeEventListener("toggle", surOuverture, true);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <div ref={rideau} className="rideau" aria-hidden="true">
      <span>Haut et Fort</span>
    </div>
  );
}
