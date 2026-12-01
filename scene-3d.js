// ────────────────────────────────────────────────────────────
// MCS STUDIO — 3D hero object
// Single sculpted form floating in bone-cream void.
// Oxblood marble · slow rotation · parallax · fades out after hero.
// ────────────────────────────────────────────────────────────

(function () {
  const canvas = document.getElementById("scene-canvas");
  if (!canvas) return;
  if (typeof THREE === "undefined") {
    console.warn("THREE not loaded yet");
    return;
  }

  // ── Renderer ──────────────────────────────────────────────
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0); // transparent so the CSS bone bg shows
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  // ── Scene ─────────────────────────────────────────────────
  const scene = new THREE.Scene();

  // ── Camera ────────────────────────────────────────────────
  const camera = new THREE.PerspectiveCamera(
    35,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0.2, 7.5);
  camera.lookAt(0, 0, 0);

  // ── Lights ────────────────────────────────────────────────
  scene.add(new THREE.AmbientLight(0xf2eadb, 0.45));

  // key light (warm, top-right)
  const key = new THREE.DirectionalLight(0xfff4dc, 1.5);
  key.position.set(4, 5, 6);
  scene.add(key);

  // fill (cool, left)
  const fill = new THREE.DirectionalLight(0xe6d4b0, 0.4);
  fill.position.set(-6, 1, 2);
  scene.add(fill);

  // rim (deep ox-red highlight from behind)
  const rim = new THREE.DirectionalLight(0x7e1f1e, 1.6);
  rim.position.set(0, 2, -6);
  scene.add(rim);

  // soft hemi to keep shadows warm
  const hemi = new THREE.HemisphereLight(0xf2eadb, 0x5c1313, 0.35);
  scene.add(hemi);

  // ── Environment-like fake (procedural cube for reflections) ──
  // simple roughness/reflection sphere stand-in via PMREM not needed; we rely on direct lights

  // ── Sculpted form ─────────────────────────────────────────
  // A morphed torus knot — luxe, polished, oxblood marble.
  const knotGeo = new THREE.TorusKnotGeometry(1.1, 0.35, 220, 28, 2, 5);

  // Subtle displacement for organic feel
  (function ripple() {
    const pos = knotGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i);
      const n =
        Math.sin(x * 1.2 + y * 0.8) * 0.04 +
        Math.cos(z * 1.4 + x * 0.6) * 0.03;
      pos.setXYZ(
        i,
        x + n * (x / (Math.abs(x) + 0.5)),
        y + n * 0.6,
        z + n
      );
    }
    knotGeo.computeVertexNormals();
  })();

  const knotMat = new THREE.MeshPhysicalMaterial({
    color: 0x7e1f1e,
    metalness: 0.25,
    roughness: 0.32,
    clearcoat: 0.7,
    clearcoatRoughness: 0.25,
    sheen: 0.35,
    sheenColor: new THREE.Color(0x9c3433),
  });
  const knot = new THREE.Mesh(knotGeo, knotMat);
  knot.position.set(0, 0, 0);
  scene.add(knot);

  // ── A pair of bone-cream satellites (small spheres) ───────
  const satGroup = new THREE.Group();
  scene.add(satGroup);

  function addSatellite(r, dist, angleY, angleX, mat) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 32), mat);
    m.position.set(
      dist * Math.cos(angleY) * Math.cos(angleX),
      dist * Math.sin(angleX),
      dist * Math.sin(angleY) * Math.cos(angleX)
    );
    satGroup.add(m);
    return m;
  }
  const sat1Mat = new THREE.MeshPhysicalMaterial({
    color: 0xf2eadb,
    roughness: 0.65,
    metalness: 0.0,
    clearcoat: 0.2,
  });
  const sat2Mat = new THREE.MeshPhysicalMaterial({
    color: 0x0a0a0a,
    roughness: 0.55,
    metalness: 0.1,
    clearcoat: 0.4,
  });
  addSatellite(0.18, 2.6, 0.8, 0.2, sat1Mat);
  addSatellite(0.11, 2.3, -1.6, -0.4, sat2Mat);
  addSatellite(0.07, 2.8, 2.2, 0.6, sat1Mat);

  // ── Scroll + mouse state ──────────────────────────────────
  let scrollProgress = 0;
  let heroProgress = 0; // 0 → 1 across hero only
  let mouseX = 0,
    mouseY = 0;

  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = Math.max(0, Math.min(1, window.scrollY / max));
    heroProgress = Math.max(0, Math.min(1, window.scrollY / window.innerHeight));
    // Fade canvas opacity: fully visible in hero, fades to 0 after
    const fade = Math.max(0, 1 - heroProgress * 1.6);
    canvas.style.opacity = fade.toFixed(3);
  }
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  window.addEventListener(
    "mousemove",
    (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  // ── Animate ──────────────────────────────────────────────
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // slow tumble
    knot.rotation.y = t * 0.22;
    knot.rotation.x = Math.sin(t * 0.18) * 0.3;
    knot.position.y = Math.sin(t * 0.4) * 0.08;

    // satellites slow orbit
    satGroup.rotation.y = t * 0.12;
    satGroup.rotation.x = Math.sin(t * 0.08) * 0.2;

    // parallax (mouse drift + scroll lift)
    const tx = mouseX * 0.4;
    const ty = -mouseY * 0.25 + heroProgress * 0.6;
    camera.position.x += (tx - camera.position.x) * 0.05;
    camera.position.y += (0.2 - ty - camera.position.y) * 0.05;
    camera.position.z = 7.5 + heroProgress * 1.5;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();

  // ── Resize ───────────────────────────────────────────────
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ── External palette swap (Tweaks) ───────────────────────
  window.MCS_setScenePalette = function (pal) {
    if (!pal) return;
    if (pal.ox) knotMat.color = new THREE.Color(pal.ox);
    if (pal.oxSoft) {
      knotMat.sheenColor = new THREE.Color(pal.oxSoft);
      rim.color = new THREE.Color(pal.oxSoft);
    }
    if (pal.bone) sat1Mat.color = new THREE.Color(pal.bone);
    if (pal.ink) sat2Mat.color = new THREE.Color(pal.ink);
  };

  // ── External form swap (future Tweaks) ───────────────────
  window.MCS_setSceneForm = function (form) {
    let g;
    if (form === "sphere") {
      g = new THREE.IcosahedronGeometry(1.3, 5);
    } else if (form === "torus") {
      g = new THREE.TorusGeometry(1.2, 0.42, 32, 100);
    } else {
      g = new THREE.TorusKnotGeometry(1.1, 0.35, 220, 28, 2, 5);
    }
    knot.geometry.dispose();
    knot.geometry = g;
  };
})();
