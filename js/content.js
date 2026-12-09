const card = (i, h, p) =>
  `<div class="card"><div class="ic">${i}</div><h3>${h}</h3><p>${p}</p></div>`;
const step = (h, p) => `<div class="card st"><h3>${h}</h3><p>${p}</p></div>`;
const sec = (id, eb, h, l, b) =>
  `<section class="s" id="${id}"><div class="eb">${eb}</div><h2>${h}</h2><p class="lead">${l}</p>${b}</section>`;
const g = (a) => `<div class="g">${a.join("")}</div>`;
let H = "";
const scn = (s, t) =>
  `<div class="card sc"><canvas data-s="${s}"></canvas><h3>${t}</h3></div>`;
H +=
  '<section class="ss-story" id="platform"><div class="ss-stage"><div class="ss-hd" id="ss-hd"><p class="ss-eb">PLATFORM</p><h2 class="ss-serif">One platform from raw data to governed decisions.</h2><p class="ss-sub">Everything a data science team needs to build, ship and monitor models, without stitching together a dozen tools.</p></div><div class="ss-cards"><article class="ss-card ss-green"><span class="ss-pill">Data and models</span><div class="ss-mid"><p class="ss-stat ss-serif">Data to model</p><p class="ss-desc">Data intelligence, engineering and model training</p></div><div class="ss-logo"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>Build</div><div class="ss-back"><span class="ss-qm">01</span><p>Everything starts with data you can trust. Pipelines, lineage and quality checks turn raw sources into <mark class="ss-m">data intelligence</mark> that is ready for modelling.</p><p>From there, teams <mark class="ss-m">develop and train models</mark> on the same governed foundation, so every experiment is reproducible from the first run.</p><div class="ss-who"><span class="ss-av">01</span><div><b>Data intelligence and engineering</b><span class="ss-r">Model development and training</span></div></div></div></article><article class="ss-card ss-blue"><span class="ss-pill">Deploy and act</span><div class="ss-mid"><p class="ss-stat ss-serif">Models that run</p><p class="ss-desc">Infrastructure, deployment, automation and agents</p></div><div class="ss-logo"><svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>Deploy</div><div class="ss-back"><span class="ss-qm">02</span><p>Trained models need somewhere reliable to live. <mark class="ss-m">AI infrastructure and deployment</mark> ships them to scalable, monitored endpoints.</p><p>On top of that, <mark class="ss-m">intelligent automation and agents</mark> turn predictions into actions across your workflows.</p><div class="ss-who"><span class="ss-av">02</span><div><b>AI infrastructure and deployment</b><span class="ss-r">Intelligent automation and agents</span></div></div></div></article><article class="ss-card ss-grey"><span class="ss-pill">Improve</span><div class="ss-mid"><p class="ss-stat ss-serif">Always learning</p><p class="ss-desc">Monitoring, optimization and research</p></div><div class="ss-logo"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5M18 3v4h-4M6 21v-4h4"/></svg>Improve</div><div class="ss-back"><span class="ss-qm">03</span><p>Production is where models drift. <mark class="ss-m">Model monitoring and optimization</mark> catches issues early and feeds what it learns back into training.</p><p>Meanwhile, <mark class="ss-m">research and experimentation</mark> keeps new ideas moving safely from notebook to platform.</p><div class="ss-who"><span class="ss-av">03</span><div><b>Model monitoring and optimization</b><span class="ss-r">Research and experimentation</span></div></div></div></article></div><div class="ss-panel" id="ss-panel"><div class="ss-wrap"><div class="ss-row"><h2 class="ss-serif" id="ss-h"><span class="ss-ln">One ecosystem.</span><span class="ss-ln">Multiple dimensions</span><span class="ss-ln">of intelligence.</span></h2><div class="ss-copy" id="ss-copy"><p class="ss-lead">Our integrated technology platform brings together the essential components of modern AI development.</p><div class="ss-grid"><p>Data intelligence and engineering</p><p>Model development and training</p><p>AI infrastructure and deployment</p><p>Intelligent automation and agents</p><p>Model monitoring and optimization</p><p>Research and experimentation</p></div><p>One connected ecosystem, built for turning data into decisions.</p></div></div></div><div class="ss-bin" id="ss-bin"></div><svg class="ss-plane" id="ss-plane" viewBox="0 0 64 40" aria-hidden="true" style="overflow:visible"><defs><linearGradient id=\'ct\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'0\'><stop offset=\'0\' stop-color=\'#6fd8ff\' stop-opacity=\'0\'/><stop offset=\'.7\' stop-color=\'#6fd8ff\' stop-opacity=\'.5\'/><stop offset=\'1\' stop-color=\'#fff\' stop-opacity=\'.95\'/></linearGradient><linearGradient id=\'cv\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'0\'><stop offset=\'0\' stop-color=\'#b074ff\' stop-opacity=\'0\'/><stop offset=\'1\' stop-color=\'#d9b8ff\' stop-opacity=\'.7\'/></linearGradient><radialGradient id=\'cg\'><stop offset=\'0\' stop-color=\'#fff\'/><stop offset=\'.3\' stop-color=\'#bfeaff\' stop-opacity=\'.9\'/><stop offset=\'1\' stop-color=\'#6fd8ff\' stop-opacity=\'0\'/></radialGradient></defs><path d=\'M0 20Q22 11 54 17.2L54 22.8Q22 29 0 20Z\' fill=\'url(#ct)\'/><path d=\'M4 22Q26 31 54 21.8L54 23.4Q26 35 4 22Z\' fill=\'url(#cv)\'/><circle cx=\'56\' cy=\'20\' r=\'15\' fill=\'url(#cg)\' opacity=\'.75\'/><path d=\'M56 10v20M46 20h20\' stroke=\'#fff\' stroke-opacity=\'.55\' stroke-width=\'.5\'/><circle cx=\'56\' cy=\'20\' r=\'5\' fill=\'#fff\'/><circle cx=\'34\' cy=\'14.6\' r=\'.9\' fill=\'#fff\' opacity=\'.85\'/><circle cx=\'22\' cy=\'25\' r=\'.7\' fill=\'#bfeaff\' opacity=\'.8\'/><circle cx=\'42\' cy=\'26\' r=\'.8\' fill=\'#fff\' opacity=\'.7\'/><circle cx=\'12\' cy=\'17\' r=\'.6\' fill=\'#bfeaff\' opacity=\'.7\'/><circle cx=\'28\' cy=\'21\' r=\'.6\' fill=\'#fff\' opacity=\'.6\'/></svg></div></div></section>';
