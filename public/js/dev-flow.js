(function () {
  var flow = document.querySelector(".dv-flow");
  if (!flow || !window.THREE) return;
  var old = [].slice.call(flow.querySelectorAll(".dv-s")),
    N = old.length,
    names = ["connect", "train", "approve", "deploy", "monitor"];
  var cmds = [
    "syn connect snowflake --source prod_wh",
    'model = syn.train(data, target="default_risk")',
    "syn approve model@v12 --reviewers risk-team",
    "syn deploy model@v12 --canary 10%",
    "syn monitor --alert drift>0.2 --retrain",
  ];
  var data = old.map(function (s) {
    return {
      ic: s.querySelector(".dv-sn").innerHTML,
      t: s.querySelector("b").textContent,
      d: s.querySelector("p").textContent,
    };
  });
  var reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var track = document.createElement("div");
  track.className = "dvx";
  flow.parentNode.insertBefore(track, flow);
  var st = document.createElement("div");
  st.className = "dvx-st";
  track.appendChild(st);
  st.appendChild(flow);
  flow.className = "dvx-card";
  flow.innerHTML =
    '<div class="dvx-cv"><canvas></canvas><div class="dvx-top"><b>From notebook to production</b><span>One governed path, five steps</span></div>' +
    data
      .map(function (x, i) {
        return (
          '<div class="dvx-dd" data-i="' +
          i +
          '"><em>0' +
          (i + 1) +
          " / 05</em><h4>" +
          x.t +
          "</h4><p>" +
          x.d +
          "</p></div>"
        );
      })
      .join("") +
    '<div class="dvx-term"><i></i><i></i><i></i><code></code></div><div class="dvx-bar"><span></span></div></div><ol class="dvx-list">' +
    data
      .map(function (x, i) {
        return (
          '<li class="dvx-i"><button type="button"><span class="dvx-ic">' +
          x.ic +
          '</span><span class="dvx-tt"><em>0' +
          (i + 1) +
          "</em><b>" +
          x.t +
          "</b></span></button></li>"
        );
      })
      .join("") +
    "</ol>";
  var steps = [].slice.call(flow.querySelectorAll(".dvx-i")),
    box = flow.querySelector(".dvx-cv"),
    cv = box.querySelector("canvas"),
    term = box.querySelector("code"),
    bar = box.querySelector(".dvx-bar span");
  var r;
  try {
    r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  } catch (e) {
    box.style.display = "none";
    track.style.height = "auto";
    st.style.position = "static";
    return;
  }
  r.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.5 : 2));
  r.outputEncoding = THREE.sRGBEncoding;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.15;
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
  var sc = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(32, 2, 0.1, 50);
  cam.position.set(0, 2.4, 9.5);
  function envMap() {
    var e = new THREE.Scene(),
      sky = new THREE.Mesh(
        new THREE.SphereGeometry(20, 32, 16),
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          vertexShader:
            "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader:
            "varying vec3 p;void main(){float h=normalize(p).y;vec3 top=vec3(.10,.11,.30),mid=vec3(.05,.05,.14),bot=vec3(.02,.02,.06);gl_FragColor=vec4(h>0.?mix(mid,top,h):mix(mid,bot,-h),1.);}",
        }),
      );
    e.add(sky);
    function sb(w, h, c, x, y, z, i) {
      var m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(c).multiplyScalar(i),
          side: THREE.DoubleSide,
        }),
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      e.add(m);
    }
    sb(12, 5, 0xffffff, 0, 9, 4, 3.2);
    sb(4, 10, 0xdfe8ff, -10, 3, 4, 2.2);
    sb(4, 10, 0x9fb4ff, 10, 2, -2, 1.6);
    sb(14, 3, 0x35e0ff, 0, 1, -12, 1.8);
    sb(8, 3, 0x8b6bff, -6, -2, -9, 1.6);
    var g = new THREE.PMREMGenerator(r),
      rt = g.fromScene(e, 0.03);
    g.dispose();
    return rt.texture;
  }
  sc.environment = envMap();
  var key = new THREE.DirectionalLight(0xffffff, 1.3);
  key.position.set(4, 8, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, {
    left: -4,
    right: 4,
    top: 4,
    bottom: -4,
    near: 1,
    far: 25,
  });
  sc.add(key);
  var rim = new THREE.DirectionalLight(0x6fd8ff, 0.9);
  rim.position.set(-6, 3, -5);
  sc.add(rim);
  var gc = document.createElement("canvas");
  gc.width = gc.height = 256;
  var gx = gc.getContext("2d"),
    gr = gx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "#fff");
  gr.addColorStop(0.55, "#aaa");
  gr.addColorStop(1, "#000");
  gx.fillStyle = gr;
  gx.fillRect(0, 0, 256, 256);
  var floor = new THREE.Mesh(
    new THREE.CircleGeometry(6, 64),
    new THREE.MeshStandardMaterial({
      color: 0x0f2a33,
      metalness: 0.75,
      roughness: 0.22,
      transparent: true,
      alphaMap: new THREE.CanvasTexture(gc),
      envMapIntensity: 0.9,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.12;
  floor.receiveShadow = true;
  sc.add(floor);
  /* Five procedural hardware scenes (PBR): connect = data sources into a CPU, train = GPU accelerator card, approve = security chip + padlock, deploy = server racks with a canary rollout, monitor = live drift dashboard */
  var T = THREE;
  function mat(c, m, r, o) {
    return new T.MeshStandardMaterial(
      Object.assign({ color: c, metalness: m, roughness: r }, o || {}),
    );
  }
  function led(c, i) {
    return new T.MeshStandardMaterial({
      color: 0x07070d,
      emissive: new T.Color(c),
      emissiveIntensity: i == null ? 2.2 : i,
      roughness: 0.45,
      metalness: 0,
    });
  }
  function ez(x) {
    x = Math.min(1, Math.max(0, x));
    return x * x * (3 - 2 * x);
  }
  function pcbTex() {
    var c = document.createElement("canvas");
    c.width = c.height = 512;
    var x = c.getContext("2d");
    x.fillStyle = "#14112e";
    x.fillRect(0, 0, 512, 512);
    x.lineWidth = 2;
    var s = 7;
    function rnd() {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    }
    for (var i = 0; i < 60; i++) {
      var px = Math.floor(rnd() * 32) * 16,
        py = Math.floor(rnd() * 32) * 16,
        dx = (rnd() < 0.5 ? 1 : -1) * 16 * (2 + Math.floor(rnd() * 5)),
        dy = (rnd() < 0.5 ? 1 : -1) * 16 * (1 + Math.floor(rnd() * 4));
      x.strokeStyle = "rgba(205,150,90,.5)";
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px + dx, py);
      x.lineTo(px + dx, py + dy);
      x.stroke();
      x.fillStyle = "rgba(225,175,100,.75)";
      x.fillRect(px - 3, py - 3, 6, 6);
      x.fillRect(px + dx - 3, py + dy - 3, 6, 6);
    }
    var t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(2, 1.5);
    t.encoding = T.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  }
  var MT = {
    steel: mat(0xc3c8d4, 0.95, 0.3),
    alu: mat(0x8e94a6, 0.9, 0.38),
    dark: mat(0x10111d, 0.55, 0.38),
    black: mat(0x07070c, 0.2, 0.55),
    gold: mat(0xe0b44a, 1, 0.28),
    copper: mat(0xb87333, 1, 0.3),
    sub: mat(0x16162b, 0.4, 0.55),
    pcb: mat(0xffffff, 0.35, 0.55, { map: pcbTex() }),
  };
  function add(g, geo, m, x, y, z) {
    var o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    return o;
  }
  function B(g, w, h, d, m, x, y, z) {
    return add(g, new T.BoxGeometry(w, h, d), m, x, y, z);
  }
  function C(g, rt, rb, h, m, x, y, z, s) {
    return add(g, new T.CylinderGeometry(rt, rb, h, s || 32), m, x, y, z);
  }
  function board(g, w, d) {
    B(g, w, 0.12, d, MT.pcb, 0, -1.45, 0);
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].forEach(function (s) {
      C(
        g,
        0.09,
        0.09,
        0.13,
        MT.steel,
        s[0] * (w / 2 - 0.22),
        -1.45,
        s[1] * (d / 2 - 0.22),
        16,
      );
    });
  }
  function cable(g, pts, col) {
    var cv = new T.CatmullRomCurve3(
      pts.map(function (p) {
        return new T.Vector3(p[0], p[1], p[2]);
      }),
    );
    add(
      g,
      new T.TubeGeometry(cv, 40, 0.035, 8),
      mat(0x0a0a14, 0.3, 0.5, {
        emissive: new T.Color(col),
        emissiveIntensity: 0.9,
      }),
      0,
      0,
      0,
    );
    return cv;
  }
  function pulse(g, col) {
    var m = add(g, new T.SphereGeometry(0.07, 12, 12), led(col, 4), 0, 0, 0);
    m.castShadow = false;
    return m;
  }

  function sConnect() {
    var g = new T.Group();
    board(g, 4.6, 3.2);
    var edge = led(0x35e0ff, 2);
    B(g, 1.7, 0.012, 0.03, edge, 0, -1.385, 0.84);
    B(g, 1.7, 0.012, 0.03, edge, 0, -1.385, -0.84);
    B(g, 0.03, 0.012, 1.7, edge, 0.84, -1.385, 0);
    B(g, 0.03, 0.012, 1.7, edge, -0.84, -1.385, 0);
    B(g, 1.6, 0.07, 1.6, MT.sub, 0, -1.35, 0);
    B(g, 1.2, 0.16, 1.2, MT.steel, 0, -1.23, 0);
    B(g, 1.0, 0.02, 1.0, mat(0x1b1c32, 0.8, 0.25), 0, -1.14, 0);
    var dieM = led(0x8b6bff, 1.6);
    B(g, 0.5, 0.015, 0.5, dieM, 0, -1.125, 0);
    [-0.28, 0.28].forEach(function (o) {
      B(g, 0.62, 0.02, 0.03, MT.alu, 0, -1.12, o);
      B(g, 0.03, 0.02, 0.62, MT.alu, o, -1.12, 0);
    });
    for (var i = 0; i < 7; i++) {
      B(g, 0.05, 0.012, 0.08, MT.gold, -0.6 + i * 0.2, -1.31, 0.78);
      B(g, 0.05, 0.012, 0.08, MT.gold, -0.6 + i * 0.2, -1.31, -0.78);
    }
    for (var k = 0; k < 3; k++) {
      var y = -1.29 + k * 0.26;
      C(g, 0.5, 0.5, 0.2, mat(0x15162a, 0.7, 0.35), -1.75, y, -0.3);
      C(g, 0.505, 0.505, 0.035, led(0x35e0ff, 2), -1.75, y, -0.3);
    }
    C(g, 0.38, 0.38, 0.02, MT.steel, -1.75, -1.29 + 0.52 + 0.11, -0.3);
    B(g, 1.3, 0.14, 0.5, mat(0x1d1e36, 0.6, 0.35), 0, -1.32, 1.2);
    B(g, 1.1, 0.012, 0.3, MT.steel, 0, -1.245, 1.15);
    var sw = [];
    for (var p = 0; p < 5; p++) {
      B(g, 0.14, 0.09, 0.02, MT.black, -0.45 + p * 0.225, -1.32, 1.455);
      var m = led(0x35e0ff, 0.3);
      sw.push(m);
      B(g, 0.05, 0.02, 0.02, m, -0.45 + p * 0.225, -1.25, 1.455);
    }
    var l0 = new T.Group();
    l0.position.set(1.7, 0, -0.55);
    l0.rotation.y = -0.55;
    g.add(l0);
    B(l0, 1.0, 0.05, 0.7, MT.alu, 0, -1.355, 0);
    B(l0, 0.82, 0.01, 0.4, MT.black, 0, -1.328, 0.05);
    var lp = new T.Group();
    lp.position.set(0, -1.33, -0.3);
    lp.rotation.x = -0.28;
    l0.add(lp);
    B(lp, 1.0, 0.65, 0.04, MT.alu, 0, 0.33, 0);
    B(lp, 0.88, 0.53, 0.01, led(0x6a5cff, 0.7), 0, 0.33, 0.025);
    for (var j = 0; j < 5; j++)
      B(
        lp,
        0.45 - j * 0.05,
        0.02,
        0.005,
        led(0x9fe8ff, 1.2),
        -0.15,
        0.48 - j * 0.1,
        0.032,
      );
    var cvs = [
      cable(
        g,
        [
          [-1.4, -1.33, -0.3],
          [-1.15, -1.2, -0.2],
          [-1.0, -1.28, -0.05],
          [-0.8, -1.3, 0],
        ],
        0x35e0ff,
      ),
      cable(
        g,
        [
          [0, -1.33, 0.95],
          [0.1, -1.2, 0.88],
          [0.05, -1.28, 0.82],
          [0, -1.3, 0.8],
        ],
        0x8b6bff,
      ),
      cable(
        g,
        [
          [1.35, -1.33, -0.4],
          [1.15, -1.2, -0.3],
          [1.0, -1.28, -0.1],
          [0.82, -1.3, 0],
        ],
        0xffffff,
      ),
    ];
    var ps = [];
    cvs.forEach(function (c, i) {
      [0, 0.5].forEach(function (o) {
        ps.push({
          m: pulse(g, [0x35e0ff, 0x8b6bff, 0xffffff][i]),
          c: c,
          o: o + i * 0.17,
        });
      });
    });
    return {
      g: g,
      tick: function (t) {
        ps.forEach(function (q) {
          q.m.position.copy(q.c.getPoint((t * 0.45 + q.o) % 1));
        });
        dieM.emissiveIntensity = 1.3 + 1.1 * Math.max(0, Math.sin(t * 3.2));
        var n = Math.floor(t * 6) % 5;
        sw.forEach(function (m, i) {
          m.emissiveIntensity = i === n ? 3 : 0.3;
        });
      },
    };
  }

  function sTrain() {
    var g = new T.Group();
    board(g, 4.6, 3.2);
    B(g, 1.9, 0.012, 1.9, led(0x8b6bff, 1.3), 0, -1.385, 0);
    B(g, 1.8, 0.06, 1.8, MT.sub, 0, -1.36, 0);
    B(g, 1.5, 0.1, 1.5, MT.alu, 0, -1.18, 0);
    for (var i = 0; i < 12; i++)
      B(g, 0.045, 0.62, 1.5, MT.alu, -0.7 + i * 0.127, -0.82, 0);
    [-0.4, 0, 0.4].forEach(function (z) {
      var p = C(g, 0.05, 0.05, 1.95, MT.copper, 0, -0.95, z, 20);
      p.rotation.z = Math.PI / 2;
    });
    var ring = add(
      g,
      new T.TorusGeometry(0.74, 0.05, 12, 48),
      MT.dark,
      0,
      -0.49,
      0,
    );
    ring.rotation.x = Math.PI / 2;
    var fan = new T.Group();
    fan.position.set(0, -0.47, 0);
    g.add(fan);
    C(fan, 0.2, 0.2, 0.07, MT.steel, 0, 0, 0);
    for (var k = 0; k < 9; k++) {
      var bl = new T.Group();
      bl.rotation.y = (k * Math.PI * 2) / 9;
      fan.add(bl);
      var b = B(bl, 0.5, 0.015, 0.2, mat(0x1d1d33, 0.3, 0.5), 0.42, 0, 0);
      b.rotation.x = 0.45;
    }
    [
      [-1.65, -0.9],
      [-1.65, 0],
      [-1.65, 0.9],
      [1.65, -0.9],
      [1.65, 0],
      [1.65, 0.9],
    ].forEach(function (p) {
      B(g, 0.5, 0.07, 0.4, mat(0x0a0a12, 0.2, 0.5), p[0], -1.355, p[1]);
      B(g, 0.3, 0.012, 0.05, MT.steel, p[0], -1.318, p[1]);
    });
    for (var c = 0; c < 9; c++)
      C(g, 0.07, 0.07, 0.14, MT.steel, -1.8 + c * 0.45, -1.32, -1.3, 16);
    B(g, 0.9, 0.3, 0.42, MT.dark, 1.0, -1.24, -1.28);
    B(g, 2.4, 0.014, 0.12, MT.gold, -0.3, -1.384, 1.46);
    var seg = [];
    for (var s = 0; s < 8; s++) {
      var m = led(0x35e0ff, 0.2);
      seg.push(m);
      B(g, 0.2, 0.02, 0.07, m, -0.9 + s * 0.26, -1.38, 1.2);
    }
    return {
      g: g,
      tick: function (t) {
        fan.rotation.y = t * 12;
        var n = Math.floor((t * 2) % 9);
        seg.forEach(function (m, i) {
          m.emissiveIntensity = i < n ? 2.4 : 0.15;
        });
      },
    };
  }

  function sApprove() {
    var g = new T.Group();
    board(g, 4.4, 3);
    B(g, 1.6, 0.07, 1.6, MT.sub, -0.8, -1.35, 0);
    B(g, 1.25, 0.14, 1.25, mat(0x0a0b14, 0.35, 0.22), -0.8, -1.25, 0);
    B(g, 0.7, 0.02, 0.7, MT.gold, -0.8, -1.17, 0);
    [-0.22, 0.22].forEach(function (o) {
      B(g, 0.72, 0.022, 0.025, MT.black, -0.8, -1.168, o);
      B(g, 0.025, 0.022, 0.72, MT.black, -0.8 + o, -1.168, 0);
    });
    var scan = B(g, 1.45, 0.02, 0.05, led(0x39ff9a, 3.5), -0.8, -1.1, 0);
    scan.castShadow = false;
    var cur = new T.Mesh(
      new T.PlaneGeometry(1.45, 0.55),
      new T.MeshBasicMaterial({
        color: 0x39ff9a,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        side: T.DoubleSide,
        blending: T.AdditiveBlending,
      }),
    );
    cur.position.set(-0.8, -0.82, 0);
    g.add(cur);
    B(g, 0.95, 0.72, 0.42, mat(0xd0a850, 1, 0.3), 1.45, -1.03, -0.15);
    B(g, 0.8, 0.58, 0.02, mat(0xe6c36b, 1, 0.22), 1.45, -1.03, 0.07);
    B(g, 0.09, 0.2, 0.03, MT.black, 1.45, -1.08, 0.09);
    var pv = new T.Group();
    pv.position.set(1.75, -0.67, -0.15);
    g.add(pv);
    var sh = new T.Group();
    sh.position.x = -0.3;
    pv.add(sh);
    add(
      sh,
      new T.TorusGeometry(0.3, 0.075, 12, 36, Math.PI),
      MT.steel,
      0,
      0,
      0,
    );
    C(sh, 0.075, 0.075, 0.2, MT.steel, -0.3, -0.1, 0, 16);
    C(sh, 0.075, 0.075, 0.55, MT.steel, 0.3, -0.275, 0, 16);
    var sl = led(0xffb020, 3),
      dot = add(g, new T.SphereGeometry(0.06, 16, 16), sl, 1.45, -0.84, 0.09);
    dot.castShadow = false;
    var rv = [-1.5, -0.8, -0.1].map(function (x) {
      B(g, 0.5, 0.07, 0.5, MT.sub, x, -1.355, 1.0);
      var m = led(0xffb020, 1.5);
      B(g, 0.28, 0.012, 0.28, m, x, -1.31, 1.0);
      return m;
    });
    return {
      g: g,
      tick: function (t, lc) {
        /* scroll-driven: scan 0-.42, reviewers go green as it passes, lock opens .5-.75, then holds open until the next step */
        var sp = ez(lc / 0.42);
        scan.visible = cur.visible = lc > 0.01 && lc < 0.45;
        scan.position.z = cur.position.z = -0.62 + 1.24 * sp;
        rv.forEach(function (m, k) {
          var on = lc > 0.1 + k * 0.11;
          m.emissive.set(on ? 0x39ff9a : 0xffb020);
          m.emissiveIntensity = on ? 2.6 : 1.2 + 0.8 * Math.sin(t * 8 + k);
        });
        var lift = ez((lc - 0.5) / 0.1),
          sw = ez((lc - 0.58) / 0.17);
        pv.position.y = -0.67 + 0.28 * lift;
        pv.rotation.y = 1.2 * sw;
        var ok = lc > 0.48;
        sl.emissive.set(ok ? 0x39ff9a : 0xffb020);
        sl.emissiveIntensity = ok ? 4 : 2 + 1.5 * Math.sin(t * 9);
      },
    };
  }

  function rack(g, x, n, leds) {
    var h = n * 0.22 + 0.16,
      y0 = -1.39;
    B(g, 1.15, 0.06, 0.95, MT.dark, x, y0 + 0.03, 0);
    B(g, 1.15, 0.05, 0.95, MT.dark, x, y0 + h - 0.025, 0);
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].forEach(function (s) {
      B(g, 0.06, h, 0.06, MT.alu, x + s[0] * 0.54, y0 + h / 2, s[1] * 0.44);
    });
    for (var k = 0; k < n; k++) {
      var y = y0 + 0.17 + k * 0.22;
      B(g, 1.0, 0.18, 0.84, mat(0x1b1c2c, 0.65, 0.32), x, y, 0);
      B(g, 0.34, 0.1, 0.02, MT.black, x - 0.15, y, 0.43);
      B(g, 0.14, 0.09, 0.02, MT.steel, x + 0.2, y, 0.43);
      B(g, 0.14, 0.09, 0.02, MT.steel, x + 0.38, y, 0.43);
      var m = led(0x35e0ff, 0.3);
      B(g, 0.07, 0.05, 0.02, m, x - 0.4, y, 0.43);
      leds.push(m);
    }
    return y0 + h;
  }
  function sDeploy() {
    var g = new T.Group();
    board(g, 4.9, 2.6);
    var leds = [],
      tops = [
        rack(g, -1.5, 5, leds),
        rack(g, 0, 6, leds),
        rack(g, 1.5, 7, leds),
      ];
    var xs = [-1.5, 0, 1.5],
      jk = mat(0x5a46d6, 0.1, 0.5, {
        emissive: new T.Color(0x2a1f7a),
        emissiveIntensity: 0.35,
      }),
      cvs = [0, 1].map(function (i) {
        var z = i ? 0.2 : -0.2,
          hy = Math.max(tops[i], tops[i + 1]) + 0.5,
          r = 0.2,
          P = [
            [xs[i], tops[i] + 0.1, z],
            [xs[i], hy, z],
            [xs[i + 1], hy, z],
            [xs[i + 1], tops[i + 1] + 0.1, z],
          ].map(function (q) {
            return new T.Vector3(q[0], q[1], q[2]);
          }),
          path = new T.CurvePath(),
          cur = P[0].clone();
        for (var k = 1; k < P.length - 1; k++) {
          var d1 = P[k]
              .clone()
              .sub(P[k - 1])
              .normalize(),
            d2 = P[k + 1].clone().sub(P[k]).normalize(),
            a1 = P[k].clone().addScaledVector(d1, -r),
            a2 = P[k].clone().addScaledVector(d2, r);
          path.add(new T.LineCurve3(cur, a1));
          path.add(new T.QuadraticBezierCurve3(a1, P[k].clone(), a2));
          cur = a2;
        }
        path.add(new T.LineCurve3(cur, P[P.length - 1]));
        add(g, new T.TubeGeometry(path, 160, 0.04, 12), jk, 0, 0, 0);
        [
          [xs[i], tops[i], z],
          [xs[i + 1], tops[i + 1], z],
        ].forEach(function (e) {
          B(g, 0.16, 0.06, 0.16, MT.dark, e[0], e[1] + 0.03, e[2]);
          B(g, 0.1, 0.1, 0.1, MT.steel, e[0], e[1] + 0.11, e[2]);
        });
        return path;
      });
    var ps = cvs.map(function () {
      var m = new T.Mesh(
        new T.BoxGeometry(0.2, 0.06, 0.06),
        led(0x9be7ff, 3.2),
      );
      g.add(m);
      return m;
    });
    return {
      g: g,
      tick: function (t) {
        var p = (t % 8) / 8,
          L =
            p < 0.1
              ? 0
              : p < 0.3
                ? 2
                : p < 0.85
                  ? 2 + ((p - 0.3) / 0.55) * 16
                  : 18;
        if (p > 0.95) L = 18;
        L = Math.floor(L);
        leds.forEach(function (m, i) {
          if (i < L) {
            m.emissive.set(0x30ff9a);
            m.emissiveIntensity = 2.4;
          } else if (i === L && L < 18) {
            m.emissive.set(0xffb020);
            m.emissiveIntensity = 1.5 + 1.5 * Math.sin(t * 10);
          } else {
            m.emissive.set(0x35e0ff);
            m.emissiveIntensity = 0.3;
          }
        });
        ps.forEach(function (q, i) {
          var u = (t * 0.35 + i * 0.5) % 1;
          q.position.copy(cvs[i].getPointAt(u));
          q.quaternion.setFromUnitVectors(
            new T.Vector3(1, 0, 0),
            cvs[i].getTangentAt(u),
          );
        });
      },
    };
  }

  function sMonitor() {
    var g = new T.Group();
    board(g, 4.4, 2.8);
    var cv = document.createElement("canvas");
    cv.width = 640;
    cv.height = 360;
    var x = cv.getContext("2d"),
      tex = new T.CanvasTexture(cv);
    tex.encoding = T.sRGBEncoding;
    function val(tau) {
      var ph = ((tau % 12) + 12) % 12;
      return (
        0.09 +
        0.045 * Math.sin(tau * 0.9) +
        0.03 * Math.sin(tau * 2.3 + 1) +
        0.22 * Math.exp(-Math.pow(ph - 9, 2) / 1.1)
      );
    }
    function yy(v) {
      return 280 - (v / 0.4) * 220;
    }
    function draw(t) {
      x.fillStyle = "#070916";
      x.fillRect(0, 0, 640, 360);
      x.strokeStyle = "rgba(120,130,255,.14)";
      x.lineWidth = 1;
      for (var i = 0; i <= 10; i++) {
        x.beginPath();
        x.moveTo(20 + i * 60, 60);
        x.lineTo(20 + i * 60, 280);
        x.stroke();
      }
      for (var j = 0; j <= 4; j++) {
        x.beginPath();
        x.moveTo(20, 60 + j * 55);
        x.lineTo(620, 60 + j * 55);
        x.stroke();
      }
      x.fillStyle = "#9fb0ff";
      x.font = "bold 18px monospace";
      x.fillText("synaptiq / credit-risk@v12", 20, 32);
      x.fillStyle = "#6f78b8";
      x.font = "14px monospace";
      x.fillText("feature drift (PSI)", 20, 52);
      x.strokeStyle = "#ff5d7a";
      x.setLineDash([8, 6]);
      x.lineWidth = 1.5;
      x.beginPath();
      x.moveTo(20, yy(0.2));
      x.lineTo(620, yy(0.2));
      x.stroke();
      x.setLineDash([]);
      x.fillStyle = "#ff5d7a";
      x.fillText("0.2", 590, yy(0.2) - 6);
      var v = 0;
      x.strokeStyle = "#35e0ff";
      x.lineWidth = 3;
      x.beginPath();
      for (var s = 0; s <= 80; s++) {
        var tau = t * 3 - (80 - s) * 0.12;
        v = val(tau);
        var px = 20 + s * 7.5,
          py = yy(v);
        if (s) x.lineTo(px, py);
        else x.moveTo(px, py);
      }
      x.stroke();
      var bad = v > 0.2;
      x.fillStyle = bad ? "#ff5d7a" : "#39ff9a";
      x.fillRect(20, 300, 600, 40);
      x.fillStyle = "#07070f";
      x.font = "bold 18px monospace";
      x.fillText(
        bad
          ? "DRIFT > 0.2  -  RETRAIN QUEUED"
          : "HEALTHY  -  p99 12ms  -  0 alerts",
        34,
        326,
      );
      tex.needsUpdate = true;
    }
    draw(0);
    B(g, 1.0, 0.05, 0.7, MT.alu, 0, -1.355, -0.2);
    B(g, 0.22, 0.78, 0.12, MT.alu, 0, -0.94, -0.2);
    B(g, 2.8, 1.7, 0.1, mat(0x0b0b14, 0.5, 0.4), 0, 0.3, -0.2);
    var sc2 = new T.Mesh(
      new T.PlaneGeometry(2.6, 1.46),
      new T.MeshBasicMaterial({ map: tex, toneMapped: false }),
    );
    sc2.position.set(0, 0.3, -0.145);
    g.add(sc2);
    B(g, 2.2, 0.22, 0.9, mat(0x14152a, 0.7, 0.32), 0, -1.28, 0.85);
    var ls = [];
    for (var i = 0; i < 10; i++) {
      var m = led(0x35e0ff, 0.3);
      ls.push(m);
      B(g, 0.08, 0.05, 0.02, m, -0.95 + i * 0.2, -1.28, 1.31);
    }
    var fan = new T.Group();
    fan.position.set(0.7, -1.16, 0.85);
    g.add(fan);
    C(fan, 0.3, 0.3, 0.02, MT.black, 0, -0.005, 0);
    for (var k = 0; k < 7; k++) {
      var bl = new T.Group();
      bl.rotation.y = (k * Math.PI * 2) / 7;
      fan.add(bl);
      var b = B(bl, 0.22, 0.012, 0.1, MT.steel, 0.14, 0.01, 0);
      b.rotation.x = 0.4;
    }
    var last = -1;
    return {
      g: g,
      tick: function (t) {
        if (t - last > 0.04 || t < last) {
          draw(t);
          last = t;
        }
        fan.rotation.y = t * 9;
        var n = Math.floor(t * 8) % 10;
        ls.forEach(function (m, i) {
          m.emissiveIntensity = i === n ? 3 : 0.3;
        });
      },
    };
  }

  var builders = [sConnect, sTrain, sApprove, sDeploy, sMonitor],
    holder = [],
    ticks = [];
  builders.forEach(function (fn, i) {
    var g = new T.Group();
    g.visible = false;
    g.scale.setScalar(0.001);
    sc.add(g);
    holder[i] = g;
    var o = fn();
    g.add(o.g);
    ticks[i] = o.tick;
  });
  var cur = -1,
    sm = 0,
    vis = false,
    t0 = performance.now(),
    active = 0,
    prog = 0;
  function size() {
    var w = box.clientWidth,
      h = box.clientHeight;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    if (w > 820) cam.setViewOffset(w, h, -w * 0.14, 0, w, h);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  }
  addEventListener("resize", size);
  size();
  var tw;
  function scroll() {
    var b = track.getBoundingClientRect(),
      span = b.height - innerHeight;
    prog = Math.min(0.9999, Math.max(0, -b.top / span));
    active = Math.floor(prog * N);
  }
  function show(i) {
    [].forEach.call(flow.querySelectorAll(".dvx-dd"), function (d) {
      d.classList.toggle("on", +d.getAttribute("data-i") === i);
    });
    steps.forEach(function (s, x) {
      s.classList.toggle("on", x === i);
      s.classList.toggle("done", x < i);
    });
    flow.style.setProperty("--dvp", i / (N - 1));
    clearInterval(tw);
    var c = cmds[i],
      k = 0;
    if (reduce) {
      term.textContent = c;
      return;
    }
    term.textContent = "";
    tw = setInterval(function () {
      term.textContent = c.slice(0, ++k);
      if (k >= c.length) clearInterval(tw);
    }, 22);
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (!vis) return;
    scroll();
    if (active !== cur) {
      cur = active;
      show(cur);
    }
    var t = (now - t0) / 1000,
      local = prog * N - active;
    holder.forEach(function (g, i) {
      var on = i === active;
      var target = on ? 1 : 0;
      g.userData.s =
        (g.userData.s || 0) + (target - (g.userData.s || 0)) * 0.12;
      var s = g.userData.s;
      g.visible = s > 0.01;
      g.scale.setScalar(Math.max(0.001, s) * 1.0);
      if (g.visible && ticks[i])
        ticks[i](reduce ? 1.2 : t, i < active ? 1 : i > active ? 0 : local);
      var enter = on ? 1 - Math.min(1, local * 5) : 0;
      g.position.set(0, 0.5 + (1 - s) * -0.6, 0);
      g.rotation.y = i === 4 ? -0.2 : -0.45;
    });
    bar.style.width = prog * 100 + "%";
    cam.position.x = 0;
    cam.lookAt(0, 0, 0);
    r.render(sc, cam);
  }
  new IntersectionObserver(
    function (e) {
      vis = e[0].isIntersecting;
      if (vis) size();
    },
    { rootMargin: "100px" },
  ).observe(track);
  scroll();
  show(0);
  requestAnimationFrame(frame);
  steps.forEach(function (s, i) {
    s.style.cursor = "pointer";
    s.addEventListener("click", function () {
      var b = track.getBoundingClientRect(),
        span = b.height - innerHeight;
      scrollTo({
        top: scrollY + b.top + span * ((i + 0.5) / N) + 0,
        behavior: reduce ? "auto" : "smooth",
      });
    });
  });
})();
