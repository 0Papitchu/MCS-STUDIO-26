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
      id: "southside", side: "design", title: "South Side", sub: "Paris XVe", year: "",
      type: "Design textile · Collection streetwear",
      role: "Design textile, typographie, mises en scène produit",
      desc: "Une collection streetwear signée Maison Carole : t-shirts et vestes de survêtement autour du lettrage South Side Paris XVe.",
      context: "South Side raconte un quartier : le XVe arrondissement, vu à travers le vestiaire sportswear de Maison Carole. La collection devait garder la rose et la typographie de la marque tout en ayant sa propre identité.",
      process: [
        ["Le lettrage", "Un titre condensé « South Side » associé à « Paris XVe » et à la signature manuscrite Maison Carole."],
        ["Les pièces", "T-shirts et vestes de survêtement, déclinés sur fond crème, bleu électrique et rouge."],
        ["Les mises en scène", "Des planches produit qui présentent chaque pièce de face et de dos avec ses graphismes."]
      ],
      deliverables: ["Lettrage de collection", "Graphismes t-shirt et veste", "Trois planches produit"],
      stack: ["Design textile", "Typographie", "IA générative"],
      cover: "img/design/southside-3.webp", pos: "center",
      gallery: ["img/design/southside-1.webp", "img/design/southside-2.webp", "img/design/southside-3.webp"]
    },
    {
      id: "bags", side: "design", title: "Maison Carole", sub: "Sacs 2026", year: "2026",
      type: "Design produit · Rendus IA",
      role: "Design produit, motifs, rendus",
      desc: "Une série de sacs de voyage en toile et cuir, brodés de la rose Maison Carole, présentés en rendus studio.",
      context: "La rose brodée des vestes devait passer sur un nouvel objet. Le sac de voyage en toile et cuir permettait de garder l’esprit héritage de la marque sur un accessoire.",
      process: [
        ["Le motif", "La rose rouge Maison Carole reprise en grand sur la toile, avec le logo « Home Design Paris »."],
        ["L’objet", "Un sac polochon en toile écrue avec anses, sangles et finitions en cuir."],
        ["Les rendus", "Des rendus produit en lumière naturelle, accompagnés de vidéos de rotation."]
      ],
      deliverables: ["Design de sac", "Rendus produit", "Vidéos de rotation"],
      stack: ["Design produit", "IA générative"],
      cover: "img/design/bags-1.webp", pos: "center",
      gallery: ["img/design/bags-1.webp", "img/design/bags-2.webp"]
    },
    {
      id: "ski", side: "design", title: "Maison Carole", sub: "Capsule ski", year: "",
      type: "Design textile · Capsule",
      role: "Design textile, fiche produit, direction artistique",
      desc: "Une capsule hiver de luxe : ensemble de ski brodé, skis aux couleurs de la marque et bomber bordeaux.",
      context: "Maison Carole voulait une capsule pour l’hiver, entre vestiaire de montagne et pièces de ville, sans perdre ses codes : bordeaux, crème et roses.",
      process: [
        ["L’ensemble", "Veste et pantalon de ski crème à bandes bordeaux, brodés de roses, avec la paire de skis assortie."],
        ["La pièce forte", "Un bomber bordeaux couvert d’imprimés et de broderies Maison Carole."],
        ["La fiche", "Une fiche produit avec matières (tissu technique imperméable, isolation thermique), tailles et genre."]
      ],
      deliverables: ["Ensemble de ski", "Bomber", "Fiche produit", "Films de campagne"],
      stack: ["Design textile", "Vidéo"],
      cover: "img/design/ski-2.webp",
      gallery: ["img/design/ski-1.webp", "img/design/ski-2.webp"]
    },
    {
      id: "tracksuit", side: "design", title: "Type of Print", sub: "Vestes de survêtement", year: "",
      type: "Design textile · Imprimés",
      role: "Design textile, motifs, recherche d’imprimés",
      desc: "Une étude d’imprimés pour la veste de survêtement : roses en gravure, monogrammes et emblèmes « Established 2021 ».",
      context: "La veste de survêtement est la pièce signature de Maison Carole. Cette étude cherche jusqu’où l’imprimé peut aller sur une même coupe.",
      process: [
        ["La coupe", "Une seule veste zippée à col montant, présentée de face et de dos."],
        ["Les imprimés", "Rose gravée, couronne de texte « Maison Carole Industrie », roses bleues sur fond blanc."],
        ["Les variantes", "Bordeaux, blanc et bleu, pour tester le motif sur plusieurs couleurs."]
      ],
      deliverables: ["Étude d’imprimés", "Variantes couleur"],
      stack: ["Design textile"],
      cover: "img/design/tracksuit-1.webp", pos: "center",
      gallery: ["img/design/tracksuit-1.webp", "img/design/tracksuit-2.webp"]
    },
    {
      id: "hoodie", side: "design", title: "Maison Carole", sub: "Hoodies", year: "",
      type: "Design textile · Graphismes",
      role: "Design textile, graphismes",
      desc: "Une série de hoodies : roses rouges, lettrage vertical Maison Carole et message « Trust Yourself » au dos.",
      context: "Le hoodie est la pièce la plus portée d’une marque streetwear. Il fallait des graphismes simples à produire et reconnaissables de loin.",
      process: [
        ["Le dos", "Un grand visuel au dos : lettrage vertical et roses, ou message « Trust Yourself »."],
        ["La face", "Un petit logo brodé et une rose sur la poitrine."],
        ["La présentation", "Maquettes face et dos sur fond uni."]
      ],
      deliverables: ["Graphismes hoodie", "Maquettes face et dos"],
      stack: ["Design textile"],
      cover: "img/design/hoodie-1.webp", pos: "center",
      gallery: ["img/design/hoodie-1.webp", "img/design/hoodie-2.webp"]
    },
    {
      id: "fiches", side: "design", title: "Maison Carole", sub: "Fiches produit", year: "",
      type: "Direction artistique · Print",
      role: "Mise en page, direction artistique",
      desc: "Les fiches produit du site maisoncarole.fr : la pièce de face et de dos, l’illustration et les informations techniques.",
      context: "Chaque pièce devait avoir une fiche à la fois belle et utile, pour la boutique en ligne comme pour les ateliers.",
      process: [
        ["La mise en page", "La pièce de face et de dos, avec une illustration au centre (roses, cheval au galop)."],
        ["Les informations", "Un bandeau bordeaux avec nom, catégorie, genre, tailles, matière et coupe."],
        ["La signature", "Le logo manuscrit Maison Carole et l’adresse du site."]
      ],
      deliverables: ["Gabarit de fiche produit", "Fiches vestes"],
      stack: ["Mise en page", "Illustration"],
      cover: "img/design/fiches-1.webp", pos: "center",
      gallery: ["img/design/fiches-1.webp", "img/design/fiches-2.webp"]
    },
    {
      id: "techpacks", side: "design", title: "Tech packs", sub: "Fiches techniques", year: "",
      type: "Développement produit",
      role: "Fiches techniques vêtement",
      desc: "Les fiches techniques qui partent en atelier : dessins à plat, mesures, broderies, étiquettes et matières.",
      context: "Entre le dessin et la pièce finie, il y a le tech pack. C’est le document que l’usine suit pour produire le vêtement.",
      process: [
        ["Les dessins à plat", "La pièce de face, de dos et de profil, avec les coutures et les détails."],
        ["Les détails", "Broderies, logos, étiquettes et hang tags placés et mesurés."],
        ["Les matières", "Le tissu, sa composition et les couleurs de référence."]
      ],
      deliverables: ["Tech pack complet", "Hoodie et sweatpants"],
      stack: ["Tech pack", "Développement produit"],
      cover: "img/design/techpacks-1.webp", pos: "center",
      gallery: ["img/design/techpacks-1.webp"]
    },

    {
      id: "skillbar", side: "tech", group: "main", title: "SkillBar", sub: "Skills IA et serveur MCP", year: "2026", url: "https://skillbar-app.vercel.app", producthunt: "https://www.producthunt.com/products/skillbar",
      type: "Agents & MCP · Produit IA",
      role: "Conception produit, design, développement, lancement",
      desc: "Une plateforme de « skills » IA avec son serveur MCP : on décrit un outil, Claude le forge, on le teste, puis on l’appelle depuis le clavier, Claude Code ou Cursor.",
      context: "Les assistants IA restent coincés dans la conversation. SkillBar part d’une autre idée : des outils IA courts et précis, qu’on lance en trois frappes de clavier comme une commande, et que d’autres agents peuvent appeler à leur tour.",
      process: [
        ["La forge", "On décrit un besoin en langage courant. L’API Claude le transforme en skill structuré, avec un modèle pour concevoir et un modèle plus léger pour exécuter."],
        ["Le serveur MCP", "Un serveur MCP (Model Context Protocol) expose les skills comme des outils utilisables dans Claude Code et Cursor, avec OAuth et clés d’API hachées."],
        ["L’évaluation", "Des cas de test générés automatiquement comparent les skills entre eux. Chaque exécution enregistre ses tokens, son coût et sa latence."],
        ["Le produit", "Comptes, base Postgres avec règles d’accès par ligne, paiement Stripe, mise en ligne sur Vercel et lancement sur Product Hunt."]
      ],
      deliverables: ["Serveur MCP", "Forge de skills", "Banc de test des skills", "Barre de commande", "Site et paiement"],
      stack: ["TypeScript", "React", "Claude API", "MCP", "Gemini", "Supabase", "Stripe", "Vercel"],
      video: "videos/skillbar.mp4", poster: "videos/skillbar.jpg",
      cover: "img/tech/skillbar-1.webp", mobile: "img/tech/skillbar-m.webp",
      gallery: ["img/tech/skillbar-1.webp", "img/tech/skillbar-2.webp", "img/tech/skillbar-3.webp", "img/tech/skillbar-4.webp", "img/tech/skillbar-m.webp", "videos/vertical/skillbar-vertical.mp4"]
    },
    {
      id: "phantom", side: "tech", group: "main", title: "Phantom", sub: "Agent qui voit, écoute et agit", year: "2026", repo: "https://github.com/0Papitchu/PHANTOM-DEVPOST-HACKATHON",
      type: "Agent IA multimodal",
      role: "Conception, architecture de l’agent, développement",
      desc: "Un agent IA qui pilote une interface par la vision et la voix, comme une personne : il regarde l’écran, comprend la consigne et clique, sans accès au code de la page.",
      context: "Beaucoup de logiciels métier n’ont pas d’API. Phantom contourne le problème : au lieu de lire le code de la page, il regarde des captures d’écran et décide où cliquer et quoi saisir. Projet construit pour le Gemini Live Agent Challenge, catégorie UI Navigator. L’image montre l’interface au repos, avant le lancement d’une session.",
      process: [
        ["La boucle", "Trois agents se relaient : le premier capture l’écran, le deuxième l’analyse avec Gemini 2.5 Flash, le troisième exécute l’action avec Playwright."],
        ["La consigne", "On parle ou on écrit. Le serveur FastAPI suit la session en temps réel par WebSocket et affiche chaque étape."],
        ["La tenue en charge", "Reprise automatique avec délai croissant quand un appel au modèle échoue, conteneur Docker et services Google Cloud."]
      ],
      deliverables: ["Pipeline de trois agents", "Interface de contrôle", "Commande vocale", "Code source public"],
      stack: ["Python", "Gemini 2.5", "Google ADK", "FastAPI", "Playwright", "Docker", "Google Cloud"],
      cover: "img/tech/phantom-1.webp",
      gallery: ["img/tech/phantom-1.webp"]
    },
    {
      id: "saniform", side: "tech", group: "main", title: "SaniForm", sub: "SaaS pour instituts de formation", year: "2026",
      type: "SaaS métier · Automatisation comptable",
      role: "Cadrage métier, conception produit, interface, développement",
      desc: "Un logiciel SaaS pour les instituts de formation sanitaire et sociale (IFSI, IFAS) : élèves, présences, notes, facturation et exports comptables.",
      context: "Les instituts de formation paramédicale gèrent des centaines d’élèves, des stages, des financements multiples et des déclarations régionales, souvent dans des tableurs. SaniForm regroupe tout dans un seul outil, pour plusieurs établissements. Les écrans montrés ici utilisent des données de démonstration.",
      process: [
        ["Le tableau de bord", "Une vue de pilotage par établissement : élèves, chiffre d’affaires, taux de recouvrement, alertes d’échéances et de retards de paiement."],
        ["Le suivi des élèves", "Saisie des présences et des heures de stage, synthèse d’assiduité par élève, notes et bulletins, attestations."],
        ["La facturation", "Factures, avoirs et règlements avec financements multiples (élève, région, employeur), relances et exports comptables."],
        ["La fiabilité", "Droits par établissement, double authentification, limitation de débit, revue de sécurité et suite de tests automatisés."]
      ],
      deliverables: ["Application multi-établissements", "Tableau de bord", "Facturation", "Site de présentation"],
      stack: ["React", "TypeScript", "Node", "Express", "Drizzle", "SQLite", "Docker"],
      video: "videos/saniform.mp4", poster: "videos/saniform.jpg",
      cover: "img/tech/saniform-1.webp",
      gallery: ["img/tech/saniform-1.webp", "img/tech/saniform-2.webp", "img/tech/saniform-3.webp", "img/tech/saniform-4.webp", "videos/long/saniform-presentation.mp4", "videos/long/saniform-demo.mp4", "videos/vertical/saniform-vertical.mp4"]
    },
    {
      id: "alpine", side: "tech", group: "main", title: "Alpine", sub: "App iOS de ski", year: "2026", appstore: "https://apps.apple.com/fr/app/alpine-snow-report-ski/id6842598170",
      type: "Application mobile · App Store",
      role: "Produit, design, développement, publication",
      desc: "Une app iPhone publiée sur l’App Store : cartes 3D des pistes, itinéraires à ton niveau, enneigement et météo à 7 jours pour 100 stations des Alpes.",
      context: "Sur les pistes, on jongle entre un plan papier, une app météo et le site de la station. Alpine réunit tout dans une seule app, en français et en anglais, de la carte au suivi de la journée.",
      process: [
        ["La carte", "Relief, pistes et remontées en 3D, à partir des données OpenSkiMap."],
        ["L’itinéraire", "On choisit un sommet et une couleur maximum. L’app calcule l’enchaînement de pistes et de remontées, puis guide en vue embarquée."],
        ["La mise en marché", "Achats intégrés, mesure d’usage, tests unitaires et publication sur l’App Store en décembre 2026."]
      ],
      deliverables: ["App iPhone publiée", "Cartes 3D", "Calcul d’itinéraire", "Achats intégrés"],
      stack: ["React Native", "Expo", "TypeScript", "MapLibre", "RevenueCat", "PostHog"],
      cover: "img/tech/alpine-cover.webp",
      gallery: ["img/tech/alpine-cover.webp", "img/tech/alpine-carte-m.webp", "img/tech/alpine-route-m.webp", "img/tech/alpine-neige-m.webp", "img/tech/alpine-journee-m.webp", "img/tech/alpine-stations-m.webp", "videos/vertical/alpine-vertical.mp4"]
    },
    {
      id: "hextrace", side: "tech", group: "ia", title: "HexTrace", sub: "Carte des cyberattaques 2026", year: "2026", repo: "https://github.com/0Papitchu/HEXTRACE",
      type: "Données · Visualisation",
      role: "Pipeline de données, visualisation, développement",
      desc: "Une carte radiale interactive des cyberattaques de 2026, alimentée par neuf sources publiques.",
      context: "Les incidents de sécurité sont publics mais éparpillés. HexTrace les rassemble et les rend lisibles d’un coup d’œil, par secteur, par groupe et par faille.",
      process: [
        ["La collecte", "Un pipeline Python agrège neuf sources publiques, dont RansomLook, CISA KEV, Have I Been Pwned et CERT-FR."],
        ["La carte", "Un rendu canvas où chaque bande est un secteur et chaque trait relie des attaques réelles."],
        ["L’exploration", "Recherche, filtres par groupe et par faille, chronologie, version mobile."]
      ],
      deliverables: ["Pipeline de données", "Carte interactive", "Code source public"],
      stack: ["Python", "React", "TypeScript", "Canvas", "Express"],
      cover: "img/tech/hextrace-1.webp", mobile: "img/tech/hextrace-m.webp",
      gallery: ["img/tech/hextrace-1.webp", "img/tech/hextrace-m.webp"]
    },
    {
      id: "campus", side: "tech", group: "ia", title: "Campus 3D", sub: "Bureau d’agents simulés", year: "2026", repo: "https://github.com/0Papitchu/CAMPUS-3D-MULTI-AGENTS",
      type: "Prototype · Interface d’agents",
      role: "Design d’interaction et développement",
      desc: "Un prototype en 3D qui imagine le poste de pilotage d’une équipe d’agents IA : qui travaille, sur quoi, dans quel pôle. Les agents y sont simulés.",
      context: "Quand plusieurs agents tournent en même temps, un journal de lignes ne suffit plus. Ce prototype explore une autre interface : un bureau vu d’en haut où l’activité se lit d’un regard.",
      process: [
        ["La scène", "Un campus isométrique en Three.js, avec un pôle par métier."],
        ["Les agents", "Des agents simulés qui se déplacent, changent d’état et publient leur activité."],
        ["Le pilotage", "Un volet pour suivre l’équipe, ses compétences et son journal."]
      ],
      deliverables: ["Prototype interactif", "Code source public"],
      stack: ["Three.js", "React", "TypeScript", "Vite"],
      cover: "img/tech/campus-1.webp",
      gallery: ["img/tech/campus-1.webp"]
    },
    {
      id: "knowly", side: "tech", group: "ia", title: "Knowly", sub: "Apprendre partout", year: "2026",
      type: "Plateforme d’apprentissage · Web et mobile",
      role: "Design d’interface, développement web et mobile",
      desc: "Une plateforme d’apprentissage gamifiée pour l’IA, le code et l’anglais, en version web et en application mobile.",
      context: "Apprendre l’IA, le code ou l’anglais demande de la régularité. Knowly découpe les sujets en leçons courtes et pratiques, avec une progression qui donne envie de revenir.",
      process: [
        ["Le catalogue", "Quatre familles de cours : IA et tech, code, anglais, compétences professionnelles."],
        ["L’expérience", "Un terrain de jeu IA, des parcours guidés et une progression gamifiée."],
        ["L’offre", "Une formule gratuite, une formule Pro et un accès à vie, sur le web et sur mobile."]
      ],
      deliverables: ["Site web", "Application mobile", "Pages cours et tarifs"],
      stack: ["React", "Vite", "Tailwind", "shadcn/ui", "Expo", "Express"],
      video: "videos/knowly.mp4", poster: "videos/knowly.jpg",
      cover: "img/tech/knowly-1.webp", mobile: "img/tech/knowly-m.webp",
      gallery: ["img/tech/knowly-1.webp", "img/tech/knowly-2.webp", "img/tech/knowly-3.webp", "img/tech/knowly-4.webp", "img/tech/knowly-m.webp", "videos/vertical/knowly-vertical.mp4"]
    },
    {
      id: "techpack-ai", side: "tech", group: "ia", title: "TechPack.AI", sub: "Tech packs générés par IA", year: "2026",
      type: "Outil IA · Mode",
      role: "Conception produit et développement",
      desc: "Un outil qui transforme une idée de vêtement en tech pack prêt pour la production, grâce à l’IA.",
      context: "Faire un tech pack prend des heures et demande un savoir technique. TechPack.AI part d’une description de la pièce pour générer le dossier technique que l’atelier attend.",
      process: [
        ["L’entrée", "On décrit la pièce : type, matières, détails, broderies."],
        ["La génération", "L’IA produit les sections du tech pack : mesures, matières, finitions."],
        ["L’accueil", "Une page d’accueil sobre, sur ordinateur et sur mobile."]
      ],
      deliverables: ["Outil web", "Génération par IA", "Version mobile"],
      stack: ["React", "Vite", "Gemini"],
      video: "videos/techpack.mp4", poster: "videos/techpack.jpg",
      cover: "img/tech/techpack-1.webp", mobile: "img/tech/techpack-m.webp",
      gallery: ["img/tech/techpack-1.webp", "img/tech/techpack-m.webp"]
    },
    {
      id: "aura", side: "tech", group: "web", title: "Aura", sub: "Quiet living", year: "2026",
      type: "Site e-commerce · Concierge IA",
      role: "Design d’interface et développement front",
      desc: "Un site e-commerce éditorial pour une marque d’objets tech au design organique, avec un concierge IA.",
      context: "Aura vend de la technologie qui se fait oublier : lampes, enceintes, tablettes en matières chaudes. Le site devait ressembler à un magazine de décoration plus qu’à une boutique d’électronique.",
      process: [
        ["L’ambiance", "Un hero plein écran « Quiet living », des tons pierre et une typographie serif."],
        ["La boutique", "Une collection en grille, des fiches produit et un panier."],
        ["Le journal", "Des articles sur les matières et le design, et un concierge IA qui répond aux clients."]
      ],
      deliverables: ["Site e-commerce", "Journal éditorial", "Concierge IA", "Version mobile"],
      stack: ["React", "TypeScript", "Vite", "Gemini"],
      video: "videos/aura.mp4", poster: "videos/aura.jpg",
      cover: "img/tech/aura-1.webp", mobile: "img/tech/aura-m.webp",
      gallery: ["img/tech/aura-1.webp", "img/tech/aura-2.webp", "img/tech/aura-3.webp", "img/tech/aura-4.webp", "img/tech/aura-m.webp", "videos/vertical/aura-vertical.mp4"]
    },
    {
      id: "runway", side: "tech", group: "web", title: "Maison Carole", sub: "Défilé interactif", year: "2026",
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
      id: "lookbook", side: "tech", group: "web", title: "Maison Carole", sub: "Lookbook e-commerce", year: "2026",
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
    },
    {
      id: "maestro", side: "tech", group: "web", title: "Maestro Paris", sub: "E-commerce streetwear", year: "2026", url: "https://maestro-paris-pz4u.vercel.app",
      type: "Site e-commerce · Mode",
      role: "Design d’interface et développement",
      desc: "Le site e-commerce d’une marque streetwear parisienne : collections, boutique et univers ski.",
      context: "Maestro Paris mélange culture urbaine parisienne et vêtements techniques de montagne. Le site met les collections en avant avec de grandes images et une boutique simple.",
      process: [
        ["L’ouverture", "Un hero plein écran tourné dans la neige, avec l’accès direct à la collection."],
        ["La boutique", "Fiches produit avec prix barrés, tri et filtres, collections Moumouth et Survet."],
        ["Les archives", "Une page Saison 25 qui garde les anciennes collections visibles."]
      ],
      deliverables: ["Site e-commerce", "Pages collections", "Version mobile", "Mise en ligne"],
      stack: ["Next.js", "React", "Tailwind", "Radix UI", "Vercel"],
      cover: "img/tech/maestro-1.webp", mobile: "img/tech/maestro-m.webp",
      gallery: ["img/tech/maestro-1.webp", "img/tech/maestro-2.webp", "img/tech/maestro-3.webp", "img/tech/maestro-4.webp", "img/tech/maestro-m.webp"]
    },
    {
      id: "neural", side: "tech", group: "web", title: "AI Fashion", sub: "Neural Studio", year: "2025",
      type: "Site immersif · 3D",
      role: "Design et développement",
      desc: "Un site immersif en 3D pour un studio de mode assisté par IA.",
      context: "Le studio voulait un site qui se vit plus qu’il ne se lit : une entrée en 3D, du mouvement, et la mode au centre.",
      process: [
        ["La scène", "Une scène 3D avec des lettres monumentales et des courbes en mouvement."],
        ["Le récit", "Un défilement qui fait entrer dans le studio, animé avec GSAP et Framer Motion."],
        ["Le mobile", "Une version mobile qui garde la scène 3D."]
      ],
      deliverables: ["Site immersif", "Scène 3D", "Version mobile"],
      stack: ["React", "Three.js", "GSAP", "Framer Motion", "Vite"],
      video: "videos/fashionai.mp4", poster: "videos/fashionai.jpg",
      cover: "img/tech/neural-1.webp", mobile: "img/tech/neural-m.webp",
      gallery: ["img/tech/neural-1.webp", "img/tech/neural-m.webp"]
    },
    {
      id: "fashai", side: "tech", group: "web", title: "FASH AI", sub: "Studio créatif IA", year: "2025",
      type: "Site vitrine · Portfolio",
      role: "Design et développement",
      desc: "Le site d’une agence IA pour marques de luxe : films, campagnes, galerie interactive et blog.",
      context: "FASH AI présente des films et des campagnes de luxe faits avec l’IA. Le site devait rester très sobre pour laisser la place aux images.",
      process: [
        ["L’entrée", "Une page d’ouverture « Enter the portal » et une présentation en serif."],
        ["La galerie", "Une galerie interactive et un portfolio filtrable."],
        ["Le contenu", "Un blog sur l’IA dans les industries créatives et une newsletter."]
      ],
      deliverables: ["Site vitrine", "Galerie interactive", "Blog", "Version mobile"],
      stack: ["React", "TypeScript", "Vite", "Tailwind"],
      video: "videos/fashai.mp4", poster: "videos/fashai.jpg",
      cover: "img/tech/fashai-4.webp", mobile: "img/tech/fashai-m.webp",
      gallery: ["img/tech/fashai-4.webp", "img/tech/fashai-1.webp", "img/tech/fashai-5.webp", "img/tech/fashai-6.webp", "img/tech/fashai-3.webp", "img/tech/fashai-7.webp", "img/tech/fashai-m.webp"]
    }

  ],

  // Méthode du studio (texte de la maquette de R).
  method: [
    ["Écouter", "Lire la marque", "Deux longs échanges. Nous cartographions le fondateur, l’audience et le silence entre les deux."],
    ["Cadrer", "Construire le monde", "Mood, palette, typo, voix, décor. La grammaire de la marque avant la première image."],
    ["Produire", "Diriger les plans", "CGI, photo, IA, choisis plan par plan, jamais par défaut. Chaque image gagne sa place."],
    ["Livrer", "Livrer le film", "Images fixes, motion, guidelines, surfaces digitales. Un kit complet, et un studio encore en ligne."]
  ],

  // Méthode côté Tech-IA.
  methodTech: [
    ["Comprendre", "Partir du métier", "Je regarde le travail tel qu’il se fait : les tableurs, les ressaisies, les exceptions. C’est là que se trouve le bon cas d’usage."],
    ["Cadrer", "Choisir le bon outil", "Un agent, un simple appel de modèle ou une règle classique. L’IA seulement là où elle fait mieux."],
    ["Construire", "Un produit utilisable", "Interface, données, droits d’accès et intégrations, dans un même cycle, avec des agents de code comme Claude Code."],
    ["Mettre en ligne", "Mesurer et corriger", "Tests, suivi du coût et de la latence, puis itérations sur ce que font les vrais utilisateurs."]
  ],

  // Ce que demandent les offres tech IA, et le projet qui le montre.
  proofs: [
    { need: "Agents IA", how: "Trois agents en boucle qui voient l’écran, décident et agissent.", tools: "Gemini, Google ADK, Playwright", open: "phantom" },
    { need: "MCP et outils pour agents", how: "Un serveur MCP avec OAuth, appelé depuis Claude Code et Cursor.", tools: "MCP SDK, Claude API", open: "skillbar" },
    { need: "Évaluation et suivi des modèles", how: "Skills comparés sur des tests générés, tokens, coût et latence enregistrés.", tools: "Claude, Gemini, Supabase", open: "skillbar" },
    { need: "Automatisation métier", how: "Élèves, factures multi-financeurs, relances et exports comptables dans un seul SaaS.", tools: "React, Node, Docker", open: "saniform" },
    { need: "Données structurées par l’IA", how: "Des fiches Google Maps transformées en diagnostic, email et SMS prêts à envoyer.", tools: "Gemini, Firebase", url: "https://github.com/0Papitchu/RESTAU-TRACKER-PROSPECT", name: "RestoRadar" },
    { need: "Produit livré de bout en bout", how: "Une app iPhone conçue, codée, testée et publiée sur l’App Store.", tools: "React Native, Expo", open: "alpine" }
  ],

  // Index de tous les projets tech (descriptions reprises des dépôts GitHub).
  index: [
    { name: "RestoRadar", what: "Outil de prospection de restaurants : repère les établissements sur Google Maps, puis Gemini rédige le diagnostic, l’email et le SMS d’approche.", tags: "Automatisation IA · Gemini", year: "2026", url: "https://github.com/0Papitchu/RESTAU-TRACKER-PROSPECT" },
    { name: "GAO — GEO Audit Toolkit", what: "Boîte à outils qui mesure si une marque est citée par les modèles de langage (référencement dans les IA).", tags: "IA · Python", year: "2026" },
    { name: "Genesis Edit", what: "Éditeur vidéo en ligne avec comptes, base de données et stockage des médias.", tags: "App · Next.js · Clerk · Neon · S3", year: "2026" },
    { name: "OMNI-APP", what: "Application mobile au style néon, avec un backend Python.", tags: "App mobile · Expo · Python", year: "2026" },
    { name: "Carnet de voyage", what: "Planificateur de voyages en application mobile.", tags: "App mobile · Expo", year: "2026" },
    { name: "Aether", what: "Application de sport.", tags: "App · TypeScript", year: "2026" },
    { name: "PRESQUE", what: "Catalogue en ligne de 48 idées d’applications, généré par un script Python.", tags: "Site · Python", year: "2026", url: "https://0papitchu.github.io/presque/" },
    { name: "AI Coach", what: "Coach IA pour tenir ses objectifs du quotidien.", tags: "IA", year: "2025" },
    { name: "Scripts Ollama", what: "Lancer ou télécharger des modèles IA locaux en quelques secondes, sur n’importe quelle machine.", tags: "IA locale · PowerShell", year: "2025" },
    { name: "GBPBot", what: "Bot de trading automatisé sur Solana.", tags: "Bot · Python", year: "2026" }
  ]
};
