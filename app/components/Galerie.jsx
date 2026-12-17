"use client";

import { useRef } from "react";

/* La bande de photos.

   Elle défile seule, de trois façons :
   - au trackpad et au doigt, en natif. `data-lenis-prevent-horizontal`
     laisse les gestes horizontaux à la bande : sans lui, le défilement
     lissé de la page les captait et la bande ne bougeait pas ;
   - à la souris, en la faisant glisser ;
   - avec les flèches, au clavier comme au clic. */
export default function Galerie({ photos }) {
  const bande = useRef(null);
  const prise = useRef(null);

  const defiler = (sens) => {
    const el = bande.current;
    el.scrollBy({ left: sens * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const saisir = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = bande.current;
    prise.current = { x: e.clientX, depart: el.scrollLeft, bouge: false };
    el.setPointerCapture(e.pointerId);
    // L'aimantation se bat contre le glisser : coupée le temps du geste.
    el.style.scrollSnapType = "none";
    el.dataset.saisie = "true";
  };

  const glisser = (e) => {
    const p = prise.current;
    if (!p) return;
    const dx = e.clientX - p.x;
    if (Math.abs(dx) > 4) p.bouge = true;
    bande.current.scrollLeft = p.depart - dx;
  };

  const lacher = () => {
    const el = bande.current;
    if (!prise.current) return;
    prise.current = null;
    el.style.removeProperty("scroll-snap-type");
    delete el.dataset.saisie;
  };

  return (
    <>
      <div className="galerie-tete">
        <p className="label">Galerie</p>
        <p className="galerie-fleches">
          <button type="button" className="action" onClick={() => defiler(-1)} aria-label="Photos précédentes">←</button>
          <button type="button" className="action" onClick={() => defiler(1)} aria-label="Photos suivantes">→</button>
        </p>
      </div>
      <div
        ref={bande}
        className="galerie"
        data-lenis-prevent-horizontal
        onPointerDown={saisir}
        onPointerMove={glisser}
        onPointerUp={lacher}
        onPointerCancel={lacher}
      >
        {photos.map((src, i) => (
          <img key={src} src={src} alt={`Haut et Fort, photo ${i + 1}`} loading="lazy" draggable={false} />
        ))}
      </div>
    </>
  );
}
