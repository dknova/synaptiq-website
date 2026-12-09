(() => {
  const T = window.THREE,
    sec = document.getElementById("how");
  if (!T || !sec) return;
  const cv = sec.querySelector(".hw-cv"),
    steps = [...sec.querySelectorAll(".hw-st")],
    fill = sec.querySelector(".hw-fill"),
    capN = sec.querySelector(".hw-cap span"),
    capT = sec.querySelector(".hw-cap b");
  let r;
  try {
    r = new T.WebGLRenderer({ canvas: cv, antialias: true });
  } catch (e) {
    return;
  }
  sec.classList.add("gl");
  steps[0].classList.add("on");
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches,
    cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
    sm = (x) => x * x * (3 - 2 * x),
    lerp = (a, b, t) => a + (b - a) * t,
    rn = () => Math.random();
  const BG = 0xeeeafc,
    GAP = 12,
    COL = [0x35e0ff, 0x8b6bff, 0x3fe0a0, 0xffb347],
    C = (h) => new T.Color(h);
  r.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 2));
  r.outputEncoding = T.sRGBEncoding;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  r.setClearColor(BG, 1);
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFSoftShadowMap;
  const sc = new T.Scene();
  sc.fog = new T.Fog(BG, 15, 34);
  const cam = new T.PerspectiveCamera(35, 1.3, 0.1, 80);

  /* studio environment for reflections */
  const env = (() => {
    const e = new T.Scene(),
      d = document.createElement("canvas");
    d.width = 8;
    d.height = 256;
    const x = d.getContext("2d"),
      g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#2b2460");
    g.addColorStop(0.5, "#171340");
    g.addColorStop(1, "#080620");
    x.fillStyle = g;
    x.fillRect(0, 0, 8, 256);
    const t = new T.CanvasTexture(d);
    t.encoding = T.sRGBEncoding;
    e.add(
      new T.Mesh(
        new T.SphereGeometry(30, 32, 16),
        new T.MeshBasicMaterial({ map: t, side: T.BackSide }),
      ),
    );
    const box = (w, h, c, k, px, py, pz) => {
      const m = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({
          color: C(c).multiplyScalar(k),
          side: T.DoubleSide,
        }),
      );
      m.position.set(px, py, pz);
      m.lookAt(0, 0, 0);
      e.add(m);
    };
    box(18, 7, 0xffffff, 2.4, 0, 14, 5);
    box(6, 16, 0x6fd8ff, 2.2, -13, 2, 3);
    box(9, 6, 0xcdb8ff, 1.5, 12, -1, 7);
    box(16, 3, 0xfff2e6, 0.8, 0, -9, 6);
    const pm = new T.PMREMGenerator(r),
      rt = pm.fromScene(e, 0.04);
    pm.dispose();
    return rt.texture;
  })();
  sc.environment = env;
  sc.add(new T.HemisphereLight(0x8f8ae0, 0x140f38, 0.4));
  const key = new T.DirectionalLight(0xfff4ea, 1.15);
  key.position.set(3, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, {
    left: -5.5,
    right: 5.5,
    top: 5.5,
    bottom: -5.5,
    near: 1,
    far: 30,
  });
  sc.add(key, key.target);
  const rimL = new T.DirectionalLight(0x7fa8ff, 1.2);
  rimL.position.set(-6, 4, -6);
  sc.add(rimL);

  /* helpers */
  const floorTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const x = c.getContext("2d"),
      g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
    g.addColorStop(0, "#2a2458");
    g.addColorStop(1, "#120e34");
    x.fillStyle = g;
    x.fillRect(0, 0, 512, 512);
    x.strokeStyle = "rgba(140,120,255,.3)";
    x.lineWidth = 1.5;
    for (let r = 48; r < 256; r += 48) {
      x.beginPath();
      x.arc(256, 256, r, 0, 7);
      x.stroke();
    }
    const t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    return t;
  })();
  const BR = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#b4b4b4";
    x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1500; i++) {
      const y = rn() * 256,
        v = (120 + rn() * 120) | 0;
      x.strokeStyle = "rgb(" + v + "," + v + "," + v + ")";
      x.globalAlpha = 0.3;
      x.lineWidth = 0.6 + rn();
      x.beginPath();
      x.moveTo(0, y);
      x.lineTo(256, y + (rn() - 0.5) * 2);
      x.stroke();
    }
    const t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  })();
  const pm = (c, ro, me, cc) =>
    new T.MeshPhysicalMaterial({
      color: c,
      roughness: ro,
      metalness: me,
      envMap: env,
      envMapIntensity: 1.5,
      clearcoat: cc || 0,
      clearcoatRoughness: 0.1,
      roughnessMap: ro >= 0.25 ? BR : null,
    });
  const em = (c, k) =>
    new T.MeshStandardMaterial({
      color: 0x111111,
      emissive: C(c),
      emissiveIntensity: k === undefined ? 1.6 : k,
      roughness: 0.4,
    });
  function rbox(w, h, d, rd) {
    const s = new T.Shape(),
      a = w / 2 - rd,
      b = h / 2 - rd;
    s.moveTo(-a, -b);
    s.lineTo(a, -b);
    s.lineTo(a, b);
    s.lineTo(-a, b);
    s.closePath();
    const g = new T.ExtrudeGeometry(s, {
      depth: Math.max(0.001, d - 2 * rd),
      bevelEnabled: true,
      bevelThickness: rd,
      bevelSize: rd,
      bevelSegments: 3,
      curveSegments: 2,
    });
    g.center();
    return g;
  }
  const blob = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d"),
      g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(0,0,0,.6)");
    g.addColorStop(0.6, "rgba(0,0,0,.2)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(c);
  })();
  const shadow = (g, x, z, w, d) => {
    const m = new T.Mesh(
      new T.PlaneGeometry(w, d),
      new T.MeshBasicMaterial({
        map: blob,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
      }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, -1.41, z);
    g.add(m);
  };
  const FY = -1.4;
  const st = []; /* stations */
  function station(i, col) {
    const g = new T.Group();
    g.position.x = i * GAP;
    sc.add(g);
    const base = new T.Mesh(
      new T.CylinderGeometry(3.7, 3.85, 0.26, 72),
      pm(C(col).lerp(new T.Color(0x000000), 0.4).getHex(), 0.4, 0.85, 0.6),
    );
    base.position.y = FY - 0.14;
    g.add(base);
    const top = new T.Mesh(
      new T.CylinderGeometry(3.45, 3.45, 0.02, 72),
      new T.MeshPhysicalMaterial({
        color: C(col).lerp(new T.Color(0x000000), 0.2),
        map: floorTex,
        roughness: 0.2,
        metalness: 0.55,
        envMap: env,
        envMapIntensity: 0.4,
        clearcoat: 0.8,
        clearcoatRoughness: 0.15,
      }),
    );
    top.position.y = FY - 0.0;
    g.add(top);
    const ring = new T.Mesh(
      new T.TorusGeometry(3.68, 0.028, 10, 128),
      em(col, 1.8),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = FY - 0.01;
    g.add(ring);
    const grid = new T.Mesh(
      new T.RingGeometry(1.2, 3.3, 72, 3),
      new T.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.06,
        side: T.DoubleSide,
      }),
    );
    grid.rotation.x = -Math.PI / 2;
    grid.position.y = FY + 0.012;
    g.add(grid);
    return { g, ring };
  }

  /* 01 Ingest: sources -> governed, versioned data layer */
  function ingest(S) {
    const g = S.g,
      col = COL[0];
    const dbm = pm(0x3fa9f5, 0.3, 0.9, 0.5),
      db = [];
    for (let k = 0; k < 3; k++) {
      const c = new T.Mesh(new T.CylinderGeometry(0.58, 0.58, 0.3, 40), dbm);
      c.position.set(-2.4, FY + 0.22 + k * 0.36, 0.9);
      g.add(c);
      const rg = new T.Mesh(
        new T.TorusGeometry(0.585, 0.014, 8, 48),
        em(col, 1.4),
      );
      rg.rotation.x = Math.PI / 2;
      rg.position.copy(c.position);
      rg.position.y += 0.0;
      g.add(rg);
    }
    const dt = document.createElement("canvas");
    dt.width = 256;
    dt.height = 320;
    const q = dt.getContext("2d");
    q.fillStyle = "#f2f5ff";
    q.fillRect(0, 0, 256, 320);
    q.fillStyle = "#aab4e6";
    for (let k = 0; k < 9; k++)
      q.fillRect(30, 40 + k * 28, k % 3 == 2 ? 120 : 196, 10);
    q.fillStyle = "#35a8ff";
    q.fillRect(30, 12, 70, 14);
    const dm = new T.MeshPhysicalMaterial({
      map: new T.CanvasTexture(dt),
      roughness: 0.5,
      metalness: 0,
      envMap: env,
      clearcoat: 0.3,
    });
    const docs = [0, 1].map((k) => {
      const m = new T.Mesh(rbox(0.95, 1.2, 0.05, 0.015), dm);
      m.position.set(-2.55 + k * 0.22, FY + 1.05 + k * 0.12, -0.5 - k * 0.15);
      m.rotation.set(-0.1, 0.35 - k * 0.25, 0.08 * k);
      g.add(m);
      return m;
    });
    const sp = new T.Mesh(
      new T.SphereGeometry(0.22, 32, 20),
      pm(0x4fd8ff, 0.1, 0.9, 1),
    );
    sp.position.set(-2.1, FY + 1.6, -1.9);
    g.add(sp);
    const pole = new T.Mesh(
      new T.CylinderGeometry(0.04, 0.04, 1.4, 10),
      pm(0x8fa3c9, 0.3, 0.9),
    );
    pole.position.set(-2.1, FY + 0.9, -1.9);
    g.add(pole);
    const wv = [0, 1, 2].map((k) => {
      const m = new T.Mesh(
        new T.TorusGeometry(0.35 + k * 0.28, 0.012, 8, 48),
        em(col, 1.4),
      );
      m.position.copy(sp.position);
      g.add(m);
      return m;
    });
    const gt = document.createElement("canvas");
    gt.width = gt.height = 256;
    const gx = gt.getContext("2d");
    gx.fillStyle = "#bfefff";
    gx.fillRect(0, 0, 256, 256);
    gx.strokeStyle = "#2a32c0";
    gx.lineWidth = 2;
    for (let k = 0; k <= 8; k++) {
      gx.beginPath();
      gx.moveTo(k * 32, 0);
      gx.lineTo(k * 32, 256);
      gx.moveTo(0, k * 32);
      gx.lineTo(256, k * 32);
      gx.stroke();
    }
    const slm = new T.MeshPhysicalMaterial({
      color: 0x9fe8ff,
      map: new T.CanvasTexture(gt),
      transparent: true,
      opacity: 0.5,
      roughness: 0.08,
      metalness: 0.2,
      envMap: env,
      envMapIntensity: 2.2,
      clearcoat: 1,
    });
    const sl = [0, 1, 2].map((k) => {
      const m = new T.Mesh(rbox(2.5, 0.13, 2.1, 0.04), slm);
      m.position.set(1.15, FY + 0.35 + k * 0.42, 0);
      g.add(m);
      const e = new T.LineSegments(
        new T.EdgesGeometry(m.geometry),
        new T.LineBasicMaterial({
          color: col,
          transparent: true,
          opacity: 0.9,
        }),
      );
      m.add(e);
      return m;
    });
    const tg = [0, 1, 2].map((k) => {
      const m = new T.Mesh(new T.SphereGeometry(0.05, 10, 8), em(col, 2));
      m.position.set(2.3, FY + 0.35 + k * 0.42, 0.95);
      g.add(m);
      return m;
    });
    shadow(g, -2.4, 0.6, 2, 2);
    shadow(g, 1.15, 0, 3.6, 3);
    const cmA = [0x2fb8ff, 0x7b6cff, 0x2fe0b0].map((c) =>
        pm(c, 0.28, 0.9, 0.6),
      ),
      cg = rbox(0.17, 0.17, 0.17, 0.025),
      cubes = [];
    const srcs = [
      new T.Vector3(-2.4, FY + 1.2, 0.9),
      new T.Vector3(-2.45, FY + 1.25, -0.5),
      sp.position.clone(),
    ];
    for (let k = 0; k < 30; k++) {
      const m = new T.Mesh(cg, cmA[k % 3]);
      g.add(m);
      cubes.push({
        m,
        o: k / 30,
        s: srcs[k % 3],
        j: new T.Vector3((rn() - 0.5) * 0.9, 0, (rn() - 0.5) * 0.8),
        r: new T.Vector3(rn(), rn(), rn()),
      });
    }
    S.up = (t, a) => {
      cubes.forEach((c) => {
        const u = (t * 0.16 + c.o) % 1,
          k = cl(u / 0.72),
          e = sm(k),
          end = new T.Vector3(1.15 + c.j.x, FY + 1.55, c.j.z);
        c.m.position.lerpVectors(c.s, end, e);
        c.m.position.y += Math.sin(k * Math.PI) * 1.3;
        if (u > 0.72) {
          const f = (u - 0.72) / 0.28;
          c.m.position.y = lerp(FY + 1.55, FY + 0.35, f);
          c.m.scale.setScalar(1 - f * 0.85);
        } else c.m.scale.setScalar(1);
        c.m.rotation.set(c.r.x * u * 7, c.r.y * u * 7, c.r.z * u * 5);
        c.m.visible = true;
      });
      wv.forEach((m, k) => {
        const u = (t * 0.7 + k / 3) % 1;
        m.scale.setScalar(0.6 + u * 1.1);
        m.material.emissiveIntensity = 1.6 * (1 - u);
      });
      tg.forEach((m, k) => {
        m.material.emissiveIntensity =
          0.5 + 1.8 * Math.max(0, Math.sin(t * 2 - k * 1.1));
      });
      sl.forEach((m, k) => {
        m.material.opacity = 0.55 + 0.1 * Math.sin(t * 2 - k);
      });
      docs.forEach((d, k) => (d.position.y += 0));
      S.g.rotation.y = Math.sin(t * 0.25) * 0.12;
    };
  }

  /* 02 Train: forward pass lights the network, backward pass sends the error back; GPU boards below */
  function train(S) {
    const g = S.g,
      col = COL[1],
      L = [3, 5, 5, 2],
      xs = [-2.2, -0.75, 0.75, 2.2],
      nodes = [];
    const nm = pm(0xe6ebff, 0.12, 1, 1);
    L.forEach((n, li) => {
      for (let k = 0; k < n; k++) {
        const y = (k - (n - 1) / 2) * 0.72 + 0.55,
          z = k % 2 ? 0.25 : -0.25,
          m = new T.Mesh(
            new T.SphereGeometry(0.17, 32, 20),
            new T.MeshPhysicalMaterial({
              color: 0x6a4cff,
              metalness: 0.9,
              roughness: 0.15,
              envMap: env,
              envMapIntensity: 1.6,
              clearcoat: 1,
              emissive: C(col),
              emissiveIntensity: 0,
            }),
          );
        m.position.set(xs[li], y, z);
        g.add(m);
        nodes.push({ m, li });
      }
    });
    const pts = [];
    nodes.forEach((a) =>
      nodes.forEach((b) => {
        if (b.li === a.li + 1)
          pts.push(
            a.m.position.x,
            a.m.position.y,
            a.m.position.z,
            b.m.position.x,
            b.m.position.y,
            b.m.position.z,
          );
      }),
    );
    const lg = new T.BufferGeometry();
    lg.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    const lm = new T.LineBasicMaterial({
      color: 0x9a8cff,
      transparent: true,
      opacity: 0.28,
    });
    g.add(new T.LineSegments(lg, lm));
    const rg = new T.Mesh(
      new T.TorusGeometry(2.95, 0.014, 8, 128),
      em(col, 1.2),
    );
    rg.position.y = 0.55;
    rg.rotation.x = 1.25;
    g.add(rg);
    const gm = pm(0x6b4df0, 0.4, 0.8, 0.5),
      fm = pm(0xd8d2ff, 0.3, 1),
      gp = [],
      fans = [];
    for (let k = 0; k < 3; k++) {
      const b = new T.Mesh(rbox(1.7, 0.14, 1.0, 0.03), gm);
      b.position.set((k - 1) * 2, FY + 0.16, 1.7);
      g.add(b);
      const sh = new T.Mesh(
        rbox(1.62, 0.07, 0.92, 0.02),
        pm(0x3f2bb8, 0.45, 0.6, 0.5),
      );
      sh.position.set((k - 1) * 2, FY + 0.27, 1.7);
      g.add(sh);
      [-0.4, 0.4].forEach((o) => {
        const fg = new T.Group();
        fg.position.set((k - 1) * 2 + o, FY + 0.33, 1.7);
        const hub = new T.Mesh(
          new T.CylinderGeometry(0.07, 0.07, 0.04, 16),
          fm,
        );
        fg.add(hub);
        const rm = new T.Mesh(new T.TorusGeometry(0.34, 0.018, 8, 40), fm);
        rm.rotation.x = Math.PI / 2;
        fg.add(rm);
        for (let j = 0; j < 9; j++) {
          const bl = new T.Mesh(new T.BoxGeometry(0.2, 0.012, 0.075), fm),
            a = (j / 9) * Math.PI * 2;
          bl.position.set(Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18);
          bl.rotation.y = -a + 0.5;
          bl.rotation.z = 0.25;
          fg.add(bl);
        }
        g.add(fg);
        fans.push(fg);
      });
      const led = new T.Mesh(new T.BoxGeometry(0.12, 0.04, 0.04), em(col, 2));
      led.position.set((k - 1) * 2 + 0.72, FY + 0.25, 2.23);
      g.add(led);
      gp.push(led);
    }
    shadow(g, 0, 1.7, 6.4, 1.6);
    S.up = (t, a) => {
      const ph = (t * 0.55) % 2,
        fw = ph < 1,
        pos = fw ? ph * 4.4 - 0.7 : (2 - ph) * 4.4 - 0.7;
      nodes.forEach((n) => {
        const d = Math.abs(pos - n.li);
        const v = Math.max(0, 1 - d * 0.75);
        n.m.material.emissiveIntensity = v * 1.4;
        n.m.material.emissive.setHex(fw ? col : 0xffb347);
        n.m.scale.setScalar(1 + v * 0.25);
      });
      fans.forEach((f, i) => (f.rotation.y = t * (7 + (i % 2))));
      lm.opacity = 0.22 + 0.18 * Math.sin(t * 3);
      lm.color.setHex(fw ? 0x9a8cff : 0xffc680);
      rg.rotation.z = t * 0.5;
      gp.forEach((l, k) => {
        l.material.emissiveIntensity =
          0.4 + 1.8 * (Math.sin(t * 5 + k * 2) > 0.2 ? 1 : 0);
      });
      S.g.rotation.y = Math.sin(t * 0.25 + 1) * 0.12;
    };
  }

  /* 03 Deploy: model is promoted onto an endpoint that autoscales; requests flow in and out */
  function deploy(S) {
    const g = S.g,
      col = COL[2];
    const fr = document.createElement("canvas");
    fr.width = 256;
    fr.height = 512;
    const q = fr.getContext("2d");
    q.fillStyle = "#d9f6e8";
    q.fillRect(0, 0, 256, 512);
    q.fillStyle = "#8fe0bf";
    for (let k = 0; k < 9; k++) {
      q.fillRect(22, 24 + k * 52, 212, 34);
      q.fillStyle = "#2f9c78";
      for (let j = 0; j < 9; j++) q.fillRect(34 + j * 20, 32 + k * 52, 12, 3);
      q.fillStyle = "#8fe0bf";
    }
    const ft = new T.CanvasTexture(fr);
    ft.wrapS = ft.wrapT = T.RepeatWrapping;
    ft.repeat.set(1 / 1.2, 1 / 2.6);
    ft.offset.set(0.5, 0.5);
    const cap = new T.MeshPhysicalMaterial({
        map: ft,
        metalness: 0.6,
        roughness: 0.35,
        envMap: env,
        envMapIntensity: 1.2,
        clearcoat: 0.6,
      }),
      side = pm(0x34c58f, 0.35, 0.9, 0.5);
    const racks = [];
    [
      [0, 0, 1],
      [-2.3, -0.5, 0.62],
      [2.3, -0.5, 0.62],
    ].forEach(([x, z, s], k) => {
      const gr = new T.Group();
      gr.position.set(x, FY + 0.0, z);
      const m = new T.Mesh(rbox(1.2, 2.6, 1.0, 0.05), [cap, side]);
      m.position.y = 1.3;
      gr.add(m);
      const leds = [];
      for (let j = 0; j < 6; j++) {
        const l = new T.Mesh(new T.BoxGeometry(0.1, 0.035, 0.03), em(col, 1.5));
        l.position.set(0.4, 0.45 + j * 0.4, 0.52);
        gr.add(l);
        leds.push(l);
      }
      const hdl = new T.Mesh(
        rbox(0.05, 0.9, 0.06, 0.015),
        pm(0xcdd6ee, 0.25, 1),
      );
      hdl.position.set(-0.45, 1.3, 0.55);
      gr.add(hdl);
      g.add(gr);
      racks.push({ gr, leds, s, k });
    });
    shadow(g, 0, 0, 2.6, 2.2);
    const pk = new T.Mesh(
      new T.IcosahedronGeometry(0.34, 1),
      new T.MeshPhysicalMaterial({
        color: 0x14b37d,
        metalness: 0.9,
        roughness: 0.14,
        flatShading: true,
        envMap: env,
        envMapIntensity: 1.5,
        clearcoat: 1,
        emissive: C(col),
        emissiveIntensity: 0.35,
      }),
    );
    g.add(pk);
    const ped = new T.Mesh(
      new T.CylinderGeometry(0.5, 0.58, 0.12, 32),
      pm(0x34c58f, 0.3, 0.9, 0.5),
    );
    ped.position.set(0, FY + 0.1, 2.3);
    g.add(ped);
    const rings = [0, 1, 2].map((k) => {
      const m = new T.Mesh(
        new T.TorusGeometry(1, 0.014, 8, 96),
        new T.MeshBasicMaterial({ color: col, transparent: true }),
      );
      m.rotation.x = Math.PI / 2;
      m.position.set(0, FY + 0.03, 0);
      g.add(m);
      return m;
    });
    const reqs = [];
    for (let k = 0; k < 8; k++) {
      const m = new T.Mesh(
        new T.SphereGeometry(0.06, 12, 8),
        em(k % 2 ? col : 0x6fd8ff, 2.2),
      );
      g.add(m);
      reqs.push({
        m,
        o: k / 8,
        y: 0.5 + (k % 4) * 0.5,
        z: ((k % 3) - 1) * 0.3,
      });
    }
    S.up = (t, a) => {
      const P = (t * 0.2) % 1; /* promotion cycle */
      const rise = sm(cl(P / 0.4)),
        land = sm(cl((P - 0.4) / 0.15));
      pk.position.set(
        0,
        lerp(FY + 0.5, FY + 3.0, rise),
        lerp(2.3, 0, Math.min(1, rise * 1.4)),
      );
      pk.position.z = lerp(2.3, 0, sm(cl(P / 0.3)));
      pk.position.y =
        P < 0.3
          ? lerp(FY + 0.5, FY + 2.2, sm(P / 0.3))
          : lerp(FY + 2.2, FY + 1.0, land);
      pk.scale.setScalar(P > 0.55 ? Math.max(0, 1 - (P - 0.55) * 9) : 1);
      pk.rotation.y = t * 2;
      pk.rotation.x = t;
      rings.forEach((m, k) => {
        const u = cl((P - 0.5 - k * 0.07) / 0.35);
        m.scale.setScalar(0.7 + u * 3.2);
        m.material.opacity = u > 0 && u < 1 ? 0.9 * (1 - u) : 0;
      });
      const sc2 = 0.15 + 0.85 * (0.5 + 0.5 * Math.sin(t * 0.9));
      racks.forEach((rk) => {
        if (rk.k) {
          const s =
            rk.s *
              cl(
                sm(cl((P - 0.55) / 0.15)) * (0.2 + 0.8 * sc2) +
                  0.0001 +
                  (P > 0.55 ? 0 : 0),
                0,
                1,
              ) *
              (P > 0.5 || t > 6 ? 1 : 0) +
            0.0001;
          rk.gr.scale.set(
            rk.s * lerp(0.2, 1, sc2),
            rk.s * lerp(0.05, 1, sc2),
            rk.s * lerp(0.2, 1, sc2),
          );
        }
        rk.leds.forEach((l, j) => {
          l.material.emissiveIntensity =
            0.3 + 1.8 * (Math.sin(t * 4 + j * 1.7 + rk.k) > 0.1 ? 1 : 0);
        });
      });
      reqs.forEach((q) => {
        const u = (t * 0.45 + q.o) % 1,
          out = u > 0.5,
          f = out ? (u - 0.5) * 2 : u * 2;
        q.m.position.set(
          out ? lerp(0.6, 3.4, f) : lerp(3.4, 0.6, f),
          FY + q.y,
          0.6 + q.z,
        );
        q.m.visible = true;
      });
      S.g.rotation.y = Math.sin(t * 0.25 + 2) * 0.1;
    };
  }

  /* 04 Monitor: live drift chart, radar of alerts and a loop arrow back into training */
  function monitor(S) {
    const g = S.g,
      col = COL[3];
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 380;
    const x = c.getContext("2d"),
      tex = new T.CanvasTexture(c);
    tex.encoding = T.sRGBEncoding;
    const frame = new T.Mesh(
      rbox(3.7, 2.2, 0.14, 0.05),
      pm(0xff9f45, 0.3, 0.9, 0.6),
    );
    frame.position.set(-0.5, FY + 1.9, -0.4);
    frame.rotation.y = 0.18;
    g.add(frame);
    const scr = new T.Mesh(
      new T.PlaneGeometry(3.4, 1.95),
      new T.MeshBasicMaterial({ map: tex, toneMapped: false }),
    );
    scr.position.set(0, 0, 0.075);
    frame.add(scr);
    const stand = new T.Mesh(
      new T.CylinderGeometry(0.08, 0.14, 0.9, 16),
      pm(0xffb86b, 0.3, 0.9),
    );
    stand.position.set(-0.5, FY + 0.45, -0.45);
    g.add(stand);
    const rd = new T.Mesh(
      new T.CylinderGeometry(1.15, 1.15, 0.08, 64),
      pm(0xffc489, 0.4, 0.7, 0.5),
    );
    rd.position.set(1.9, FY + 0.06, 1.4);
    g.add(rd);
    const rc = document.createElement("canvas");
    rc.width = rc.height = 256;
    const q = rc.getContext("2d");
    q.fillStyle = "#0e0b2a";
    q.fillRect(0, 0, 256, 256);
    q.strokeStyle = "#3fe0a0";
    q.globalAlpha = 0.55;
    q.lineWidth = 2;
    [120, 86, 52, 18].forEach((rr) => {
      q.beginPath();
      q.arc(128, 128, rr, 0, 7);
      q.stroke();
    });
    q.beginPath();
    q.moveTo(8, 128);
    q.lineTo(248, 128);
    q.moveTo(128, 8);
    q.lineTo(128, 248);
    q.stroke();
    const disc = new T.Mesh(
      new T.CircleGeometry(1.1, 64),
      new T.MeshBasicMaterial({ map: new T.CanvasTexture(rc) }),
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(1.9, FY + 0.105, 1.4);
    g.add(disc);
    const sw = document.createElement("canvas");
    sw.width = sw.height = 128;
    const s2 = sw.getContext("2d"),
      gr = s2.createConicGradient ? s2.createConicGradient(0, 64, 64) : null;
    if (gr) {
      gr.addColorStop(0, "rgba(63,224,160,0.7)");
      gr.addColorStop(0.18, "rgba(63,224,160,0)");
      gr.addColorStop(1, "rgba(63,224,160,0)");
      s2.fillStyle = gr;
      s2.fillRect(0, 0, 128, 128);
    } else {
      s2.fillStyle = "rgba(63,224,160,.3)";
      s2.fillRect(64, 0, 64, 64);
    }
    const beam = new T.Mesh(
      new T.CircleGeometry(1.1, 48),
      new T.MeshBasicMaterial({
        map: new T.CanvasTexture(sw),
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    beam.rotation.x = -Math.PI / 2;
    beam.position.set(1.9, FY + 0.115, 1.4);
    g.add(beam);
    const bl = [
      [0.5, 0.6],
      [-0.4, 0.3],
      [0.2, -0.7],
      [-0.6, -0.4],
    ].map(([a, b], k) => {
      const m = new T.Mesh(new T.SphereGeometry(0.06, 12, 8), em(col, 2));
      m.position.set(1.9 + a, FY + 0.15, 1.4 + b);
      g.add(m);
      return { m, ang: Math.atan2(b, a) };
    });
    const AR = 1.25,
      AC = new T.Vector3(-0.5, FY + 3.0, 0.9),
      A0 = Math.PI * 0.05,
      A1 = Math.PI * 1.1,
      amat = pm(0xffd08a, 0.2, 1, 1);
    const ar = new T.Mesh(new T.TorusGeometry(AR, 0.05, 12, 64, A1), amat);
    ar.position.copy(AC);
    ar.rotation.z = A0;
    g.add(ar);
    const th = A0 + A1,
      hd = new T.Mesh(new T.ConeGeometry(0.17, 0.4, 20), amat);
    hd.position.set(
      AC.x + AR * Math.cos(th) - Math.sin(th) * 0.12,
      AC.y + AR * Math.sin(th) + Math.cos(th) * 0.12,
      AC.z,
    );
    hd.rotation.z = th;
    g.add(hd);
    shadow(g, -0.5, -0.4, 3.4, 1.4);
    shadow(g, 1.9, 1.4, 2.6, 2.6);
    const N = 70,
      pts = [];
    for (let k = 0; k < N; k++) pts.push(rn());
    S.up = (t, a) => {
      const cyc = (t * 0.14) % 1,
        drift = cyc < 0.7 ? cyc / 0.7 : 1 - sm(cl((cyc - 0.7) / 0.12)),
        retr = cyc > 0.7 && cyc < 0.85;
      if (Math.floor(t * 30) !== S.f) {
        S.f = Math.floor(t * 30);
        x.fillStyle = "#1d0b36";
        x.fillRect(0, 0, 640, 380);
        x.strokeStyle = "rgba(255,255,255,.08)";
        x.lineWidth = 1;
        for (let k = 1; k < 6; k++) {
          x.beginPath();
          x.moveTo(0, k * 63);
          x.lineTo(640, k * 63);
          x.stroke();
        }
        x.fillStyle = "#aab4e6";
        x.font = "600 20px sans-serif";
        x.fillText("Model health  ·  live", 24, 38);
        x.fillStyle = drift > 0.62 ? "#ffb347" : "#3fe0a0";
        x.fillText(drift > 0.62 ? "Drift detected" : "Healthy", 470, 38);
        x.setLineDash([8, 6]);
        x.strokeStyle = "#ffb347";
        x.beginPath();
        x.moveTo(24, 120);
        x.lineTo(616, 120);
        x.stroke();
        x.setLineDash([]);
        if (S.t0 === undefined || Math.abs(t - S.t0) > 0.0) S.t0 = t;
        pts.push(rn());
        pts.shift();
        x.lineWidth = 3.5;
        x.strokeStyle = drift > 0.62 ? "#ffb347" : "#6fd8ff";
        x.beginPath();
        for (let k = 0; k < N; k++) {
          const u = k / (N - 1),
            base = Math.max(0, cyc < 0.7 ? (cyc - (1 - u) * 0.18) / 0.7 : 0),
            d = cyc < 0.7 ? Math.max(0, Math.min(1, base)) : 0,
            y =
              300 -
              (d * 170 * (u > 0.2 ? 1 : 0) +
                (pts[k] - 0.5) * 26 +
                40 * (retr ? 1 - u * 0 : 0) * 0);
          const yy = Math.max(
            60,
            Math.min(330, 300 - d * 190 + (pts[k] - 0.5) * 24 - 10),
          );
          k ? x.lineTo(24 + u * 592, yy) : x.moveTo(24, yy);
        }
        x.stroke();
        if (retr) {
          x.fillStyle = "rgba(139,107,255,.9)";
          x.fillRect(24, 330, 592, 26);
          x.fillStyle = "#fff";
          x.font = "600 17px sans-serif";
          x.fillText("Retraining triggered  →  back to Train", 40, 349);
        }
        tex.needsUpdate = true;
      }
      beam.rotation.z = -t * 1.6;
      bl.forEach((b) => {
        const d =
          (((-(t * 1.6) - b.ang) % (Math.PI * 2)) + Math.PI * 2) %
          (Math.PI * 2);
        b.m.material.emissiveIntensity = 0.3 + 2.6 * Math.max(0, 1 - d / 1.3);
      });
      amat.emissive.setHex(retr ? 0xffb347 : 0x000000);
      amat.emissiveIntensity = retr ? 1.2 : 0;
      S.g.rotation.y = Math.sin(t * 0.25 + 3) * 0.1;
    };
  }

  [ingest, train, deploy, monitor].forEach((f, i) => {
    const S = station(i, COL[i]);
    f(S);
    st.push(S);
  });
  /* rails between stations carrying a flow of items */
  const railM = pm(0x5a4cb0, 0.4, 0.8, 0.5),
    flow = [];
  for (let i = 0; i < 3; i++) {
    const x0 = i * GAP + 3.85,
      x1 = (i + 1) * GAP - 3.85,
      rl = new T.Mesh(new T.BoxGeometry(x1 - x0, 0.06, 0.5), railM);
    rl.position.set((x0 + x1) / 2, FY + 0.0, 0);
    sc.add(rl);
    const ln = new T.Mesh(
      new T.BoxGeometry(x1 - x0, 0.02, 0.05),
      em(COL[i], 1.6),
    );
    ln.position.set((x0 + x1) / 2, FY + 0.04, 0);
    sc.add(ln);
    const gm = [
        new T.BoxGeometry(0.2, 0.2, 0.2),
        new T.IcosahedronGeometry(0.14, 0),
        new T.SphereGeometry(0.12, 20, 14),
      ][i],
      mt =
        i === 0
          ? pm(0x2fb8ff, 0.28, 0.9, 0.6)
          : i === 1
            ? pm(0x7b5cf0, 0.2, 0.9, 1)
            : em(COL[2], 1.8);
    for (let k = 0; k < 4; k++) {
      const m = new T.Mesh(gm, mt);
      sc.add(m);
      flow.push({ m, x0, x1, o: k / 4, i });
    }
  }

  sc.traverse((o) => {
    if (
      o.isMesh &&
      !o.material.isMeshBasicMaterial &&
      !o.material.transparent
    ) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  /* infographic callouts: HTML labels pinned to 3D anchor points */
  const wrap = cv.parentElement,
    F = FY;
  const LD = [
    [
      [-2.4, F + 1.0, 0.9, -60, -70, "Batch sources", "Databases and files"],
      [-2.1, F + 1.75, -1.9, -30, -70, "Streaming", "Events as they happen"],
      [
        1.15,
        F + 1.5,
        0,
        70,
        -80,
        "Governed data layer",
        "Versioned and lineage-tracked",
      ],
      [2.3, F + 0.7, 0.95, 70, 70, "Version tags", "Every change recorded"],
    ],
    [
      [-2.2, 0.55, 0, -50, -90, "Features in", "Governed data from step 1"],
      [
        0,
        1.9,
        0,
        10,
        -85,
        "Experiments",
        "Forward pass, then error flows back",
      ],
      [2.2, 0.55, 0, 70, -60, "Model out", "Candidate for deployment"],
      [0, F + 0.45, 1.9, 0, 95, "Elastic GPU and CPU", "Scales with the job"],
      [2.95, 0.45, 0, 80, 40, "Reproducible", "Same inputs, same result"],
    ],
    [
      [0, F + 2.7, 0, -20, -80, "Endpoint", "Monitored and autoscaling"],
      [0, F + 0.45, 2.3, -60, 70, "Approved model", "Promoted in one click"],
      [2.3, F + 1.4, -0.5, 80, -60, "Autoscaling", "Replicas follow the load"],
      [
        3.1,
        F + 1.0,
        0.6,
        60,
        60,
        "Live requests",
        "Predictions served in real time",
      ],
    ],
    [
      [
        -0.5,
        F + 2.7,
        -0.4,
        -110,
        -30,
        "Drift detection",
        "Live performance signals",
      ],
      [1.9, F + 0.35, 1.4, 70, 60, "Alerts", "Anomalies flagged on the radar"],
      [
        -0.5,
        F + 4.2,
        0.9,
        10,
        -45,
        "Back to training",
        "Retraining closes the loop",
      ],
    ],
  ];
  const LB = LD.map((a, k) =>
    a.map((d) => {
      const el = document.createElement("div");
      el.className = "hw-lb";
      el.style.setProperty("--c", "#" + COL[k].toString(16).padStart(6, "0"));
      el.innerHTML =
        '<i class="ln"></i><span class="tx"><b>' +
        d[5] +
        "</b><em>" +
        d[6] +
        "</em></span>";
      wrap.appendChild(el);
      return {
        el,
        ln: el.firstChild,
        tx: el.lastChild,
        v: new T.Vector3(d[0], d[1], d[2]),
        dx: d[3],
        dy: d[4],
      };
    }),
  );
  const pv = new T.Vector3();
  function labels(cx) {
    const sc2 = cl(w / 720, 0.62, 1);
    LB.forEach((arr, k) => {
      const o = cl(1.15 - Math.abs(cx - k * GAP) / (GAP * 0.3));
      arr.forEach((L, j) => {
        if (o <= 0.02) {
          L.el.style.display = "none";
          return;
        }
        st[k].g.updateMatrixWorld();
        pv.copy(L.v);
        st[k].g.localToWorld(pv);
        pv.project(cam);
        const x = (pv.x * 0.5 + 0.5) * w,
          y = (-pv.y * 0.5 + 0.5) * h,
          dx = L.dx * sc2,
          dy = L.dy * sc2,
          len = Math.hypot(dx, dy),
          ang = Math.atan2(dy, dx);
        L.el.style.display = "block";
        L.el.style.opacity = o;
        L.el.style.transform = "translate(" + x + "px," + y + "px)";
        const tw = L.tx.offsetWidth,
          th = L.tx.offsetHeight;
        let bx = dx < -4 ? x + dx - tw : dx > 4 ? x + dx : x + dx - tw / 2,
          by = dy < 0 ? y + dy - th : y + dy;
        bx = cl(bx, 8, Math.max(8, w - 8 - tw));
        by = cl(by, 8, Math.max(8, h - 8 - th));
        const ex = cl(x, bx, bx + tw) - x,
          ey = cl(y, by, by + th) - y,
          ln = Math.hypot(ex, ey);
        L.ln.style.width = ln + "px";
        L.ln.style.transform = "rotate(" + Math.atan2(ey, ex) + "rad)";
        L.tx.style.transform =
          "translate(" + (bx - x) + "px," + (by - y) + "px)";
      });
    });
  }
  /* camera + scroll */
  let target = 0,
    cur = 0,
    vis = true,
    w = 0,
    h = 0,
    act = 0;
  const camX = (s) => {
    const i = Math.floor(Math.min(s, 2.9999)),
      f = s - i,
      e = sm(cl((f - 0.2) / 0.6));
    return (i + e) * GAP;
  };
  function onScroll() {
    const b = sec.getBoundingClientRect(),
      tot = b.height - innerHeight;
    target = cl(-b.top / Math.max(1, tot)) * 3;
    fill.style.height = cl(-b.top / Math.max(1, tot)) * 100 + "%";
  }
  function size() {
    const b = cv.parentElement.getBoundingClientRect();
    w = Math.max(2, b.width | 0);
    h = Math.max(2, b.height | 0);
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.fov =
      (2 *
        Math.atan(
          Math.tan((17.5 * Math.PI) / 180) * Math.max(1, 1.35 / (w / h)),
        ) *
        180) /
      Math.PI;
    cam.updateProjectionMatrix();
  }
  size();
  onScroll();
  cur = target;
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => {
    size();
    onScroll();
  });
  if (window.ResizeObserver) new ResizeObserver(size).observe(cv.parentElement);
  new IntersectionObserver((e) => {
    vis = e[0].isIntersecting;
  }).observe(sec);
  const NAMES = ["Ingest", "Train", "Deploy", "Monitor"],
    t0 = performance.now();
  function setActive(i) {
    if (i === act && steps[i].classList.contains("on")) return;
    act = i;
    steps.forEach((s, k) => s.classList.toggle("on", k === i));
    capN.textContent = "0" + (i + 1);
    capT.textContent = NAMES[i];
  }
  function frame() {
    requestAnimationFrame(frame);
    if (!vis || !w) return;
    const t = RM ? 2.5 : (performance.now() - t0) / 1000;
    cur += (target - cur) * 0.09;
    const cx = camX(cur),
      narrow = false;
    key.position.set(cx + 3, 8, 6);
    key.target.position.set(cx, 0, 0);
    key.target.updateMatrixWorld();
    cam.position.set(
      cx + Math.sin(t * 0.2) * 0.35,
      narrow ? 2.6 : 2.3,
      narrow ? 16 : 12.2,
    );
    cam.lookAt(cx, narrow ? 0.5 : 0.45, 0);
    const i = Math.floor(Math.min(cur, 2.9999)),
      f = cur - i;
    setActive(f > 0.5 ? Math.min(3, i + 1) : i);
    st.forEach((S, k) => {
      const near = Math.abs(cx - k * GAP) < GAP * 0.75;
      if (near) S.up(t, 1);
      S.ring.material.emissiveIntensity = k === act ? 2.2 : 0.7;
    });
    flow.forEach((q) => {
      const u = (t * 0.22 + q.o) % 1;
      q.m.position.set(lerp(q.x0, q.x1, u), FY + 0.2, 0);
      q.m.rotation.set(t * 2, t * 1.5, 0);
    });
    r.render(sc, cam);
    labels(cx);
  }
  frame();
})();
