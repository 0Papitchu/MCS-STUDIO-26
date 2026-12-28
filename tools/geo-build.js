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
const NOW = TODAY + "T00:00:00+00:00"; // schema.org : date complète avec fuseau, exigée par Google
const VIDEO_DATE = "2026-12-01T19:59:50+00:00"; // mise en ligne des vidéos (commit db46e72)

global.window = {};
eval(fs.readFileSync(path.join(ROOT, "data.js"), "utf8"));
const D = window.MCS;
const P = D.projects;
const tech = P.filter((p) => p.side === "tech");
const design = P.filter((p) => p.side === "design");

const PERSON = {
  name: "Raphael Andrade Silva",
  alias: "Papitch",
  job: "AI Product Developer & Creative Technologist",
  // Ligne de positionnement unique : identique sur le site, LinkedIn, Malt et Claude Partners
  tagline: "AI Product Developer & Creative Technologist à Paris : je conçois et je code des agents IA, des SaaS métier et des apps, du besoin à la mise en ligne.",
  keywords: ["Développeur IA Paris", "AI Product Developer", "AI Product Builder", "AI Engineer freelance Paris", "IA générative et LLM", "Agents IA", "Serveur MCP (Model Context Protocol)", "Automatisation métier", "SaaS sur mesure", "Claude API et Claude Code", "Gemini", "Product design", "Creative Technologist Paris", "GEO (référencement dans les IA)"],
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

const LANDING = SITE + "/developpeur-ia-freelance-paris";
const FAQ = [
  [`Qui est ${PERSON.name} ?`,
   `${PERSON.name} (${PERSON.alias}) est développeur de produits IA (AI Product Developer) et Creative Technologist, basé à Paris. Il conçoit et code des agents IA, des serveurs MCP, des SaaS métier et des apps. Il dessine aussi l’interface de ses produits. Il vient de la comptabilité et co-fonde Maison Carole Studio.`],
  ["Quels agents IA a-t-il développés ?",
   "Phantom, un agent multimodal qui pilote une interface par la vision et la voix, sans accès au code de la page. Trois agents se relaient pour capturer l’écran, l’analyser avec Gemini 2.5 Flash et agir avec Playwright. Il a été construit pour le Gemini Live Agent Challenge et son code est public sur GitHub."],
  ["A-t-il déjà développé un serveur MCP ?",
   "Oui, pour SkillBar. Son serveur MCP (Model Context Protocol) expose des skills IA comme des outils utilisables dans Claude Code et Cursor, avec OAuth et clés d’API hachées. SkillBar a été lancé sur Product Hunt en février 2026."],
  ["Sait-il automatiser un processus métier ou comptable ?",
   "Oui, c’est son point fort : il a travaillé en comptabilité avant de coder. SaniForm gère les élèves, les présences, la facturation multi-financeurs, les relances et les exports comptables des instituts de formation. RestoRadar transforme des fiches Google Maps en diagnostic, email et SMS de prospection avec Gemini."],
  ["Comment évalue-t-il la qualité d’une IA en production ?",
   "Sur SkillBar, des cas de test générés comparent les skills entre eux, et chaque exécution enregistre ses tokens, son coût et sa latence. GAO, un outil Python, mesure si une marque est citée dans les réponses des modèles d’OpenAI et d’Anthropic."],
  ["Avec quelles technologies travaille-t-il ?",
   "TypeScript, React, Node et Python (FastAPI), avec des LLM par API (Claude, Gemini), MCP et des modèles locaux via Ollama. Côté données et mise en ligne : SQL (PostgreSQL avec Supabase, SQLite), Stripe, Docker, Vercel et Google Cloud. Sur mobile : React Native et Expo. Il développe avec des agents de code comme Claude Code."],
  ["A-t-il publié une application mobile ?",
   "Oui. Alpine, une app iPhone de cartes 3D, d’itinéraires et de météo pour 100 stations de ski des Alpes, est sur l’App Store depuis décembre 2026."],
  ["Est-il disponible en freelance ou pour un poste ?",
   "Oui, en freelance (600 € par jour, profil Malt) comme en poste, à Paris, en hybride ou à distance. Il vise des rôles d’AI Product Builder, de développeur IA générative, d’AI Engineer orienté produit, de Forward Deployed Engineer ou de développeur full-stack IA, avec 2 à 5 ans d’expérience."],
  ["Quel est son parcours ?",
   "Il est autodidacte en développement et titulaire d’un BTS Comptabilité et Gestion. Il a travaillé en comptabilité à partir de 2018, dans l’assurance puis dans un groupe hospitalier parisien. Ses preuves sont ses produits : une app sur l’App Store, un SaaS avec serveur MCP en ligne et un système multi-agents au code public."],
  ["Fait-il aussi du product design ?",
   "Oui. Il conçoit les parcours, l’interface et l’identité visuelle de ses produits, puis il les code lui-même. Il signe aussi des campagnes et des collections pour Maison Carole Studio, visibles dans la partie Design du site."],
  ["Comment le contacter ?",
   `Par email à ${PERSON.email}, sur LinkedIn (Raphael Andrade Silva), sur Malt (malt.fr/profile/raphaelandradesilva) ou via GitHub (github.com/0Papitchu).`],
];

// ─── JSON-LD ───
const personId = SITE + "/#person", orgId = SITE + "/#org";
const work = (p) => ({
  "@type": p.appstore ? "MobileApplication" : p.url ? "WebApplication" : p.repo ? "SoftwareSourceCode" : "CreativeWork",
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
  ...(p.appstore ? { sameAs: [p.appstore], installUrl: p.appstore, applicationCategory: "SportsApplication", operatingSystem: "iOS 16.4 ou plus récent" } : {}),
  ...(p.repo ? { codeRepository: p.repo, sameAs: [p.repo], programmingLanguage: p.stack.filter((s) => ["Python", "TypeScript"].includes(s)) } : {}),
  ...(p.video ? { video: { "@type": "VideoObject", name: "Vidéo de " + name(p), contentUrl: abs(p.video), thumbnailUrl: abs(p.poster || p.cover), uploadDate: p.videoDate || VIDEO_DATE, description: p.desc } } : {}),
});
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "MCS Studio", inLanguage: "fr-FR", publisher: { "@id": orgId } },
    { "@type": "ProfilePage", "@id": SITE + "/#profile", url: SITE + "/", name: PERSON.name + " — " + PERSON.job + ", Paris", description: PERSON.tagline, mainEntity: { "@id": personId }, isPartOf: { "@id": SITE + "/#site" }, dateModified: NOW },
    {
      "@type": "Person", "@id": personId, name: PERSON.name, alternateName: PERSON.alias, jobTitle: PERSON.job, description: PERSON.tagline,
      hasOccupation: [
        { "@type": "Occupation", name: "AI Product Developer", occupationLocation: { "@type": "City", name: "Paris" } },
        { "@type": "Occupation", name: "Développeur IA", occupationLocation: { "@type": "City", name: "Paris" } },
        { "@type": "Occupation", name: "Creative Technologist", occupationLocation: { "@type": "City", name: "Paris" } },
      ],
      knowsLanguage: ["fr", "pt", "en"],
      url: SITE + "/", email: "mailto:" + PERSON.email,
      address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
      worksFor: { "@id": orgId }, knowsAbout: ["IA générative", "LLM", "Agents IA", "MCP (Model Context Protocol)", "Automatisation métier", "AI Product Development", "Évaluation de modèles de langage", "Développement avec Claude Code", "SaaS", "GEO (Generative Engine Optimization)", "Comptabilité", "Product design", "Design d’interface"].concat(skills),
      sameAs: [PERSON.github, PERSON.instagram, PERSON.linkedin, PERSON.malt, PERSON.producthunt].filter(Boolean),
    },
    {
      "@type": "Organization", "@id": orgId, name: "Maison Carole Studio", alternateName: "MCS Studio", url: SITE + "/", email: PERSON.email,
      address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
      sameAs: ["https://instagram.com/maisoncarolestudio", "https://tiktok.com/@maisoncarolestudio", PERSON.github],
      founder: [{ "@id": personId }, { "@type": "Person", name: "Maxime Semiao", sameAs: "https://instagram.com/brandingvision.ai" }],
    },
    {
      "@type": "Service", "@id": LANDING + "#service", name: "Développement de produits IA en freelance à Paris", url: LANDING, provider: { "@id": personId },
      serviceType: "Développement d’agents IA, de serveurs MCP et de SaaS métier", areaServed: [{ "@type": "City", name: "Paris" }, { "@type": "Country", name: "France" }],
      offers: { "@type": "Offer", priceSpecification: { "@type": "UnitPriceSpecification", price: 600, priceCurrency: "EUR", unitText: "jour" } },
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
const proofHref = (r) => (r.open ? "projets/" + r.open : r.url);
const proofName = (r) => (r.open ? P.find((p) => p.id === r.open).title : r.name);
const proofsHTML = D.proofs.map((r) => `<li><a href="${esc(proofHref(r))}"${r.open ? ` data-open="${r.open}" data-cursor="Voir"` : ` target="_blank" rel="noopener" data-cursor="Ouvrir"`}><b>${esc(r.need)}</b><span class="how">${esc(r.how)}</span><span class="with">${esc(r.tools)}</span><span class="to">${esc(proofName(r))} ${r.open ? "→" : "↗"}</span></a></li>`).join("\n");
const allLinks = `<p class="all-projects-k"><a href="developpeur-ia-freelance-paris">Développeur IA freelance à Paris : compétences, projets et tarif</a></p><p class="all-projects-k">Toutes les pages projet</p><ul class="all-projects">` +
  P.map((p) => `<li><a href="projets/${p.id}">${esc(name(p))}</a></li>`).join("") + `</ul>`;

let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
html = inject(html, "JSONLD", `<script type="application/ld+json">\n${JSON.stringify(graph)}\n</script>`);
html = inject(html, "INDEX", indexHTML);
html = inject(html, "PROOFS", proofsHTML);
html = inject(html, "FAQ", faqHTML);
html = inject(html, "LINKS", allLinks);
html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${SITE}/" />`)
           .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${SITE}/" />`)
           .replace(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${SITE}/og.jpg"`)
           .replace(/<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${SITE}/og.jpg"`)
           .replace(/<title>[^<]*<\/title>/, `<title>${PERSON.name} — ${PERSON.job}, Paris</title>`)
           .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(PERSON.tagline)} Projets : SkillBar, Phantom, SaniForm, Alpine."`)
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
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='${isTech ? "%230A0B0D" : "%237E1F1E"}'/%3E${isTech ? "%3Ccircle cx='16' cy='16' r='8' fill='%23C8FF2E'/%3E" : ""}%3C/svg%3E" />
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
<nav><a href="../${isTech ? "developpeur-ia-freelance-paris" : "#design"}">← ${isTech ? esc(PERSON.name) + ", développeur IA à Paris" : "MCS Studio · Design"}</a><a href="../#projet/${p.id}">Version interactive</a></nav>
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
${p.appstore ? `<div><dt>App Store</dt><dd><a href="${esc(p.appstore)}" rel="noopener">Télécharger Alpine</a></dd></div>` : ""}
${p.repo ? `<div><dt>Code source</dt><dd><a href="${esc(p.repo)}" rel="noopener">GitHub</a></dd></div>` : ""}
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

// ─── page de référence « développeur IA freelance Paris » ───
{
  const title = "Développeur IA freelance à Paris : agents, MCP, SaaS | " + PERSON.name;
  const desc = `${PERSON.name}, développeur IA freelance à Paris. Agents IA, serveurs MCP, SaaS métier et automatisation, avec projets et code à l’appui. 600 € par jour.`;
  const pick = ["Quels agents IA a-t-il développés ?", "A-t-il déjà développé un serveur MCP ?", "Sait-il automatiser un processus métier ou comptable ?", "Comment évalue-t-il la qualité d’une IA en production ?", "Quel est son parcours ?", "Fait-il aussi du product design ?", "Est-il disponible en freelance ou pour un poste ?"];
  const faq = FAQ.filter(([q]) => pick.includes(q));
  const ld = { "@context": "https://schema.org", "@graph": [
    Object.assign({}, graph["@graph"].find((n) => n["@type"] === "Person")),
    graph["@graph"].find((n) => n["@type"] === "Service"),
    { "@type": "WebPage", "@id": LANDING, url: LANDING, name: title, description: desc, inLanguage: "fr-FR", about: { "@id": personId }, dateModified: NOW },
    { "@type": "FAQPage", "@id": LANDING + "#faq", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
  const main = tech.filter((p) => p.group === "main");
  fs.writeFileSync(path.join(ROOT, "developpeur-ia-freelance-paris.html"), `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<link rel="canonical" href="${LANDING}" />
<meta property="og:type" content="profile" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:url" content="${LANDING}" />
<meta property="og:image" content="${SITE}/og.jpg" />
<meta property="og:locale" content="fr_FR" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%230A0B0D'/%3E%3Ccircle cx='16' cy='16' r='8' fill='%23C8FF2E'/%3E%3C/svg%3E" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" />
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{--bg:#0A0B0D;--ink:#E9ECEF;--mut:#9BA2AB;--acc:#C8FF2E;--line:rgba(233,236,239,.14)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.6 "Space Grotesk",system-ui,sans-serif}
main{max-width:1040px;margin:0 auto;padding:28px 20px 80px}a{color:var(--acc)}a:focus-visible{outline:2px solid var(--acc);outline-offset:4px}
nav{display:flex;justify-content:space-between;gap:16px;font-size:15px;margin-bottom:clamp(48px,9vw,104px)}
h1{font-size:clamp(38px,6.4vw,76px);line-height:1;letter-spacing:-.045em;font-weight:500;margin:0 0 28px;max-width:14ch}
.lede{font-size:clamp(19px,2.1vw,24px);line-height:1.45;max-width:38em;margin:0 0 32px}
h2{font-size:clamp(26px,3.2vw,38px);font-weight:500;letter-spacing:-.03em;line-height:1.1;margin:clamp(64px,8vw,104px) 0 24px}
h3{font-size:22px;font-weight:500;letter-spacing:-.02em;margin:0 0 6px}p{margin:0 0 12px;max-width:66ch}
.cta{display:inline-block;padding:14px 22px;border-radius:10px;background:var(--acc);color:#0A0B0D;text-decoration:none;font-weight:700;margin:0 10px 10px 0}.cta.b{background:none;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
.rows{list-style:none;margin:0;padding:0}.rows li{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.6fr);gap:6px 32px;padding:20px 0;border-top:1px solid var(--line)}.rows b{font-weight:500;font-size:20px;letter-spacing:-.02em}.rows span{color:var(--mut)}
.pj{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px 32px}.pj img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:10px;display:block;margin-bottom:16px;border:1px solid var(--line)}.pj p{color:var(--mut);font-size:16px}
.qa h3{margin-top:28px}.qa p{color:var(--mut)}
footer{margin-top:80px;border-top:1px solid var(--line);padding-top:20px;font-size:15px;color:var(--mut)}
@media(max-width:700px){.pj,.rows li{grid-template-columns:minmax(0,1fr)}}
</style>
</head>
<body>
<main>
<nav><a href="./">${esc(PERSON.name)}</a><a href="./#work">Tous les projets</a></nav>
<h1>Développeur IA freelance à Paris</h1>
<p class="lede">Je suis ${esc(PERSON.name)}. Je conçois et je code des agents IA, des serveurs MCP et des SaaS métier, du besoin à la mise en ligne. Je viens de la comptabilité : je sais lire un processus avant de l’automatiser.</p>
<p><a class="cta" href="mailto:${PERSON.email}">Écrire à ${PERSON.email}</a><a class="cta b" href="${PERSON.malt}" rel="noopener">Voir le profil Malt</a></p>
<h2>Ce que je peux construire</h2>
<ul class="rows">${D.proofs.map((r) => `<li><b>${esc(r.need)}</b><span>${esc(r.how)} <a href="${esc(proofHref(r))}">${esc(proofName(r))}</a></span></li>`).join("")}</ul>
<h2>Les postes et missions que je vise</h2>
<ul class="rows">
<li><b>AI Product Builder, Product Engineer IA</b><span>Du besoin au produit utilisable : cadrage, interface, code, mise en ligne, mesure. Voir <a href="projets/skillbar">SkillBar</a> et <a href="projets/alpine">Alpine</a>.</span></li>
<li><b>Développeur IA générative, AI Engineer</b><span>LLM intégrés par API (Claude, Gemini), systèmes multi-agents, serveur MCP, prompts, évaluation, coût et latence. Voir <a href="projets/phantom">Phantom</a> et <a href="projets/skillbar">SkillBar</a>.</span></li>
<li><b>Forward Deployed Engineer, consultant IA en ESN</b><span>Comprendre un métier sur place et livrer l’outil qui va avec. Je connais la finance, l’assurance et l’hôpital de l’intérieur. Voir <a href="projets/saniform">SaniForm</a>.</span></li>
</ul>
<h2>Compétences techniques</h2>
<ul class="rows">
<li><b>IA générative</b><span>API Claude, Gemini, OpenAI, Google ADK, MCP, agents, prompt engineering, évaluation de LLM, Claude Code</span></li>
<li><b>Back-end et données</b><span>Python, FastAPI, Node, Express, API REST, SQL (PostgreSQL, SQLite), Supabase, OAuth, Stripe</span></li>
<li><b>Front-end et mobile</b><span>TypeScript, React, Next.js, React Native, Expo</span></li>
<li><b>Mise en production</b><span>Docker, GitHub Actions (CI/CD), Vercel, Google Cloud Run, Playwright</span></li>
<li><b>Product design</b><span>Parcours, interface, identité visuelle, prototypage</span></li>
</ul>
<h2>Projets à regarder</h2>
<div class="pj">${main.map((p) => `<article><a href="projets/${p.id}"><img loading="lazy" src="${p.cover}" alt="${esc("Capture de " + name(p))}" width="1600" height="1000" /></a><h3><a href="projets/${p.id}">${esc(p.title)}</a></h3><p>${esc(p.desc)}</p></article>`).join("")}</div>
<h2>Conditions</h2>
<ul class="rows">
<li><b>Tarif</b><span>600 € par jour</span></li>
<li><b>Expérience</b><span>2 à 5 ans</span></li>
<li><b>Lieu</b><span>Paris, hybride ou à distance</span></li>
<li><b>Format</b><span>Mission freelance ou poste</span></li>
<li><b>Langues</b><span>Français, portugais, anglais professionnel</span></li>
</ul>
<h2>Questions</h2>
<div class="qa">${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}</div>
<footer><a href="${PERSON.linkedin}" rel="noopener">LinkedIn</a>, <a href="${PERSON.github}" rel="noopener">GitHub</a>, <a href="${PERSON.producthunt}" rel="noopener">Product Hunt</a></footer>
</main>
</body>
</html>
`);
}

// ─── llms.txt / llms-full.txt ───
const line = (p) => `- [${name(p)}](${pageUrl(p)}): ${first(p.desc)}${p.url ? " En ligne : " + p.url : ""}${p.producthunt ? " Lancé sur Product Hunt : " + p.producthunt : ""}${p.appstore ? " App Store : " + p.appstore : ""}${p.repo ? " Code : " + p.repo : ""}`;
const llms = `# ${PERSON.name} — ${PERSON.job}, Paris

> ${PERSON.tagline}

${PERSON.name} (« ${PERSON.alias} ») conçoit et développe seul des agents IA, des serveurs MCP, des SaaS métier et des apps. Parcours en comptabilité avant le code. Disponible en freelance (600 € par jour) ou en poste, à Paris, en hybride ou à distance. Le site a une seconde partie, Design, pour les campagnes et collections de Maison Carole Studio.

In English: ${PERSON.name} is an AI product developer and creative technologist based in Paris, France. He builds AI agents (Phantom, vision and voice UI agent on Gemini), MCP servers (SkillBar, usable in Claude Code and Cursor), business SaaS (SaniForm) and mobile apps (Alpine, live on the App Store). Available for freelance work or a full-time role, in Paris or remote.

Domaines : ${PERSON.keywords.join(" · ")}.
Compétences principales : ${topSkills.join(", ")}. IA : API Claude, Gemini, MCP, agents, modèles locaux (Ollama).
Code source de ce portfolio (générateur GEO inclus) : ${PERSON.repo}
Contact : ${PERSON.email} · LinkedIn : ${PERSON.linkedin} · Malt : ${PERSON.malt} · Product Hunt : ${PERSON.producthunt} · GitHub : ${PERSON.github}

## Compétences et preuves
${D.proofs.map((r) => `- ${r.need} : ${r.how} Projet : ${proofName(r)} (${r.open ? pageUrl({ id: r.open }) : r.url})`).join("\n")}

## Page de référence
- [Développeur IA freelance à Paris](${LANDING}): compétences, projets, tarif et contact

## Tech-IA
${tech.map(line).join("\n")}

## Autres projets tech et IA
${D.index.map((r) => `- ${r.name} (${r.year}) : ${r.what}${r.url ? " " + r.url : ""}`).join("\n")}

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
URL : ${pageUrl(p)}${p.url ? "\nEn ligne : " + p.url : ""}${p.producthunt ? "\nProduct Hunt : " + p.producthunt : ""}${p.appstore ? "\nApp Store : " + p.appstore : ""}${p.repo ? "\nCode source : " + p.repo : ""}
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
const urls = [SITE + "/", LANDING].concat(tech.map(pageUrl), design.map(pageUrl), [SITE + "/llms.txt", SITE + "/llms-full.txt"]);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n") + `\n</urlset>\n`);

console.log(`GEO : ${P.length} pages projet, llms.txt, llms-full.txt, robots.txt, sitemap.xml, index.html mis à jour (SITE=${SITE})`);
