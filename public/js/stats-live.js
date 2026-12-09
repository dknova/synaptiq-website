/* stats: make it feel live */
(() => {
  const k = document.querySelector(".kpi");
  if (!k || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const kg = k.querySelector(".kg"),
    kp = [...k.querySelectorAll(".kp")];
  if (kp.length < 4) return;
  const b = document.createElement("div");
  b.className = "kl-live";
  b.innerHTML = "<i></i>LIVE";
  kg.appendChild(b);
  /* card 1: latency sparkline */
  const z1 = kp[0].querySelector(".kz"),
    num = kp[0].querySelector("[data-n]"),
    cap = z1.querySelector("em"),
    tr = z1.querySelector(".tr");
  const N = 28,
    S = [];
  for (let i = 0; i < N; i++)
    S.push(12 + Math.sin(i / 2.3) * 0.9 + (Math.random() - 0.5) * 1.2);
  const ns = "http://www.w3.org/2000/svg",
    svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "spk");
  svg.setAttribute("viewBox", "0 0 120 36");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.innerHTML =
    '<defs><linearGradient id="spkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9ff" stop-opacity=".35"/><stop offset="1" stop-color="#bfe9ff" stop-opacity="0"/></linearGradient></defs><path class="ar"/><path class="ln"/>';
  if (tr) tr.replaceWith(svg);
  else z1.prepend(svg);
  const ar = svg.querySelector(".ar"),
    ln = svg.querySelector(".ln");
  const draw = () => {
    const p = S.map((v, i) => [
      (i / (N - 1)) * 120,
      34 - ((Math.min(16, Math.max(8, v)) - 8) / 8) * 30,
    ]);
    const d =
      "M" + p.map((a) => a[0].toFixed(1) + " " + a[1].toFixed(1)).join("L");
    ln.setAttribute("d", d);
    ar.setAttribute("d", d + "L120 36L0 36Z");
  };
  draw();
  /* card 3: triage counter */
  const e3 = kp[2].querySelector(".kz em");
  let tri = 1284;
  const fmt = (n) => n.toLocaleString("en-US");
  e3.innerHTML = "<b>" + fmt(tri) + "</b> alerts auto-triaged today";
  const tb = e3.querySelector("b");
  /* card 4: dots sweep */
  kp[3]
    .querySelectorAll(".dots i")
    .forEach((d, i) => (d.style.animationDelay = i * 90 + "ms"));
  let inAt = 0,
    vis = true,
    live = false;
  new IntersectionObserver(
    (en) => {
      vis = en[0].isIntersecting;
    },
    { threshold: 0.1 },
  ).observe(k);
  setInterval(() => {
    if (!vis || !k.classList.contains("in")) return;
    if (!inAt) inAt = performance.now();
    if (performance.now() - inAt < 1800) return;
    if (!live) {
      live = true;
      kp.forEach((c) => c.querySelector(".kz").classList.add("live"));
    }
    const v = Math.min(
      15.5,
      Math.max(
        9,
        S[S.length - 1] +
          (Math.random() - 0.5) * 2.2 +
          (12 - S[S.length - 1]) * 0.25,
      ),
    );
    S.push(v);
    S.shift();
    draw();
    const r = Math.round(v);
    num.textContent = r;
    cap.textContent = r + " ms of a 100 ms budget";
    tri += 1 + Math.floor(Math.random() * 4);
    tb.textContent = fmt(tri);
  }, 1000);
})();