const ip = ([t, p], i) =>
  `<article class="ip${i ? "" : " on"}" tabindex="0"><canvas data-s="${i + 6}" aria-hidden="true"></canvas><h3>${t}</h3><p>${p}</p></article>`;
H += sec(
  "industries",
  "INDUSTRY APPLICATIONS",
  "Transforming Industries Through Intelligence",
  "Our technology vision spans multiple sectors where intelligent systems can create measurable impact.",
  '<div class="ind">' +
    [
      [
        "Healthcare and life sciences",
        "Support research and care teams with models that find patterns in complex data.",
      ],
      [
        "Advanced manufacturing",
        "Spot defects and predict maintenance before a line stops.",
      ],
      [
        "Automotive and mobility",
        "Turn sensor streams into safer, smarter movement.",
      ],
      [
        "Aerospace and robotics",
        "Help machines sense, plan and act in demanding environments.",
      ],
      [
        "Agriculture and food technology",
        "Read crop and weather signals to plan each season.",
      ],
      [
        "Financial services",
        "Make governed, real-time decisions on risk and fraud.",
      ],
      [
        "Energy and sustainability",
        "Forecast demand and balance cleaner supply.",
      ],
      [
        "Education and scientific research",
        "Move from experiment to insight faster.",
      ],
    ]
      .map(ip)
      .join("") +
    "</div>",
);
/*H+=sec('platform','PLATFORM','One platform from raw data to governed decisions.','Everything a data science team needs to build, ship and monitor models, without stitching together a dozen tools.',g([
card('🗄️','Unified data fabric','Connect warehouses, streams and documents with lineage tracked from the first byte.'),
card('⚙️','AutoML and fine-tuning','Train, tune and compare models, or fine-tune foundation models on your private data.'),
card('⚡','Real-time inference','Autoscaling endpoints that return decisions in milliseconds, with built-in canary rollouts.'),
card('🛡️','Model governance','Approvals, versioning, bias testing and audit logs ready for model-risk reviews.'),
card('🧩','Feature store','Share point-in-time-correct features between training and production.'),
card('📈','Observability','Drift, latency and business-metric monitoring with alerts before customers notice.')]));*/
H += `<section class="kpi"><svg width="0" height="0" style="position:absolute"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#35e0ff"/><stop offset="1" stop-color="#8b6bff"/></linearGradient></defs></svg><div class="kg"><div class="kp"><div class="kv ss-serif"><span data-n="12" data-d="0">12</span><small>ms</small></div><p>p99 inference latency</p><div class="kz"><i class="tr"><i class="fl" style="--w:12%"></i></i><em>12 ms of a 100 ms budget</em></div></div><div class="kp"><div class="kv ss-serif"><span data-n="3.2" data-d="1">3.2</span><small>×</small></div><p>faster time to production</p><div class="kz"><i class="tr"><i class="fl" style="--w:31%;opacity:.35"></i></i><i class="tr"><i class="fl" style="--w:100%"></i></i><em>1× before, 3.2× with Synaptiq</em></div></div><div class="kp"><div class="kv ss-serif"><span data-n="40" data-d="0">40</span><small>%</small></div><p>lower false-positive alerts</p><div class="kz"><svg viewBox="0 0 44 44" width="44" height="44"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--bd)" stroke-width="5"/><circle class="arc" cx="22" cy="22" r="18" fill="none" stroke="url(#kg)" stroke-width="5" stroke-linecap="round" stroke-dasharray="113.1" stroke-dashoffset="67.9" transform="rotate(-90 22 22)"/></svg><em>fewer alerts to triage</em></div></div><div class="kp"><div class="kv ss-serif"><span data-n="99.99" data-d="2">99.99</span><small>%</small></div><p>uptime SLA</p><div class="kz"><div class="dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><em>30 of 30 days up</em></div></div></div></section>`;
H += `<section class="hw" id="how"><div class="hw-stage"><div class="hw-tx"><p class="hw-eb">HOW IT WORKS</p><h2>Four steps, one pipeline.</h2><p class="hw-sub">Data flows through the same governed path every time, so what you test is what you ship.</p><div class="hw-list"><i class="hw-rail"><i class="hw-fill"></i></i><div class="hw-st"><span class="hw-n">01</span><b>Ingest</b><p>Stream and batch sources land in a governed, versioned data layer.</p><div class="hw-ch"><span>Streaming</span><span>Batch</span><span>Lineage</span></div></div><div class="hw-st"><span class="hw-n">02</span><b>Train</b><p>Experiments run on elastic GPU and CPU clusters with full reproducibility.</p><div class="hw-ch"><span>GPU and CPU</span><span>Experiments</span><span>Reproducible</span></div></div><div class="hw-st"><span class="hw-n">03</span><b>Deploy</b><p>One click promotes an approved model to a monitored, autoscaling endpoint.</p><div class="hw-ch"><span>One click</span><span>Autoscaling</span><span>Monitored</span></div></div><div class="hw-st"><span class="hw-n">04</span><b>Monitor</b><p>Live drift and performance signals feed straight back into retraining.</p><div class="hw-ch"><span>Drift</span><span>Performance</span><span>Retraining</span></div></div></div></div><div class="hw-cvw"><canvas class="hw-cv" aria-hidden="true"></canvas><div class="hw-cap"><span>01</span><b>Ingest</b></div></div></div></section>`;
const SOL = [
  [
    "🕵️",
    "Fraud detection",
    "Real-time transaction scoring",
    "Score every transaction in real time with graph and behavioural features.",
    [
      ["12 ms", "p99 decision"],
      ["−40%", "false positives"],
      ["24/7", "adaptive models"],
    ],
    ["Graph features", "Behavioural signals", "Streaming"],
  ],
  [
    "💳",
    "Credit risk",
    "Explainable lending decisions",
    "Explainable scoring that satisfies fair-lending and adverse-action requirements.",
    [
      ["100%", "reason codes"],
      ["3.2×", "faster approvals"],
      ["Audit", "ready"],
    ],
    ["Reason codes", "Fair-lending tests", "Challenger models"],
  ],
  [
    "🔍",
    "AML monitoring",
    "Fewer alerts, better cases",
    "Cut alert noise and surface the networks that actually matter to investigators.",
    [
      ["−40%", "alert noise"],
      ["5×", "faster triage"],
      ["Full", "case lineage"],
    ],
    ["Entity graphs", "Alert ranking", "Case export"],
  ],
  [
    "📊",
    "Forecasting",
    "Models that retrain themselves",
    "Cash-flow, demand and market-signal models retrained as new data arrives.",
    [
      ["Auto", "retraining"],
      ["90 d", "horizon"],
      ["Drift", "alerts"],
    ],
    ["Cash flow", "Demand", "Market signals"],
  ],
];
const rows = [
  ["Coffee shop", "$4.20", "0.02", 0],
  ["Online transfer", "$2,480", "0.97", 1],
  ["Grocery", "$63.10", "0.05", 0],
  ["Card top-up", "$150", "0.11", 0],
];
const SV = [
  `<svg viewBox="0 0 320 250" class="sv">${rows.map((r, i) => `<g class="fr${r[3] ? " fx" : ""}" style="--d:${i * 0.25}s"><rect x="0" y="${8 + i * 60}" width="320" height="50" rx="13"/><text x="16" y="${30 + i * 60}" class="t1">${r[0]}</text><text x="16" y="${46 + i * 60}" class="t2">${r[1]}</text><rect x="${r[3] ? 214 : 232}" y="${20 + i * 60}" width="${r[3] ? 92 : 74}" height="26" rx="13" class="pl"/><text x="${r[3] ? 260 : 269}" y="${37 + i * 60}" text-anchor="middle" class="t3">${r[3] ? "0.97 · Block" : r[2] + " · OK"}</text></g>`).join("")}</svg>`,
  `<svg viewBox="0 0 320 250" class="sv"><defs><linearGradient id="sg"><stop offset="0" stop-color="#35e0ff"/><stop offset="1" stop-color="#8b6bff"/></linearGradient></defs><path d="M50 140A110 110 0 0 1 270 140" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="16" stroke-linecap="round"/><path class="ga" d="M50 140A110 110 0 0 1 270 140" fill="none" stroke="url(#sg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="346" stroke-dashoffset="346"/><text x="160" y="124" text-anchor="middle" class="t4">742</text><text x="160" y="148" text-anchor="middle" class="t2">Approved · low risk</text>${[
    ["Payment history", 0.86],
    ["Utilisation", 0.62],
    ["Account age", 0.4],
  ]
    .map(
      (b, i) =>
        `<text x="0" y="${186 + i * 26}" class="t2">${b[0]}</text><rect x="130" y="${176 + i * 26}" width="190" height="8" rx="4" class="tk"/><rect class="bf" x="130" y="${176 + i * 26}" width="${190 * b[1]}" height="8" rx="4" style="--d:${0.4 + i * 0.2}s"/>`,
    )
    .join("")}</svg>`,
  (() => {
    const N = [
        [40, 50],
        [105, 24],
        [92, 118],
        [165, 72],
        [150, 160],
        [236, 38],
        [252, 118],
        [214, 196],
        [290, 170],
        [60, 200],
      ],
      E = [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 4],
        [3, 4],
        [3, 5],
        [3, 6],
        [4, 7],
        [6, 7],
        [6, 8],
        [2, 9],
        [7, 8],
        [5, 6],
      ],
      K = [3, 4, 6, 7];
    return `<svg viewBox="0 0 320 250" class="sv">${E.map(([a, b]) => `<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}" class="${K.includes(a) && K.includes(b) ? "eh" : "ed"}"/>`).join("")}${N.map((n, i) => `<circle cx="${n[0]}" cy="${n[1]}" r="${K.includes(i) ? 9 : 6}" class="${K.includes(i) ? "nh" : "nd"}"/>`).join("")}<circle cx="165" cy="72" r="9" class="rp"/><rect x="62" y="222" width="196" height="24" rx="12" class="pl"/><text x="160" y="238" text-anchor="middle" class="t3">Suspicious network · 4 accounts</text></svg>`;
  })(),
  `<svg viewBox="0 0 320 250" class="sv">${[60, 110, 160, 210].map((y) => `<line x1="0" y1="${y}" x2="320" y2="${y}" class="gl"/>`).join("")}<polygon points="170,98 320,28 320,120 170,110" class="bd"/><line x1="170" y1="20" x2="170" y2="220" class="vl"/><text x="176" y="36" class="t2">retrained today</text><path class="ln1" pathLength="1" d="M10 160L34 150L58 156L82 134L106 140L130 118L154 124L170 104"/><path class="ln2" pathLength="1" d="M170 104L206 92L242 80L280 68L318 58"/><text x="10" y="242" class="t2">Actual</text><text x="170" y="242" class="t2">Forecast</text></svg>`,
];
const SH = `<div class="bento">${SOL.map((s, i) => `<article class="bn bn${i + 1}"><div class="bn-t"><span class="bn-n">0${i + 1}</span><span class="bn-k">${s[2]}</span></div><div class="bn-b"><div class="bn-l"><span class="ic">${s[0]}</span><h3>${s[1]}</h3><p>${s[3]}</p><div class="bn-m">${s[4].map((m) => `<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join("")}</div></div><div class="bn-v">${SV[i]}</div></div></article>`).join("")}</div>`;
H += `<section class="sl" id="solutions"><div class="sl-st"><div class="sl-in"><div class="sl-cv"><canvas id="slc"></canvas></div><div class="sl-top"><div class="sl-hd"><p class="eb">SOLUTIONS</p><h2>Built for the hardest problems in finance.</h2></div><div class="sl-tabs">${SOL.map((s, i) => `<button class="sl-tab" type="button"><span>0${i + 1}</span>${s[1]}<i></i></button>`).join("")}</div></div><div class="sl-card">${SOL.map((s, i) => `<div class="sl-s"><span class="n">${s[0]} ${s[2]}</span><b>${s[1]}</b><p>${s[3]}</p><div class="m">${s[4].map((m) => `<div><strong>${m[0]}</strong><span>${m[1]}</span></div>`).join("")}</div><div class="ch">${s[5].map((x) => `<span>${x}</span>`).join("")}</div></div>`).join("")}</div><div class="sl-cap"><div class="sl-dots"><i></i><i></i><i></i></div><span></span><b></b><em></em></div></div></div></section>`;
H += `<section class="s dv" id="developers"><div class="dv-hd"><div><div class="eb">DEVELOPERS</div><h2>Ship models the way you ship software.</h2><p class="lead">SDKs, a REST API, a CLI and a Terraform provider. Every model, dataset and policy is versioned, testable and ready for your pipeline.</p></div><div class="dv-cta"><a class="btn b1" href="#">Read the docs</a><a class="btn dv-b2" href="#">Get an API key</a></div></div><div class="dv-flow"><div class="dv-fh"><b>From notebook to production</b><span>One governed path, five steps</span></div><div class="dv-steps"><div class="dv-s"><span class="dv-sn"><span class="dv-si"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg></span></span><b>Connect</b><p>Link warehouses, streams and notebooks without moving your data.</p></div><div class="dv-s"><span class="dv-sn"><span class="dv-si"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M8 15h8"/></svg></span></span><b>Train</b><p>Run experiments with data, code and parameters tracked automatically.</p></div><div class="dv-s"><span class="dv-sn"><span class="dv-si"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg></span></span><b>Approve</b><p>Reviewers sign off on metrics and risk before anything is released.</p></div><div class="dv-s"><span class="dv-sn"><span class="dv-si"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c3 2 5 5 5 9l2 3H5l2-3c0-4 2-7 5-9z"/><circle cx="12" cy="10" r="1.6"/><path d="M9 18c0 1.7 1.3 3 3 3s3-1.3 3-3"/></svg></span></span><b>Deploy</b><p>Governed endpoints with autoscaling, canaries and one-click rollback.</p></div><div class="dv-s"><span class="dv-sn"><span class="dv-si"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg></span></span><b>Monitor</b><p>Drift, latency and fairness alerts that can trigger retraining.</p></div></div></div><div class="dv-two"><div class="dv-pn dv-code"><div class="dv-cdh"><span class="dv-dots"><i></i><i></i><i></i></span><div class="dv-tabs"><button type="button" class="on" data-dvt="0">Python</button><button type="button" class="" data-dvt="1">TypeScript</button><button type="button" class="" data-dvt="2">CLI</button><button type="button" class="" data-dvt="3">Terraform</button></div></div><div class="dv-panes"><pre class="dv-pre on" data-dvp="0"><code><i class="k">from</i> synaptiq <i class="k">import</i> Client

