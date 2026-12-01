// Contenu du portfolio — un objet par projet.
// side: "design" (mode, création) ou "tech" (sites, apps, IA).
window.MCS = {
  projects: [
    {
      id: "ss26", side: "design", title: "Maison Carole", sub: "Campagne SS26", year: "2026",
      type: "Direction artistique · Print · Images IA",
      desc: "Série d’affiches pour la collection printemps-été Maison Carole : sportswear héritage, palette bordeaux et os, broderies florales. Mises en page typographiques, textes de campagne en français et en anglais, images mode dirigées par IA.",
      stack: ["Direction artistique", "Mise en page", "Génération d’images IA"],
      cover: "img/design/campaign-1.webp", ratio: "portrait",
      gallery: ["img/design/campaign-2.webp", "img/design/campaign-1.webp", "img/design/campaign-3.webp"]
    },
    {
      id: "collection", side: "design", title: "Maison Carole", sub: "La collection", year: "2026",
      type: "Shooting mode · Casting IA · Stylisme",
      desc: "Vingt-sept silhouettes de la collection : vestes de survêtement brodées, denim aux roses, polos, cuir et pièces de soirée. Chaque look est photographié en pied sur fond studio, avec un casting dirigé par IA. Ce sont les images qui alimentent le défilé interactif et le lookbook.",
      stack: ["Stylisme", "Casting IA", "Retouche"],
      cover: "img/design/look-07.webp", ratio: "portrait",
      gallery: Array.from({ length: 27 }, (_, i) => `img/design/look-${String(i + 1).padStart(2, "0")}.webp`)
    },
    {
      id: "editorial", side: "design", title: "Maison Carole", sub: "Lookbook éditorial", year: "2026",
      type: "Direction artistique · Éditorial",
      desc: "La collection mise en page comme un magazine : grands titres serif, portraits pleine page, doubles pages de texte et un index de tous les looks classés par famille (tailoring, soirée, essentiels, accessoires).",
      stack: ["Direction artistique", "Typographie", "Éditorial"],
      cover: "img/design/look-12.webp", ratio: "portrait",
      gallery: ["img/tech/lookbook-1.webp", "img/tech/lookbook-2.webp", "img/tech/lookbook-3.webp", "img/tech/lookbook-4.webp"]
    },

    {
      id: "runway", side: "tech", title: "Maison Carole", sub: "Défilé interactif", year: "2026",
      type: "Site e-commerce · Interaction",
      desc: "Un défilé de mode qu’on peut acheter. Les mannequins défilent, des points cliquables ouvrent la fiche du vêtement (tailles, prix, ajout au panier). Panneaux « shop the look », favoris, panier et navigation par catégorie.",
      stack: ["React 19", "Vite", "Tailwind CSS 4", "Motion"],
      cover: "img/tech/runway-1.webp", mobile: "img/tech/runway-m.webp",
      gallery: ["img/tech/runway-1.webp", "img/tech/runway-2.webp", "img/tech/runway-m.webp"]
    },
    {
      id: "lookbook", side: "tech", title: "Maison Carole", sub: "Lookbook e-commerce", year: "2026",
      type: "Site éditorial · E-commerce",
      desc: "Le lookbook de la collection en site : hero plein écran, sections éditoriales en alternance, index filtrable de tous les looks, chaque pièce reliée à sa fiche produit.",
      stack: ["React 19", "Vite", "Tailwind CSS 4", "Motion"],
      cover: "img/tech/lookbook-1.webp", mobile: "img/tech/lookbook-m.webp",
      gallery: ["img/tech/lookbook-1.webp", "img/tech/lookbook-2.webp", "img/tech/lookbook-3.webp", "img/tech/lookbook-4.webp", "img/tech/lookbook-m.webp"]
    }
  ],

  // Index de tous les projets tech (descriptions reprises des dépôts GitHub).
  index: [
    { name: "SaniForm IFSI", what: "SaaS de gestion des instituts de formation sanitaire et sociale : élèves, présences, notes, facturation, exports comptables.", tags: "SaaS · TypeScript", year: "2026" },
    { name: "GBPBot", what: "Bot de trading automatisé pour crypto-monnaies.", tags: "Bot · Python", year: "2026" },
    { name: "Restau Tracker", what: "Système de prospection de restaurants pour leur proposer un site ou une app.", tags: "Outil · TypeScript", year: "2026" },
    { name: "Campus 3D", what: "Campus 3D multi-agents.", tags: "3D · Agents IA · TypeScript", year: "2026" },
    { name: "Travel Planner", what: "Planificateur de voyages.", tags: "App · TypeScript", year: "2026", url: "https://replit.com/@randradesilva75/Travel-Planner" },
    { name: "Skill Bar", what: "Générateur et bibliothèque de skill bars.", tags: "App · TypeScript", year: "2026", url: "https://skillbar-app.vercel.app" },
    { name: "Aether", what: "Application de sport.", tags: "App · TypeScript", year: "2026", url: "https://aether-app-tau.vercel.app" },
    { name: "Knowly", what: "Apprendre partout.", tags: "App · TypeScript", year: "2026", url: "https://replit.com/@randradesilva75/KNOWLY" },
    { name: "Tech Pack Generator", what: "Générateur de tech packs pour marques de vêtements.", tags: "Outil mode · TypeScript", year: "2026" },
    { name: "Maestro Paris", what: "Site de Maestro Paris.", tags: "Site · TypeScript", year: "2026", url: "https://maestro-paris-pz4u.vercel.app" },
    { name: "Phantom", what: "Projet présenté au hackathon Devpost.", tags: "Hackathon · Python", year: "2026" },
    { name: "Genesis Edit", what: "Éditeur vidéo.", tags: "App · TypeScript", year: "2026" },
    { name: "Aura Quiet Living", what: "E-commerce d’électronique minimaliste avec concierge IA.", tags: "E-commerce · Gemini", year: "2026" },
    { name: "FASH AI", what: "Galerie de créations IA, courts-métrages et publicités de luxe.", tags: "Site · WebGL", year: "2025" },
    { name: "AI Fashion Neural Studio", what: "Site studio mode et IA en 3D (Three.js, GSAP).", tags: "Site · Three.js", year: "2025" },
    { name: "AI Coach", what: "Coach IA pour tenir ses objectifs du quotidien.", tags: "IA", year: "2025" },
    { name: "Scripts Ollama", what: "Lancer ou télécharger des modèles IA locaux en quelques secondes, sur n’importe quelle machine.", tags: "IA locale · PowerShell", year: "2025" }
  ]
};
