// ────────────────────────────────────────────────────────────
// MCS STUDIO — interactions
// Scroll reveals · parallax · i18n · pack→form prefill
// Custom cursor · ambient sound
// ────────────────────────────────────────────────────────────

(function () {
  // ── i18n ──────────────────────────────────────────────────
  const STORE_LANG = "mcs.lang";
  let lang = localStorage.getItem(STORE_LANG) || "fr";

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    localStorage.setItem(STORE_LANG, l);
    document.querySelectorAll("[data-en]").forEach((el) => {
      const v = el.getAttribute("data-" + l);
      if (v != null) el.innerHTML = v;
    });
    // placeholders (for form fields)
    document.querySelectorAll("[data-placeholder-en]").forEach((el) => {
      const p = el.getAttribute("data-placeholder-" + l);
      if (p != null) el.setAttribute("placeholder", p);
    });
    document.querySelectorAll(".lang button").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === l);
    });
    if (typeof updateModeLabel === "function") updateModeLabel();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".lang button");
    if (b) applyLang(b.dataset.lang);
  });

  // ── Reveal on scroll ──────────────────────────────────────
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  function observeAll() {
    document
      .querySelectorAll(".reveal, .project, .pack")
      .forEach((el) => io.observe(el));
  }

  // ── Hero entrance ─────────────────────────────────────────
  function heroIn() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    requestAnimationFrame(() => {
      setTimeout(() => hero.classList.add("is-ready"), 200);
    });
  }

  // ── Horizontal carousel (Selected Work) ───────────────────
  function initWorkCarousel() {
    const section = document.querySelector("section.work");
    const track = document.getElementById("work-track");
    const bar = document.querySelector(".work-progress .bar");
    const counter = document.getElementById("work-current");
    if (!section || !track) return;

    const update = () => {
      // Skip on mobile (stacked vertically)
      if (window.innerWidth <= 900) {
        track.style.transform = "";
        return;
      }
      const rect = section.getBoundingClientRect();
      const sectionH = section.offsetHeight;
      const winH = window.innerHeight;
      // Progress: 0 when section top hits viewport top, 1 when bottom hits viewport bottom
      const scrolled = -rect.top;
      const maxScroll = sectionH - winH;
      let p = scrolled / maxScroll;
      p = Math.max(0, Math.min(1, p));

      // Horizontal distance to travel = track width - viewport width + edge padding
      const trackW = track.scrollWidth;
      const viewW = window.innerWidth;
      const distance = Math.max(0, trackW - viewW);
      const x = -distance * p;
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;

      // Progress bar + counter
      if (bar) bar.style.setProperty("--progress", `${(p * 100).toFixed(1)}%`);
      if (counter) {
        const total = track.children.length;
        const current = Math.min(total, Math.floor(p * total) + 1);
        counter.textContent = String(current).padStart(2, "0");
      }
    };

    // Hook into rAF-throttled scroll
    let queued = false;
    const onWorkScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        update();
        queued = false;
      });
    };
    window.addEventListener("scroll", onWorkScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
  // ── Parallax ──────────────────────────────────────────────
  const parallaxEls = [];
  function registerParallax() {
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      parallaxEls.push({ el, speed: parseFloat(el.dataset.parallax) || 0.15 });
    });
  }
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const wh = window.innerHeight;
      parallaxEls.forEach(({ el, speed }) => {
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const fromMid = center - wh / 2;
        el.style.transform = `translate3d(0, ${(-fromMid * speed).toFixed(2)}px, 0)`;
      });
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // ── Pack → form prefill ───────────────────────────────────
  function initPackPrefill() {
    document.querySelectorAll(".pack").forEach((pack) => {
      const cta = pack.querySelector(".pack-cta");
      if (!cta) return;
      cta.addEventListener("click", () => {
        const name = pack.dataset.pack || pack.querySelector("h3")?.textContent?.trim() || "";
        setSelectedPack(name);
        // smooth scroll
        const target = document.getElementById("contact");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        // focus message after scroll settles
        setTimeout(() => {
          document.getElementById("f-message")?.focus({ preventScroll: true });
        }, 800);
      });
    });
    document.getElementById("pack-clear")?.addEventListener("click", () => {
      setSelectedPack("");
    });
  }
  function setSelectedPack(name) {
    const badge = document.getElementById("pack-badge");
    const label = document.getElementById("pack-name");
    const hidden = document.getElementById("pack-input");
    const msg = document.getElementById("f-message");
    if (!badge || !label || !hidden) return;
    if (name) {
      label.textContent = name.toUpperCase();
      hidden.value = name;
      badge.classList.add("show");
      // prefill message starter
      if (msg && !msg.value) {
        const starter = lang === "fr"
          ? `Bonjour Maison Carole Studio,\n\nNous aimerions démarrer un projet avec le pack ${name}. Voici un premier brief :\n\n— `
          : `Hi Maison Carole Studio,\n\nWe’d like to start with the ${name} pack. Here’s a first brief:\n\n— `;
        msg.value = starter;
      }
    } else {
      hidden.value = "";
      badge.classList.remove("show");
      // clear if it still matches a starter
      if (msg && /Maison Carole Studio/.test(msg.value || "")) msg.value = "";
    }
  }

  // ── Form submit (mailto fallback) ─────────────────────────
  window.MCS_submitForm = function (e) {
    e.preventDefault();
    const f = e.target;
    const data = Object.fromEntries(new FormData(f).entries());
    const pack = data.pack ? `[${data.pack}] ` : "";
    const subject = encodeURIComponent(
      `${pack}Brief — ${data.brand || data.name || "New project"}`
    );
    const body = encodeURIComponent(
      `Name: ${data.name}
Brand: ${data.brand || "—"}
Email: ${data.email}
Budget: ${data.budget || "—"}
Timeline: ${data.timeline || "—"}
${data.pack ? `Pack: ${data.pack}\n` : ""}
${data.message}`
    );
    window.location.href = `mailto:hello@maisoncarole.studio?subject=${subject}&body=${body}`;
    return false;
  };

  // ── Custom cursor ─────────────────────────────────────────
  function initCursor() {
    if (matchMedia("(pointer: coarse)").matches) return;
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    let x = window.innerWidth / 2,
      y = window.innerHeight / 2;
    let rx = x,
      ry = y;
    window.addEventListener("mousemove", (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    });
    function loop() {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();
    document.addEventListener("mouseover", (e) => {
      const a = e.target.closest(
        "a, button, .hover-grow, .services-list li, .pack"
      );
      document.body.classList.toggle("cursor-hover", !!a);
    });
  }

  // ── Ambient sound ─────────────────────────────────────────
  let audioCtx = null;
  let soundOn = false;
  let nodes = null;
  function ensureAudio() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    const master = audioCtx.createGain();
    master.gain.value = 0;
    master.connect(audioCtx.destination);
    const o1 = audioCtx.createOscillator(); o1.type = "sine"; o1.frequency.value = 110;
    const o2 = audioCtx.createOscillator(); o2.type = "sine"; o2.frequency.value = 110.6;
    const o3 = audioCtx.createOscillator(); o3.type = "triangle"; o3.frequency.value = 220.4;
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass"; filter.frequency.value = 600; filter.Q.value = 0.6;
    const padGain = audioCtx.createGain(); padGain.gain.value = 0.18;
    o1.connect(padGain); o2.connect(padGain); o3.connect(padGain);
    padGain.connect(filter); filter.connect(master);
    const lfo = audioCtx.createOscillator(); lfo.frequency.value = 0.06;
    const lfoGain = audioCtx.createGain(); lfoGain.gain.value = 220;
    lfo.connect(lfoGain); lfoGain.connect(filter.frequency);
    [o1, o2, o3, lfo].forEach((o) => o.start());
    nodes = { master };
  }
  function toggleSound() {
    ensureAudio();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    soundOn = !soundOn;
    const target = soundOn ? 0.55 : 0;
    nodes.master.gain.cancelScheduledValues(audioCtx.currentTime);
    nodes.master.gain.linearRampToValueAtTime(target, audioCtx.currentTime + 1.6);
    document.querySelector(".sound-toggle")?.classList.toggle("on", soundOn);
    const lbl = document.querySelector(".sound-toggle .sound-lbl");
    if (lbl) lbl.textContent = soundOn ? "Sound on" : "Sound off";
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".sound-toggle")) toggleSound();
  });

  // ── Day / Night mode ──────────────────────────────────────
  const STORE_MODE = "mcs.mode";
  let mode = localStorage.getItem(STORE_MODE) || "day";
  let savedDayVars = null;

  const NIGHT_VARS = {
    "--bone": "#0A0A0A",
    "--bone-soft": "#161616",
    "--bone-deep": "#232323",
    "--ox": "#2A6FDB",
    "--ox-deep": "#1A4FA8",
    "--ox-soft": "#5A95F0",
    "--ink": "#F2EADB",
    "--ink-soft": "#DDD3BC",
    "--pencil": "#C2B89D",
  };

  const NIGHT_SCENE = { ox: 0x2a6fdb, oxSoft: 0x5a95f0, bone: 0x0a0a0a, ink: 0xf2eadb };
  const DAY_SCENE   = { ox: 0x7e1f1e, oxSoft: 0x9c3433, bone: 0xf2eadb, ink: 0x0a0a0a };

  function applyMode(m) {
    mode = m;
    localStorage.setItem(STORE_MODE, m);
    document.documentElement.dataset.mode = m;
    const root = document.documentElement;

    if (m === "night") {
      // Stash whatever day-palette inline values exist so we can restore later
      if (!savedDayVars) {
        savedDayVars = {};
        Object.keys(NIGHT_VARS).forEach((k) => {
          savedDayVars[k] = root.style.getPropertyValue(k);
        });
      }
      Object.entries(NIGHT_VARS).forEach(([k, v]) => root.style.setProperty(k, v));
    } else {
      // Restore prior day vars (or clear so the :root defaults take over)
      if (savedDayVars) {
        Object.entries(savedDayVars).forEach(([k, v]) => {
          if (v) root.style.setProperty(k, v);
          else root.style.removeProperty(k);
        });
        savedDayVars = null;
      }
    }

    if (window.MCS_setScenePalette) {
      window.MCS_setScenePalette(m === "night" ? NIGHT_SCENE : DAY_SCENE);
    }
    updateModeLabel();
  }
  // Expose so tweaks-app.jsx knows when palette changes happen
  window.MCS_getMode = () => mode;
  window.MCS_setMode = applyMode;
  function updateModeLabel() {
    const lbl = document.querySelector(".mode-toggle .mode-lbl");
    if (!lbl) return;
    const k = `${lang}${mode === "night" ? "Night" : "Day"}`;
    const val = lbl.dataset[k];
    if (val) lbl.textContent = val;
  }
  function toggleMode() {
    applyMode(mode === "day" ? "night" : "day");
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".mode-toggle")) toggleMode();
  });

  // ── Boot ──────────────────────────────────────────────────
  function boot() {
    applyLang(lang);
    applyMode(mode);
    observeAll();
    heroIn();
    registerParallax();
    initCursor();
    initPackPrefill();
    initWorkCarousel();
    onScroll();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.MCS_setLang = applyLang;
})();