syn = Client()
model = syn.train(data, target=<i class="s">"default_risk"</i>)
syn.approve(model, reviewers=[<i class="s">"risk-team"</i>])
syn.deploy(model, canary=<i class="s">"10%"</i>)</code></pre><pre class="dv-pre" data-dvp="1"><code><i class="k">import</i> { Synaptiq } <i class="k">from</i> <i class="s">"@synaptiq/sdk"</i>;

<i class="k">const</i> syn = <i class="k">new</i> Synaptiq();
<i class="k">const</i> model = <i class="k">await</i> syn.train({ data, target: <i class="s">"default_risk"</i> });
<i class="k">await</i> syn.deploy(model, { canary: <i class="s">"10%"</i> });</code></pre><pre class="dv-pre" data-dvp="2"><code><i class="c">$ </i>syn connect snowflake <i class="k">--source</i> prod_wh
<i class="c">$ </i>syn approve model@v12 <i class="k">--reviewers</i> risk-team
<i class="c">$ </i>syn deploy model@v12 <i class="k">--canary</i> 10%</code></pre><pre class="dv-pre" data-dvp="3"><code><i class="k">resource</i> <i class="s">"synaptiq_endpoint"</i> <i class="s">"risk"</i> {
  model  = <i class="s">"credit-risk@v12"</i>
  canary = <i class="s">"10%"</i>
}</code></pre></div><div class="dv-works"><b>Works with your stack</b><span>GitHub Actions</span><span>Snowflake</span><span>Databricks</span><span>Kafka</span><span>REST API</span></div></div><div class="dv-pn dv-start"><b>Start building</b><p>Use the interface your team already prefers.</p><div class="dv-rs"><a class="dv-r" href="#"><span class="dv-ri"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></span><span class="dv-rt"><b>Quickstart guide</b><em>Your first governed endpoint in about three minutes.</em></span><i aria-hidden="true">→</i></a><a class="dv-r" href="#"><span class="dv-ri"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/></svg></span><span class="dv-rt"><b>API reference</b><em>Every endpoint, versioned and searchable.</em></span><i aria-hidden="true">→</i></a><a class="dv-r" href="#"><span class="dv-ri"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><span class="dv-rt"><b>SDK changelog</b><em>What shipped, release by release.</em></span><i aria-hidden="true">→</i></a><a class="dv-r" href="#"><span class="dv-ri"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/></svg></span><span class="dv-rt"><b>Starter projects</b><em>Fraud, credit and AML templates to fork.</em></span><i aria-hidden="true">→</i></a></div></div></div><div class="dv-g"><div class="card dv-c"><span class="dv-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/></svg></span><h3>Typed SDKs</h3><p>Python, TypeScript and Go clients generated from one OpenAPI 3.1 spec, with full autocomplete.</p><em class="dv-tag">OpenAPI 3.1</em></div><div class="card dv-c"><span class="dv-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5v7M8.5 6c6 0 7 3 7 4M8.5 18c6 0 7-3 7-4"/></svg></span><h3>Git-native</h3><p>Models, datasets and policies live in your repo. Diff them, review them, roll them back.</p><em class="dv-tag">Pull requests</em></div><div class="card dv-c"><span class="dv-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg></span><h3>CI/CD ready</h3><p>Terraform provider, GitHub Actions and promotion gates with approvals built into the pipeline.</p><em class="dv-tag">Promotion gates</em></div><div class="card dv-c"><span class="dv-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg></span><h3>Audit by default</h3><p>Every prediction carries signed lineage: data, code, model version and reason codes.</p><em class="dv-tag">Signed lineage</em></div></div><div class="dv-stats"><div class="dv-st"><strong>3 min</strong><span>median time to first endpoint</span></div><div class="dv-st"><strong>&lt; 15 ms</strong><span>p99 inference latency</span></div><div class="dv-st"><strong>99.99%</strong><span>API uptime, last 12 months</span></div><div class="dv-st"><strong>v3.4</strong><span>Python, TypeScript, Go, REST</span></div></div></section>`;
H += sec(
  "pricing",
  "PRICING",
  "Start small. Scale to the whole bank.",
  "Simple plans that grow with your models. Prices are placeholders.",
  `<div class="pz" data-bill="m"><div class="pz-tgl" role="group" aria-label="Billing period"><button type="button" class="on" data-bill="m">Monthly</button><button type="button" data-bill="a">Annual <em>Save 20%</em></button><i></i></div><div class="pz-g"><div class="pz-c "><span class="pz-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/></svg></span><h3>Starter</h3><p class="pz-tg">For small teams proving out a first model.</p><div class="pz-pr"><span class="pz-d">$</span><span class="pz-n">0</span></div><div class="pz-nt">Free forever, no card needed</div><a class="pz-b pz-b2" href="#demo">Start free</a><ul><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>1 project, 3 users</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Shared compute</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Community support</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Python SDK and notebooks</li></ul></div><div class="pz-c pz-f"><span class="pz-bd">Most popular</span><span class="pz-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg></span><h3>Team</h3><p class="pz-tg">For teams shipping governed models to production.</p><div class="pz-pr"><span class="pz-d">$</span><span class="pz-n pz-m">499</span><span class="pz-n pz-a">399</span><small>/mo</small></div><div class="pz-nt"><span class="pz-m">Billed monthly</span><span class="pz-a">Billed annually, save $1,200 a year</span></div><a class="pz-b pz-b1" href="#demo">Book a demo</a><ul><li class="pz-h">Everything in Starter, plus</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Unlimited projects</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Dedicated endpoints</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Governance and audit logs</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Approval workflows</li></ul></div><div class="pz-c "><span class="pz-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21V8l9-5 9 5v13M9 21v-6h6v6M3 21h18"/></svg></span><h3>Enterprise</h3><p class="pz-tg">For banks that need control, scale and support.</p><div class="pz-pr"><span class="pz-n pz-cu">Custom</span></div><div class="pz-nt">Annual contract, volume pricing</div><a class="pz-b pz-b2" href="#demo">Talk to sales</a><ul><li class="pz-h">Everything in Team, plus</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Private cloud or on-prem</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>SSO, SCIM and custom SLAs</li><li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.8 10.4l2.8 2.8 5.6-6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Dedicated solutions team</li></ul></div></div><div class="pz-tr"><b>All plans include</b><span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/></svg>Encrypted at rest and in transit</span><span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/></svg>Every model versioned</span><span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/></svg>Python, TypeScript and Go SDKs</span><span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4M12 3a9 9 0 100 18 9 9 0 000-18z"/></svg>Signed audit lineage</span></div></div>`,
);
H += sec(
  "resources",
  "RESOURCES",
  "Learn how teams ship AI in finance.",
  "Guides, benchmarks and customer stories.",
  `<div class="rs-g"><a class="rs-c rs-f" href="#"><span class="rs-tg">CUSTOMER STORIES</span><h3>Case studies</h3><p>How banks cut fraud losses with Synaptiq.</p><svg class="rs-ch" viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="rsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2ee6c5" stop-opacity=".45"/><stop offset="1" stop-color="#2ee6c5" stop-opacity="0"/></linearGradient></defs><path d="M0 22C40 24 60 30 90 42S150 60 185 78 260 100 320 104V120H0z" fill="url(#rsg)"/><path d="M0 22C40 24 60 30 90 42S150 60 185 78 260 100 320 104" fill="none" stroke="#2ee6c5" stroke-width="3" stroke-linecap="round"/><circle cx="320" cy="104" r="5" fill="#fff"/></svg><span class="rs-go">Read the stories<i aria-hidden="true">→</i></span></a><a class="rs-c rs-t" href="#"><span class="rs-ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h10l4 4v12H5z"/><path d="M14 4v5h5M8.5 13h7M8.5 16.5h5"/></svg></span><span class="rs-tg">GUIDES</span><h3>Documentation</h3><p>Guides, API reference and tutorials.</p><span class="rs-go">Read the docs<i aria-hidden="true">→</i></span></a><a class="rs-c rs-a" href="#"><span class="rs-ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l3 3v15H6z"/><path d="M9 11h6M9 14.5h6M9 18h3"/></svg></span><span class="rs-tg">WHITEPAPER</span><h3>Whitepapers</h3><p>Model-risk management for modern ML.</p><span class="rs-go">Download<i aria-hidden="true">→</i></span></a><a class="rs-c rs-r" href="#"><span class="rs-ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/></svg></span><span class="rs-tg">LIVE SESSIONS</span><h3>Webinars</h3><p>Live sessions with our engineers.</p><span class="rs-go">Save your seat<i aria-hidden="true">→</i></span></a></div>`,
);
H += `<section class="s" id="demo"><div class="dm"><div class="dm-l"><span class="dm-eb">BOOK A DEMO</span><h2>See your data <em>light up</em> the network.</h2><p>Book a 30-minute walkthrough with a solutions engineer.</p><div class="dm-ts"><div class="dm-t"><span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div><b>30 minutes</b><em>Focused walkthrough</em></div></div><div class="dm-t"><span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5.5a3 3 0 010 5.5M18 14.5c2 .7 3 2.600 3 5.500"/></svg></span><div><b>1:1 session</b><em>With a solutions engineer</em></div></div><div class="dm-t"><span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg></span><div><b>No commitment</b><em>Just a conversation</em></div></div></div></div><div class="dm-r"><form class="dm-f" id="dmf"><b>Book your walkthrough</b><p>Tell us a little and we will set it up.</p><label>Work email<input name="email" type="email" placeholder="you@bank.com" required></label><label>Company<input name="company" type="text" placeholder="Company name" required></label><label>What do you want to see?<select name="topic"><option>Fraud detection</option><option>Credit risk</option><option>AML monitoring</option><option>The whole platform</option></select></label><button type="submit">Request my demo <i aria-hidden="true">→</i></button><small>No spam. No commitment.</small></form></div></div></section>`;
document.getElementById("m").innerHTML = H;

