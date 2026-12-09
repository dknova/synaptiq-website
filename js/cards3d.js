(() => {
  const T = window.THREE,
    cards = [...document.querySelectorAll(".ss-card")];
  if (!T || !cards.length) return;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches,
    lerp = (a, b, t) => a + (b - a) * t,
    cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
    sm = (x) => x * x * (3 - 2 * x),
    rn = () => Math.random();
  const tmp = document.createElement("span");
  tmp.style.cssText = "position:absolute;visibility:hidden";
  document.body.appendChild(tmp);
  const colr = (v) => {
    tmp.style.color = v || "#8af";
    const m = getComputedStyle(tmp).color.match(/[\d.]+/g) || [128, 160, 255];
    return new T.Color(m[0] / 255, m[1] / 255, m[2] / 255);
  };

  /* studio environment: large softboxes with gradient falloff, used for reflections and image based light */
  function envMap(r, acc) {
    const sc = new T.Scene();
    const dome = document.createElement("canvas");
    dome.width = 8;
    dome.height = 256;
    const dx = dome.getContext("2d"),
      dg = dx.createLinearGradient(0, 0, 0, 256);
    dg.addColorStop(0, "#5a6a94");
    dg.addColorStop(0.5, "#1c2440");
    dg.addColorStop(1, "#04060e");
    dx.fillStyle = dg;
    dx.fillRect(0, 0, 8, 256);
    const dt = new T.CanvasTexture(dome);
    dt.encoding = T.sRGBEncoding;
    sc.add(
      new T.Mesh(
        new T.SphereGeometry(30, 32, 16),
        new T.MeshBasicMaterial({ map: dt, side: T.BackSide }),
      ),
    );
    const soft = (w, h, c, k, x, y, z) => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 64;
      const q = cv.getContext("2d"),
        g = q.createRadialGradient(32, 32, 4, 32, 32, 32);
      g.addColorStop(0, "#fff");
      g.addColorStop(0.7, "#bbb");
      g.addColorStop(1, "#000");
      q.fillStyle = g;
      q.fillRect(0, 0, 64, 64);
      const m = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({
          map: new T.CanvasTexture(cv),
          color: c.clone().multiplyScalar(k),
          side: T.DoubleSide,
        }),
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      sc.add(m);
    };
    soft(18, 7, new T.Color(1, 1, 1), 4.5, 0, 14, 5);
    soft(6, 16, acc.clone().lerp(new T.Color(1, 1, 1), 0.35), 3.2, -13, 2, 3);
    soft(9, 6, new T.Color(0.8, 0.9, 1), 2.4, 12, -1, 7);
    soft(16, 3, new T.Color(1, 0.95, 0.9), 1.4, 0, -9, 6);
    const g = new T.PMREMGenerator(r),
      rt = g.fromScene(sc, 0.04);
    g.dispose();
    return rt.texture;
  }

  /* material helpers */
  const brushed = (() => {
    let t;
    return () => {
      if (t) return t;
      const c = document.createElement("canvas");
      c.width = c.height = 256;
      const x = c.getContext("2d");
      x.fillStyle = "#777";
      x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1400; i++) {
        const y = rn() * 256,
          v = (90 + rn() * 120) | 0;
        x.strokeStyle = "rgb(" + v + "," + v + "," + v + ")";
        x.globalAlpha = 0.25;
        x.lineWidth = 0.6 + rn();
        x.beginPath();
        x.moveTo(0, y);
        x.lineTo(256, y + (rn() - 0.5) * 2);
        x.stroke();
      }
      t = new T.CanvasTexture(c);
      t.wrapS = t.wrapT = T.RepeatWrapping;
      return t;
    };
  })();
  const metal = (c, env, r, m, cc) =>
    new T.MeshPhysicalMaterial({
      color: c,
      metalness: m === undefined ? 1 : m,
      roughness: r,
      envMap: env,
      envMapIntensity: 1.8,
      clearcoat: cc || 0,
      clearcoatRoughness: 0.08,
    });
  function rbox(w, h, d, r) {
    const s = new T.Shape(),
      a = w / 2 - r,
      b = h / 2 - r;
    s.moveTo(-a, -b);
    s.lineTo(a, -b);
    s.lineTo(a, b);
    s.lineTo(-a, b);
    s.closePath();
    const g = new T.ExtrudeGeometry(s, {
      depth: Math.max(0.001, d - 2 * r),
      bevelEnabled: true,
      bevelThickness: r,
      bevelSize: r,
      bevelSegments: 4,
      curveSegments: 2,
    });
    g.center();
    return g;
  }
  function blob() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d"),
      g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(0,0,0,.55)");
    g.addColorStop(0.5, "rgba(0,0,0,.2)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(c);
  }

  /* 0 · Data to model: bevelled metal data blocks are sorted into a lattice and absorbed by a faceted model core */
  function b0(g, acc, env) {
    const geo = rbox(0.2, 0.2, 0.2, 0.028),
      mat = metal(0xcfd8e6, env, 0.3, 0.95, 0.6),
      N = 44,
      cu = [];
    for (let i = 0; i < N; i++) {
      const m = new T.Mesh(geo, mat);
      g.add(m);
      cu.push({
        m,
        o: i / N,
        sy: (rn() - 0.5) * 2.6,
        sz: (rn() - 0.5) * 2,
        gy: ((i % 4) - 1.5) * 0.34,
        gz: ((Math.floor(i / 4) % 3) - 1) * 0.34,
        r: new T.Vector3(rn() * 2 - 1, rn() * 2 - 1, rn() * 2 - 1),
      });
    }
    const core = new T.Mesh(
      new T.IcosahedronGeometry(0.62, 1),
      new T.MeshPhysicalMaterial({
        color: 0x121a2c,
        metalness: 0.9,
        roughness: 0.14,
        flatShading: true,
        envMap: env,
        envMapIntensity: 1.4,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        emissive: acc,
        emissiveIntensity: 0.1,
      }),
    );
    core.position.x = 1.7;
    g.add(core);
    const band = new T.Mesh(
      new T.TorusGeometry(0.86, 0.014, 12, 96),
      new T.MeshStandardMaterial({
        color: 0x222222,
        emissive: acc,
        emissiveIntensity: 1.3,
        roughness: 0.4,
      }),
    );
    band.position.x = 1.7;
    band.rotation.x = 1.2;
    g.add(band);
    return (t) => {
      cu.forEach((c) => {
        const u = (t * 0.11 + c.o) % 1,
          e = sm(cl((u - 0.22) / 0.6)),
          f = u > 0.88 ? cl(1 - (u - 0.88) / 0.12) : 1;
        c.m.position.set(
          lerp(-2.15, 1.2, u),
          lerp(c.sy, c.gy, e),
          lerp(c.sz, c.gz, e),
        );
        const k = (1 - e) * (1 + t * 0.6);
        c.m.rotation.set(c.r.x * k * 2, c.r.y * k * 2, c.r.z * k);
        c.m.scale.setScalar(lerp(0.8, 1, e) * f);
      });
      core.rotation.y = t * 0.5;
      core.rotation.x = t * 0.2;
      const p = 1 + 0.04 * Math.sin(t * 3);
      core.scale.setScalar(p);
      band.rotation.z = t * 0.6;
      g.rotation.y = Math.sin(t * 0.25) * 0.28 - 0.15;
    };
  }

  /* 1 · Models that run: accelerator package on a solder-masked circuit board with copper traces and surface-mount parts */
  function b1(g, acc, env) {
    const mask = new T.MeshPhysicalMaterial({
      color: 0x0d1a3a,
      metalness: 0.05,
      roughness: 0.45,
      clearcoat: 0.5,
      clearcoatRoughness: 0.35,
      envMap: env,
      envMapIntensity: 0.5,
    });
    const pcb = new T.Mesh(rbox(4.4, 3.2, 0.1, 0.03), mask);
    pcb.rotation.x = Math.PI / 2;
    pcb.position.y = -0.1;
    g.add(pcb);
    const cu = metal(0xd9a85a, env, 0.28, 1),
      pulses = [],
      W = 0.022;
    for (let k = 0; k < 16; k++) {
      const s = k < 4 ? 0 : k < 8 ? 1 : k < 12 ? 2 : 3,
        off = ((k % 4) - 1.5) * 0.26,
        pts = [];
      const o = [
          [0, -1],
          [0, 1],
          [-1, 0],
          [1, 0],
        ][s],
        bx = s < 2 ? off : o[0] * 0.82,
        bz = s < 2 ? o[1] * 0.82 : off,
        ex = s < 2 ? off * 1.6 : o[0] * 2.05,
        ez = s < 2 ? o[1] * 1.45 : off * 1.6,
        mx = s < 2 ? off : o[0] * 1.35,
        mz = s < 2 ? o[1] * 1.1 : off;
      pts.push(
        new T.Vector3(bx, 0, bz),
        new T.Vector3(mx, 0, mz),
        new T.Vector3(ex, 0, ez),
      );
      for (let j = 0; j < 2; j++) {
        const a = pts[j],
          b = pts[j + 1];
        if (a.distanceTo(b) < 0.01) continue;
        const m = new T.Mesh(
          new T.BoxGeometry(
            Math.abs(b.x - a.x) + W,
            0.012,
            Math.abs(b.z - a.z) + W,
          ),
          cu,
        );
        m.position.set((a.x + b.x) / 2, -0.045, (a.z + b.z) / 2);
        g.add(m);
      }
      const pad = new T.Mesh(
        new T.CylinderGeometry(0.05, 0.05, 0.016, 16),
        metal(0xf0d48c, env, 0.2),
      );
      pad.position.set(ex, -0.04, ez);
      g.add(pad);
      const pl = new T.Mesh(
        new T.SphereGeometry(0.032, 12, 8),
        new T.MeshBasicMaterial({
          color: acc.clone().lerp(new T.Color(1, 1, 1), 0.6),
        }),
      );
      g.add(pl);
      pulses.push({
        m: pl,
        p: pts,
        o: rn(),
        sp: 0.25 + rn() * 0.2,
        d: [pts[0].distanceTo(pts[1]), pts[1].distanceTo(pts[2])],
      });
    }
    const sub = new T.Mesh(
      rbox(1.75, 1.75, 0.06, 0.02),
      new T.MeshPhysicalMaterial({
        color: 0x1a2036,
        metalness: 0.2,
        roughness: 0.4,
        clearcoat: 0.6,
        envMap: env,
      }),
    );
    sub.rotation.x = Math.PI / 2;
    sub.position.y = -0.0;
    g.add(sub);
    const tex = document.createElement("canvas");
    tex.width = tex.height = 512;
    const x = tex.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, 512, 512);
    x.strokeStyle = "#000";
    x.globalAlpha = 0.55;
    x.lineWidth = 3;
    x.strokeRect(40, 40, 432, 432);
    x.lineWidth = 1.5;
    for (let i = 1; i < 4; i++) {
      const q = 60 + i * 14;
      x.strokeRect(q, q, 512 - 2 * q, 512 - 2 * q);
    }
    x.fillStyle = "#000";
    x.font = "bold 34px sans-serif";
    x.fillText("SYNAPTIQ", 148, 262);
    x.font = "20px sans-serif";
    x.fillText("NPU-X1  7nm", 172, 296);
    const bm = new T.CanvasTexture(tex),
      sp = new T.Mesh(
        rbox(1.25, 1.25, 0.12, 0.03),
        [0, 1, 2, 3, 4, 5].map(
          (i) =>
            new T.MeshPhysicalMaterial({
              color: 0xc4cddd,
              metalness: 1,
              roughness: 0.34,
              roughnessMap: brushed(),
              bumpMap: i === 4 ? bm : null,
              bumpScale: i === 4 ? -1.5 : 0,
              envMap: env,
              envMapIntensity: 1.1,
              clearcoat: 0.3,
            }),
        ),
      );
    sp.rotation.x = Math.PI / 2;
    sp.position.y = 0.1;
    g.add(sp);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2,
        r = 1.12 + rn() * 0.28,
        w = 0.1 + rn() * 0.1,
        c = new T.Mesh(
          rbox(w, 0.07, 0.08, 0.012),
          i % 3
            ? metal(0xb9c1d3, env, 0.35, 0.9)
            : new T.MeshPhysicalMaterial({
                color: i % 2 ? 0x2a2f4a : 0x5a4a2a,
                roughness: 0.5,
                metalness: 0.1,
                envMap: env,
              }),
        );
      c.position.set(Math.cos(a) * r * 1.35, 0.0, Math.sin(a) * r);
      c.rotation.y = rn() < 0.5 ? 0 : Math.PI / 2;
      g.add(c);
    }
    g.rotation.x = 0.62;
    return (t) => {
      pulses.forEach((q) => {
        const u = (t * q.sp + q.o) % 1,
          L = q.d[0] + q.d[1],
          dd = u * L,
          s = dd < q.d[0] ? 0 : 1,
          f = s ? (dd - q.d[0]) / q.d[1] : dd / q.d[0];
        q.m.position.lerpVectors(q.p[s], q.p[s + 1], f);
        q.m.position.y = -0.02;
      });
      g.rotation.y = -0.6 + Math.sin(t * 0.3) * 0.3;
    };
  }

  /* 2 · Always learning: a polished chrome knot (the loop) with agents circulating along it */
  function b2(g, acc, env) {
    const R = 0.78,
      kn = new T.Mesh(
        new T.TorusKnotGeometry(R, 0.2, 260, 36, 2, 3),
        metal(0xe4eaf6, env, 0.1, 1, 1),
      );
    g.add(kn);
    const P = (u) => {
      const q = (3 / 2) * u,
        c = Math.cos(q);
      return new T.Vector3(
        R * (2 + c) * 0.5 * Math.cos(u),
        R * (2 + c) * 0.5 * Math.sin(u),
        R * Math.sin(q) * 0.5,
      );
    };
    const bead = [],
      bm = new T.MeshStandardMaterial({
        color: 0x222222,
        emissive: acc.clone().lerp(new T.Color(1, 1, 1), 0.5),
        emissiveIntensity: 1.6,
        roughness: 0.3,
      });
    for (let i = 0; i < 7; i++) {
      const m = new T.Mesh(new T.SphereGeometry(0.07, 24, 16), bm);
      g.add(m);
      bead.push({ m, o: i / 7 });
    }
    const rm = metal(0xb8c4dc, env, 0.2, 1, 0.6),
      ring = new T.Mesh(new T.TorusGeometry(1.5, 0.016, 16, 160), rm);
    ring.rotation.x = 1.2;
    g.add(ring);
    const ring2 = new T.Mesh(new T.TorusGeometry(1.23, 0.016, 16, 160), rm);
    ring2.rotation.set(0.5, 0.6, 0);
    g.add(ring2);
    return (t) => {
      kn.rotation.set(t * 0.18, t * 0.25, 0);
      bead.forEach((b) => {
        const u = ((t * 0.12 + b.o) % 1) * Math.PI * 4,
          p = P(u).applyEuler(kn.rotation);
        b.m.position.copy(p);
      });
      ring.rotation.z = t * 0.3;
      ring2.rotation.z = -t * 0.4;
    };
  }

  const B = [b0, b1, b2],
    insts = [];
  function make(card, idx) {
    const cv = document.createElement("canvas");
    cv.className = "ss-gl";
    cv.setAttribute("aria-hidden", "true");
    card.insertBefore(cv, card.firstChild);
    let r;
    try {
      r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
    } catch (e) {
      cv.remove();
      return;
    }
    r.setPixelRatio(
      Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 2),
    );
    r.outputEncoding = T.sRGBEncoding;
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    const cs = getComputedStyle(card),
      acc = colr(cs.getPropertyValue("--l")),
      sc = new T.Scene(),
      cam = new T.PerspectiveCamera(34, 1, 0.1, 60),
      env = envMap(r, acc),
      g = new T.Group();
    sc.add(g);
    cam.position.set(0, 0, 10.5);
    sc.environment = env;
    sc.add(new T.HemisphereLight(0xdfe8ff, 0x101428, 0.35));
    const dl = new T.DirectionalLight(0xffffff, 1.25);
    dl.position.set(2.5, 6, 5);
    dl.castShadow = true;
    dl.shadow.mapSize.set(1024, 1024);
    dl.shadow.bias = -0.0006;
    dl.shadow.normalBias = 0.02;
    Object.assign(dl.shadow.camera, {
      left: -4,
      right: 4,
      top: 4,
      bottom: -4,
      near: 1,
      far: 20,
    });
    sc.add(dl);
    const rim = new T.PointLight(acc, 1.1, 14);
    rim.position.set(-3.5, -1, 2.5);
    sc.add(rim);
    const upd = B[idx](g, acc, env);
    g.traverse((o) => {
      if (o.isMesh && !o.material.isMeshBasicMaterial) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    /* grounding: a real shadow catcher plus a soft ambient-occlusion pool under the object */
    const fy = -1.5,
      fl = new T.Mesh(
        new T.PlaneGeometry(14, 14),
        new T.ShadowMaterial({ opacity: 0.38 }),
      );
    fl.rotation.x = -Math.PI / 2;
    fl.position.y = fy;
    fl.receiveShadow = true;
    sc.add(fl);
    const ao = new T.Mesh(
      new T.PlaneGeometry(5.5, 3.2),
      new T.MeshBasicMaterial({
        map: blob(),
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      }),
    );
    ao.rotation.x = -Math.PI / 2;
    ao.position.y = fy + 0.01;
    sc.add(ao);
    const st = { vis: true, w: 0, h: 0 };
    function size() {
      st.w = card.clientWidth;
      st.h = card.clientHeight;
      if (!st.w) return;
      r.setSize(st.w, st.h, false);
      cam.aspect = st.w / st.h;
      cam.setViewOffset(st.w, st.h, 0, st.h * 0.145, st.w, st.h);
      cam.updateProjectionMatrix();
      g.scale.setScalar(Math.min(1.12, st.w / 330) * [1, 0.7, 1][idx]);
    }
    size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(card);
    if (window.IntersectionObserver)
      new IntersectionObserver((e) => {
        st.vis = e[0].isIntersecting;
      }).observe(card);
    insts.push({
      st,
      draw(t) {
        if (!st.w) return;
        upd(t);
        r.render(sc, cam);
      },
    });
  }
  cards.slice(0, 3).forEach(make);
  const t0 = performance.now();
  (function loop() {
    const t = RM ? 3 : (performance.now() - t0) / 1000;
    insts.forEach((i) => {
      if (i.st.vis) i.draw(t);
    });
    if (!RM) requestAnimationFrame(loop);
  })();
})();
