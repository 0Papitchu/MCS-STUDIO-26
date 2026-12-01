// Contenu du portfolio — un objet par projet.
// side: "design" (mode, création) ou "tech" (sites, apps, IA).
window.MCS = {
  projects: [
    {
      id: "ss26", side: "design", title: "Maison Carole", sub: "Campagne SS26", year: "2026",
      type: "Direction artistique · Print · Images IA",
      role: "Direction artistique, concept, mise en page, textes, images IA",
      desc: "Série d’affiches pour la collection printemps-été Maison Carole : sportswear héritage, palette bordeaux et os, broderies florales.",
      context: "Maison Carole est une marque parisienne qui mêle l’héritage du sportswear et le tailoring. Pour lancer la saison, il fallait une campagne capable de vivre en affichage, sur Instagram et en boutique, avec une signature immédiatement reconnaissable.",
      process: [
        ["Le territoire", "Une palette courte, bordeaux, os et noir, une typographie condensée très haute et une rose brodée comme signe de marque."],
        ["Les images", "Des images mode dirigées par IA, cadrées comme des plans de film : terrain de tennis, studio, portraits en noir et blanc."],
        ["Les affiches", "Des compositions typographiques où le texte devient image, avec des accroches en français et en anglais."]
      ],
      deliverables: ["Série d’affiches", "Accroches FR / EN", "Système typographique", "Déclinaisons réseaux sociaux"],
      stack: ["Direction artistique", "Mise en page", "Génération d’images IA"],
      cover: "img/design/campaign-1.webp", ratio: "portrait",
      gallery: ["img/design/campaign-2.webp", "img/design/campaign-1.webp", "img/design/campaign-3.webp"]
    },
    {
      id: "collection", side: "design", title: "Maison Carole", sub: "La collection", year: "2026",
      type: "Shooting mode · Casting IA · Stylisme",
      role: "Stylisme, casting IA, direction photo, retouche",
      desc: "Vingt-sept silhouettes de la collection, photographiées en pied sur fond studio, avec un casting dirigé par IA.",
      context: "La collection devait exister en images avant d’exister en boutique. Ces silhouettes sont la matière première de tout le reste : le défilé interactif, le lookbook et la campagne.",
      process: [
        ["Le vestiaire", "Vestes de survêtement brodées, denim aux roses, polos, cuir et pièces de soirée, organisés en familles."],
        ["Le casting", "Un casting varié dirigé par IA, avec des poses et une lumière constantes d’un look à l’autre."],
        ["La série", "Un fond studio unique et un cadrage en pied, pour que chaque look se lise comme une page de catalogue."]
      ],
      deliverables: ["27 silhouettes en pied", "Fond studio homogène", "Images prêtes pour le web et le défilé"],
      stack: ["Stylisme", "Casting IA", "Retouche"],
      cover: "img/design/look-07.webp", ratio: "portrait",
      gallery: Array.from({ length: 27 }, (_, i) => `img/design/look-${String(i + 1).padStart(2, "0")}.webp`)
    },
    {
      id: "editorial", side: "design", title: "Maison Carole", sub: "Lookbook éditorial", year: "2026",
      type: "Direction artistique · Éditorial",
      role: "Direction artistique, typographie, mise en page",
      desc: "La collection mise en page comme un magazine : grands titres serif, portraits pleine page et doubles pages de texte.",
      context: "Après les images, il fallait un récit. Le lookbook éditorial raconte la collection comme un magazine de mode, avec un rythme de lecture et non un simple catalogue.",
      process: [
        ["La grille", "Alternance de portraits pleine page et de doubles pages de texte, avec de grands titres serif."],
        ["Le classement", "Un index de tous les looks, rangés par famille : tailoring, soirée, essentiels, accessoires."],
        ["Le passage au web", "La même mise en page pensée pour l’écran, ce qui a donné le lookbook e-commerce côté Tech-IA."]
      ],
      deliverables: ["Mise en page éditoriale", "Index des looks par famille", "Version site"],
      stack: ["Direction artistique", "Typographie", "Éditorial"],
      cover: "img/design/look-12.webp", ratio: "portrait",
      gallery: ["img/tech/lookbook-1.webp", "img/tech/lookbook-2.webp", "img/tech/lookbook-3.webp", "img/tech/lookbook-4.webp"]
    },

    {
      id: "runway", side: "tech", title: "Maison Carole", sub: "Défilé interactif", year: "2026",
      type: "Site e-commerce · Interaction",
      role: "Design d’interface et développement front",
      desc: "Un défilé de mode qu’on peut acheter. Les mannequins défilent et des points cliquables ouvrent la fiche de chaque vêtement.",
      context: "Sur un site mode classique, le client passe d’une grille de produits à une autre. Ici, l’idée était de partir du défilé lui-même : on regarde la collection bouger, et on achète ce qu’on voit.",
      process: [
        ["La scène", "Dix looks de la collection automne-hiver 2026 qui défilent un par un, au clavier ou à la souris, avec un mode de défilé automatique."],
        ["Les points d’achat", "22 pièces repérées directement sur les mannequins. Un clic ouvre la fiche : tailles, prix, composition et ajout au panier."],
        ["L’expérience", "Panneaux « shop the look », favoris, panier latéral, navigation par catégorie et une ambiance sonore générée dans le navigateur."]
      ],
      deliverables: ["Défilé de 10 looks", "22 fiches produit", "Panier et favoris", "Version mobile"],
      stack: ["React 19", "Vite", "Tailwind CSS 4", "Motion", "Web Audio"],
      cover: "img/tech/runway-1.webp", mobile: "img/tech/runway-m.webp",
      gallery: ["img/tech/runway-1.webp", "img/tech/runway-2.webp", "img/tech/runway-m.webp"]
    },
    {
      id: "lookbook", side: "tech", title: "Maison Carole", sub: "Lookbook e-commerce", year: "2026",
      type: "Site éditorial · E-commerce",
      role: "Design d’interface et développement front",
      desc: "Le lookbook de la collection en site : hero plein écran, sections éditoriales et index filtrable de tous les looks.",
      context: "Le lookbook papier devait devenir une boutique sans perdre son côté magazine. Le site garde la mise en page éditoriale et relie chaque pièce à sa fiche produit.",
      process: [
        ["L’ouverture", "Un hero plein écran avec un grand titre serif, comme une couverture de magazine."],
        ["Le récit", "Des sections éditoriales qui alternent portraits et textes au fil du défilement."],
        ["La boutique", "Un index filtrable par famille (tailoring, soirée, essentiels, accessoires), chaque look relié à ses pièces."]
      ],
      deliverables: ["Site éditorial", "Index filtrable", "Fiches pièces", "Version mobile"],
      stack: ["React 19", "Vite", "Tailwind CSS 4", "Motion"],
      cover: "img/tech/lookbook-1.webp", mobile: "img/tech/lookbook-m.webp",
      gallery: ["img/tech/lookbook-1.webp", "img/tech/lookbook-2.webp", "img/tech/lookbook-3.webp", "img/tech/lookbook-4.webp", "img/tech/lookbook-m.webp"]
    }
  ],

  // Méthode du studio (texte de la maquette de R).
  method: [
    ["Écouter", "Lire la marque", "Deux longs échanges. Nous cartographions le fondateur, l’audience et le silence entre les deux."],
    ["Cadrer", "Construire le monde", "Mood, palette, typo, voix, décor. La grammaire de la marque avant la première image."],
    ["Produire", "Diriger les plans", "CGI, photo, IA, choisis plan par plan, jamais par défaut. Chaque image gagne sa place."],
    ["Livrer", "Livrer le film", "Images fixes, motion, guidelines, surfaces digitales. Un kit complet, et un studio encore en ligne."]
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
