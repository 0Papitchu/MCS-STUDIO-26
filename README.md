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

## Vidéos (côté Tech-IA)
Ajouter `video: "videos/<nom>.mp4"` à un projet de `data.js` : la carte et la page projet jouent la vidéo muette en boucle, chargée seulement à l'écran, avec la couverture en poster. Une entrée `.mp4` dans `gallery` s'affiche aussi en vidéo. Mouvement réduit ou économie de données : poster seul. Conseillé : H.264, 1600 px de large, moins de 4 Mo, 6 à 12 s.
Vidéos en place : `videos/<id>.mp4` (16:9, 12 s) + poster `.jpg`, `videos/vertical/` (9:16, dans la galerie des pages projet), `videos/long/` (présentation et démo SaniForm).
