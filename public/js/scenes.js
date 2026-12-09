/* Industry panels: ray-marched 3D scenes with soft shadows, ambient occlusion and studio reflections.
   One shared WebGL canvas; only the open panel animates, the others hold a still frame. */
(() => {
  const cs = [...document.querySelectorAll(".ip canvas")];
  if (!cs.length) return;
  const W = 960,
    H = 600,
    gc = document.createElement("canvas");
  gc.width = W;
  gc.height = H;
  const gl = gc.getContext("webgl");
  if (!gl) return;
  const HEAD = `precision highp float;uniform float T;uniform vec3 B;uniform vec3 A;
mat2 R(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
vec2 U(vec2 a,float d,float m){return d<a.x?vec2(d,m):a;}
float sph(vec3 p,float r){return length(p)-r;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 u=p-a,v=b-a;return length(u-v*clamp(dot(u,v)/dot(v,v),0.,1.))-r;}
float cyl(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.))-.015;}
float tor(vec3 p,float a,float b){return length(vec2(length(p.xz)-a,p.y))-b;}
float ell(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/length(p/(r*r));}
`;
  const MAP = [
    /* DNA */ `vec2 map(vec3 p){vec3 q=p;q.yz*=R(q.x*2.1+T*.8);vec2 d=vec2(length(vec2(abs(q.y)-.55,q.z))-.1,3.);
float x=mod(q.x,.27)-.135;d=U(d,length(vec2(x,q.z))-.035,8.);d.x=max(d.x,abs(q.y)-.66);d=U(d,length(vec3(x,abs(q.y)-.55,q.z))-.14,q.y>0.?1.:3.);
d.x=max(d.x,abs(p.x)-1.8)*.55;return d;}`,
    /* gears */ `float gear(vec3 p,float r,float n,float a){p.xy*=R(a);float l=length(p.xy),t=smoothstep(-.4,.4,sin(n*atan(p.y,p.x)))*.13;
float d=max(l-r-t,-(l-r*.22));d=max(d,-(length(vec2(l-r*.62,0.))-r*.16));return max(d,abs(p.z)-.14)*.6-.012;}
vec2 map(vec3 p){vec2 d=vec2(gear(p-vec3(-.55,0,0),.7,14.,T*.5),1.);return U(d,gear(p-vec3(.7,-.05,0),.45,9.,-T*.778+.2),2.);}`,
    /* car */ `vec2 map(vec3 p){p.xz*=R(.55+sin(T*.3)*.25);vec3 q=p-vec3(0,-.5,0);
float b=box(q,vec3(1.15,.22,.52),.18);float c=box(q-vec3(-.12,.3,0),vec3(.58,.24,.45),.22);vec2 d=vec2(min(b,c),3.);
d=U(d,box(q-vec3(-.12,.34,0),vec3(.46,.15,.465),.1),6.);vec3 w=vec3(abs(q.x)-.72,q.y+.2,abs(q.z)-.5);
d.x=max(d.x,-(length(w.xy)-.31));d=U(d,tor(w.xzy,.19,.09),6.);d=U(d,cyl(w.xzy,.12,.07),1.);
d=U(d,sph(vec3(q.x-1.13,q.y,abs(q.z)-.32),.075),5.);return d;}`,
    /* robot arm */ `vec2 map(vec3 p){p.xz*=R(sin(T*.5)*.5);float a=.5+sin(T*.8)*.2,b=2.+sin(T*1.1)*.3;
vec3 s=vec3(-.7,-.55,0),e=s+vec3(sin(a),cos(a),0)*.95,h=e+vec3(sin(b),cos(b),0)*.85;
vec2 d=vec2(cyl(p-vec3(-.7,-.85,0),.4,.15),6.);d=U(d,min(cap(p,s,e,.14),cap(p,e,h,.11)),8.);
d=U(d,min(sph(p-s,.22),min(sph(p-e,.18),sph(p-h,.13))),2.);d=U(d,box(p-h-vec3(0,-.3,0),vec3(.15),.03),4.);
d=U(d,cap(vec3(p.x,p.y,abs(p.z)),h,h+vec3(.05,-.3,.2),.03),1.);return d;}`,
    /* seedlings */ `vec2 map(vec3 p){vec2 d=vec2(box(p-vec3(0,-.9,0),vec3(1.8,.1,.55),.08),9.);
for(int i=0;i<4;i++){float f=float(i),h=.55+.3*sin(f*2.4+1.)+.08*sin(T*.7+f);vec3 q=p-vec3(-1.2+f*.8,-.8,0);
q.x-=sin(T+f)*.05*q.y;d=U(d,cap(q,vec3(0),vec3(0,h,0),.035),7.);
vec3 l=q-vec3(0,h,0);l.xz*=R(f);l.x=abs(l.x)-.2;l.xy*=R(-.45);d=U(d,ell(l,vec3(.25,.045,.15)),7.);}return d;}`,
    /* coins */ `vec2 map(vec3 p){vec2 d=vec2(9.,2.);for(int i=0;i<4;i++){float f=float(i),n=2.+f*2.;vec3 q=p-vec3(-1.05+f*.62,-.93,0);
float k=clamp(floor(q.y/.14+.5),0.,n);q.y-=k*.14;q.x+=sin(k*5.+f)*.018;d=U(d,cyl(q,.27,.045),2.);}
vec3 c=p-vec3(-.65,.55,.2);c.xz*=R(T*1.4);c=c.xzy;d=U(d,max(cyl(c,.36,.05),-cyl(c-vec3(0,.07,0),.26,.04)),2.);return d;}`,
    /* turbines */ `vec2 tb(vec3 p,float s,float a){p/=s;vec2 d=vec2(cap(p,vec3(0,-1.6,0),vec3(0,.25,0),.065-p.y*.015),8.);
d=U(d,cap(p,vec3(0,.25,-.1),vec3(0,.25,.18),.1),8.);vec3 q=p-vec3(0,.25,.2);
for(int i=0;i<3;i++){vec3 b=q;b.xy*=R(a+float(i)*2.0944);d=U(d,ell(b-vec3(0,.48,0),vec3(.09,.5,.025)),8.);}d.x*=s;return d;}
vec2 map(vec3 p){vec2 d=tb(p-vec3(-.45,.15,0),1.,T*1.6),e=tb(p-vec3(.85,-.2,-.7),.7,T*1.3+1.);
d=U(d,e.x,e.y);return U(d,sph(p-vec3(0,-5.2,-.5),4.2),7.);}`,
    /* atom */ `vec2 map(vec3 p){p.xz*=R(T*.25);vec2 d=vec2(9.,0.);for(int i=0;i<8;i++){float f=float(i);
vec3 o=(vec3(mod(f,2.),mod(floor(f/2.),2.),floor(f/4.))-.5)*.26;d=U(d,sph(p-o,.17),mod(f+floor(f/2.),2.)<1.?5.:3.);}
for(int k=0;k<3;k++){float f=float(k);vec3 q=p;q.xy*=R(f*1.047);q.yz*=R(1.15);d=U(d,tor(q,1.05,.014),1.);
float a=T*(1.3+f*.3)+f*2.;d=U(d,sph(q-vec3(cos(a),0,sin(a))*1.05,.09),4.);}return d;}`,
  ];
  const MAIN = `
vec3 env(vec3 r){vec3 c=mix(vec3(.025,.03,.06),vec3(.34,.4,.58),clamp(r.y*.55+.5,0.,1.))*(vec3(.6)+B*4.);
c+=vec3(3.4)*smoothstep(.78,.95,dot(r,normalize(vec3(.3,.9,.4))));
c+=vec3(1.3,1.7,2.2)*smoothstep(.72,.95,dot(r,normalize(vec3(-1,.15,.2))));
c+=vec3(2.4,1.7,1.1)*smoothstep(.8,.97,dot(r,normalize(vec3(1,.1,-.2))));
c+=vec3(.9,1.0,1.3)*smoothstep(.6,.9,dot(r,normalize(vec3(0,.35,1))))*.5;
c+=vec3(.02,.03,.08)*smoothstep(0.,-.8,r.y);return c;}
float march(vec3 o,vec3 r){float t=.1;for(int i=0;i<90;i++){float d=map(o+r*t).x;if(d<.002)return t;t+=d;if(t>9.)break;}return -1.;}
vec3 nor(vec3 p){vec2 e=vec2(.002,-.002);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
void main(){vec2 u=(gl_FragCoord.xy*2.-vec2(960,600))/600.;
vec3 o=vec3(0,.9,4.4),f=normalize(-o),s=normalize(cross(f,vec3(0,1,0))),r=normalize(f*2.5+s*u.x+cross(s,f)*u.y);
vec3 bg=mix(B*.22,B*(.0+1.),exp(-dot(u,u)*.6))*vec3(1.),c=bg,L=normalize(vec3(.5,.8,.6));
float t=march(o,r),fl=(-1.02-o.y)/r.y;
if(t>0.){vec3 p=o+r*t,n=nor(p),rf=reflect(r,n);float m=map(p).y;
vec3 a=vec3(.8,.83,.9);float me=1.,gloss=1.;
if(m>1.5)a=vec3(1.,.62,.16);if(m>2.5){a=A;me=0.;}if(m>5.5){a=vec3(.015,.017,.025);me=0.;gloss=.4;}
if(m>6.5){a=vec3(.015,.2,.04);me=0.;gloss=.5;}if(m>7.5){a=vec3(.65,.68,.74);me=0.;}if(m>8.5){a=vec3(.09,.045,.025);gloss=.1;}
float sh=1.,h=.04;for(int i=0;i<28;i++){float d=map(p+L*h).x;sh=min(sh,10.*d/h);h+=clamp(d,.04,.2);if(sh<.01||h>3.)break;}sh=clamp(sh,0.,1.);
float ao=1.;for(int i=1;i<5;i++){float k=float(i)*.07;ao-=max(0.,k-map(p+n*k).x)*.9;}ao=clamp(ao,0.,1.);
float di=max(dot(n,L),0.)*sh,fr=pow(1.-max(dot(n,-r),0.),5.),sp=pow(max(dot(n,normalize(L-r)),0.),mix(40.,170.,gloss))*sh*gloss*1.6;
vec3 bounce=vec3(.015,.025,.07)*max(-n.y*.7+.3,0.)*ao;vec3 metal=a*env(rf)*ao*(.6+.4*sh)+a*di*.25+a*bounce*2.+sp*2.;
vec3 plast=a*(di*1.4+mix(vec3(.05),vec3(.3),n.y*.5+.5)*(vec3(.55)+B*6.)*ao)+env(rf)*(.04+.7*fr)*gloss*ao+sp;
c=mix(plast,metal,me);if(m>3.5&&m<5.5)c=(m<4.5?vec3(.2,1.4,2.):vec3(2.2,1.1,.25))*(.6+.6*max(dot(n,-r),0.));}
else if(fl>0.){vec3 p=o+r*fl;float sh=1.,ao=clamp(map(p).x*1.6+.25,0.,1.),h=.05;
for(int i=0;i<28;i++){float d=map(p+L*h).x;sh=min(sh,8.*d/h);h+=clamp(d,.05,.25);if(sh<.01||h>3.)break;}
vec3 g=B*.55*(.35+.65*clamp(sh,0.,1.))*ao;vec3 rr=reflect(r,vec3(0,1,0));float q=march(p,rr);float ff=.06+.5*pow(1.-max(-r.y,0.),4.);g+=env(rr)*.05*ff*.0+ff*(q>0.?B*1.9*exp(-q*.8):env(rr)*.045);
c=mix(bg,g,exp(-dot(p.xz,p.xz)*.12));}
c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(.4545));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;gl_FragColor=vec4(c,1.);}`;
  /* per-industry colour palettes: [backdrop, accent plastic] */
  const PAL = [
    [
      [0, 0.07, 0.095],
      [0, 0.5, 0.62],
    ],
    [
      [0.1, 0.055, 0.008],
      [0.7, 0.3, 0.04],
    ],
    [
      [0.1, 0.014, 0.04],
      [0.8, 0.04, 0.07],
    ],
    [
      [0.055, 0.025, 0.11],
      [0.4, 0.2, 0.9],
    ],
    [
      [0.065, 0.08, 0.008],
      [0.5, 0.55, 0.05],
    ],
    [
      [0, 0.085, 0.04],
      [0.05, 0.55, 0.3],
    ],
    [
      [0, 0.045, 0.11],
      [0.1, 0.4, 0.9],
    ],
    [
      [0.1, 0.015, 0.075],
      [0.75, 0.08, 0.45],
    ],
  ];
  const sh = (t, s) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, s);
    gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS))
      console.error(gl.getShaderInfoLog(o));
    return o;
  };
  const vs = sh(
    gl.VERTEX_SHADER,
    "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",
  );
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const P = [],
    prog = (i) =>
      P[i] ||
      (P[i] = (() => {
        const p = gl.createProgram();
        gl.attachShader(p, vs);
        gl.attachShader(p, sh(gl.FRAGMENT_SHADER, HEAD + MAP[i] + MAIN));
        gl.bindAttribLocation(p, 0, "a");
        gl.linkProgram(p);
        return {
          p,
          T: gl.getUniformLocation(p, "T"),
          B: gl.getUniformLocation(p, "B"),
          A: gl.getUniformLocation(p, "A"),
        };
      })());
  const draw = (c, t) => {
    const q = prog(+c.dataset.s - 6);
    gl.useProgram(q.p);
    gl.uniform1f(q.T, t);
    const pl = PAL[+c.dataset.s - 6];
    gl.uniform3fv(q.B, pl[0]);
    gl.uniform3fv(q.A, pl[1]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    c._x.drawImage(gc, 0, 0);
    c._done = 1;
  };
  cs.forEach((c) => {
    c.width = W;
    c.height = H;
    c._x = c.getContext("2d");
  });
  let vis = false;
  new IntersectionObserver((e) => (vis = e[0].isIntersecting), {
    rootMargin: "200px",
  }).observe(cs[0].closest(".ind"));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frame = (ms) => {
    requestAnimationFrame(frame);
    if (!vis) return;
    const next = cs.find((c) => !c._done);
    if (next) draw(next, 2);
    const on = cs.find((c) => c.closest(".ip").classList.contains("on"));
    if (on && !still) draw(on, ms / 1000);
  };
  requestAnimationFrame(frame);
})();
