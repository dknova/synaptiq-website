/* Synaptiq hero backdrop — plain WebGL, no libraries.
   Silky ribbons of flowing light: layered wave lines that twist, converge and shimmer, in the brand colours.
   Hover: the lines bend toward the cursor and brighten under a soft light; a click sends a ripple through them.
   The field also leans gently toward the pointer, the centre stays calm for the headline,
   and everything fades out as the scroll-driven diagram begins.
   Performance: the lines are real geometry (triangle strips positioned in the vertex shader), not a per-pixel loop,
   so the cost is tiny and the animation stays smooth at full resolution on ordinary laptop GPUs. */
(() => {
  const dg = document.getElementById("dg"),
    trk = document.getElementById("trk");
  if (!dg || !trk) return;
  const cv = document.createElement("canvas");
  cv.id = "bg";
  dg.insertBefore(cv, dg.firstChild);
  const gl = cv.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "high-performance",
  });
  if (!gl) {
    cv.remove();
    return;
  }
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const VS = `precision highp float;
attribute vec3 g;
uniform vec2 R,M,H;uniform float T,F,HE,SC,AR,MODE;uniform vec3 CK;uniform vec4 RB;
varying vec3 vC;varying vec2 vQ;varying float vI,vM;
const vec3 CY=vec3(.21,.88,1.),VI=vec3(.55,.42,1.),AM=vec3(1.,.76,.3);
vec2 HC,CCp;float CCz;
float cc(float x){return RB.x+.1*sin(x*1.25+T*.35+RB.z)+.05*sin(x*2.6-T*.28+RB.z*2.);}
float ww(float x){return RB.y*(.3+.7*(.5+.5*sin(x*1.05-T*.22+RB.z+1.3)));}
float Y(float x,float u,out float near,out float rw,out float k){
 float y=cc(x)+(u-.5)*ww(x)*2.+.04*sin(x*2.2+u*7.-T*.5+RB.z)*(.4+u);
 float dh=x-HC.x;near=exp(-dh*dh*9.)*exp(-(HC.y-y)*(HC.y-y)*6.)*HE;
 y+=(HC.y-y)*.32*near;
 float rd=length(vec2(x,y)-CCp),rr=CCz*1.15;
 rw=exp(-(rd-rr)*(rd-rr)*55.)*exp(-CCz*1.5)*step(CCz,3.);
 y+=sin((rd-rr)*34.)*.016*rw;
 k=.5+.5*sin(u*6.28+x*2.4-T*.7+RB.z);k*=k;
 return y;}
void main(){
 vQ=g.xy;vM=MODE;
 HC=H+M*.06;CCp=CK.xy+M*.06;CCz=CK.z;
 if(MODE>2.5){ /* cursor light: a soft quad that follows the pointer */
  vec2 px=(HC-M*.06)*R.y+R*.5+g.xy*.55*R.y;gl_Position=vec4(px/R*2.-1.,0.,1.);
  vC=mix(CY,VI,.5);vI=.06*HE*F;return;}
 float x=(g.x*2.-1.)*(AR*.5+.12),u=g.z,e=.004,n1,r1,k1,n2,r2,k2;
 float hw;vec2 a,b;
 if(MODE<.5){ /* wide soft haze band along the ribbon centre */
  a=vec2(x,cc(x));b=vec2(x+e,cc(x+e));hw=(ww(x)+.05)*2.2*R.y;u=.5;n1=0.;r1=0.;k1=.5;}
 else{
  a=vec2(x,Y(x,u,n1,r1,k1));b=vec2(x+e,Y(x+e,u,n2,r2,k2));
  hw=MODE<1.5?14.*SC:1.7*SC;}
 vec2 d=normalize(b-a),nr=vec2(-d.y,d.x),sp=a-M*.06;
 vec2 px=sp*R.y+R*.5+nr*g.y*hw;gl_Position=vec4(px/R*2.-1.,0.,1.);
 vec3 col=mix(CY,VI,smoothstep(-1.,.55,x+u*.5-.25));col=mix(col,AM,smoothstep(.45,1.15,x)*.75);
 col=mix(col,vec3(1.),clamp(n1*.22+r1*.3,0.,.4));vC=col;
 float calm=.3+.7*smoothstep(.16,.5,abs(sp.y));calm=min(1.,calm+.25*smoothstep(.9,1.4,abs(sp.x)));
 float it=MODE<.5?.05:MODE<1.5?.03*(.5+k1)*(1.+n1*1.8+r1*2.):(.16+.5*k1)*(1.+n1*.9+r1*1.1);
 vI=it*calm*.85*F*RB.w;}
`;
  const FS = `precision mediump float;
varying vec3 vC;varying vec2 vQ;varying float vI,vM;
void main(){float a;
 if(vM>2.5)a=exp(-dot(vQ,vQ)*4.24);
 else if(vM<.5)a=exp(-abs(vQ.y)*4.4);
 else if(vM<1.5)a=exp(-vQ.y*vQ.y*3.);
 else a=1.-smoothstep(.35,1.,abs(vQ.y));
 vec3 c=vC*vI*a;gl_FragColor=vec4(c,clamp(max(c.r,max(c.g,c.b)),0.,1.)*.75);}
`;
  const mk = (t, s) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, s);
    gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS))
      console.warn(gl.getShaderInfoLog(o));
    return o;
  };
  const pr = gl.createProgram();
  gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS));
  gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS));
  gl.bindAttribLocation(pr, 0, "g");
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
    console.warn("ERROR link: " + gl.getProgramInfoLog(pr));
    cv.remove();
    return;
  }
  gl.useProgram(pr);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  const U = {};
  ["R", "M", "H", "T", "F", "HE", "SC", "AR", "MODE", "CK", "RB"].forEach(
    (n) => (U[n] = gl.getUniformLocation(pr, n)),
  );
  /* geometry: NL lines, each a triangle strip of SEG segments; lines joined by degenerate triangles */
  const NL = 40,
    SEG = 200,
    a = [];
  for (let i = 0; i < NL; i++) {
    const u = i / (NL - 1);
    if (i) a.push(0, -1, u);
    for (let j = 0; j <= SEG; j++) {
      const t = j / SEG;
      a.push(t, -1, u, t, 1, u);
    }
    if (i < NL - 1) a.push(1, 1, u);
  }
  const LINE = (SEG + 1) * 2,
    TOTAL = a.length / 3;
  const lb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, lb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
  const qb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, qb);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  const ez = (x) => x * x * (3 - 2 * x),
    sm = (a, c, x) => ez(Math.min(1, Math.max(0, (x - a) / (c - a))));
  /* ribbons: [centre y, half-spread, phase, gain, speed] */
  const RIBS = [
    [-0.36, 0.2, 0, 1, 1],
    [0.38, 0.15, 2.4, 0.8, 1],
    [-0.5, 0.07, 4.1, 0.6, 1.2],
  ];
  let W = 0,
    H = 0,
    mx = 0,
    my = 0,
    sx = 0,
    sy = 0,
    tx = 0,
    ty = 0,
    hx = 0,
    hy = 0,
    he = 0,
    inside = false,
    ck = [0, 0, 9],
    vis = true,
    last = 0,
    T0 = Math.random() * 40,
    op = "";
  function resize() {
    const s = Math.min(devicePixelRatio || 1, 2);
    W = Math.round(dg.clientWidth * s);
    H = Math.round(dg.clientHeight * s);
    if (!W || !H) return;
    cv.width = W;
    cv.height = H;
    gl.viewport(0, 0, W, H);
    gl.useProgram(pr);
    gl.uniform2f(U.R, W, H);
    gl.uniform1f(U.SC, H / 900);
    gl.uniform1f(U.AR, W / H);
  }
  new ResizeObserver(() => {
    resize();
    if (RM) draw(0, 0);
  }).observe(dg);
  resize();
  /* hover: cursor position in the shader's units (screen height = 1, y up) */
  const pos = (e) => {
    const r = dg.getBoundingClientRect();
    inside =
      e.clientY >= r.top &&
      e.clientY <= r.bottom &&
      e.clientX >= r.left &&
      e.clientX <= r.right;
    mx = (e.clientX - r.left) / r.width - 0.5;
    my = 0.5 - (e.clientY - r.top) / r.height;
    tx = (e.clientX - r.left - r.width / 2) / r.height;
    ty = (r.height / 2 - (e.clientY - r.top)) / r.height;
  };
  addEventListener("pointermove", pos, { passive: true });
  addEventListener(
    "pointerdown",
    (e) => {
      pos(e);
      if (inside) ck = [tx, ty, 0];
    },
    { passive: true },
  );
  addEventListener(
    "pointerup",
    (e) => {
      if (e.pointerType === "touch") inside = false;
    },
    { passive: true },
  );
  document.addEventListener("mouseleave", () => (inside = false));
  new IntersectionObserver((a) => (vis = a[0].isIntersecting)).observe(trk);
  const prog = () => {
    const r = trk.getBoundingClientRect(),
      d = r.height - dg.offsetHeight;
    return d > 0 ? Math.min(1, Math.max(0, -r.top / d)) : 1;
  };
  function draw(t, dt) {
    const fade = RM ? 1 : 1 - sm(0, 0.1, prog()),
      o = fade > 0.001 ? "1" : "0";
    if (o !== op) {
      op = o;
      cv.style.opacity = o;
    }
    if (fade <= 0.001) return;
    sx += (mx - sx) * (1 - Math.exp(-dt * 2.5));
    sy += (my - sy) * (1 - Math.exp(-dt * 2.5));
    const on = !RM && inside && fade > 0.5 ? 1 : 0;
    he += (on - he) * (1 - Math.exp(-dt * (on ? 7 : 3.5)));
    const kp = 1 - Math.exp(-dt * 9);
    hx += (tx - hx) * kp;
    hy += (ty - hy) * kp;
    ck[2] += dt;
    gl.useProgram(pr);
    gl.uniform2f(U.M, sx, sy);
    gl.uniform2f(U.H, hx, hy);
    gl.uniform1f(U.HE, he);
    gl.uniform1f(U.F, fade);
    gl.uniform3f(U.CK, ck[0], ck[1], ck[2]);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, lb);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    for (const r of RIBS) {
      gl.uniform4f(U.RB, r[0], r[1], r[2], r[3]);
      gl.uniform1f(U.T, (T0 + t) * 0.8 * r[4]);
      gl.uniform1f(U.MODE, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, LINE);
      gl.uniform1f(U.MODE, 1);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, TOTAL);
      gl.uniform1f(U.MODE, 2);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, TOTAL);
    }
    if (he > 0.003) {
      gl.bindBuffer(gl.ARRAY_BUFFER, qb);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(U.MODE, 3);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }
  if (RM) {
    draw(0, 0);
    return;
  }
  function frame(ms) {
    requestAnimationFrame(frame);
    if (!vis) return;
    const t = ms / 1000,
      dt = Math.min(0.05, t - last);
    last = t;
    draw(t, dt);
  }
  requestAnimationFrame(frame);
})();
