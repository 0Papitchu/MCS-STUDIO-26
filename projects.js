// Project case modal — data from window.MCS_PROJECTS
(function () {
  const data = window.MCS_PROJECTS || [];
  const pm = document.getElementById("pm");
  if (!pm) return;
  const $ = (id) => document.getElementById(id);
  const lang = () => (document.documentElement.lang === "en" ? "en" : "fr");
  const T = {
    live: { fr: "Voir le site", en: "Visit live site" },
    code: { fr: "Voir le code", en: "View code" },
  };
  let lastFocus = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  function open(id) {
    const p = data.find((x) => x.id === id);
    if (!p) return;
    const l = lang();
    lastFocus = document.activeElement;
    $("pm-meta").textContent = `${p.year} · ${p["type_" + l]}`;
    $("pm-title").innerHTML = `${esc(p.title)} <span class="ox">${esc(p["ox_" + l])}</span>`;
    $("pm-desc").textContent = p["desc_" + l];
    $("pm-stack").textContent = p.stack;
    const links = [];
    if (p.live) links.push(`<a href="${esc(p.live)}" target="_blank" rel="noopener">${T.live[l]} ↗</a>`);
    if (p.code) links.push(`<a href="${esc(p.code)}" target="_blank" rel="noopener">${T.code[l]} ↗</a>`);
    $("pm-links").innerHTML = links.join("");
    const g = $("pm-gallery");
    g.classList.toggle("cols", p.gallery.length > 3);
    g.innerHTML = p.gallery.length
      ? p.gallery.map((src, i) => `<img src="${esc(src)}" alt="${esc(p.title)} ${i + 1}" loading="lazy" />`).join("")
      : document.querySelector(`[data-project="${p.id}"] .type-cover`).outerHTML;
    pm.hidden = false;
    document.body.classList.add("pm-open");
    pm.querySelector(".pm-close").focus();
    history.replaceState(null, "", "#" + p.id);
  }
  function close() {
    pm.hidden = true;
    document.body.classList.remove("pm-open");
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); open(o.dataset.open); return; }
    if (!pm.hidden && e.target.closest("[data-close]")) close();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !pm.hidden) close(); });
  const h = location.hash.slice(1);
  if (data.some((p) => p.id === h)) window.addEventListener("load", () => open(h));
})();
