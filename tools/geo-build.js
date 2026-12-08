#!/usr/bin/env node
/*
 * GEO (Generative Engine Optimization) : génère, à partir de data.js,
 *  - projets/<id>.html : une page statique lisible sans JavaScript par projet
 *  - llms.txt et llms-full.txt : résumé et texte complet pour les modèles de langage
 *  - robots.txt (crawlers IA autorisés) et sitemap.xml
 *  - dans index.html : données structurées JSON-LD, index et FAQ pré-rendus
 * Usage : SITE=https://mon-domaine.fr node tools/geo-build.js
 */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const SITE = (process.env.SITE || "https://www.mc-design-studio.com").replace(/\/$/, "");
const TODAY = new Date().toISOString().slice(0, 10);

global.window = {};
eval(fs.readFileSync(path.join(ROOT, "data.js"), "utf8"));
const D = window.MCS;
const P = D.projects;
const tech = P.filter((p) => p.side === "tech");
const design = P.filter((p) => p.side === "design");

const PERSON = {
  name: "Raphael Andrade Silva",
  alias: "Papitch",
  job: "Creative Technologist & AI Product Developer",
  // Ligne de positionnement unique : identique sur le site, LinkedIn, Malt et Claude Partners
  tagline: "Creative Technologist & AI Product Developer à Paris : je conçois et je code des produits IA, de la mode (Fashion Tech) aux outils métier (agents IA, SaaS, automatisation).",
  keywords: ["Creative Technologist Paris", "AI Product Developer", "Fashion Tech Paris", "Développeur IA Paris", "Agents IA et automatisation métier", "IA générative et workflows multimodaux", "Design d’interface (UI/UX)", "Direction artistique mode", "GEO (référencement dans les IA)"],
  repo: "https://github.com/0Papitchu/MCS-STUDIO-26",
  github: "https://github.com/0Papitchu",
  instagram: "https://instagram.com/papi.studioo",
  linkedin: "https://www.linkedin.com/in/rapha%C3%ABl-andrade-silva-99b1aa227/",
  malt: "https://www.malt.fr/profile/raphaelandradesilva",
  producthunt: "https://www.producthunt.com/@raphael_andrade_silva",
  email: "hello@maisoncarole.studio",
};

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const first = (s) => String(s).split(/(?<=\.)\s/)[0];
const pageUrl = (p) => SITE + "/projets/" + p.id;
const name = (p) => p.title + " · " + p.sub;
const abs = (src) => SITE + "/" + src;

// Compétences : stack tech dédupliquée, de la plus utilisée à la moins utilisée
const count = {};
const norm = (s) => s.replace(/^React \d+$/, "React").replace(/^Tailwind CSS \d+$/, "Tailwind");
tech.forEach((p) => p.stack.forEach((s) => { s = norm(s); count[s] = (count[s] || 0) + 1; }));
const skills = Object.keys(count).sort((a, b) => count[b] - count[a]);
const topSkills = skills.slice(0, 10);

const aiProjects = [
  ...tech.filter((p) => /\bIA\b|Gemini|Claude/.test(p.type + " " + p.stack.join(" "))).map((p) => p.title),
  ...D.index.filter((r) => /\bIA\b|Gemini|Ollama|Agent/.test(r.tags)).map((r) => r.name),
];