/* industries: the section pins and scrolling opens each panel in turn */
(() => {
  const sc = document.getElementById("industries"),
    all = [...sc.querySelectorAll(".ip")],
    open = (i) => all.forEach((x, k) => x.classList.toggle("on", k === i));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    all.forEach((el, i) =>
      ["click", "focus"].forEach((ev) =>
        el.addEventListener(ev, () => open(i)),
      ),
    );
    return;
  }
  const pin = document.createElement("div"),
    sp = document.createElement("div");
  pin.className = "ind-pin";
  pin.append(...sc.childNodes);
  sp.style.height = all.length * 40 + "vh";
  sc.append(pin, sp);
  let top = 90,
    cur = 0;
  const start = () =>
    sc.getBoundingClientRect().top +
    parseFloat(getComputedStyle(sc).paddingTop) -
    top;
  const upd = () => {
    const i = Math.max(
      0,
      Math.min(
        all.length - 1,
        Math.floor((-start() / sp.offsetHeight) * all.length),
      ),
    );
    if (i !== cur) {
      cur = i;
      open(i);
    }
  };
  const fit = () => {
    top = Math.min(90, innerHeight - pin.offsetHeight - 12);
    pin.style.top = top + "px";
    upd();
  };
  all.forEach((el, i) =>
    el.addEventListener("click", () =>
      scrollTo({
        top: scrollY + start() + ((i + 0.5) / all.length) * sp.offsetHeight,
        behavior: "smooth",
      }),
    ),
  );
  all.forEach((el, i) =>
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        el.click();
      }
    }),
  );
  addEventListener("scroll", upd, { passive: true });
  addEventListener("resize", fit);
  fit();
})();

