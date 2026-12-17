# Haut et Fort

Site de l'association Haut et Fort, éloquence et théâtre au Pays Basque.
Conçu par [ashenstar.fr](https://ashenstar.fr), codé avec Next.js.

## Développer

```bash
npm install
npm run dev
```

## Structure

- `app/page.jsx` : l'accueil
- `app/accompagnement-individuel/page.jsx` : la page accompagnement individuel
- `app/components/` : logo, barre de navigation (quai), pied de page, animations
- `app/globals.css` : toute la mise en forme
- `public/assets/images/` : les photos

Les animations (défilement lissé Lenis, apparitions GSAP) sont toutes dans
`app/components/Animations.jsx`. Dans les pages, on les déclenche avec trois
attributs : `data-monte` (le titre monte de derrière son masque),
`data-entre` (le bloc apparaît en montant) et `data-net` (la photo passe du
flou au net).

## Déploiement

Vercel, preset Next.js (`vercel.json`).