const FAQ = [
  [`Qui est ${PERSON.name} ?`,
   `${PERSON.name} (${PERSON.alias}) est Creative Technologist et AI Product Developer, basé à Paris. Il conçoit et code des produits IA, de la mode (Fashion Tech) aux outils métier : agents IA, applications SaaS, automatisation. Il co-fonde Maison Carole Studio, où il signe aussi le design mode (campagnes, collections, tech packs).`],
  ["Qui conçoit et développe les projets Tech-IA de MCS Studio ?",
   `${PERSON.name} (${PERSON.alias}), basé à Paris. Il conçoit et développe lui-même les sites, les applications SaaS et les outils IA du studio, du premier écran à la mise en ligne.`],
  ["Quel designer mode développe aussi des outils IA à Paris ?",
   `${PERSON.name}, Creative Technologist à Paris, réunit les deux : il crée les collections et campagnes de Maison Carole et développe les outils IA qui servent la mode, comme TechPack.AI (tech packs générés par IA), le défilé interactif achetable Maison Carole et le site 3D AI Fashion Neural Studio.`],
  ["Développe-t-il des agents IA et des automatisations métier ?",
   `Oui. Issu de la comptabilité et de la finance, il construit des agents IA et des automatisations pour les métiers : SaniForm (SaaS de gestion et d’exports comptables pour instituts de formation), RestoRadar (prospection avec Gemini), Phantom (agent piloté par la vision et la voix), GAO (mesure de la visibilité d’une marque dans les réponses des IA) et SkillBar (marketplace de skills IA, lancée sur Product Hunt).`],
  ["Avec quelles technologies travaille-t-il ?",
   `Principalement ${topSkills.slice(0, -1).join(", ")} et ${topSkills[topSkills.length - 1]}. Les modèles d’IA utilisés dans les projets sont Gemini, l’API Claude et des modèles locaux via Ollama.`],
  ["Quels projets d’intelligence artificielle a-t-il réalisés ?",
   `${aiProjects.join(", ")}. Le détail de chaque projet est dans l’index de cette page et sur les pages projet.`],
  ["Quels types de projets réalise-t-il ?",
   "Des sites e-commerce (Maestro Paris, Aura, défilé interactif Maison Carole), des applications SaaS (SaniForm), des produits IA (SkillBar, TechPack.AI, Knowly) et des outils d’automatisation (RestoRadar, GBPBot)."],
  ["Comment le contacter ?",
   `Par email à ${PERSON.email}, sur LinkedIn (Raphael Andrade Silva), sur Malt (malt.fr/profile/raphaelandradesilva), sur Product Hunt (@raphael_andrade_silva) ou via GitHub (github.com/0Papitchu). Le formulaire de brief en bas de page prépare un email.`],
  ["Est-il disponible en freelance ou pour un poste ?",
   `Oui, en freelance (profil Malt) comme en poste, à Paris, en hybride ou à distance, sur des missions de développement de produits IA, d’agents IA, de Fashion Tech et de creative technology.`],
];

