/* Synaptiq hero — plain WebGL, no libraries, no glow.
   Scroll-driven build, one piece at a time:
   DATA items -> connections to TRAINING -> neural network -> MODEL -> PREDICTIONS -> feedback loop.
   Everything is crisp lines and solid discs drawn with normal alpha blending. */
(() => {
  const dgi = document.getElementById("dgi"),
    cv = document.getElementById("c"),
    trk = document.getElementById("trk"),
    dg = document.getElementById("dg"),
    txt = document.getElementById("hc"),
    hint = document.getElementById("sh");
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches,
    NAV = 60;
  /* timeline helpers: ps = build progress 0..1, S(a,b) = eased 0..1 reveal of the window [a,b] */
  let ps = 0,
    qs = 0;
  const ez = (x) => x * x * (3 - 2 * x),
    S = (a, b) => ez(Math.min(1, Math.max(0, (ps - a) / (b - a))));
  const rnd = (a) => a[Math.floor(Math.random() * a.length)],
    V = (x, y) => ({ x, y }),
    PI = Math.PI;
  const hc = (h) => [
      ((h >> 16) & 255) / 255,
      ((h >> 8) & 255) / 255,
      (h & 255) / 255,
    ],
    mixc = (a, b, t) => [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ];

  /* ---- HTML labels share the world coordinates (x -8..8, y -4.9..3.5), so they stay aligned with the canvas ---- */
  const ov = (x, y, h, c = "ov") => {
    const d = document.createElement("div");
    d.className = c;
    d.style.opacity = 0;
    d.style.left = ((x + 8) / 16) * 100 + "%";
    d.style.top = ((3.5 - y) / 8.4) * 100 + "%";
    d.innerHTML = h;
    dgi.appendChild(d);
    return d;
  };
  const LB = [],
    lab = (el, a, b) => {
      LB.push({ el, a, b });
      return el;
    };
  const setR = (el, r) => {
    r = Math.round(r * 500) / 500;
    if (el._r === r) return;
    el._r = r;
    el.style.opacity = r;
    el.style.transform = `translate(-50%,-50%) translateY(${(1 - r) * 12}px)`;
  };
  const I = (p) => `<svg viewBox="0 0 24 24">${p}</svg>`;
  const ICON = [
    I(
      '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    ),
    I('<path d="M6 3h8l4 4v14H6z"/><path d="M9 11h6M9 15h6"/>'),
    I('<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4"/>'),
    I(
      '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    ),
    I(
      '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
    ),
  ];
  const IY = [1.49, 0.57, -0.26, -1.11, -1.93];
  IY.forEach((y, i) =>
    lab(ov(-6.85, y, ICON[i], "ico a" + i), 0.01 + i * 0.04, 0.06 + i * 0.04),
  );
  const HW = [
    [0, 0.05],
    [0.2, 0.25],
    [0.66, 0.71],
    [0.78, 0.83],
  ];
  [
    [-6.5, "DATA", "Raw information<br>from various sources"],
    [-2.48, "TRAINING", "The model learns patterns<br>from the data"],
    [2.1, "MODEL", "The model generalizes<br>what it has learned"],
    [6.04, "PREDICTIONS", "The model makes predictions<br>or decisions"],
  ].forEach((a, i) =>
    lab(
      ov(a[0], 2.97, `<b>${a[1]}</b><span>${a[2]}</span>`),
      HW[i][0],
      HW[i][1],
    ),
  );
  [
    [-6.1, "Collect and prepare<br>data"],
    [-2.29, "Build and train<br>machine learning model"],
    [1.98, "Validate and optimize<br>the model"],
    [5.85, "Use model to make<br>real-world decisions"],
  ].forEach((a, i) =>
    lab(
      ov(a[0], -2.85, `<span>${a[1]}</span>`),
      HW[i][0] + 0.02,
      HW[i][1] + 0.02,
    ),
  );
  lab(
    ov(
      -0.24,
      -4.35,
      "<b>FEEDBACK LOOP</b><span>New data improves the model</span>",
    ),
    0.94,
    1,
  );
  const CY = [1.47, 0.34, -0.77, -1.88],
    CI = [
      I('<path d="M3 20h18M4 16l5-5 4 3 6-7"/><path d="M15 7h4v4"/>'),
      I(
        '<path d="M3 4h3l2 11h10l2-8H7"/><circle cx="10" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
      ),
      I(
        '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 15c3 0 6 1 6 5"/>',
      ),
      I('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h0"/>'),
    ],
    CN = [
      "Forecasting",
      "Recommendations",
      "Classification",
      "Anomaly Detection",
    ];
  const cards = CY.map((y, i) => ({
    el: ov(6.4, y, CI[i] + `<span>${CN[i]}</span>`, "pc p" + i),
    e: 0,
    a: 0.82 + i * 0.02,
    b: 0.87 + i * 0.02,
  }));

  /* ---- tiny WebGL renderer ---- */
  const gl = cv.getContext("webgl", { antialias: true, alpha: true });
  if (!gl) {
    dgi.insertAdjacentHTML(
      "beforeend",
      '<p style="position:absolute;inset:0;display:grid;place-items:center;color:#aab4e6">WebGL is not available in this browser.</p>',
    );
    return;
  }
  const sh = (t, s) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, s);
    gl.compileShader(o);
    return o;
  };
  const pr = gl.createProgram();
  gl.attachShader(
    pr,
    sh(
      gl.VERTEX_SHADER,
      "attribute vec2 p;attribute vec4 c;attribute vec2 u;varying vec4 vc;varying vec2 vu;void main(){vc=c;vu=u;gl_Position=vec4(p.x/8.,(p.y+.7)/4.2,0.,1.);}",
    ),
  );
  gl.attachShader(
    pr,
    sh(
      gl.FRAGMENT_SHADER,
      "precision mediump float;varying vec4 vc;varying vec2 vu;void main(){float a=vu.x<0.?1.:1.-smoothstep(.8,1.,length(vu-.5)*2.);gl_FragColor=vec4(vc.rgb*vc.a*a,vc.a*a);}",
    ),
  );
  gl.bindAttribLocation(pr, 0, "p");
  gl.bindAttribLocation(pr, 1, "c");
  gl.bindAttribLocation(pr, 2, "u");
  gl.linkProgram(pr);
  gl.useProgram(pr);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  [
    [0, 2],
    [1, 4],
    [2, 2],
  ].forEach(([l, n], i) => {
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, [0, 8, 24][i]);
  });
  const LV = new Float32Array(8 * 2 * 24000),
    TV = new Float32Array(8 * 90000),
    FV = new Float32Array(8 * 3 * 500);
  let ln = 0,
    tn = 0,
    fn = 0;
  const vx = (A, n, x, y, c, a, u, v) => {
    A[n] = x;
    A[n + 1] = y;
    A[n + 2] = c[0];
    A[n + 3] = c[1];
    A[n + 4] = c[2];
    A[n + 5] = a;
    A[n + 6] = u;
    A[n + 7] = v;
  };
  const line = (a, b, c, al) => {
    vx(LV, ln, a.x, a.y, c, al, -1, 0);
    vx(LV, ln + 8, b.x, b.y, c, al, -1, 0);
    ln += 16;
  };
  const tri = (a, b, c, col, al) => {
    vx(TV, tn, a.x, a.y, col, al, -1, 0);
    vx(TV, tn + 8, b.x, b.y, col, al, -1, 0);
    vx(TV, tn + 16, c.x, c.y, col, al, -1, 0);
    tn += 24;
  };
  const fil = (ax, ay, bx, by, cx, cy, col, al) => {
    vx(FV, fn, ax, ay, col, al, -1, 0);
    vx(FV, fn + 8, bx, by, col, al, -1, 0);
    vx(FV, fn + 16, cx, cy, col, al, -1, 0);
    fn += 24;
  };
  const spr = (x, y, w, h, rot, col, al) => {
    const cs = Math.cos(rot),
      sn = Math.sin(rot),
      q = [
        [-1, -1, 0, 0],
        [1, -1, 1, 0],
        [1, 1, 1, 1],
        [-1, -1, 0, 0],
        [1, 1, 1, 1],
        [-1, 1, 0, 1],
      ];
    q.forEach((k) => {
      const px = (k[0] * w) / 2,
        py = (k[1] * h) / 2;
      vx(
        TV,
        tn,
        x + px * cs - py * sn,
        y + px * sn + py * cs,
        col,
        al,
        k[2],
        k[3],
      );
      tn += 8;
    });
  };
  let RES = 0;
  function size(r) {
    if (r) RES = r;
    if (!RES)
      RES = Math.round(dgi.clientWidth * Math.min(devicePixelRatio || 1, 2));
    cv.width = RES;
    cv.height = Math.round((RES * dgi.clientHeight) / dgi.clientWidth);
    gl.viewport(0, 0, cv.width, cv.height);
  }
  size();
  /* camera: the diagram lives on a fixed 1400px canvas; each stage is a region [centre x, centre y, width, height] (fractions of the diagram) that is scaled to fill the screen,
   so every stage appears BIG on any device, and the last keyframe zooms out to the whole diagram */
  const L = { cw: 0, ch: 0, W: 0, H: 0, k: "", sc: 1 };
  const measure = () => {
    L.cw = dg.clientWidth;
    L.ch = dg.clientHeight;
    L.W = dgi.offsetWidth;
    L.H = dgi.offsetHeight;
  };
  const KF = [
    [0, 0.1, 0.41, 0.2, 0.72],
    [0.2, 0.1, 0.41, 0.2, 0.72],
    [0.27, 0.17, 0.45, 0.36, 0.74],
    [0.36, 0.19, 0.45, 0.38, 0.74],
    [0.5, 0.31, 0.45, 0.54, 0.74],
    [0.64, 0.32, 0.45, 0.56, 0.74],
    [0.72, 0.64, 0.45, 0.34, 0.7],
    [0.8, 0.66, 0.45, 0.36, 0.72],
    [0.86, 0.82, 0.45, 0.36, 0.74],
    [0.93, 0.82, 0.45, 0.36, 0.74],
    [1, 0.5, 0.5, 1.03, 1],
  ];
  const cam = (p) => {
    for (let i = 1; i < KF.length; i++)
      if (p <= KF[i][0]) {
        const a = KF[i - 1],
          b = KF[i],
          u = ez((p - a[0]) / (b[0] - a[0] || 1));
        return [1, 2, 3, 4].map((k) => a[k] + (b[k] - a[k]) * u);
      }
    return KF[KF.length - 1].slice(1);
  };
  function place() {
    const { cw, ch, W, H } = L;
    if (!cw || !W) return;
    let sc, tx, ty;
    if (RM) {
      sc = Math.min(1, (cw * 0.96) / W);
      tx = (cw - W * sc) / 2;
      ty = 0;
      dgi.style.marginBottom = -(H * (1 - sc)) + "px";
    } else {
      const A = ch - NAV,
        c = cam(ps);
      sc = Math.min((cw * 0.92) / (c[2] * W), (A * 0.78) / (c[3] * H));
      tx = cw / 2 - c[0] * W * sc;
      ty = NAV + A / 2 + 8 - c[1] * H * sc;
    }
    const k = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${sc.toFixed(4)})`;
    if (k !== L.k) {
      L.k = k;
      dgi.style.transform = k;
    }
    /* keep the canvas sharp at the current on-screen size, resizing only when it drifts a lot */
    const want = Math.min(
      3200,
      Math.max(900, W * sc * Math.min(devicePixelRatio || 1, 2)),
    );
    if (!RES || want > RES * 1.3 || want < RES * 0.75)
      size(Math.round(want / 100) * 100);
  }
  new ResizeObserver(() => {
    measure();
    place();
  }).observe(dg);
  addEventListener("resize", () => {
    measure();
    place();
  });
  measure();
  place();

  /* ---- scene: every line is a polyline that pulses can travel along ---- */
  const paths = [];
  function mk(pts, cA, cB, o = {}) {
    const p = {
      pts,
      n: pts.length,
      cA: hc(cA),
      cB: hc(cB),
      e: 0,
      base: 0.4,
      len: 0,
      rv: 0,
      win: [0, 0],
      ...o,
    };
    p.cum = [0];
    for (let i = 1; i < pts.length; i++) {
      p.len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      p.cum.push(p.len);
    }
    paths.push(p);
    return p;
  }
  /* point at arc-length d along a path (so pulses glide at an even speed whatever the curve) */
  const ptAt = (p, d) => {
    d = Math.max(0, Math.min(p.len, d));
    const c = p.cum;
    let i = 1;
    while (i < c.length - 1 && c[i] < d) i++;
    const u = (d - c[i - 1]) / (c[i] - c[i - 1] || 1),
      a = p.pts[i - 1],
      b = p.pts[i];
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
  };
  const bez = (a, b, c, d, n = 48) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n,
        u = 1 - t;
      return V(
        u * u * u * a.x +
          3 * u * u * t * b.x +
          3 * u * t * t * c.x +
          t * t * t * d.x,
        u * u * u * a.y +
          3 * u * u * t * b.y +
          3 * u * t * t * c.y +
          t * t * t * d.y,
      );
    });
  const ARR = [];
  /* neural network */
  const LX = [-3.31, -1.72, -0.52, 0.29],
    LYS = [
      [1.41, 0.76, 0.14, -0.51, -1.15],
      [1.65, 0.99, 0.33, -0.34, -1.01, -1.67],
      [1.43, 0.78, 0.16, -0.49, -1.14],
      [0.85, 0.33, -0.2, -0.75],
    ],
    LC = [0x3aa0ff, 0xb15cff, 0xff7a7a, 0xffbf4a];
  const byL = [[], [], [], []],
    nodes = [];
  const NW = [0.32, 0.44, 0.53, 0.62],
    EW = [
      [0.4, 0.47],
      [0.49, 0.56],
      [0.58, 0.65],
    ];
  LYS.forEach((ys, l) =>
    ys.forEach((y, k) => {
      const n = {
        x: LX[l],
        y,
        l,
        e: 0,
        rv: 0,
        w: [NW[l] + k * 0.006, NW[l] + k * 0.006 + 0.05],
        out: [],
        base: hc(LC[l]),
      };
      nodes.push(n);
      byL[l].push(n);
    }),
  );
  for (let l = 0; l < 3; l++)
    byL[l].forEach((a) =>
      byL[l + 1].forEach((b) => {
        const p = mk([a, b], LC[l], LC[l + 1], { base: 0.4, win: EW[l] });
        p.to = b;
        a.out.push(p);
      }),
    );
  byL[3].forEach((a) => {
    const p = mk([a, V(0.84, a.y * 0.3 + 0.05)], 0xffbf4a, 0x5fb4ff, {
      base: 0.6,
      win: [0.66, 0.72],
    });
    p.brain = 1;
    a.out.push(p);
  });
  /* data streams in */
  const SC = [
      [0x4a8bff, 0x7a6cff],
      [0x6a7bff, 0xb070ff],
      [0xc060ff, 0xff8a5a],
      [0xff9a3c, 0xffb04a],
      [0x5ab0ff, 0x6aa0ff],
    ],
    streams = [];
  IY.forEach((y0, i) => {
    for (let s = 0; s < 3; s++) {
      const j = (i + s * 2) % 5,
        y = y0 + (s - 1) * 0.1,
        t = byL[0][j],
        p = mk(
          bez(
            V(-6.3, y),
            V(-5.1, y),
            V(-4.6, -0.15 + (Math.random() - 0.5) * 0.3),
            V(t.x - 0.1, t.y),
          ),
          SC[i][0],
          SC[i][1],
          { base: 0.65, win: [0.22 + i * 0.028, 0.29 + i * 0.028] },
        );
      p.node = t;
      streams.push(p);
    }
  });
  /* predictions out */
  const outs = CY.map((y, ci) => {
    const a = [];
    for (let s = 0; s < 4; s++) {
      const p = mk(
        bez(
          V(3.68, (s - 1.5) * 0.12),
          V(4.3, (s - 1.5) * 0.1),
          V(4.5, y),
          V(5.12, y + (s - 1.5) * 0.07),
          36,
        ),
        0x2f7bff,
        0x6fc0ff,
        { base: 0.65, win: [0.79 + ci * 0.02, 0.84 + ci * 0.02] },
      );
      p.card = ci;
      a.push(p);
    }
    ARR.push({ t: [V(5.12, y + 0.09), V(5.12, y - 0.09), V(5.27, y)], k: ci });
    return a;
  });
  /* feedback loop */
  const fp = [V(4.03, -2.6), V(4.03, -3.68)];
  for (let i = 1; i <= 8; i++) {
    const a = ((-i / 8) * PI) / 2;
    fp.push(V(3.81 + 0.22 * Math.cos(a), -3.68 + 0.22 * Math.sin(a)));
  }
  fp.push(V(-4.06, -3.9));
  for (let i = 1; i <= 8; i++) {
    const a = -PI / 2 - ((i / 8) * PI) / 2;
    fp.push(V(-4.06 + 0.22 * Math.cos(a), -3.68 + 0.22 * Math.sin(a)));
  }
  fp.push(V(-4.28, -3.3));
  const fb = mk(fp, 0x2f6bff, 0x4aa0ff, { base: 0.7, win: [0.92, 1] });
  ARR.push({ t: [V(-4.37, -3.3), V(-4.19, -3.3), V(-4.28, -3.1)], k: -1 });

  /* brain: anatomical side view (frontal lobe at the left, where the network feeds in; occipital pole at the right, where predictions leave).
   Cerebrum outline, winding gyri/sulci (zero-level contours of a labyrinth wave field), the main fissures, cerebellum folia and brain stem.
   Seeded, so the brain looks identical on every load. Reveal sweeps front to back, so BD below is the distance from the frontal pole. */
  const BX = 2.2,
    B = { e: 0, rv: 0 },
    BS = [],
    bw = [],
    bc = [],
    bn = [],
    fills = [];
  const rng = ((s) => () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  })(11);
  const pip = (x, y, P) => {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[i],
        b = P[j];
      if (
        a.y > y !== b.y > y &&
        x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x
      )
        c = !c;
    }
    return c;
  };
  const spline = (P, per, closed) => {
    const N = P.length,
      o = [],
      g = (i) => (closed ? P[(i + N) % N] : P[Math.max(0, Math.min(N - 1, i))]);
    for (let i = 0; i < (closed ? N : N - 1); i++) {
      const p0 = g(i - 1),
        p1 = g(i),
        p2 = g(i + 1),
        p3 = g(i + 2);
      for (let k = 0; k < per; k++) {
        const t = k / per,
          t2 = t * t,
          t3 = t2 * t,
          c = (a, b, c2, d) =>
            0.5 *
            (2 * b +
              (-a + c2) * t +
              (2 * a - 5 * b + 4 * c2 - d) * t2 +
              (-a + 3 * b - 3 * c2 + d) * t3);
        o.push(V(c(p0.x, p1.x, p2.x, p3.x), c(p0.y, p1.y, p2.y, p3.y)));
      }
    }
    if (!closed) o.push(P[N - 1]);
    return o;
  };
  const offs = (P, d, closed = true) =>
    P.map((p, i) => {
      const a = P[closed ? (i - 1 + P.length) % P.length : Math.max(0, i - 1)],
        b = P[closed ? (i + 1) % P.length : Math.min(P.length - 1, i + 1)];
      let tx = b.x - a.x,
        ty = b.y - a.y;
      const l = Math.hypot(tx, ty) || 1;
      return V(p.x + (ty / l) * d, p.y - (tx / l) * d);
    });
  const seg = (a, b, w, c) => {
    BS.push([a.x, a.y, b.x, b.y]);
    bw.push(w);
    bc.push(c);
  };
  const strokeP = (P, w, c, closed) => {
    for (let i = 1; i < P.length; i++) seg(P[i - 1], P[i], w, c);
    if (closed) seg(P[P.length - 1], P[0], w, c);
  };
  const LIT = [0.62, 0.84, 1],
    MID = [0.3, 0.62, 1],
    BL2 = [0.2, 0.55, 1],
    DIM = [0.16, 0.4, 0.9];
  /* cerebrum outline (clockwise from the frontal pole): top arch, occipital pole, then the underside with the temporal lobe */
  const CP = [
    [-1.25, 0.05],
    [-1.22, 0.3],
    [-1.08, 0.58],
    [-0.82, 0.82],
    [-0.5, 0.98],
    [-0.12, 1.06],
    [0.3, 1.04],
    [0.7, 0.94],
    [1.02, 0.76],
    [1.22, 0.48],
    [1.3, 0.18],
    [1.26, -0.08],
    [1.12, -0.26],
    [0.92, -0.36],
    [0.55, -0.34],
    [0.3, -0.4],
    [0.05, -0.5],
    [-0.25, -0.62],
    [-0.52, -0.64],
    [-0.78, -0.52],
    [-0.8, -0.34],
    [-0.95, -0.28],
    [-1.14, -0.18],
  ].map((p) => V(BX + p[0], p[1]));
  let cer = spline(CP, 12, true).map((p, i, A) => {
    const a = A[(i - 1 + A.length) % A.length],
      b = A[(i + 1) % A.length],
      tx = b.x - a.x,
      ty = b.y - a.y,
      l = Math.hypot(tx, ty) || 1,
      d = 0.02 * Math.sin(i * 1.3) + 0.012 * Math.sin(i * 0.55 + 2);
    return V(p.x + (ty / l) * d, p.y - (tx / l) * d);
  });
  const inner = offs(cer, -0.035);
  /* gyri and sulci: the zero contours of a sum of waves with similar wavelength form the winding, maze-like folds of a cortex */
  const WV = [];
  for (let i = 0; i < 7; i++) {
    const an = (i * Math.PI) / 7 + (rng() - 0.5) * 0.35;
    WV.push([
      Math.cos(an),
      Math.sin(an),
      25 * (1 + 0.14 * (rng() - 0.5)),
      rng() * 6.283,
    ]);
  }
  const fld = (x, y) => {
    const u = x + 0.07 * Math.sin(3.1 * y + 1),
      v = y + 0.07 * Math.sin(2.7 * x);
    let f = 0;
    for (const w of WV) f += Math.cos(w[2] * (u * w[0] + v * w[1]) + w[3]);
    return f;
  };
  const GX0 = BX - 1.4,
    GY0 = -0.7,
    GH = 0.016,
    NX = Math.ceil(2.85 / GH),
    NY = Math.ceil(1.9 / GH),
    GF = new Float32Array(NX * NY);
  for (let j = 0; j < NY; j++)
    for (let i = 0; i < NX; i++)
      GF[j * NX + i] = fld(GX0 + i * GH, GY0 + j * GH);
  const CASE = [
    [],
    [[0, 3]],
    [[0, 1]],
    [[1, 3]],
    [[1, 2]],
    [
      [0, 3],
      [1, 2],
    ],
    [[0, 2]],
    [[2, 3]],
    [[2, 3]],
    [[0, 2]],
    [
      [0, 1],
      [2, 3],
    ],
    [[1, 2]],
    [[1, 3]],
    [[0, 1]],
    [[0, 3]],
    [],
  ];
  const maze = (L, w, c) => {
    for (let j = 0; j < NY - 1; j++)
      for (let i = 0; i < NX - 1; i++) {
        const A = GF[j * NX + i],
          Bv = GF[j * NX + i + 1],
          C = GF[(j + 1) * NX + i + 1],
          D = GF[(j + 1) * NX + i],
          id = (A > L) | ((Bv > L) << 1) | ((C > L) << 2) | ((D > L) << 3);
        if (!id || id === 15) continue;
        const x = GX0 + i * GH,
          y = GY0 + j * GH,
          E = [
            () => V(x + (GH * (L - A)) / (Bv - A), y),
            () => V(x + GH, y + (GH * (L - Bv)) / (C - Bv)),
            () => V(x + (GH * (L - D)) / (C - D), y + GH),
            () => V(x, y + (GH * (L - A)) / (D - A)),
          ];
        for (const [e1, e2] of CASE[id]) {
          const p = E[e1](),
            q = E[e2]();
          if (pip((p.x + q.x) / 2, (p.y + q.y) / 2, inner)) seg(p, q, w, c);
        }
      }
  };
  const m0 = BS.length;
  maze(0, 1, MID);
  maze(1.25, 0.42, DIM);
  maze(-1.25, 0.42, DIM);
  const m1 = BS.length;
  /* the main fissures, drawn a little heavier */
  [
    [
      [-0.7, -0.3],
      [-0.4, -0.22],
      [-0.05, -0.05],
      [0.35, 0.12],
      [0.7, 0.3],
    ],
    [
      [0.05, 1.03],
      [0, 0.78],
      [-0.1, 0.52],
      [-0.22, 0.28],
      [-0.34, 0.06],
    ],
    [
      [0.82, 0.84],
      [0.74, 0.6],
      [0.7, 0.38],
    ],
    [
      [-0.62, -0.46],
      [-0.2, -0.4],
      [0.3, -0.2],
      [0.8, -0.02],
    ],
  ].forEach((P) => {
    const q = spline(
      P.map((p) => V(BX + p[0], p[1])),
      8,
      false,
    );
    strokeP(q, 1.3, LIT);
    strokeP(offs(q, 0.006, false), 0.7, MID);
  });
  /* cerebrum outline, three passes for a soft edge */
  strokeP(cer, 1.5, LIT, true);
  strokeP(offs(cer, 0.013), 0.8, BL2, true);
  strokeP(offs(cer, -0.013), 0.55, MID, true);
  /* cerebellum: ellipse tucked under the occipital lobe with fine parallel folia */
  const CBc = V(BX + 0.9, -0.6),
    CBr = -0.12,
    rot = (x, y) =>
      V(
        CBc.x + x * Math.cos(CBr) - y * Math.sin(CBr),
        CBc.y + x * Math.sin(CBr) + y * Math.cos(CBr),
      );
  const cb = [];
  for (let i = 0; i < 64; i++) {
    const t = (i / 64) * 6.283;
    cb.push(
      rot(
        0.42 * Math.cos(t) * (1 + 0.03 * Math.sin(t * 9)),
        0.25 * Math.sin(t) * (1 + 0.03 * Math.sin(t * 9 + 1)),
      ),
    );
  }
  strokeP(cb, 1.1, LIT, true);
  strokeP(offs(cb, -0.012), 0.5, MID, true);
  const c0 = BS.length;
  for (let k = -5; k <= 5; k++) {
    const yy = k * 0.043,
      hw = 0.42 * Math.sqrt(Math.max(0, 1 - (yy / 0.25) ** 2)) * 0.94,
      P = [];
    for (let i = 0; i <= 16; i++) {
      const x = -hw + (2 * hw * i) / 16;
      P.push(rot(x, yy + 0.05 * (x / 0.42) ** 2 + 0.006 * Math.sin(x * 30)));
    }
    if (hw > 0.05) strokeP(P, 0.8, MID);
  }
  /* brain stem */
  const ST = [
      [0.28, -0.4],
      [0.31, -0.7],
      [0.36, -1],
      [0.4, -1.14],
      [0.53, -1.14],
      [0.57, -0.95],
      [0.58, -0.62],
      [0.58, -0.46],
    ].map((p) => V(BX + p[0], p[1])),
    stm = spline(ST, 6, true);
  strokeP(stm, 1.1, LIT, true);
  for (let k = 1; k < 4; k++) {
    const P = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      P.push(
        V(BX + 0.3 + k * 0.065 + 0.02 * Math.sin(t * 5 + k), -0.5 - t * 0.6),
      );
    }
    strokeP(P, 0.5, MID);
  }
  /* soft shading: a deep body fill plus a lighter patch toward the top-front, like light falling on the cortex */
  const CE = V(BX - 0.05, 0.3),
    HL = V(BX - 0.4, 0.62);
  fills.push(
    { c: CE, pts: cer, col: [0.04, 0.16, 0.55], al: 0.4 },
    {
      c: HL,
      pts: cer.map((p) =>
        V(HL.x + (p.x - HL.x) * 0.6, HL.y + (p.y - HL.y) * 0.6),
      ),
      col: [0.2, 0.46, 1],
      al: 0.1,
    },
    { c: V(CBc.x, CBc.y), pts: cb, col: [0.04, 0.14, 0.5], al: 0.45 },
    { c: V(BX + 0.43, -0.8), pts: stm, col: [0.04, 0.14, 0.5], al: 0.45 },
  );
  /* synapse dots resting on the folds */
  for (let i = 0; i < 90; i++) {
    const k = m0 + Math.floor(rng() * (m1 - m0)),
      q = BS[k];
    if (q) bn.push(V((q[0] + q[2]) / 2, (q[1] + q[3]) / 2));
  }
  for (let i = 0; i < 14; i++) {
    const q = BS[c0 + Math.floor(rng() * (BS.length - c0))];
    bn.push(V((q[0] + q[2]) / 2, (q[1] + q[3]) / 2));
  }
  /* enlarge the whole brain about its centre to fill its slot in the diagram */
  const BSC = 1.14,
    tx = (x) => BX + (x - BX) * BSC,
    ty = (y) => y * BSC;
  BS.forEach((q) => {
    q[0] = tx(q[0]);
    q[1] = ty(q[1]);
    q[2] = tx(q[2]);
    q[3] = ty(q[3]);
  });
  bn.forEach((p) => {
    p.x = tx(p.x);
    p.y = ty(p.y);
  });
  fills.forEach((f) => {
    f.c = V(tx(f.c.x), ty(f.c.y));
    f.pts = f.pts.map((p) => V(tx(p.x), ty(p.y)));
  });
  const BD = BS.map((q) => ((q[0] + q[2]) / 2 - BX) / BSC + 1.35);
  const Rm = Math.max(...BD) + 0.05,
    BGC = [0.06, 0.1, 0.3];

  /* pulses (only travel along lines that are fully drawn) */
  const P = Array.from({ length: 260 }, () => ({ on: 0, x: 0, y: 0 }));
  const done = (a) => a.filter((x) => x.rv >= 0.999),
    fireAny = (a) => {
      const d = done(a);
      if (d.length) fire(rnd(d));
    };
  function fire(p) {
    const q = P.find((x) => !x.on);
    if (!q) return;
    q.on = 1;
    q.p = p;
    q.t = 0;
    q.v = 2.3 / Math.max(0.5, p.len);
    q.c = mixc(p.cB, [1, 1, 1], 0.5);
  }
  function arrive(p) {
    if (p.node) {
      p.node.e = 1;
      fireAny(p.node.out);
    } else if (p.to) {
      p.to.e = 1;
      fireAny(p.to.out);
    } else if (p.brain) {
      B.e = 1;
      fireAny(outs[Math.floor(Math.random() * 4)]);
    } else if (p.card != null) {
      cards[p.card].e = 1;
      if (Math.random() < 0.4) fireAny([fb]);
    }
  }
  /* draw a path only up to its reveal fraction, so lines grow from source to target */
  function pline(p, al) {
    const lim = p.rv * p.len,
      ns = p.n - 1;
    let d = 0;
    for (let i = 0; i < ns && d < lim; i++) {
      const a = p.pts[i],
        b = p.pts[i + 1],
        sl = Math.hypot(b.x - a.x, b.y - a.y);
      let e = b;
      if (d + sl > lim) {
        const u = (lim - d) / sl;
        e = { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
      }
      line(a, e, mixc(p.cA, p.cB, i / ns), al);
      d += sl;
    }
  }
  function target() {
    const r = trk.getBoundingClientRect(),
      d = r.height - dg.offsetHeight;
    return d > 0 ? Math.min(1, Math.max(0, -r.top / d)) : 1;
  }
  let acc = 0,
    last = 0,
    vis = true,
    first = true;
  new IntersectionObserver((a) => (vis = a[0].isIntersecting)).observe(trk);
  const BLUE = [0.2, 0.55, 1],
    WHITE = [1, 1, 1],
    ARC = [0.29, 0.63, 1];
  /* light streak: a thin tapered beam that fades into a long tail, with a faint wider underlay near the head */
  const SK = 9;
  function streak(q) {
    const p = q.p,
      TL = Math.min(0.85, p.len * 0.55),
      d1 = q.d,
      d0 = Math.max(0, d1 - TL);
    if (d1 - d0 < 0.02) return;
    let pv = ptAt(p, d0);
    for (let i = 1; i <= SK; i++) {
      const f = i / SK,
        cu = ptAt(p, d0 + (d1 - d0) * f),
        dx = cu.x - pv.x,
        dy = cu.y - pv.y,
        l = Math.hypot(dx, dy) || 1,
        nx = -dy / l,
        ny = dx / l;
      const w0 = (0.003 + 0.026 * Math.pow((i - 1) / SK, 1.2)) / 2,
        w1 = (0.003 + 0.026 * Math.pow(f, 1.2)) / 2,
        al = 0.1 + 0.9 * Math.pow(f, 1.5),
        col = mixc(q.c, WHITE, Math.pow(f, 3) * 0.55);
      const a = V(pv.x + nx * w0, pv.y + ny * w0),
        b = V(pv.x - nx * w0, pv.y - ny * w0),
        c = V(cu.x + nx * w1, cu.y + ny * w1),
        d = V(cu.x - nx * w1, cu.y - ny * w1);
      tri(a, b, c, col, al);
      tri(b, d, c, col, al);
      if (f > 0.45) {
        const k = 2.8,
          a2 = V(pv.x + nx * w0 * k, pv.y + ny * w0 * k),
          b2 = V(pv.x - nx * w0 * k, pv.y - ny * w0 * k),
          c2 = V(cu.x + nx * w1 * k, cu.y + ny * w1 * k),
          d2 = V(cu.x - nx * w1 * k, cu.y - ny * w1 * k);
        tri(a2, b2, c2, q.c, al * 0.13);
        tri(b2, d2, c2, q.c, al * 0.13);
      }
      pv = cu;
    }
  }
  function frame(ms) {
    requestAnimationFrame(frame);
    if (!vis) return;
    const t = ms / 1000,
      dt = Math.min(0.05, t - last);
    last = t;
    const Q = RM ? 1 : target();
    qs = first ? Q : qs + (Q - qs) * (1 - Math.exp(-dt * 10));
    if (Math.abs(Q - qs) < 0.0004) qs = Q;
    first = false;
    /* 0-.07 hero text leaves, .07-.93 diagram builds, .93-1 hold on the full diagram, then the page scrolls on */
    ps = RM ? 1 : Math.min(1, Math.max(0, (qs - 0.07) / 0.86));
    if (!RM) {
      const k = ez(Math.min(1, qs / 0.1));
      txt.style.opacity = 1 - k;
      txt.style.transform = `translateY(${(-k * 8).toFixed(2)}vh) scale(${(1 - 0.07 * k).toFixed(3)})`;
      txt.style.visibility = k >= 1 ? "hidden" : "visible";
    }
    hint && hint.classList.toggle("x", qs > 0.01);
    place();
    /* reveal state */
    LB.forEach((o) => setR(o.el, S(o.a, o.b)));
    cards.forEach((c) => setR(c.el, S(c.a, c.b)));
    paths.forEach((p) => (p.rv = S(p.win[0], p.win[1])));
    nodes.forEach((n) => (n.rv = S(n.w[0], n.w[1])));
    B.rv = S(0.68, 0.8);
    acc += dt;
    while (acc > 0.07) {
      acc -= 0.07;
      fireAny(streams);
    }
    P.forEach((q) => {
      if (!q.on) return;
      const p = q.p;
      if (p.rv < 0.999) {
        q.on = 0;
        return;
      }
      q.t += dt * q.v;
      q.d = Math.min(1, q.t) * p.len;
      const o = ptAt(p, q.d);
      q.x = o.x;
      q.y = o.y;
      p.e = 1;
      if (q.t >= 1) {
        q.on = 0;
        arrive(p);
      }
    });
    const dn = Math.exp(-dt * 2.4),
      de = Math.exp(-dt * 3);
    nodes.forEach((n) => (n.e *= dn));
    B.e *= dn;
    cards.forEach((c) => {
      c.e *= dn;
      c.el.style.borderColor = `rgba(120,190,255,${0.4 + 0.6 * c.e})`;
    });
    ln = tn = fn = 0;
    /* brain fill grows outward from the centre */
    fills.forEach((f) => {
      const s = B.rv;
      if (s <= 0) return;
      for (let i = 1; i < f.pts.length; i++) {
        const a = f.pts[i - 1],
          b = f.pts[i];
        fil(
          f.c.x,
          f.c.y,
          f.c.x + (a.x - f.c.x) * s,
          f.c.y + (a.y - f.c.y) * s,
          f.c.x + (b.x - f.c.x) * s,
          f.c.y + (b.y - f.c.y) * s,
          f.col,
          f.al,
        );
      }
    });
    paths.forEach((p) => {
      p.e *= de;
      if (p.rv > 0) pline(p, Math.min(1, p.base + 1.1 * p.e));
    });
    const R = B.rv * Rm;
    BS.forEach((s, i) => {
      const w = Math.min(1, Math.max(0, (R - BD[i]) / 0.12));
      if (w <= 0) return;
      const k =
        bw[i] *
        (0.34 +
          0.42 * (0.5 + 0.5 * Math.sin(BD[i] * 2.6 - t * 2.8)) +
          0.3 * Math.exp(-BD[i] * 0.7) +
          B.e * 0.6);
      line(
        { x: s[0], y: s[1] },
        { x: s[2], y: s[3] },
        bc[i],
        Math.min(1, k) * w,
      );
    });
    ARR.forEach((a) => {
      const w = Math.min(
        1,
        Math.max(0, ((a.k >= 0 ? outs[a.k][0].rv : fb.rv) - 0.9) * 10),
      );
      if (w > 0) tri(a.t[0], a.t[1], a.t[2], ARC, w);
    });
    bn.forEach((d) => {
      if ((d.x - BX) / BSC + 1.35 < R)
        spr(d.x, d.y, 0.045, 0.045, 0, [0.62, 0.82, 1], 0.75);
    });
    /* solid discs: a background-coloured ring keeps each node crisp against the lines behind it */
    nodes.forEach((n) => {
      const s = (0.17 + 0.06 * n.e) * n.rv;
      if (s > 0) spr(n.x, n.y, s * 1.7, s * 1.7, 0, BGC, 1);
    });
    nodes.forEach((n) => {
      const s = (0.17 + 0.06 * n.e) * n.rv;
      if (s > 0) spr(n.x, n.y, s, s, 0, mixc(n.base, WHITE, n.e * 0.6), 1);
    });
    P.forEach((q) => {
      if (q.on) streak(q);
    });
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const pass = (A, n, m) => {
      if (!n) return;
      gl.bufferData(gl.ARRAY_BUFFER, A.subarray(0, n), gl.DYNAMIC_DRAW);
      gl.drawArrays(m, 0, n / 8);
    };
    pass(FV, fn, gl.TRIANGLES);
    pass(LV, ln, gl.LINES);
    pass(TV, tn, gl.TRIANGLES);
  }
  requestAnimationFrame(frame);
})();
