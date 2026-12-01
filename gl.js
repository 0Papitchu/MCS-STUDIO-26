// Effets WebGL des deux héros, sans librairie.
// Design : diaporama de la campagne avec transition liquide et ondulation sous la souris.
// Tech : champ de points citron qui ondule et réagit à la souris.
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";

  function setup(canvas, fs) {
    var gl = canvas.getContext("webgl", { premultipliedAlpha: false, alpha: true, antialias: false });
    if (!gl) return null;
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    var pr = gl.createProgram();
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, fs);
    if (!v || !f) return null;
    gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var u = {};
    return {
      gl: gl,
      u: function (n) { return u[n] || (u[n] = gl.getUniformLocation(pr, n)); },
      resize: function () {
        var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        var w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
        return [w, h];
      },
      draw: function () { gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    };
  }

  // Boucle commune : ne dessine que si le canvas est visible à l'écran
  function loop(canvas, frame) {
    var on = false, raf = 0;
    function tick(t) { frame(t / 1000); raf = requestAnimationFrame(tick); }
    var io = new IntersectionObserver(function (es) {
      var vis = es[0].isIntersecting && canvas.offsetParent !== null;
      if (vis && !on) { on = true; raf = requestAnimationFrame(tick); }
      if (!vis && on) { on = false; cancelAnimationFrame(raf); }
    });
    io.observe(canvas);
    return { kick: function () { io.unobserve(canvas); io.observe(canvas); } };
  }

  /* ───────── DESIGN ───────── */
  var FS_D = [
    "precision mediump float;varying vec2 v;",
    "uniform sampler2D t0,t1;uniform float pr,tm,hov;uniform vec2 ms,res;uniform float ia;",
    "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}",
    "vec2 cover(vec2 uv){float ca=res.x/res.y;vec2 s=ca>ia?vec2(1.,ia/ca):vec2(ca/ia,1.);return (uv-.5)*s+.5;}",
    "void main(){",
    " vec2 uv=v;uv.y=1.-uv.y;",
    " vec2 m=ms;vec2 d=uv-m;d.x*=res.x/res.y;float r=length(d);",
    " float w=hov*smoothstep(.35,0.,r)*sin(r*38.-tm*4.)*.012;",
    " uv+=normalize(d+1e-4)*w;",
    " float nz=n(uv*4.+tm*.15);",
    " float p=smoothstep(0.,1.,(pr*1.4-.2)+(nz-.5)*.6+ (uv.y-.5)*.3);",
    " vec2 o=vec2(0.,(nz-.5)*.08);",
    " vec2 a=cover(uv+o*p), b=cover(uv-o*(1.-p));",
    " float sp=w*1.5+ (p*(1.-p))*.03;",
    " vec4 c0=vec4(texture2D(t0,a+vec2(sp,0.)).r,texture2D(t0,a).g,texture2D(t0,a-vec2(sp,0.)).b,1.);",
    " vec4 c1=vec4(texture2D(t1,b+vec2(sp,0.)).r,texture2D(t1,b).g,texture2D(t1,b-vec2(sp,0.)).b,1.);",
    " gl_FragColor=mix(c0,c1,p);",
    "}"
  ].join("\n");

  function initDesign() {
    var cv = document.getElementById("gl-design");
    if (!cv || reduced) return;
    var g = setup(cv, FS_D); if (!g) return;
    var gl = g.gl;
    var srcs = ["img/design/campaign-2.webp", "img/design/campaign-1.webp", "img/design/campaign-3.webp"];
    var tex = [], loaded = 0, cur = 0, pr = 0, trans = null;
    var ms = [.5, .5], tms = [.5, .5], hov = 0, thov = 0;
    srcs.forEach(function (s, i) {
      var im = new Image(); im.decoding = "async";
      im.onload = function () {
        var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        tex[i] = t;
        if (++loaded === srcs.length) { cv.classList.add("on"); start(); }
      };
      im.src = s;
    });
    gl.uniform1i(g.u("t0"), 0); gl.uniform1i(g.u("t1"), 1);
    gl.uniform1f(g.u("ia"), 1400 / 1800);
    var fig = cv.parentNode, cap = document.getElementById("d-cap");
    fig.addEventListener("pointermove", function (e) {
      var r = cv.getBoundingClientRect();
      tms = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; thov = 1;
    });
    fig.addEventListener("pointerleave", function () { thov = 0; });
    function next() {
      trans = { t0: performance.now() / 1000, from: cur, to: (cur + 1) % srcs.length };
    }
    function start() {
      var lastSwitch = performance.now() / 1000;
      loop(cv, function (t) {
        var size = g.resize();
        if (!trans && t - lastSwitch > 4.2) next();
        var a = cur, b = cur;
        if (trans) {
          b = trans.to; pr = Math.min(1, (t - trans.t0) / 1.6);
          if (pr >= 1) { cur = trans.to; a = b = cur; trans = null; pr = 0; lastSwitch = t; if (cap) cap.textContent = "SS26 — 0" + (cur + 1); }
        }
        ms[0] += (tms[0] - ms[0]) * .08; ms[1] += (tms[1] - ms[1]) * .08; hov += (thov - hov) * .06;
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[a]);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[b]);
        gl.uniform1f(g.u("pr"), pr); gl.uniform1f(g.u("tm"), t); gl.uniform1f(g.u("hov"), hov);
        gl.uniform2f(g.u("ms"), ms[0], ms[1]); gl.uniform2f(g.u("res"), size[0], size[1]);
        g.draw();
      });
    }
  }

  /* ───────── TECH ───────── */
  var FS_T = [
    "precision mediump float;varying vec2 v;uniform float tm;uniform vec2 res,ms;",
    "void main(){",
    " vec2 px=v*res;float cell=22.*(res.y/900.+.4);",
    " vec2 g=floor(px/cell);vec2 f=fract(px/cell)-.5;",
    " vec2 uv=(g*cell)/res.y;vec2 m=vec2(ms.x*res.x/res.y,(1.-ms.y));",
    " float d=length(uv-m);",
    " float wave=sin(uv.x*3.+tm*.8)*.5+sin(uv.y*4.-tm*.6+uv.x*2.)*.5;",
    " float a=smoothstep(.2,1.,wave*.5+.5)*.55;",
    " a+=smoothstep(.45,0.,d)*.9;",
    " float s=.05+.11*a;",
    " float dot1=smoothstep(s,s-.05,length(f));",
    " float vig=smoothstep(1.25,.2,length(v-vec2(.72,.45))*1.25);",
    " float al=dot1*(.08+a*.9)*vig;",
    " vec3 col=mix(vec3(.55,.6,.65),vec3(.784,1.,.18),smoothstep(.15,.6,a));",
    " gl_FragColor=vec4(col*al,al);",
    "}"
  ].join("\n");

  function initTech() {
    var cv = document.getElementById("gl-tech");
    if (!cv) return;
    var g = setup(cv, FS_T); if (!g) return;
    var gl = g.gl, ms = [.7, .4], tms = [.7, .4];
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    cv.parentNode.addEventListener("pointermove", function (e) {
      var r = cv.getBoundingClientRect();
      tms = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
    });
    cv.classList.add("on");
    var l = loop(cv, function (t) {
      var size = g.resize();
      ms[0] += (tms[0] - ms[0]) * .06; ms[1] += (tms[1] - ms[1]) * .06;
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(g.u("tm"), reduced ? 0 : t); gl.uniform2f(g.u("res"), size[0], size[1]); gl.uniform2f(g.u("ms"), ms[0], ms[1]);
      g.draw();
    });
    window.MCS_GL_KICK = l.kick;
  }

  window.MCS_GL = { init: function () { initDesign(); initTech(); } };
})();