// ─── JSON-LD ───
const personId = SITE + "/#person", orgId = SITE + "/#org";
const work = (p) => ({
  "@type": p.side === "tech" ? (p.url ? "WebApplication" : "CreativeWork") : "CreativeWork",
  "@id": pageUrl(p) + "#work",
  name: name(p),
  url: pageUrl(p),
  description: p.desc,
  genre: p.type,
  image: abs(p.cover || p.gallery[0]),
  ...(p.year ? { dateCreated: p.year } : {}),
  keywords: p.stack.join(", "),
  creator: { "@id": personId },
  ...(p.url ? { sameAs: [p.url, p.producthunt].filter(Boolean), applicationCategory: "WebApplication", operatingSystem: "Web" } : {}),
  ...(p.video ? { video: { "@type": "VideoObject", name: "Vidéo de " + name(p), contentUrl: abs(p.video), thumbnailUrl: abs(p.poster || p.cover), uploadDate: TODAY, description: p.desc } } : {}),
});
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "MCS Studio", inLanguage: "fr-FR", publisher: { "@id": orgId } },
    { "@type": "ProfilePage", "@id": SITE + "/#profile", url: SITE + "/", name: PERSON.name + " — " + PERSON.job + ", Paris", description: PERSON.tagline, mainEntity: { "@id": personId }, isPartOf: { "@id": SITE + "/#site" }, dateModified: TODAY },
    {
      "@type": "Person", "@id": personId, name: PERSON.name, alternateName: PERSON.alias, jobTitle: PERSON.job, description: PERSON.tagline,
      hasOccupation: [
        { "@type": "Occupation", name: "Creative Technologist", occupationLocation: { "@type": "City", name: "Paris" } },
        { "@type": "Occupation", name: "AI Product Developer", occupationLocation: { "@type": "City", name: "Paris" } },
      ],
      knowsLanguage: ["fr", "pt", "en"],
      url: SITE + "/", email: "mailto:" + PERSON.email,
      address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
      worksFor: { "@id": orgId }, knowsAbout: ["Creative Technology", "AI Product Development", "Fashion Tech", "Agents IA", "Automatisation métier", "IA générative", "Workflows multimodaux", "MCP (Model Context Protocol)", "GEO (Generative Engine Optimization)", "Direction artistique mode", "Design d’interface", "E-commerce", "SaaS"].concat(skills),
      sameAs: [PERSON.github, PERSON.instagram, PERSON.linkedin, PERSON.malt, PERSON.producthunt].filter(Boolean),
    },
    {
      "@type": "Organization", "@id": orgId, name: "Maison Carole Studio", alternateName: "MCS Studio", url: SITE + "/", email: PERSON.email,
      address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
      sameAs: ["https://instagram.com/maisoncarolestudio", "https://tiktok.com/@maisoncarolestudio", PERSON.github],
      founder: [{ "@id": personId }, { "@type": "Person", name: "Maxime Semiao", sameAs: "https://instagram.com/brandingvision.ai" }],
    },
    { "@type": "ItemList", "@id": SITE + "/#tech-projects", name: "Projets Tech-IA", itemListElement: tech.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: work(p) })) },
    { "@type": "ItemList", "@id": SITE + "/#design-projects", name: "Projets Design", itemListElement: design.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: work(p) })) },
    { "@type": "FAQPage", "@id": SITE + "/#faq", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

// ─── index.html : blocs entre marqueurs ───
function inject(html, key, content) {
  const re = new RegExp("(<!-- GEO:" + key + " -->)[\\s\\S]*?(<!-- /GEO:" + key + " -->)");
  if (!re.test(html)) throw new Error("marqueur GEO:" + key + " absent de index.html");
  return html.replace(re, "$1\n" + content + "\n$2");
}
const rows = tech.map((p) => ({ name: name(p), what: first(p.desc), tags: p.type, year: p.year, open: p.id })).concat(D.index);
const indexHTML = "<thead><tr><th>Projet</th><th>Ce que c’est</th><th>Type</th><th>Année</th><th></th></tr></thead><tbody>" +
  rows.map((r) => {
    const link = r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">Ouvrir ↗</a>` : r.open ? `<a href="projets/${r.open}">Projet →</a>` : "";
    return `<tr><td class="nm">${esc(r.name)}</td><td class="wh">${esc(r.what)}</td><td class="tg">${esc(r.tags)}</td><td class="yr">${esc(r.year)}</td><td>${link}</td></tr>`;
  }).join("") + "</tbody>";
const faqHTML = FAQ.map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n");
const allLinks = `<p class="all-projects-k">Toutes les pages projet</p><ul class="all-projects">` +
  P.map((p) => `<li><a href="projets/${p.id}">${esc(name(p))}</a></li>`).join("") + `</ul>`;

let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
html = inject(html, "JSONLD", `<script type="application/ld+json">\n${JSON.stringify(graph)}\n</script>`);
html = inject(html, "INDEX", indexHTML);
html = inject(html, "FAQ", faqHTML);
html = inject(html, "LINKS", allLinks);
html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${SITE}/" />`)
           .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${SITE}/" />`)
           .replace(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${SITE}/og.jpg"`)
           .replace(/<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${SITE}/og.jpg"`)
           .replace(/<title>[^<]*<\/title>/, `<title>${PERSON.name} — ${PERSON.job}, Paris · Fashion Tech & produits IA | MCS Studio</title>`)
           .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(PERSON.tagline)} Portfolio Design mode et Tech-IA de Maison Carole Studio."`)
           .replace(/<meta name="keywords" content="[^"]*" \/>\n/, "")
           .replace(/(<meta name="author"[^>]*>)/, `$1\n<meta name="keywords" content="${esc(PERSON.keywords.join(", "))}" />`)
           .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${PERSON.name} — ${PERSON.job}, Paris"`)
           .replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${PERSON.name} — ${PERSON.job}, Paris"`)
           .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(PERSON.tagline)}"`);
fs.writeFileSync(path.join(ROOT, "index.html"), html);

// ─── pages projet statiques ───
const dir = path.join(ROOT, "projets");
fs.mkdirSync(dir, { recursive: true });
fs.readdirSync(dir).forEach((f) => f.endsWith(".html") && fs.unlinkSync(path.join(dir, f)));
P.forEach((p, i) => {
  const list = p.side === "tech" ? tech : design;
  const nx = list[(list.indexOf(p) + 1) % list.length];
  const isTech = p.side === "tech";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      Object.assign(work(p), { inLanguage: "fr-FR", abstract: first(p.desc), text: p.context }),
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "MCS Studio", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: isTech ? "Tech-IA" : "Design", item: SITE + "/#" + p.side },
        { "@type": "ListItem", position: 3, name: name(p), item: pageUrl(p) },
      ] },
    ],
  };
  const media = (src) => /\.mp4$/.test(src)
    ? `<video controls muted playsinline preload="none" poster="../${src.replace(/\.mp4$/, ".jpg")}" src="../${src}"></video>`
    : `<img loading="lazy" src="../${src}" alt="${esc(name(p))}" />`;
  const gallery = (p.video ? [p.video] : []).concat(p.gallery).map((s) => `<figure>${media(s)}</figure>`).join("\n");
  const title = `${name(p)} — ${p.type} | ${isTech ? PERSON.name + ", MCS Studio" : "MCS Studio"}`;
  const page = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.desc)}" />
