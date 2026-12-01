# MCS Studio — portfolio

Site statique en deux univers, avec un interrupteur en haut de page :
- **Design** : campagnes, collections, direction artistique mode.
- **Tech-IA** : sites, apps SaaS, outils IA.

Aucun build. Lancer en local : `npx serve -l 3000 .` (ou `python3 -m http.server 3000`).

- `data.js` : tous les projets et leurs pages (contexte, étapes, livrables). Ajouter un objet pour un nouveau projet.
- `site.css`, `site.js` : styles, animations (GSAP, ScrollTrigger, Lenis dans `vendor/`), pages projet.
- `gl.js` : effets WebGL des deux héros (sans librairie).
- `img/design`, `img/tech` : visuels et captures. `og.jpg` : image de partage.

Liens directs : `/#design`, `/#tech`, `/#projet/runway`.
