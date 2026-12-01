// MCS Studio — bascule Design / Tech-IA, rendu des projets, fiche projet, brief.
(function () {
  "use strict";
  var D = window.MCS, root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var side = function () { return root.getAttribute("data-side") === "tech" ? "tech" : "design"; };
  var bySide = function (s) { return D.projects.filter(function (p) { return p.side === s; }); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Bascule ── */
  var sw = $("#switch");
  function syncSwitch() { sw.setAttribute("aria-checked", side() === "tech" ? "true" : "false"); }

  function apply(s) {
    root.setAttribute("data-side", s);
    syncSwitch();
    try { localStorage.setItem("mcs.side", s); } catch (e) {}
    try { history.replaceState(null, "", "#" + s); } catch (e) {}
    window.scrollTo(0, 0);
    observe();
  }

  function setSide(s, origin) {
    if (s === side()) return;
    if (reduced) return apply(s);
    var r = origin ? origin.getBoundingClientRect() : { left: innerWidth / 2, top: 0, width: 0, height: 0 };
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    var rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    if (document.startViewTransition) {
      var t = document.startViewTransition(function () { apply(s); });
      t.ready.then(function () {
        root.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + rad + "px at " + x + "px " + y + "px)"] },
          { duration: 750, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(function () {});
    } else {
      var f = $("#flash");
      f.classList.remove("on"); void f.offsetWidth; f.classList.add("on");
      setTimeout(function () { apply(s); }, 240);
    }
  }

  sw.addEventListener("click", function () { setSide(side() === "tech" ? "design" : "tech", sw.querySelector(".sw-knob")); });
  document.querySelectorAll("[data-go]").forEach(function (b) {
    b.addEventListener("click", function () { setSide(b.getAttribute("data-go"), b); });
  });
  window.addEventListener("hashchange", function () {
    var h = location.hash.slice(1);
    if (h === "tech" || h === "design") setSide(h);
  });
  // « Projets » mène à la grille du côté affiché
  document.querySelectorAll('a[href="#work"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var t = document.getElementById("work-" + side());
      if (t) t.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    });
  });
  syncSwitch();

  /* ── Côté Design ── */
  var gd = $("#grid-design");
  gd.innerHTML = bySide("design").map(function (p) {
    return '<button class="d-card rv" type="button" data-open="' + p.id + '">' +
      '<div class="ph"><img loading="lazy" src="' + p.cover + '" alt="' + esc(p.title + ", " + p.sub) + '" />' +
      '<span class="count">' + p.gallery.length + (p.gallery.length > 1 ? " images" : " image") + '</span></div>' +
      '<div class="meta"><span>' + esc(p.type) + '</span><span>' + p.year + '</span></div>' +
      '<h3>' + esc(p.title) + ' <em>' + esc(p.sub) + '</em></h3></button>';
  }).join("");

  var looks = D.projects.filter(function (p) { return p.id === "collection"; })[0];
  if (looks) {
    var imgs = looks.gallery.map(function (src) { return '<img loading="lazy" src="' + src + '" alt="" />'; }).join("");
    $("#strip").innerHTML = imgs + imgs;
  }

  /* ── Côté Tech ── */
  var tech = bySide("tech");
  $("#grid-tech").innerHTML = tech.map(function (p, i) {
    var host = p.title.toLowerCase().replace(/\s+/g, "-") + " / " + p.sub.toLowerCase();
    return '<button class="t-card rv" type="button" data-open="' + p.id + '">' +
      '<div class="shots"><figure class="browser"><div class="chrome"><i></i><i></i><i></i><span>' + esc(host) + '</span></div>' +
      '<img loading="lazy" src="' + p.cover + '" alt="Capture du site ' + esc(p.title + ", " + p.sub) + ' sur ordinateur" /></figure>' +
      (p.mobile ? '<div class="phone"><img loading="lazy" src="' + p.mobile + '" alt="Le même site sur mobile" /></div>' : "") +
      '</div><div class="t-info"><span class="n">' + String(i + 1).padStart(2, "0") + " — " + esc(p.type) + '</span>' +
      '<h3>' + esc(p.title) + '<small>' + esc(p.sub) + '</small></h3><p>' + esc(p.desc.split(". ")[0].replace(/\.$/, "")) + '.</p>' +
      '<ul class="chips">' + p.stack.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul>' +
      '<span class="open">Voir la fiche →</span></div></button>';
  }).join("");

  var rows = tech.map(function (p) { return { name: p.title + " · " + p.sub, what: p.desc.split(". ")[0].replace(/\.$/, "") + ".", tags: p.type, year: p.year, open: p.id }; })
    .concat(D.index);
  var live = D.index.filter(function (r) { return r.url; }).length;
  $("#stats").innerHTML =
    "<div><dt>projets tech et IA</dt><dd>" + rows.length + "</dd></div>" +
    "<div><dt>en ligne</dt><dd>" + live + "</dd></div>" +
    "<div><dt>de 2025 à 2026</dt><dd>2 ans</dd></div>";

  $("#index").innerHTML = "<thead><tr><th>Projet</th><th>Ce que c’est</th><th>Type</th><th>Année</th><th></th></tr></thead><tbody>" +
    rows.map(function (r) {
      var link = r.url ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">Ouvrir ↗</a>'
        : r.open ? '<a href="#" data-open="' + r.open + '">Fiche →</a>' : "";
      return '<tr><td class="nm">' + esc(r.name) + '</td><td class="wh">' + esc(r.what) + '</td><td class="tg">' + esc(r.tags) +
        '</td><td class="yr">' + esc(r.year) + "</td><td>" + link + "</td></tr>";
    }).join("") + "</tbody>";

  /* ── Fiche projet ── */
  var pm = $("#pm"), lastFocus = null;
  function openProject(id) {
    var p = D.projects.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    lastFocus = document.activeElement;
    $("#pm-meta").textContent = p.type + " · " + p.year;
    $("#pm-title").innerHTML = esc(p.title) + "<em>" + esc(p.sub) + "</em>";
    $("#pm-desc").textContent = p.desc;
    $("#pm-stack").innerHTML = p.stack.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    $("#pm-links").innerHTML = p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">Voir en ligne ↗</a>' : "";
    var g = $("#pm-gallery"), screens = p.side === "tech" || p.id === "editorial";
    g.className = "pm-gallery " + (screens ? "screens" : p.id === "ss26" ? "posters" : "portraits");
    g.innerHTML = p.gallery.map(function (src, i) {
      var alt = esc(p.title + ", " + p.sub + ", image " + (i + 1));
      if (!screens) return '<img loading="lazy" src="' + src + '" alt="' + alt + '" />';
      if (/-m\.webp$/.test(src)) return '<div class="mob"><img loading="lazy" src="' + src + '" alt="' + alt + ' (mobile)" /></div>';
      return '<figure class="browser"><div class="chrome"><i></i><i></i><i></i><span>' + esc(p.sub.toLowerCase()) + '</span></div><img loading="lazy" src="' + src + '" alt="' + alt + '" /></figure>';
    }).join("");
    pm.hidden = false;
    document.body.classList.add("locked");
    $(".pm-panel").scrollTop = 0;
    $(".pm-close").focus();
  }
  function closeProject() {
    if (pm.hidden) return;
    pm.hidden = true;
    document.body.classList.remove("locked");
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openProject(o.getAttribute("data-open")); return; }
    if (e.target.closest("[data-close]")) closeProject();
  });
  document.addEventListener("keydown", function (e) {
    if (pm.hidden) return;
    if (e.key === "Escape") closeProject();
    if (e.key === "Tab") {
      var f = pm.querySelectorAll("button, a[href]"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ── Brief ── */
  $("#brief").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (id) { return $("#" + id).value.trim(); };
    var subject = "Brief " + v("f-kind") + (v("f-brand") ? " — " + v("f-brand") : "");
    var body = "Nom : " + v("f-name") + "\nMarque : " + (v("f-brand") || "—") + "\nEmail : " + v("f-email") +
      "\nProjet : " + v("f-kind") + "\n\n" + v("f-msg");
    $("#brief-note").hidden = false;
    location.href = "mailto:hello@maisoncarole.studio?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });

  /* ── Apparition au défilement ── */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observe() {
    document.querySelectorAll(".rv:not(.in)").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
  }
  observe();
})();
