/* Solutions: scroll-driven WebGL stage; each solution gets a 3-beat scene that explains it (needs three.js) */
(() => {
  const T = window.THREE,
    sec = document.getElementById("solutions");
  if (!T || !sec) return;
  const cv = sec.querySelector("#slc"),
    steps = [...sec.querySelectorAll(".sl-s")],
    cap = sec.querySelector(".sl-cap"),
    cn = cap.querySelector("span"),
    ct = cap.querySelector("b"),
    ce = cap.querySelector("em"),
    tabs = [...sec.querySelectorAll(".sl-tab")],
    dots = [...sec.querySelectorAll(".sl-dots i")];
  tabs.forEach(
    (b, k) =>
      (b.onclick = () =>
        scrollTo({
          top:
            sec.offsetTop + (sec.offsetHeight - innerHeight) * ((k + 0.04) / 4),
          behavior: "smooth",
        })),
  );
  let r;
  try {
    r = new T.WebGLRenderer({ canvas: cv, antialias: true });
  } catch (e) {
    return;
  }
  sec.classList.add("gl");
  steps[0].classList.add("on");
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
    sm = (x) => x * x * (3 - 2 * x),
    ph = (t, a, b) => sm(cl((t - a) / (b - a))),
    BG = 0xf2eefe;
  r.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 2));
  r.setClearColor(BG, 1);
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFSoftShadowMap;
  r.outputEncoding = T.sRGBEncoding;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.1;
  const sc = new T.Scene();
  sc.fog = new T.Fog(0x1a1348, 16, 36);
  const cam = new T.PerspectiveCamera(38, 1.3, 0.1, 60);
  const env = (() => {
    const e = new T.Scene(),
      d = document.createElement("canvas");
    d.width = 8;
    d.height = 256;
    const x = d.getContext("2d"),
      g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#6a60c0");
    g.addColorStop(0.5, "#241d60");
    g.addColorStop(1, "#07051a");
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
    [
      [18, 7, 0xffffff, 5, 0, 14, 5],
      [6, 16, 0x8fdcff, 3.5, -13, 2, 3],
      [9, 6, 0xcdb8ff, 3, 12, -1, 7],
      [16, 3, 0xfff2e6, 2, 0, -9, 6],
    ].forEach(([w, h, c, k, px, py, pz]) => {
      const m = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({
          color: new T.Color(c).multiplyScalar(k),
          side: 2,
        }),
      );
      m.position.set(px, py, pz);
      m.lookAt(0, 0, 0);
      e.add(m);
    });
    const pm = new T.PMREMGenerator(r),
      rt = pm.fromScene(e, 0.04);
    pm.dispose();
    return rt.texture;
  })();
  sc.environment = env;
  sc.add(new T.HemisphereLight(0x9a96ee, 0x120e34, 0.35));
  const key = new T.DirectionalLight(0xfff4ea, 1.7);
  key.position.set(4, 9, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, {
    left: -11,
    right: 11,
    top: 8,
    bottom: -8,
    near: 1,
    far: 32,
  });
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.03;
  sc.add(key);
  const rim = new T.DirectionalLight(0x7fa8ff, 1.1);
  rim.position.set(-6, 4, -6);
  sc.add(rim);
  const fl0 = new T.Mesh(
    new T.CircleGeometry(18, 64),
    new T.MeshStandardMaterial({
      color: 0x1c1450,
      roughness: 0.65,
      metalness: 0.05,
      envMapIntensity: 0.1,
    }),
  );
  fl0.rotation.x = -Math.PI / 2;
  fl0.position.y = -2.5;
  fl0.receiveShadow = true;
  sc.add(fl0);
  const CO = {
    cy: 0x35e0ff,
    vi: 0x8b6bff,
    gr: 0x3fe0a0,
    am: 0xffb347,
    rd: 0xff4a6b,
    mg: 0xe0489f,
    dk: 0x2a2458,
    gy: 0x8c93c8,
  };
  const G = [0, 1, 2, 3].map(() => {
    const g = new T.Group();
    g.visible = false;
    sc.add(g);
    return g;
  });
  const V = (x, y, z) => new T.Vector3(x, y, z),
    mix = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k);
  const PM = (c, ro, me, cc) =>
    new T.MeshPhysicalMaterial({
      color: c,
      roughness: ro,
      metalness: me,
      clearcoat: cc || 0,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.4,
    });
  const EM = (c, k) =>
    new T.MeshStandardMaterial({
      color: 0x111111,
      emissive: c,
      emissiveIntensity: k === undefined ? 2 : k,
      roughness: 0.4,
    });
  const add = (g, geo, mat, x, y, z) => {
    const m = new T.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
    return m;
  };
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
  const tube = (g, a, b, rad, mat) => {
    const d = b.clone().sub(a),
      m = add(g, new T.CylinderGeometry(rad, rad, d.length(), 10), mat);
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    return m;
  };
  const tex = (w, h, f) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    f(c.getContext("2d"));
    const t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    return t;
  };
  const lab = (txt, c) => {
    const z = document.createElement("canvas");
    z.width = 256;
    z.height = 64;
    const x = z.getContext("2d");
    x.fillStyle = "rgba(14,10,44,.9)";
    x.strokeStyle = c;
    x.lineWidth = 3;
    x.beginPath();
    x.roundRect(4, 8, 248, 48, 24);
    x.fill();
    x.stroke();
    x.fillStyle = "#fff";
    let fs = 23;
    x.font = "600 " + fs + "px system-ui,sans-serif";
    while (x.measureText(txt).width > 226 && fs > 11) {
      fs--;
      x.font = "600 " + fs + "px system-ui,sans-serif";
    }
    x.textAlign = "center";
    x.fillText(txt, 128, 32 + fs / 3);
    const s = new T.Sprite(
      new T.SpriteMaterial({
        map: new T.CanvasTexture(z),
        transparent: true,
        depthTest: false,
      }),
    );
    s.scale.set(2.8, 0.7, 1);
    return s;
  };
  const S = [];
  /* 1 Fraud: payment cards on a conveyor pass a scanning gate; the flagged card is pushed off the line */
  {
    const g = G[0],
      CB = [0x2f5bd8, 0x3a3a46, 0x1aa38a, 0x8a4be0, 0xc9a14a],
      ft = tex(512, 320, (x) => {
        x.fillStyle = "rgba(255,255,255,.92)";
        x.font = "600 34px monospace";
        x.fillText("4521  8890  1204  7731", 34, 236);
        x.font = "600 24px sans-serif";
        x.fillText("SYNAPTIQ  DEBIT", 34, 60);
        x.fillStyle = "rgba(255,255,255,.6)";
        x.font = "20px monospace";
        x.fillText("VALID THRU 09/29", 34, 284);
      });
    add(g, rbox(15, 0.3, 3, 0.08), PM(0x23233a, 0.55, 0.8), 0, -2.2, 0);
    add(g, rbox(15.4, 0.2, 3.3, 0.06), PM(0x6a70a0, 0.25, 1), 0, -2.4, 0);
    [-1.75, 1.75].forEach((z) =>
      add(
        g,
        rbox(0.35, 3.2, 0.35, 0.06),
        PM(0x8a90c0, 0.25, 1, 0.5),
        0,
        -0.6,
        z,
      ),
    );
    add(g, rbox(0.55, 0.35, 4, 0.08), PM(0x8a90c0, 0.25, 1, 0.5), 0, 1.05, 0);
    const bar = add(
        g,
        new T.BoxGeometry(0.08, 0.05, 3.4),
        EM(CO.gr, 2),
        0,
        0.8,
        0,
      ),
      beam = new T.Mesh(
        new T.PlaneGeometry(3.3, 2.8),
        new T.MeshBasicMaterial({
          color: CO.gr,
          transparent: true,
          opacity: 0,
          side: 2,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
      );
    beam.rotation.y = Math.PI / 2;
    beam.position.y = -0.55;
    g.add(beam);
    const pl = add(
      g,
      rbox(0.5, 0.5, 0.5, 0.08),
      PM(0xff4a6b, 0.3, 0.6, 0.5),
      3.1,
      -1.8,
      -2.2,
    );
    const wt = new T.Group();
    g.add(wt);
    const tri = add(
      wt,
      new T.CylinderGeometry(0.46, 0.46, 0.1, 3),
      EM(CO.rd, 2.2),
    );
    tri.rotation.x = -Math.PI / 2;
    tri.castShadow = false;
    const ex1 = new T.Mesh(
      new T.BoxGeometry(0.075, 0.24, 0.05),
      new T.MeshBasicMaterial({ color: 0xffffff }),
    );
    ex1.position.set(0, 0.02, 0.07);
    const ex2 = new T.Mesh(
      new T.SphereGeometry(0.05, 12, 8),
      new T.MeshBasicMaterial({ color: 0xffffff }),
    );
    ex2.position.set(0, -0.17, 0.07);
    wt.add(ex1, ex2);
    const bw = lab("Fraud blocked · risk 0.97", "#ff4a6b");
    bw.scale.set(3.3, 0.82, 1);
    g.add(bw);
    const rng = new T.Mesh(
      new T.RingGeometry(0.95, 1.1, 48),
      new T.MeshBasicMaterial({
        color: CO.rd,
        transparent: true,
        opacity: 0,
        side: 2,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    rng.rotation.x = -Math.PI / 2;
    g.add(rng);
    const ok = lab("Approved · risk 0.02", "#3fe0a0");
    ok.scale.set(2.6, 0.65, 1);
    g.add(ok);
    const cards = CB.map((c, i) => {
      const gr = new T.Group(),
        b = add(gr, rbox(2.3, 1.45, 0.1, 0.05), PM(c, 0.25, 0.3, 1));
      b.rotation.x = -Math.PI / 2;
      const f = new T.Mesh(
        new T.PlaneGeometry(2.3, 1.45),
        new T.MeshBasicMaterial({ map: ft, transparent: true }),
      );
      f.rotation.x = -Math.PI / 2;
      f.position.y = 0.062;
      gr.add(f);
      const ch = add(
        gr,
        rbox(0.4, 0.3, 0.05, 0.02),
        PM(0xd9b45a, 0.25, 1),
        -0.8,
        0.06,
        0.1,
      );
      ch.rotation.x = -Math.PI / 2;
      const led = add(
        gr,
        new T.CylinderGeometry(0.09, 0.09, 0.03, 20),
        EM(0x888888, 2),
        0.95,
        0.07,
        -0.5,
      );
      g.add(gr);
      return { gr, led, fl: i === 2 };
    });
    S[0] = (T_, t) => {
      const p2 = ph(t, 0.3, 0.42);
      let hit = 0,
        fz = 0,
        fX = -9,
        fZ = 0,
        hitF = 0,
        okX = -9;
      cards.forEach((q, i) => {
        const x = ((T_ * 1.5 + i * 2.8 + 7) % 14) - 7;
        let z = 0,
          y = -2,
          ry = 0;
        if (q.fl && t > 0.66 && x > 2.4) {
          const d = cl((x - 2.4) / 1.4);
          z = d * 3.2;
          ry = d * 0.5;
          y = -2 - ph(d, 0.7, 1) * 0.6;
          fz = z;
        }
        q.gr.position.set(x, y, z);
        q.gr.rotation.y = ry;
        if (q.fl) {
          fX = x;
          fZ = z;
          hitF = 1 - Math.min(1, Math.abs(x) / 1);
        } else if (i === 3) {
          okX = x;
        }
        q.led.material.emissive.setHex(
          x > 0 && t > 0.3 ? (q.fl ? CO.rd : CO.gr) : 0x777777,
        );
        hit = Math.max(hit, 1 - Math.min(1, Math.abs(x) / 1));
      });
      beam.material.opacity = 0.3 * hit * p2;
      bar.material.emissiveIntensity =
        1 + 2 * p2 * (0.5 + 0.5 * Math.sin(T_ * 8));
      pl.position.z = -2.2 + Math.min(2.4, fz * 0.75);
      const sc2 = t > 0.3 ? 1 : 0,
        col = mix(CO.gr, CO.rd, sc2 * hitF);
      beam.material.color.copy(col);
      bar.material.emissive.copy(col);
      const vis = sc2 * ph(fX, -0.3, 0.5) * (1 - ph(fX, 5, 6.5)),
        pz = 0.5 + 0.5 * Math.sin(T_ * 7);
      wt.visible = vis > 0.01;
      wt.position.set(fX, 1.1 + 0.08 * Math.sin(T_ * 3), fZ);
      wt.scale.setScalar(0.6 + 0.4 * vis + 0.08 * pz);
      tri.material.emissiveIntensity = 1.6 + 1.6 * pz;
      bw.position.set(fX, 2.15, fZ);
      bw.material.opacity = vis;
      rng.position.set(fX, -1.88, fZ);
      rng.scale.setScalar(1 + 0.25 * pz);
      rng.material.opacity = vis * (0.35 + 0.45 * pz);
      const ov = sc2 * ph(okX, 0.2, 1) * (1 - ph(okX, 3, 4.5));
      ok.position.set(okX, 0.6, 0);
      ok.material.opacity = ov * 0.9;
      pl.material.emissive.setHex(CO.rd);
      pl.material.emissiveIntensity =
        0.15 + 1.1 * ph(t, 0.66, 0.8) * (0.6 + 0.4 * pz);
    };
  }
  /* 2 Credit: three sliders (factors) drive a physical score dial to an approved reading */
  {
    const g = G[1],
      cx = 1.8,
      cy = 0.1,
      R = 2.3,
      ang = (v) => Math.PI * 1.25 - ((v - 300) / 550) * Math.PI * 1.5,
      fc = tex(512, 512, (x) => {
        x.fillStyle = "#0c0a26";
        x.fillRect(0, 0, 512, 512);
        [
          [300, 580, "#ff4a6b"],
          [580, 700, "#ffb347"],
          [700, 850, "#3fe0a0"],
        ].forEach(([a, b, c]) => {
          x.strokeStyle = c;
          x.lineWidth = 14;
          x.beginPath();
          x.arc(256, 256, 214, -ang(a), -ang(b));
          x.stroke();
        });
        x.strokeStyle = "#cfd6ff";
        x.fillStyle = "#e9edff";
        x.font = "600 24px sans-serif";
        x.textAlign = "center";
        for (let v = 300; v <= 850; v += 50) {
          const a = ang(v),
            m = v % 100 == 0;
          x.lineWidth = m ? 4 : 2;
          x.beginPath();
          x.moveTo(
            256 + Math.cos(a) * (m ? 172 : 182),
            256 - Math.sin(a) * (m ? 172 : 182),
          );
          x.lineTo(256 + Math.cos(a) * 198, 256 - Math.sin(a) * 198);
          x.stroke();
          if (m)
            x.fillText(v, 256 + Math.cos(a) * 142, 264 - Math.sin(a) * 142);
        }
        x.fillStyle = "#8f9ad0";
        x.font = "600 22px sans-serif";
        x.fillText("CREDIT SCORE", 256, 350);
      });
    add(
      g,
      new T.CylinderGeometry(R + 0.15, R + 0.15, 0.5, 64),
      PM(0x1c1848, 0.4, 0.8),
      cx,
      cy,
      -0.1,
    ).rotation.x = Math.PI / 2;
    const bz = add(
        g,
        new T.TorusGeometry(R + 0.05, 0.2, 20, 72),
        PM(0xcfd6ff, 0.15, 1, 1),
        cx,
        cy,
        0.2,
      ),
      face = new T.Mesh(
        new T.CircleGeometry(R, 64),
        new T.MeshStandardMaterial({ map: fc, roughness: 0.6 }),
      );
    face.position.set(cx, cy, 0.17);
    face.receiveShadow = true;
    g.add(face);
    const gl = add(
      g,
      new T.CircleGeometry(R, 48),
      new T.MeshPhysicalMaterial({
        color: 0xaee8ff,
        transparent: true,
        opacity: 0.1,
        roughness: 0,
        clearcoat: 1,
        envMapIntensity: 3,
        depthWrite: false,
      }),
      cx,
      cy,
      0.45,
    );
    gl.castShadow = false;
    add(
      g,
      new T.CylinderGeometry(1.6, 1.7, 0.25, 48),
      PM(0x6a70a0, 0.25, 1),
      cx,
      -2.38,
      0,
    );
    add(
      g,
      new T.CylinderGeometry(0.5, 0.7, 0.5, 32),
      PM(0x8a90c0, 0.25, 1),
      cx,
      -2.15,
      0,
    );
    const nd = new T.Group();
    nd.position.set(cx, cy, 0.3);
    g.add(nd);
    add(nd, rbox(0.12, 2, 0.05, 0.015), EM(CO.rd, 1.6), 0, 0.85, 0).castShadow =
      false;
    add(
      nd,
      new T.CylinderGeometry(0.22, 0.22, 0.12, 24),
      PM(0xcfd6ff, 0.15, 1),
      0,
      0,
      0,
    ).rotation.x = Math.PI / 2;
    const lamp = add(
        g,
        new T.SphereGeometry(0.18, 24, 16),
        EM(0x331a1a, 0),
        cx,
        cy - 1.35,
        0.3,
      ),
      ap = lab("Approved · reason codes", "#3fe0a0");
    ap.position.set(cx, cy + 3.1, 0);
    g.add(ap);
    const SL = [
      ["Payment history", 1.7, 0.86],
      ["Utilisation", 0.1, 0.62],
      ["Account age", -1.5, 0.4],
    ].map(([n, y, v]) => {
      add(g, rbox(3.2, 0.16, 0.4, 0.05), PM(0x2a2a4a, 0.4, 0.8), -4.8, y, 0);
      add(
        g,
        new T.BoxGeometry(2.9, 0.04, 0.04),
        EM(CO.cy, 1.2),
        -4.8,
        y + 0.1,
        0,
      );
      const k = add(
        g,
        new T.CylinderGeometry(0.24, 0.24, 0.35, 24),
        PM(0xcfd6ff, 0.2, 1, 1),
        -6.3,
        y + 0.2,
        0,
      );
      k.rotation.x = Math.PI / 2;
      const l = lab(n, "#35e0ff");
      l.position.set(-4.8, y + 0.8, 0);
      g.add(l);
      return { k, v };
    });
    S[1] = (T_, t) => {
      const a = ph(t, 0, 0.25),
        b = ph(t, 0.28, 0.66),
        c = ph(t, 0.7, 0.85);
      SL.forEach(
        (q, i) =>
          (q.k.position.x =
            -6.3 + 2.9 * q.v * a + 0.12 * Math.sin(T_ * 2 + i) * (1 - b)),
      );
      const v =
        300 +
        (742 - 300) * b +
        (1 - b) * 70 * (0.5 + 0.5 * Math.sin(T_ * 3)) * a +
        Math.sin(T_ * 18) * 4 * (1 - c);
      nd.rotation.z = ang(v) - Math.PI / 2;
      lamp.material.emissive.setHex(c > 0.4 ? CO.gr : 0x331a1a);
      lamp.material.emissiveIntensity = c * 3;
      ap.material.opacity = c;
    };
  }
  /* 3 AML: account towers linked by money arcs; alerts flood in, then a spotlight isolates the laundering loop */
  {
    const g = G[2];
    let sd = 11;
    const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
      ctr = V(1.8, 0, 0.2),
      P = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * 6.283 + 0.4;
      P.push(V(ctr.x + Math.cos(a) * 1.9, 0, ctr.z + Math.sin(a) * 1.9));
    }
    for (let n = 0; P.length < 16 && n < 500; n++) {
      const p = V((rn() - 0.5) * 12.5, 0, (rn() - 0.5) * 5.4);
      if (P.every((q) => q.distanceTo(p) > 1.5) && p.distanceTo(ctr) > 3.4)
        P.push(p);
    }
    const tw = P.map((p, i) => {
      const h = i < 5 ? 1.6 : 0.8 + rn() * 1.6,
        body = PM(0xcfd6ff, 0.2, 1, 1),
        lamp = EM(CO.cy, 1.2);
      add(
        g,
        new T.CylinderGeometry(0.42, 0.46, h, 40),
        body,
        p.x,
        -2.5 + h / 2,
        p.z,
      );
      add(
        g,
        new T.CylinderGeometry(0.34, 0.34, 0.06, 32),
        lamp,
        p.x,
        -2.5 + h + 0.03,
        p.z,
      );
      add(
        g,
        new T.TorusGeometry(0.46, 0.03, 10, 40),
        PM(0xc9a14a, 0.25, 1),
        p.x,
        -2.5 + h * 0.5,
        p.z,
      ).rotation.x = Math.PI / 2;
      return { body, lamp, i, top: V(p.x, -2.5 + h + 0.1, p.z) };
    });
    const arc = (a, b, r, mat) => {
      const c = new T.CatmullRomCurve3([
        a.top,
        a.top
          .clone()
          .lerp(b.top, 0.5)
          .add(V(0, 1.2 + a.top.distanceTo(b.top) * 0.12, 0)),
        b.top,
      ]);
      add(g, new T.TubeGeometry(c, 32, r, 8), mat);
      return c;
    };
    const nm = PM(0x7a82b8, 0.3, 0.9),
      km = new T.MeshStandardMaterial({
        color: 0x331428,
        emissive: CO.mg,
        emissiveIntensity: 0,
        roughness: 0.3,
        metalness: 0.5,
      }),
      cvs = [];
    for (let i = 0; i < 5; i++)
      cvs.push({ c: arc(tw[i], tw[(i + 1) % 5], 0.07, km), k: 1 });
    for (let i = 5; i < tw.length; i++)
      for (let n = 0; n < 2; n++) {
        const j = Math.floor(rn() * tw.length);
        if (j !== i) cvs.push({ c: arc(tw[i], tw[j], 0.035, nm), k: 0 });
      }
    const pk = cvs.map((q) =>
      add(
        g,
        new T.SphereGeometry(q.k ? 0.1 : 0.07, 14, 10),
        EM(q.k ? CO.mg : CO.cy, 2.5),
      ),
    );
    const sp = new T.SpotLight(0xffffff, 0, 18, 0.4, 0.55, 1);
    sp.position.set(ctr.x, 7, ctr.z + 1);
    sp.target.position.set(ctr.x, -2.5, ctr.z);
    sp.castShadow = true;
    g.add(sp, sp.target);
    const gr = add(
      g,
      new T.RingGeometry(2.6, 2.8, 64),
      new T.MeshBasicMaterial({
        color: CO.mg,
        transparent: true,
        opacity: 0,
        side: 2,
      }),
      ctr.x,
      -2.48,
      ctr.z,
    );
    gr.rotation.x = -Math.PI / 2;
    gr.castShadow = false;
    const cs = lab("Case #4821 · 5 accounts", "#e0489f");
    cs.scale.set(3.4, 0.85, 1);
    cs.position.set(ctr.x, 1.7, ctr.z);
    g.add(cs);
    S[2] = (T_, t) => {
      const p2 = ph(t, 0.3, 0.42),
        p3 = ph(t, 0.66, 0.85),
        at = t > 0.3 && t < 0.66;
      g.rotation.y = Math.sin(T_ * 0.25) * 0.2;
      km.emissiveIntensity = 0.2 + 2 * p3;
      cs.material.opacity = p3;
      sp.intensity = 7 * p3;
      gr.material.opacity = 0.8 * p3;
      tw.forEach((q) => {
        const k = q.i < 5,
          f = at ? 0.5 + 0.5 * Math.sin(T_ * 6 + q.i * 2.1) : 0,
          al = f * p2 > 0.25;
        q.body.color.copy(mix(0xcfd6ff, k ? 0xffd0ee : 0x3a3f66, p3));
        q.lamp.emissive.setHex(k && p3 > 0.3 ? CO.mg : al ? CO.am : CO.cy);
        q.lamp.emissiveIntensity = k
          ? p3 > 0.3
            ? 2.6
            : al
              ? 2.5
              : 1.2
          : (al && p3 < 0.5 ? 2.5 : 1.2) * (1 - 0.85 * p3);
      });
      cvs.forEach((q, j) => {
        const u =
          (T_ * (q.k && p3 > 0.3 ? 0.7 : 0.2 + (j % 5) * 0.04) + j * 0.17) % 1;
        pk[j].position.copy(q.c.getPoint(u));
        pk[j].visible = !!q.k || p3 < 0.9;
      });
    };
  }
  /* 4 Forecast: slim bar chart. History bars rise in blue, forecast bars follow with error-bar whiskers for the confidence range; drift turns them red and jittery, a retrain ring sweeps through and the whiskers tighten */
  {
    const g = G[3],
      NH = 12,
      NF = 10,
      y0 = -2.19,
      ys = (x) => 0.7 * Math.sin(x * 0.9) + 0.22 * x + 0.2,
      H = (x) => ys(x) + 2.3,
      unit = new T.BoxGeometry(1, 1, 1);
    unit.translate(0, 0.5, 0);
    const gt = tex(512, 128, (x) => {
      x.fillStyle = "#120e34";
      x.fillRect(0, 0, 512, 128);
      x.strokeStyle = "rgba(140,120,255,.35)";
      x.lineWidth = 2;
      for (let i = 0; i <= 16; i++) {
        x.beginPath();
        x.moveTo(i * 32, 0);
        x.lineTo(i * 32, 128);
        x.stroke();
      }
      for (let i = 0; i <= 4; i++) {
        x.beginPath();
        x.moveTo(0, i * 32);
        x.lineTo(512, i * 32);
        x.stroke();
      }
    });
    add(g, rbox(14.4, 0.3, 4.2, 0.08), PM(0x23233a, 0.4, 0.8), 0, -2.35, 0);
    const pn = new T.Mesh(
      new T.PlaneGeometry(14, 3.8),
      new T.MeshStandardMaterial({ map: gt, roughness: 0.5, metalness: 0.3 }),
    );
    pn.rotation.x = -Math.PI / 2;
    pn.position.y = -2.19;
    pn.receiveShadow = true;
    g.add(pn);
    const hm = PM(0x2fa8e8, 0.45, 0.05, 0.15);
    hm.envMapIntensity = 0.6;
    const hb = [];
    for (let i = 0; i < NH; i++) {
      const x = -6 + (i * 5.4) / (NH - 1),
        m = add(g, unit, hm, x, y0, 0);
      m.scale.set(0.26, 0.001, 0.5);
      m.userData.h = H(x) + Math.sin(i * 3) * 0.05;
      hb.push(m);
    }
    const bm = new T.MeshPhysicalMaterial({
      color: CO.am,
      roughness: 0.45,
      metalness: 0,
      clearcoat: 0.15,
      envMapIntensity: 0.6,
      emissive: CO.am,
      emissiveIntensity: 0.12,
    });
    const wm = new T.MeshStandardMaterial({
      color: 0x111111,
      emissive: CO.am,
      emissiveIntensity: 1.3,
      roughness: 0.5,
    });
    const fb = [],
      st = [],
      ch = [],
      cl2 = [];
    for (let i = 0; i < NF; i++) {
      const x = 0.7 + (i * 5.6) / (NF - 1),
        b1 = add(g, unit, bm, x, y0, 0),
        s1 = add(g, unit, wm, x, y0, 0),
        c1 = add(g, unit, wm, x, y0, 0),
        c2 = add(g, unit, wm, x, y0, 0);
      b1.scale.set(0.36, 0.001, 0.55);
      s1.scale.set(0.05, 0.001, 0.05);
      c1.scale.set(0.26, 0.04, 0.06);
      c2.scale.set(0.26, 0.04, 0.06);
      [s1, c1, c2].forEach((m) => (m.castShadow = false));
      b1.userData.x = x;
      fb.push(b1);
      st.push(s1);
      ch.push(c1);
      cl2.push(c2);
    }
    const dv = add(
        g,
        new T.BoxGeometry(0.03, 4.4, 0.03),
        EM(0xffffff, 1),
        0,
        -0.0,
        0,
      ),
      mk = add(
        g,
        new T.SphereGeometry(0.2, 24, 16),
        EM(0xffffff, 2),
        0,
        y0 + H(0),
        0,
      );
    const rg = add(
      g,
      new T.TorusGeometry(1.1, 0.05, 14, 48),
      EM(CO.gr, 1.6),
      0,
      0,
      0,
    );
    rg.rotation.y = Math.PI / 2;
    rg.visible = false;
    const l1 = lab("Drift detected", "#ff4a6b"),
      l2 = lab("Retrained · band tightens", "#3fe0a0");
    [l1, l2].forEach((l) => {
      l.position.set(2, 2.5, 0);
      l.material.opacity = 0;
      g.add(l);
    });
    S[3] = (T_, t) => {
      const a = ph(t, 0, 0.3),
        f = ph(t, 0.33, 0.6),
        dr = ph(t, 0.55, 0.66),
        p3 = ph(t, 0.7, 0.9),
        rp = ph(t, 0.7, 0.95),
        pu = dr * (1 - p3),
        fc = mix(mix(CO.am, CO.rd, dr).getHex(), CO.gr, p3);
      g.rotation.y = Math.sin(T_ * 0.3) * 0.15;
      hb.forEach((m, i) => {
        const k = cl(a * (NH + 1) - i, 0, 1);
        m.visible = k > 0.001;
        m.scale.y = Math.max(0.001, m.userData.h * sm(k));
      });
      for (let i = 0; i < NF; i++) {
        const x = fb[i].userData.x,
          u = x / 6.5,
          k = sm(cl(f * (NF + 1) - i, 0, 1)),
          w = (0.1 + 1.1 * u) * (1 - 0.72 * p3) * (1 + 0.4 * dr * (1 - p3)),
          c0 = H(x) + 0.9 * p3 * u + pu * 0.2 * Math.sin(T_ * 5 + i * 1.7),
          lo = Math.max(0.05, c0 - w),
          hi = c0 + w,
          v = k > 0.001;
        fb[i].visible = st[i].visible = ch[i].visible = cl2[i].visible = v;
        fb[i].scale.y = Math.max(0.001, c0 * k);
        st[i].position.y = y0 + lo * k;
        st[i].scale.y = Math.max(0.001, (hi - lo) * k);
        ch[i].position.y = y0 + hi * k - 0.02;
        cl2[i].position.y = y0 + lo * k - 0.02;
      }
      bm.color.copy(fc);
      bm.emissive.copy(fc);
      wm.emissive.copy(fc);
      mk.scale.setScalar(1 + 0.5 * pu * Math.sin(T_ * 10));
      mk.material.emissive.setHex(pu > 0.1 ? CO.rd : 0xffffff);
      dv.material.emissive.setHex(pu > 0.1 ? CO.rd : 0xffffff);
      const rx = 6.5 * rp;
      rg.visible = t > 0.7 && rp < 0.99;
      rg.position.set(rx, y0 + (H(rx) + (0.9 * p3 * rx) / 6.5) * 0.55, 0);
      rg.rotation.x = T_ * 3;
      l1.material.opacity = pu;
      l2.material.opacity = p3;
    };
  }
  const CAP = [
    [
      [
        "Payments stream in",
        "Every transaction arrives as an event with its graph and behaviour context.",
      ],
      [
        "Scored in real time",
        "Graph features and behavioural signals give each payment a risk score.",
      ],
      [
        "Fraud blocked in 12 ms",
        "The risky payment is stopped before it settles; good ones flow on.",
      ],
    ],
    [
      [
        "Applicant signals",
        "Payment history, utilisation and account age are gathered.",
      ],
      [
        "The model scores the file",
        "Signals combine into one score, every factor tracked as a reason.",
      ],
      [
        "An explainable decision",
        "Approved at 742 with audit-ready reason codes for adverse-action rules.",
      ],
    ],
    [
      [
        "Accounts and transfers mapped",
        "Entities and money movements form a living graph.",
      ],
      [
        "Alert noise floods in",
        "Rules fire on thousands of accounts and investigators drown.",
      ],
      [
        "The real network surfaces",
        "Alerts are ranked and de-duped; four linked accounts rise to the top.",
      ],
    ],
    [
      [
        "Learn from history",
        "Actual cash-flow data trains the baseline model.",
      ],
      [
        "Project the horizon",
        "A 90-day forecast arrives with a confidence band.",
      ],
      [
        "Drift detected, model retrains",
        "New data shifts the pattern, the model retrains and the band tightens.",
      ],
    ],
  ];
  let cur = -1,
    sub = -1;
  /* responsive framing: fit the stage into the free area of the canvas (clear of the title, tabs and info card) by choosing camera distance / fov and a view offset */
  let camD = 14,
    camY = 3;
  function fit() {
    const w = cv.clientWidth,
      h = cv.clientHeight;
    if (!w || !h) return;
    const cr = cv.getBoundingClientRect(),
      q = (s) => sec.querySelector(s),
      tp = q(".sl-top"),
      tb = q(".sl-tabs"),
      cd = q(".sl-card"),
      narrow = innerWidth <= 900;
    let x0 = 0,
      x1 = w,
      y0 = 0,
      y1 = h;
    if (tp && cd) {
      const tpB = tp.getBoundingClientRect().bottom - cr.top,
        cdR = cd.getBoundingClientRect().right - cr.left,
        cdT = cd.getBoundingClientRect().top - cr.top;
      if (narrow) {
        y0 = tpB + 4;
        y1 = cdT - 6;
      } else {
        x0 = cdR + 18;
        x1 = w - 14;
        y0 = (tb ? tb.getBoundingClientRect().bottom - cr.top : tpB) + 8;
        y1 = h - 10;
      }
    }
    if (x1 - x0 < 120 || y1 - y0 < 120) {
      x0 = 0;
      x1 = w;
      y0 = 0;
      y1 = h;
    }
    const wu = x1 - x0,
      hu = y1 - y0,
      tv0 = Math.tan((19 * Math.PI) / 180),
      k = Math.max((7.6 * h) / wu, (3.7 * h) / hu);
    let d = Math.max(14, k / tv0),
      tv = tv0;
    if (d > 24) {
      d = 24;
      tv = k / 24;
    }
    camD = d;
    camY = 3 + (d - 14) * 0.12;
    cam.fov = (2 * Math.atan(tv) * 180) / Math.PI;
    cam.aspect = w / h;
    cam.setViewOffset(w, h, w / 2 - (x0 + x1) / 2, h / 2 - (y0 + y1) / 2, w, h);
    cam.updateProjectionMatrix();
    sc.fog.near = d + 2;
    sc.fog.far = d + 22;
  }
  function size() {
    const w = cv.clientWidth,
      h = cv.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    fit();
  }
  addEventListener("resize", size);
  addEventListener("orientationchange", () => setTimeout(size, 200));
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(size);
    [cv, sec.querySelector(".sl-card"), sec.querySelector(".sl-top")].forEach(
      (e) => e && ro.observe(e),
    );
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
  size();
  function frame(ts) {
    requestAnimationFrame(frame);
    const b = sec.getBoundingClientRect();
    if (b.bottom < 0 || b.top > innerHeight) return;
    const T_ = ts / 1000,
      p = cl(-b.top / Math.max(1, b.height - innerHeight), 0, 0.9999) * 4,
      i = Math.floor(p),
      t = p - i,
      s = t < 0.33 ? 0 : t < 0.66 ? 1 : 2;
    if (
      !r.domElement.width ||
      Math.abs(cv.clientWidth * r.getPixelRatio() - r.domElement.width) > 2
    )
      size();
    if (i !== cur) {
      cur = i;
      G.forEach((g, k) => (g.visible = k === i));
      steps.forEach((e, k) => e.classList.toggle("on", k === i));
      tabs.forEach((e, k) => e.classList.toggle("on", k === i));
      fit();
    }
    if (i * 3 + s !== sub) {
      sub = i * 3 + s;
      const c = CAP[i][s];
      cn.textContent = "0" + (i + 1) + " · " + (s + 1) + "/3";
      ct.textContent = c[0];
      ce.textContent = c[1];
      steps[i].style.setProperty("--sp", s);
    }
    tabs.forEach((b, k) =>
      b.style.setProperty("--p", k < i ? 1 : k > i ? 0 : t),
    );
    dots.forEach((d, k) => d.classList.toggle("on", k <= s));
    cam.position.set(Math.sin(T_ * 0.3) * 1.2, camY, camD);
    cam.lookAt(0, -0.5, 0);
    S[i](T_, t);
    r.render(sc, cam);
  }
  requestAnimationFrame(frame);
})();