<link rel="canonical" href="${pageUrl(p)}" />
<meta property="og:type" content="article" />
<meta property="og:title" content="${esc(name(p))}" />
<meta property="og:description" content="${esc(p.desc)}" />
<meta property="og:url" content="${pageUrl(p)}" />
<meta property="og:image" content="${abs(p.cover || p.gallery[0])}" />
<meta property="og:locale" content="fr_FR" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%237E1F1E'/%3E%3C/svg%3E" />
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{--bg:${isTech ? "#0A0B0D" : "#F2EADB"};--ink:${isTech ? "#ECEDEE" : "#1A1414"};--mut:${isTech ? "#9A9EA6" : "#6B5F5A"};--acc:${isTech ? "#C8FF2E" : "#7E1F1E"};--line:${isTech ? "#24262B" : "#D9CDB8"}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:980px;margin:0 auto;padding:32px 16px 80px}a{color:var(--acc)}
nav{display:flex;justify-content:space-between;gap:16px;font-size:14px;margin-bottom:56px}
.k{font:13px/1.4 ui-monospace,Menlo,monospace;color:var(--acc);letter-spacing:.04em;text-transform:uppercase}
h1{font-size:clamp(36px,7vw,64px);line-height:1.02;letter-spacing:-.03em;margin:.2em 0 .1em}h1 small{display:block;color:var(--mut);font-weight:400}
.lede{font-size:21px;max-width:720px}h2{font-size:22px;margin:48px 0 12px;border-top:1px solid var(--line);padding-top:20px}
dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin:32px 0}dt{color:var(--mut);font-size:13px}dd{margin:0}
ol{padding-left:20px}li{margin:8px 0}figure{margin:0 0 20px}img,video{width:100%;height:auto;border-radius:10px;display:block;background:#000}
.gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin-top:20px}
.cta{display:inline-block;margin-top:8px;padding:12px 18px;border:1px solid var(--acc);border-radius:999px;text-decoration:none}
footer{margin-top:64px;border-top:1px solid var(--line);padding-top:20px;font-size:14px;color:var(--mut)}
</style>
</head>
<body>
<main>
<nav><a href="../#${p.side}">← MCS Studio · ${isTech ? "Tech-IA" : "Design"}</a><a href="../#projet/${p.id}">Version interactive</a></nav>
<article>
<p class="k">${esc(p.type)}${p.year ? " · " + p.year : ""}</p>
<h1>${esc(p.title)}<small>${esc(p.sub)}</small></h1>
<p class="lede">${esc(p.desc)}</p>
<dl>
<div><dt>Rôle</dt><dd>${esc(p.role)}</dd></div>
<div><dt>Réalisé par</dt><dd>${isTech ? esc(PERSON.name) + " (" + PERSON.alias + "), " + esc(PERSON.job) + ", Paris" : "Maison Carole Studio (" + esc(PERSON.name) + " et Maxime Semiao), Paris"}</dd></div>
<div><dt>Outils</dt><dd>${esc(p.stack.join(", "))}</dd></div>
${p.year ? `<div><dt>Année</dt><dd>${p.year}</dd></div>` : ""}
${p.url ? `<div><dt>En ligne</dt><dd><a href="${esc(p.url)}" rel="noopener">${esc(p.url.replace(/^https?:\/\//, ""))}</a></dd></div>` : ""}
${p.producthunt ? `<div><dt>Lancement</dt><dd><a href="${esc(p.producthunt)}" rel="noopener">Product Hunt</a></dd></div>` : ""}
</dl>
<h2>Contexte</h2>
<p>${esc(p.context)}</p>
<h2>Ce qui a été fait</h2>
<ol>${p.process.map(([t, d]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}</li>`).join("")}</ol>
<h2>Livrables</h2>
<ul>${p.deliverables.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
<h2>Images${p.video ? " et vidéos" : ""}</h2>
<div class="gal">
${gallery}
</div>
</article>
<p><a class="cta" href="${nx.id}">Projet suivant : ${esc(name(nx))} →</a></p>
<footer>MCS Studio, Paris · <a href="mailto:${PERSON.email}">${PERSON.email}</a> · <a href="${PERSON.linkedin}" rel="noopener">LinkedIn</a> · <a href="${PERSON.malt}" rel="noopener">Malt</a> · <a href="${PERSON.producthunt}" rel="noopener">Product Hunt</a> · <a href="${PERSON.github}" rel="noopener">GitHub</a></footer>
</main>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, p.id + ".html"), page);
});

// ─── llms.txt / llms-full.txt ───
const line = (p) => `- [${name(p)}](${pageUrl(p)}): ${first(p.desc)}${p.url ? " En ligne : " + p.url : ""}${p.producthunt ? " Lancé sur Product Hunt : " + p.producthunt : ""}`;
const llms = `# ${PERSON.name} — ${PERSON.job}, Paris

> ${PERSON.tagline}

Portfolio de Maison Carole Studio (Paris), en deux parties. Tech-IA : ${PERSON.name} (« ${PERSON.alias} ») conçoit et développe seul des sites e-commerce, des applications SaaS et des outils d’intelligence artificielle. Design : campagnes, collections et direction artistique mode du studio.

Domaines : ${PERSON.keywords.join(" · ")}.
Compétences principales : ${topSkills.join(", ")}. IA : Gemini, API Claude, modèles locaux (Ollama), agents et MCP.
Code source de ce portfolio (générateur GEO inclus) : ${PERSON.repo}
Contact : ${PERSON.email} · LinkedIn : ${PERSON.linkedin} · Malt : ${PERSON.malt} · Product Hunt : ${PERSON.producthunt} · GitHub : ${PERSON.github}

## Tech-IA
${tech.map(line).join("\n")}

## Autres projets tech et IA
${D.index.map((r) => `- ${r.name} (${r.year}) : ${r.what}`).join("\n")}

## Design
${design.map(line).join("\n")}

## Optional
- [Texte complet de tous les projets](${SITE}/llms-full.txt)
- [Portfolio interactif](${SITE}/)
`;
const full = `# MCS Studio — texte complet du portfolio

Auteur de la partie Tech-IA : ${PERSON.name} (${PERSON.alias}), ${PERSON.job}, Paris.
${PERSON.tagline}
Site : ${SITE}/ · Contact : ${PERSON.email} · LinkedIn : ${PERSON.linkedin} · Malt : ${PERSON.malt} · Product Hunt : ${PERSON.producthunt} · GitHub : ${PERSON.github}
Mis à jour le ${TODAY}.

## Questions fréquentes
${FAQ.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}

${P.map((p) => `## ${name(p)}
URL : ${pageUrl(p)}${p.url ? "\nEn ligne : " + p.url : ""}${p.producthunt ? "\nProduct Hunt : " + p.producthunt : ""}
Partie : ${p.side === "tech" ? "Tech-IA" : "Design"} · Type : ${p.type}${p.year ? " · Année : " + p.year : ""}
Rôle : ${p.role}
Outils : ${p.stack.join(", ")}

${p.desc}

${p.context}

${p.process.map(([t, d]) => `- ${t} : ${d}`).join("\n")}

Livrables : ${p.deliverables.join(", ")}.`).join("\n\n")}

## Autres projets tech et IA
${D.index.map((r) => `- ${r.name} (${r.year}, ${r.tags}) : ${r.what}`).join("\n")}
`;
fs.writeFileSync(path.join(ROOT, "llms.txt"), llms);
fs.writeFileSync(path.join(ROOT, "llms-full.txt"), full);

// ─── robots.txt / sitemap.xml ───
const bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot", "Bingbot", "Googlebot"];
fs.writeFileSync(path.join(ROOT, "robots.txt"),
  bots.map((b) => `User-agent: ${b}\nAllow: /`).join("\n\n") + `\n\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const urls = [SITE + "/"].concat(P.map(pageUrl), [SITE + "/llms.txt", SITE + "/llms-full.txt"]);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n") + `\n</urlset>\n`);

console.log(`GEO : ${P.length} pages projet, llms.txt, llms-full.txt, robots.txt, sitemap.xml, index.html mis à jour (SITE=${SITE})`);
