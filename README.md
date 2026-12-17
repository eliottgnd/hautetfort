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

Les animations (défilement lissé Lenis, apparitions GSAP, rideau entre
les pages) sont toutes dans `app/components/Animations.jsx`. Dans les pages,
on les déclenche avec des attributs :

- `data-monte` : le titre monte de derrière son masque (`.masque`)
- `data-entre` : le bloc apparaît en montant
- `data-net` : la photo passe du flou au net (sur un `.cadre` qui la rogne)
- `data-parallaxe` : la photo glisse un peu moins vite que la page

## Déploiement

Vercel, preset Next.js (`vercel.json`).
