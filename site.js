// MCS Studio — motion, bascule Design / Tech-IA, pages projet, brief.
(function () {
  "use strict";
  var D = window.MCS, root = document.documentElement, body = document.body;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var side = function () { return root.getAttribute("data-side") === "design" ? "design" : "tech"; };
  var bySide = function (s) { return D.projects.filter(function (p) { return p.side === s; }); };
  var byId = function (id) { return D.projects.filter(function (p) { return p.id === id; })[0]; };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  var hasG = !!(G && ST) && !reduced;
  if (G && ST) G.registerPlugin(ST);
  var first = function (s) { return s.split(". ")[0].replace(/\.$/, "") + "."; };

  /* ═════════ Rendu des contenus ═════════ */
  function splitText(el) {
    // Découpe en caractères sans casser les éléments internes (.acc, em)
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (word, i, all) {
            if (!word) return;
            if (/^\s+$/.test(word)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = document.createElement("span"); w.className = "wd";
            word.split("").forEach(function (c) { var s = document.createElement("span"); s.className = "ch"; s.textContent = c; w.appendChild(s); });
            // Espace répété dans le mot : invisible à l'écran, mais les lecteurs automatiques ne collent plus les mots
            if (all[i + 1]) w.lastChild.textContent += " ";
            frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el); el.setAttribute("data-split", "");
  }
  function splitWords(el) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w, k, all) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); return; }
            var o = document.createElement("span"); o.className = "wm";
            var i = document.createElement("span"); i.className = "wi"; i.textContent = w + (all[k + 1] ? " " : "");
            o.appendChild(i); frag.appendChild(o);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  }
  $$(".split").forEach(splitText);
  $$(".reveal-words").forEach(splitWords);
  $$(".manifesto").forEach(splitWords);

  // Design : cartes en défilement horizontal
  $("#grid-design").innerHTML = bySide("design").map(function (p, i) {
    return '<button class="d-card" type="button" data-open="' + p.id + '" data-cursor="Voir">' +
      '<span class="d-num">' + String(i + 1).padStart(2, "0") + '</span>' +
      '<div class="ph"><img loading="lazy" src="' + p.cover + '" alt="' + esc(p.title + ", " + p.sub) + '"' + (p.pos ? ' style="object-position:' + p.pos + '"' : "") + ' />' +
      '<span class="count">' + p.gallery.length + (p.gallery.length > 1 ? " images" : " image") + '</span></div>' +
      '<div class="meta"><span>' + esc(p.type) + '</span><span>' + (p.year || "") + '</span></div>' +
      '<h3>' + esc(p.title) + ' <em>' + esc(p.sub) + '</em></h3><p>' + esc(first(p.desc)) + '</p></button>';
  }).join("") + '<a class="d-more" href="#" data-go="tech" data-cursor="Basculer"><span>Et côté</span><b>Tech-IA →</b></a>';

  var looks = byId("collection");
  if (looks) {
    var imgs = looks.gallery.map(function (src) { return '<img loading="lazy" src="' + src + '" alt="" />'; }).join("");
    $("#strip").innerHTML = imgs + imgs;
  }
  var mq = function (words, sep) { var s = words.map(function (w, i) { return '<span class="' + (i % 2 ? "o" : "") + '">' + w + "</span>" + sep; }).join(""); return s + s + s; };
  $("#mq-d").innerHTML = mq(["Campagnes", "Collections", "Direction artistique", "Casting IA", "Branding", "Éditorial"], '<i>✺</i>');
  $("#mq-t").innerHTML = mq(["Agents IA", "MCP", "Claude API", "Gemini", "Python", "TypeScript", "FastAPI", "React", "Playwright", "Supabase", "Docker", "Expo"], "<i>/</i>");

  // Tech
  var tech = bySide("tech");
  var BIG = tech.filter(function (p) { return p.group === "main"; }).length;
  var GROUPS = { ia: "Autres produits et prototypes", web: "Sites et e-commerce" };
  function vid(src, poster, alt) {
    return '<video class="lazy-vid" muted loop playsinline preload="none" poster="' + poster + '" data-src="' + src + '" aria-label="' + esc(alt) + '"></video>';
  }
  $("#grid-tech").innerHTML = tech.map(function (p, i) {
    var host = p.title.toLowerCase().replace(/\s+/g, "-") + " / " + p.sub.toLowerCase();
    var opens = p.group !== "main" && tech[i - 1].group !== p.group;
    var n = tech.filter(function (q) { return q.group === p.group; }).length;
    return (opens ? (i > BIG ? "</div>" : "") + '<div class="t-more-head"><h3>' + GROUPS[p.group] + '</h3><span>' + n + ' projets</span></div><div class="t-more">' : "") +
      '<button class="t-card' + (i >= BIG ? " compact" : i % 2 ? " flip" : "") + '" type="button" data-open="' + p.id + '" data-cursor="Voir">' +
      '<div class="shots"><figure class="browser tilt"><div class="chrome"><i></i><i></i><i></i><span>' + esc(host) + '</span></div>' +
      (p.video ? vid(p.video, p.poster || p.cover, "Vidéo de " + p.title + ", " + p.sub) :
      '<img loading="lazy" src="' + p.cover + '" alt="Capture de ' + esc(p.title + ", " + p.sub) + ' sur ordinateur" width="1600" height="1000" />') + (p.video ? '<span class="vid-tag">Motion</span>' : "") + '</figure>' +
      (p.mobile ? '<div class="phone"><img loading="lazy" src="' + p.mobile + '" alt="La version mobile" /></div>' : "") +
      '</div><div class="t-info"><span class="n">' + String(i + 1).padStart(2, "0") + " — " + esc(p.type) + '</span>' +
      '<h3>' + esc(p.title) + '<small>' + esc(p.sub) + '</small></h3><p>' + esc(first(p.desc)) + '</p>' +
      '<ul class="chips">' + p.stack.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul>' +
      '<span class="open">Ouvrir le projet →</span></div></button>';
  }).join("") + (tech.length > BIG ? "</div>" : "");

  var rows = tech.map(function (p) { return { name: p.title + " · " + p.sub, what: first(p.desc), tags: p.type, year: p.year, open: p.id }; }).concat(D.index);
  var pub = tech.concat(D.index).filter(function (p) { return p.repo || /github\.com/.test(p.url || ""); }).length;
  $("#stats").innerHTML =
    '<div><dt>projets tech et IA</dt><dd data-count="' + rows.length + '">' + rows.length + "</dd></div>" +
    '<div><dt>avec code public</dt><dd data-count="' + pub + '">' + pub + "</dd></div>" +
    '<div><dt>app sur l’App Store</dt><dd>1</dd></div>';
  $("#index").innerHTML = "<thead><tr><th>Projet</th><th>Ce que c’est</th><th>Type</th><th>Année</th><th></th></tr></thead><tbody>" +
    rows.map(function (r) {
      var link = r.url ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener" data-cursor="Ouvrir">Ouvrir ↗</a>'
        : r.open ? '<a href="projets/' + r.open + '" data-open="' + r.open + '" data-cursor="Voir">Projet →</a>' : "";
      return '<tr><td class="nm">' + esc(r.name) + '</td><td class="wh">' + esc(r.what) + '</td><td class="tg">' + esc(r.tags) +
        '</td><td class="yr">' + esc(r.year) + "</td><td>" + link + "</td></tr>";
    }).join("") + "</tbody>";

  (function heroReel() {
    var fig = $(".side-tech .hero-media"), im = fig && $("img", fig), url = fig && $(".chrome span", fig);
    var reel = tech.filter(function (p) { return p.cover && p.group !== "web" && p.id !== "phantom"; }), k = 0;
    if (!fig || reduced || reel.length < 2) return;
    reel.forEach(function (p) { var i = new Image(); i.src = p.cover; });
    setInterval(function () {
      if (!fig.offsetParent || document.hidden) return;
      k = (k + 1) % reel.length;
      var p = reel[k];
      fig.classList.add("swap");
      setTimeout(function () {
        im.src = p.cover; im.alt = "Capture de " + p.title + ", " + p.sub;
        url.textContent = p.title.toLowerCase().replace(/\s+/g, "-") + " / " + p.sub.toLowerCase();
        fig.classList.remove("swap");
      }, 450);
    }, 3600);
  })();

  [["#method", D.method], ["#method-tech", D.methodTech]].forEach(function (x) {
    $(x[0]).innerHTML = x[1].map(function (m, i) {
      return '<li><span class="m-n">0' + (i + 1) + " · " + esc(m[0]) + '</span><b>' + esc(m[1]) + "</b><p>" + esc(m[2]) + "</p></li>";
    }).join("");
  });

  /* ═════════ Défilement doux ═════════ */
  var lenis = null;
  if (hasG && fine && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ST.update);
    G.ticker.add(function (t) { lenis.raf(t * 1000); });
    G.ticker.lagSmoothing(0);
  }
  function scrollToEl(el, immediate) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -64, immediate: !!immediate });
    else el.scrollIntoView({ behavior: immediate || reduced ? "auto" : "smooth" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute("data-open") || a.hasAttribute("data-go")) return;
    var id = a.getAttribute("href").slice(1);
    if (id === "work") { e.preventDefault(); scrollToEl(document.getElementById("work-" + side())); return; }
    if (id === "top") { e.preventDefault(); lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    var t = document.getElementById(id);
    if (t) { e.preventDefault(); scrollToEl(t); }
  });

  // Barre de progression
  var prog = $("#progress");
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = "scaleX(" + (h > 0 ? window.scrollY / h : 0) + ")";
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ═════════ Curseur et aimants ═════════ */
  var cur = $("#cur"), curLabel = $("#cur-label");
  if (fine && hasG) {
    body.classList.add("has-cursor");
    var cx = G.quickTo(cur, "x", { duration: .18, ease: "power3" }), cy = G.quickTo(cur, "y", { duration: .18, ease: "power3" });
    var dot = $(".cur-dot"), dx = G.quickTo(dot, "x", { duration: .05 }), dy = G.quickTo(dot, "y", { duration: .05 });
    window.addEventListener("pointermove", function (e) { cx(e.clientX); cy(e.clientY); dx(0); dy(0); cur.classList.add("on"); });
    document.addEventListener("pointerleave", function () { cur.classList.remove("on"); });
    document.addEventListener("pointerover", function (e) {
      var t = e.target.closest("[data-cursor], [data-open], a, button, input, textarea, label");
      cur.classList.toggle("hover", !!t);
      var lab = t && (t.getAttribute("data-cursor") || (t.hasAttribute("data-open") ? "Voir" : ""));
      curLabel.textContent = lab || "";
      cur.classList.toggle("label", !!lab);
    });
    $$(".magnetic").forEach(function (el) {
      var mx = G.quickTo(el, "x", { duration: .5, ease: "elastic.out(1,.4)" }), my = G.quickTo(el, "y", { duration: .5, ease: "elastic.out(1,.4)" });
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * .3); my((e.clientY - r.top - r.height / 2) * .35);
      });
      el.addEventListener("pointerleave", function () { mx(0); my(0); });
    });
    // Inclinaison 3D des captures
    document.addEventListener("pointermove", function (e) {
      var t = e.target.closest(".tilt");
      $$(".tilt.tilting").forEach(function (el) { if (el !== t) { el.classList.remove("tilting"); G.to(el, { rotateX: 0, rotateY: 0, duration: .8, ease: "power3" }); } });
      if (!t) return;
      var r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      t.classList.add("tilting");
      G.to(t, { rotateY: px * 8, rotateX: -py * 8, transformPerspective: 1200, duration: .6, ease: "power3" });
    });
  }

  /* ═════════ Animations ═════════ */
  var sideCtx = null;

  function heroIn(s, delay) {
    if (!hasG) return;
    var sec = $(".side-" + s);
    var tl = G.timeline({ delay: delay || 0 });
    tl.fromTo($$(".hero .ch", sec), { yPercent: 115, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: .025 }, 0)
      .fromTo($$('.hero [data-anim="fade"]', sec), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: .08 }, .35)
      .fromTo($(".hero-media", sec), { clipPath: "inset(100% 0 0 0)", scale: 1.08 }, { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.4, ease: "expo.inOut" }, .1);
    if (s === "tech") {
      tl.add(function () { scramble($(".side-tech .scramble")); }, .2);
      $$("#stats [data-count]").forEach(function (dd) {
        var o = { v: 0 }, n = +dd.getAttribute("data-count");
        tl.to(o, { v: n, duration: 1.6, ease: "power2.out", onUpdate: function () { dd.textContent = Math.round(o.v); } }, .6);
      });
    }
    return tl;
  }

  function scramble(el) {
    if (!el) return;
    var final = el.getAttribute("data-final") || el.textContent; el.setAttribute("data-final", final);
    var chars = "abcdefghijklmnopqrstuvwxyz/_-01<>", f = 0, len = final.length;
    var id = setInterval(function () {
      f++;
      el.textContent = final.split("").map(function (c, i) { return i < f / 2 ? c : c === " " ? " " : chars[(Math.random() * chars.length) | 0]; }).join("");
      if (f / 2 >= len) { clearInterval(id); el.textContent = final; }
    }, 28);
  }

  function buildSide(s) {
    if (!hasG) return;
    if (sideCtx) sideCtx.revert();
    sideCtx = G.context(function () {
      var mm = G.matchMedia();
      if (s === "design") {
        G.to("#d-media img, #gl-design", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".side-design .hero", start: "top top", end: "bottom top", scrub: true } });
        G.to(".side-design .d-title", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".side-design .hero", start: "top top", end: "bottom top", scrub: true } });
        // Bandeau qui accélère avec la vitesse de défilement
        var mqT = G.to("#mq-d", { xPercent: -33.333, ease: "none", duration: 30, repeat: -1 });
        var stT = G.to("#strip", { xPercent: -50, ease: "none", duration: 70, repeat: -1 });
        ST.create({ trigger: ".side-design", start: "top bottom", end: "bottom top", onUpdate: function (self) {
          var v = Math.min(Math.abs(self.getVelocity()) / 300, 6);
          G.to([mqT, stT], { timeScale: (self.direction < 0 ? -1 : 1) * (1 + v), duration: .3, overwrite: true });
          G.to([mqT, stT], { timeScale: self.direction < 0 ? -1 : 1, duration: 1.2, delay: .3 });
        } });
        mm.add("(min-width: 861px)", function () {
          var track = $("#grid-design");
          var dist = function () { return track.scrollWidth - innerWidth + parseFloat(getComputedStyle(track).paddingLeft || 0); };
          var tw = G.to(track, { x: function () { return -dist(); }, ease: "none",
            scrollTrigger: { trigger: "#work-design", pin: ".hs-pin", start: "top top", end: function () { return "+=" + dist(); }, scrub: 1, invalidateOnRefresh: true } });
          $$(".d-card .ph img", track).forEach(function (im) {
            G.fromTo(im, { xPercent: -6, scale: 1.15 }, { xPercent: 6, scale: 1.15, ease: "none", scrollTrigger: { trigger: im.closest(".d-card"), containerAnimation: tw, start: "left right", end: "right left", scrub: true } });
          });
        });
        mm.add("(max-width: 860px)", function () {
          $$(".d-card").forEach(function (c) { G.from(c, { y: 60, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 90%" } }); });
        });
        G.from(".side-design .svc li", { y: 40, autoAlpha: 0, stagger: .1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".side-design .svc", start: "top 85%" } });
      } else {
        G.to("#gl-tech", { yPercent: 25, ease: "none", scrollTrigger: { trigger: ".side-tech .hero", start: "top top", end: "bottom top", scrub: true } });
        G.to("#mq-t", { xPercent: -33.333, ease: "none", duration: 40, repeat: -1 });
        $$(".t-card").forEach(function (c) {
          G.fromTo($(".browser", c), { rotateX: 14, scale: .9, transformPerspective: 1400, transformOrigin: "50% 100%" }, { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "top 35%", scrub: true } });
          var ph = $(".phone", c); if (ph) G.fromTo(ph, { yPercent: 40 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
          G.from($$(".t-info > *", c), { y: 30, autoAlpha: 0, stagger: .07, duration: .9, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 70%" } });
        });
        G.from("#index tbody tr", { y: 24, autoAlpha: 0, stagger: .04, duration: .7, ease: "power3.out", scrollTrigger: { trigger: "#index", start: "top 85%" } });
        G.from(".proofs li", { y: 24, autoAlpha: 0, stagger: .06, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".proofs", start: "top 85%" } });
      }
      // Blocs communs qui existent en deux versions : seule celle du côté affiché est animée
      var only = ".only-" + s;
      G.fromTo(".manifesto" + only + " .wi", { opacity: .14 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: ".manifesto" + only, start: "top 80%", end: "bottom 40%", scrub: true } });
      G.from(".method" + only + " li", { y: 50, autoAlpha: 0, stagger: .12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".method" + only, start: "top 85%" } });
      G.fromTo(".big" + only + " .ch", { yPercent: 115 }, { yPercent: 0, stagger: .02, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".big" + only, start: "top 85%" } });
      $$(".side-" + s + " .reveal-words, .studio .reveal-words").forEach(function (h) { if (h.offsetParent) wordsIn(h); });
    });
  }

  function wordsIn(h) {
    G.fromTo($$(".wi", h), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: .06, scrollTrigger: { trigger: h, start: "top 88%" } });
  }

  function buildCommon() {
    if (!hasG) return;
    
    G.from(".founder", { y: 60, autoAlpha: 0, stagger: .15, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".duo", start: "top 85%" } });
    G.from(".mail-row, .contact-grid", { y: 40, autoAlpha: 0, stagger: .15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".mail-row", start: "top 90%" } });
    G.fromTo(".wordmark", { yPercent: 60 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "bottom bottom", scrub: true } });
  }

  /* ═════════ Bascule ═════════ */
  var sw = $("#switch"), shift = $("#shift"), switching = false;
  function syncSwitch() { sw.setAttribute("aria-checked", side() === "design" ? "true" : "false"); $('input[name="kind"][value="' + (side() === "design" ? "Design / mode" : "Agent ou produit IA") + '"]').checked = true; }
  function apply(s) {
    root.setAttribute("data-side", s);
    syncSwitch();
    try { localStorage.setItem("mcs.side.v2", s); } catch (e) {}
    try { history.replaceState(null, "", "#" + s); } catch (e) {}
    $('meta[name="theme-color"]').setAttribute("content", s === "tech" ? "#0A0B0D" : "#F2EADB");
    if (lenis) lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0);
    buildSide(s);
    if (hasG) ST.refresh();
    onScroll();
  }

  function setSide(s, origin) {
    if (s === side() || switching) return;
    if (!hasG) return apply(s);
    switching = true;
    var r = origin ? origin.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    shift.className = "shift to-" + s;
    var word = $("#shift-word");
    word.textContent = s === "tech" ? "Tech-IA" : "Design";
    $("#shift-sub").textContent = s === "tech" ? "agents · mcp · produits IA" : "campagnes · collections · DA";
    splitText(word);
    G.timeline({ onComplete: function () { switching = false; shift.className = "shift"; } })
      .set(shift, { autoAlpha: 1, clipPath: "circle(0% at " + x + "px " + y + "px)" })
      .to(shift, { clipPath: "circle(150% at " + x + "px " + y + "px)", duration: .85, ease: "expo.inOut" })
      .fromTo($$(".ch", word), { yPercent: 120 }, { yPercent: 0, stagger: .035, duration: .7, ease: "expo.out" }, .35)
      .fromTo("#shift-sub", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .5 }, .55)
      .add(function () { apply(s); }, .9)
      .to($$(".ch", word), { yPercent: -120, stagger: .02, duration: .5, ease: "expo.in" }, 1.15)
      .to("#shift-sub", { autoAlpha: 0, duration: .3 }, 1.15)
      .to(shift, { clipPath: "inset(0 0 100% 0)", duration: .9, ease: "expo.inOut" }, 1.45)
      .add(function () { heroIn(s, 0); }, 1.6)
      .set(shift, { autoAlpha: 0, clipPath: "none" });
  }

  sw.addEventListener("click", function () { setSide(side() === "tech" ? "design" : "tech", sw.querySelector(".sw-knob")); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]");
    if (b) { e.preventDefault(); setSide(b.getAttribute("data-go"), b); }
  });
  syncSwitch();

  /* ═════════ Page projet ═════════ */
  var pp = $("#pp"), ppScroll = $("#pp-scroll"), ppInner = $("#pp-inner"), lastFocus = null, ppOpen = false;

  function projectHTML(p) {
    var list = bySide(p.side), i = list.indexOf(p), nx = list[(i + 1) % list.length];
    var screens = p.side === "tech" || p.id === "editorial";
    var gal = p.gallery.map(function (src, k) {
      var alt = esc(p.title + ", " + p.sub + ", image " + (k + 1));
      if (!screens) return '<figure class="g-img pr-rv"><img loading="lazy" src="' + src + '" alt="' + alt + '" /></figure>';
      if (/-vertical\.mp4$/.test(src)) return '<figure class="g-mob pr-rv">' + vid(src, src.replace(/\.mp4$/, ".jpg"), alt + " (vidéo verticale)") + '</figure>';
      if (/\.(mp4|webm)$/.test(src)) return '<figure class="browser pr-rv"><div class="chrome"><i></i><i></i><i></i><span>' + esc(p.sub.toLowerCase()) + '</span></div>' + vid(src, src.replace(/\.mp4$/, ".jpg"), alt) + '</figure>';
      if (/-m\.webp$/.test(src)) return '<figure class="g-mob pr-rv"><img loading="lazy" src="' + src + '" alt="' + alt + ' (mobile)" /></figure>';
      return '<figure class="browser pr-rv"><div class="chrome"><i></i><i></i><i></i><span>' + esc(p.sub.toLowerCase()) + '</span></div><img loading="lazy" src="' + src + '" alt="' + alt + '" /></figure>';
    }).join("");
    var gcls = screens ? "screens" : p.id === "ss26" ? "posters" : p.id === "collection" ? "portraits" : "wide";
    return '<header class="pp-hero">' +
        '<p class="pp-k">' + esc(p.type) + (p.year ? " · " + p.year : "") + '</p>' +
        '<h2 id="pp-title" class="pp-title"><span class="line"><span class="split">' + esc(p.title) + '</span></span><em class="line"><span class="split">' + esc(p.sub) + '</span></em></h2>' +
      '</header>' +
      '<figure class="pp-cover">' + (p.video ? vid(p.video, p.poster || p.cover, p.title + ", " + p.sub) : '<img src="' + (p.side === "tech" ? p.cover : p.gallery[0]) + '" alt="' + esc(p.title + ", " + p.sub) + '" />') + '</figure>' +
      '<dl class="pp-meta pr-rv">' +
        '<div><dt>Rôle</dt><dd>' + esc(p.role) + '</dd></div>' +
        (p.year ? '<div><dt>Année</dt><dd>' + p.year + '</dd></div>' : "") +
        (p.url ? '<div><dt>En ligne</dt><dd><a href="' + esc(p.url) + '" target="_blank" rel="noopener" data-cursor="Ouvrir">' + esc(p.url.replace(/^https?:\/\//, "")) + ' ↗</a></dd></div>' : "") +
        (p.producthunt ? '<div><dt>Lancement</dt><dd><a href="' + esc(p.producthunt) + '" target="_blank" rel="noopener" data-cursor="Ouvrir">Product Hunt ↗</a></dd></div>' : "") +
        (p.appstore ? '<div><dt>App Store</dt><dd><a href="' + esc(p.appstore) + '" target="_blank" rel="noopener" data-cursor="Ouvrir">Télécharger ↗</a></dd></div>' : "") +
        (p.repo ? '<div><dt>Code source</dt><dd><a href="' + esc(p.repo) + '" target="_blank" rel="noopener" data-cursor="Ouvrir">GitHub ↗</a></dd></div>' : "") +
        '<div><dt>Discipline</dt><dd>' + esc(p.type) + '</dd></div>' +
        '<div><dt>Outils</dt><dd>' + p.stack.map(esc).join(", ") + '</dd></div>' +
      '</dl>' +
      '<section class="pp-sec pr-rv"><h3>Contexte</h3><p class="pp-lead">' + esc(p.context) + '</p></section>' +
      '<section class="pp-sec"><h3 class="pr-rv">Ce qui a été fait</h3><ol class="pp-steps">' +
        p.process.map(function (st, k) { return '<li class="pr-rv"><span>0' + (k + 1) + '</span><b>' + esc(st[0]) + '</b><p>' + esc(st[1]) + '</p></li>'; }).join("") +
      '</ol></section>' +
      '<section class="pp-sec pr-rv"><h3>Livrables</h3><ul class="pp-del">' + p.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + '</ul></section>' +
      '<section class="pp-gal ' + gcls + '">' + gal + '</section>' +
      '<a class="pp-next" href="#" data-open="' + nx.id + '" data-cursor="Suivant"><span>Projet suivant</span><b>' + esc(nx.title) + ' <em>' + esc(nx.sub) + '</em></b><img src="' + nx.cover + '" alt="" /></a>';
  }

  var prIO = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); prIO.unobserve(en.target); } });
  }, { root: ppScroll, rootMargin: "0px 0px -10% 0px" }) : null;

  var homeTitle = document.title;
  function openProject(id, fromHash) {
    var p = byId(id); if (!p) return;
    if (p.side !== side()) apply(p.side);
    if (!ppOpen) lastFocus = document.activeElement;
    ppInner.innerHTML = projectHTML(p);
    $$(".split", ppInner).forEach(splitText);
    pp.hidden = false; ppOpen = true;
    body.classList.add("locked");
    if (lenis) lenis.stop();
    ppScroll.scrollTop = 0;
    $$(".pr-rv", ppInner).forEach(function (el) { prIO ? prIO.observe(el) : el.classList.add("in"); });
    if (!fromHash) { try { history.pushState({ p: id }, "", "#projet/" + id); } catch (e) {} }
    document.title = p.title + " — " + p.sub + " · MCS Studio";
    $(".pp-close").focus({ preventScroll: true });
    if (hasG) {
      G.timeline()
        .fromTo(ppScroll, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "expo.inOut" })
        .fromTo($$(".pp-title .ch", ppInner), { yPercent: 115 }, { yPercent: 0, stagger: .02, duration: 1, ease: "expo.out" }, .5)
        .fromTo(".pp-k", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .6 }, .6)
        .fromTo(".pp-cover img", { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out" }, .3);
    }
  }
  function closeProject(fromHash) {
    if (!ppOpen) return;
    var done = function () {
      pp.hidden = true; ppOpen = false; body.classList.remove("locked");
      if (lenis) lenis.start();
      document.title = homeTitle;
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    if (!fromHash) { try { history.replaceState(null, "", "#" + side()); } catch (e) {} }
    if (hasG) G.to(ppScroll, { clipPath: "inset(0 0 100% 0)", duration: .8, ease: "expo.inOut", onComplete: done });
    else done();
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openProject(o.getAttribute("data-open")); return; }
    if (e.target.closest("[data-close]")) closeProject();
  });
  document.addEventListener("keydown", function (e) {
    if (!ppOpen) return;
    if (e.key === "Escape") closeProject();
    if (e.key === "Tab") {
      var f = pp.querySelectorAll("button, a[href]"), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  function route(initial) {
    var h = location.hash.slice(1);
    var m = h.match(/^projet\/([\w-]+)/);
    if (m) return openProject(m[1], true);
    if (ppOpen) closeProject(true);
    if (!initial && (h === "tech" || h === "design")) setSide(h);
  }
  window.addEventListener("popstate", function () { route(false); });

  /* ═════════ Contact ═════════ */
  $("#brief").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (id) { return $("#" + id).value.trim(); };
    var kind = ($('input[name="kind"]:checked') || {}).value || "Autre";
    var subject = "Brief " + kind + (v("f-brand") ? " — " + v("f-brand") : "");
    var bodyTxt = "Nom : " + v("f-name") + "\nMarque : " + (v("f-brand") || "—") + "\nEmail : " + v("f-email") + "\nProjet : " + kind + "\n\n" + v("f-msg");
    $("#brief-note").hidden = false;
    location.href = "mailto:hello@maisoncarole.studio?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyTxt);
  });
  $("#copy").addEventListener("click", function () {
    var b = this, done = function () { b.textContent = "Adresse copiée ✓"; setTimeout(function () { b.textContent = "Copier l’adresse"; }, 2200); };
    if (navigator.clipboard) navigator.clipboard.writeText("hello@maisoncarole.studio").then(done, function () {}); else done();
  });
  var clock = $("#clock");
  function tick() {
    try { clock.textContent = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit" }).format(new Date()); } catch (e) {}
  }
  tick(); setInterval(tick, 20000);

  /* ═════════ Chargement ═════════ */
  var loader = $("#loader");
  function start() {
    root.classList.remove("is-loading");
    buildSide(side());
    buildCommon();
    if (window.MCS_GL) window.MCS_GL.init();
    onScroll();
    route(true);
  }
  if (!hasG) { loader.remove(); start(); return; }

  var ready = Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise(function (res) { var im = new Image(); im.onload = im.onerror = res; im.src = side() === "tech" ? "img/tech/skillbar-1.webp" : "img/design/campaign-2.webp"; }),
    new Promise(function (res) { setTimeout(res, 900); })
  ]);
  var cnt = { v: 0 }, countEl = $("#ld-count"), bar = $("#ld-bar");
  var countTw = G.to(cnt, { v: 86, duration: 1.2, ease: "power2.out", onUpdate: function () { countEl.textContent = String(Math.round(cnt.v)).padStart(3, "0"); bar.style.transform = "scaleX(" + cnt.v / 100 + ")"; } });
  G.fromTo(".ld-word > span", { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: .12 });
  G.fromTo(".ld-amp", { autoAlpha: 0, scale: .6 }, { autoAlpha: 1, scale: 1, duration: .8, delay: .3 });
  var timeout = new Promise(function (res) { setTimeout(res, 3500); });
  Promise.race([ready, timeout]).then(function () {
    countTw.kill();
    G.timeline()
      .to(cnt, { v: 100, duration: .4, ease: "power2.out", onUpdate: function () { countEl.textContent = String(Math.round(cnt.v)).padStart(3, "0"); bar.style.transform = "scaleX(" + cnt.v / 100 + ")"; } })
      .to(".ld-word > span, .ld-amp", { yPercent: -110, autoAlpha: 0, duration: .6, ease: "expo.in", stagger: .05 })
      .to(loader, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "-=.1")
      .add(function () { start(); heroIn(side(), 0); }, "-=.6")
      .add(function () { loader.remove(); });
  });

  // Vidéos : chargement différé, lecture seulement à l'écran, poster seul si mouvement réduit ou économie de données
  (function lazyVideos() {
    var save = navigator.connection && navigator.connection.saveData;
    if (reduced || save || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.src) { v.src = v.dataset.src; v.load(); }
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
          v.classList.add("on");
        } else if (v.src) v.pause();
      });
    }, { rootMargin: "200px 0px", threshold: .15 });
    function scan(root) { (root || document).querySelectorAll("video.lazy-vid:not([data-seen])").forEach(function (v) { v.dataset.seen = 1; io.observe(v); }); }
    scan();
    window.MCS_scanVideos = scan;
    new MutationObserver(function () { scan(); }).observe(document.getElementById("pp-inner") || document.body, { childList: true, subtree: true });
  })();
})();