/* stats: count up when scrolled into view */
(() => {
  const k = document.querySelector(".kpi");
  if (!k) return;
  const els = [...k.querySelectorAll("[data-n]")];
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.IntersectionObserver
  ) {
    k.classList.add("in");
    return;
  }
  els.forEach((e) => (e.textContent = (0).toFixed(+e.dataset.d)));
  new IntersectionObserver(
    (en, o) => {
      if (!en[0].isIntersecting) return;
      o.disconnect();
      k.classList.add("in");
      const t0 = performance.now();
      (function f(t) {
        const u = Math.min(1, (t - t0) / 1400),
          e = 1 - Math.pow(1 - u, 3);
        els.forEach(
          (x) => (x.textContent = (+x.dataset.n * e).toFixed(+x.dataset.d)),
        );
        if (u < 1) requestAnimationFrame(f);
      })(t0);
    },
    { threshold: 0.4 },
  ).observe(k);
})();

/* nav Home link: always return to the very top of the page */
document.querySelectorAll('a[href="#top"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }),
);

document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest(".pz-tgl button");
  if (!b) return;
  var z = b.closest(".pz");
  z.setAttribute("data-bill", b.getAttribute("data-bill"));
  [].forEach.call(z.querySelectorAll(".pz-tgl button"), function (x) {
    x.classList.toggle("on", x === b);
  });
});
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest(".dv-tabs button");
  if (!b) return;
  var w = b.closest(".dv-code"),
    i = b.getAttribute("data-dvt");
  [].forEach.call(w.querySelectorAll(".dv-tabs button"), function (x) {
    x.classList.toggle("on", x === b);
  });
  [].forEach.call(w.querySelectorAll(".dv-pre"), function (x) {
    x.classList.toggle("on", x.getAttribute("data-dvp") === i);
  });
});
document.addEventListener("submit", function (e) {
  var f = e.target;
  if (!f || f.id !== "dmf") return;
  e.preventDefault();
  var d = new FormData(f),
    sub = encodeURIComponent("Demo request from " + d.get("company")),
    body = encodeURIComponent(
      "Email: " +
        d.get("email") +
        "\nCompany: " +
        d.get("company") +
        "\nInterested in: " +
        d.get("topic"),
    );
  f.innerHTML =
    '<div class="dm-ok"><span>✓</span><b>Thanks, we have your details</b><p>Your email app should open with the request ready to send to hello@example.com.</p></div>';
  location.href = "mailto:hello@example.com?subject=" + sub + "&body=" + body;
});
document.addEventListener("submit", function (e) {
  var f = e.target;
  if (!f || f.id !== "ftf") return;
  e.preventDefault();
  var m = new FormData(f).get("email");
  f.innerHTML =
    '<span class="ft-ok">Thanks! Your email app should open so you can confirm the subscription.</span>';
  location.href =
    "mailto:hello@example.com?subject=" +
    encodeURIComponent("Subscribe") +
    "&body=" +
    encodeURIComponent("Please add " + m + " to product updates.");
});
