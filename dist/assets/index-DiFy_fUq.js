import{n as e,r as t,t as n}from"./three-renderer-sAcqCl0w.js";import{$ as r,A as i,D as a,E as o,F as s,Fn as c,H as l,L as u,Mn as d,Q as f,R as p,T as m,U as h,W as g,X as _,_ as v,a as y,c as b,ct as x,et as S,f as C,fn as ee,ft as w,gn as te,hn as ne,in as re,jn as ie,lt as T,nn as E,pn as D,pt as O,rt as k,s as A,tn as ae,tt as j,u as M,un as oe,ut as se,v as N,x as ce,yn as le,z as P}from"./three-core-Xe0Z_9Q3.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function F(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var I=34,ue=[{rays:108,radius:1},{rays:48,radius:.76},{rays:36,radius:.45}],L=3,R=1+ue.reduce((e,t)=>e+t.rays*L,0),de=[[[1,.43,.035],[1,.78,.16],[.04,.65,1]],[[.02,.67,1],[.05,1,.85],[1,.64,.11]],[[1,.32,.015],[1,.55,.04],[1,.9,.33]],[[.055,.38,1],[.09,.87,1],[1,.66,.09]],[[1,.66,.06],[1,.86,.34],[.02,.97,.56]],[[.04,.82,.94],[.36,.79,1],[1,.85,.4]],[[1,.78,.28],[1,.43,.03],[.12,.55,1]],[[.015,.96,.38],[.02,.82,.76],[1,.76,.15]]],fe=class extends v{journey;constructor(e){super(),this.journey=e}getPoint(e,t=new d){let{spiral:n,viewer:r}=this.journey,{x:i,y:a,z:o}=n.getPoint(e,t),s=Math.cos(r),c=Math.sin(r);return t.set(i*s-o*c,a,.56*(i*c+o*s))}},pe=`
  attribute vec3 ray;
  attribute vec3 tint;
  attribute vec3 fuse;
  uniform float progress;
  uniform float height;
  varying vec3 light;
  varying vec2 streak;
  varying vec2 sprite;
  varying vec4 trail;

  vec3 offset(float t) {
    // Air resistance slows the expanding shell as sparks fall.
    return ray * (1. - exp(-6.7 * t)) - vec3(0., (1.32 + .86 * fuse.y) * t * t, 0.);
  }

  void main() {
    float age = max(0., progress - fuse.x);
    float seed = fuse.y;
    float flash = float(fuse.z < 0.);
    float part = max(fuse.z, 0.);
    float twinkle = .81 + .19 * sin(39. * age + seed * 53.);
    float fade = 1. - smoothstep(.42 + .16 * seed, .86 + .14 * seed, age);
    // Sample different times along each spark's arc. Shorten the tail
    // gradually so the crown breaks into individual falling embers.
    float start = age * mix(.06 + .06 * seed, 1., smoothstep(.4, .93, age));
    float stepSize = 1. / ${L}.;
    vec3 tail = offset(mix(start, age, pow(part, 1.5)));
    vec3 head = offset(mix(start, age, pow(part + stepSize, 1.5)));
    vec4 view = modelViewMatrix * vec4(position + .5 * (head + tail), 1.);
    float pixels = height * projectionMatrix[1][1] / (-2. * view.z);
    streak = (mat3(modelViewMatrix) * (head - tail)).xy * pixels;
    float radius = mix(clamp(pixels * (.034 + .021 * seed), .94, 3.), pixels * .46, flash);
    float gain = clamp(pixels / 24., .44, 1.);
    // Let the central flash lead until the rays spread apart behind the whale.
    gain *= .1 + .9 * smoothstep(.02, .16, age);
    light = tint * mix(fade * twinkle * gain, 1.75 * exp(-11. * age), flash);
    float glint = smoothstep(.84, .98, seed) * smoothstep(.72, 1., twinkle);
    trail = vec4(part, stepSize, flash, glint);
    gl_PointSize = max(abs(streak.x), abs(streak.y)) + 6. * radius;
    sprite = vec2(gl_PointSize, radius);
    gl_Position = projectionMatrix * view;
  }
`,me=`
  varying vec3 light;
  varying vec2 streak;
  varying vec2 sprite;
  varying vec4 trail;
  void main() {
    vec2 p = (gl_PointCoord - .5) * vec2(1., -1.) * sprite.x + .5 * streak;
    float along = clamp(dot(p, streak) / max(.0001, dot(streak, streak)), 0., 1.);
    float d = length(p - along * streak) / sprite.y;
    vec2 end = abs(p - streak) / sprite.y;
    float tip = length(end);
    float taper = trail.x + trail.y * along;
    float line = exp(-2.4 * d * d) * (.06 + .8 * taper) * min(1., length(streak));
    float head = step(.99, trail.x + trail.y);
    float gleam = mix(.15, 1.9, head) + trail.z;
    float spark = gleam * (exp(-1.8 * tip * tip) + .32 * exp(-1.25 * tip));
    spark += head * trail.w * 2. * exp(-4. * min(end.x, end.y) - .68 * tip);
    float halo = exp(-1.35 * d) * (.16 * taper + .5 * trail.z);
    vec3 color = light * (spark + line + halo);
    // Partly mask the background so bright overlapping sparks keep their hue.
    float brightness = max(color.r, max(color.g, color.b));
    gl_FragColor = vec4(color, min(.75, .5 * brightness));
  }
`;function he(){let e=F(241225),t=new y,n=new i(I*R*3,3),r=new i(I*R*3,3),a=new i(I*R*3,3),o=new i(I*R*3,3);t.setAttribute(`position`,n),t.setAttribute(`fuse`,r),t.setAttribute(`ray`,a),t.setAttribute(`tint`,o);for(let t=0;t<I;t++){let n=de[t%de.length],i=e()*Math.PI*2,s=2.12+.25*e(),c=t*R;for(let[t,{rays:l,radius:u}]of ue.entries()){let[d,f,p]=n[t];for(let n=0;n<l;n++){let m=e(),h=2*(n+.5)/l-1,g=i+t+n*2.39996+.09*e(),_=s*(.9+.12*e())*u,v=Math.sqrt(1-h*h)*_,y=m>.88?.36:0;for(let e=0;e<L;e++,c++)a.setXYZ(c,v*Math.cos(g),h*_,v*Math.sin(g)),o.setXYZ(c,d+y,f+y,p+y),r.setXYZ(c,0,m,e/L)}}o.setXYZ(c,1,.9,.56),r.setZ(c,-1)}let s={progress:{value:0},height:{value:1}},c=new O(t,new D({uniforms:s,vertexShader:pe,fragmentShader:me,transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));c.frustumCulled=!1,c.visible=!1;let l=new Float32Array(I),u=new d,f;function p(e){let{spiral:t}=e,i=new fe(e),a=(i.getLength()-2.3)/I;for(let e=0;e<I;e++){let o=i.getUtoTmapping(0,(e+.5)*a);t.getPoint(o,u),l[e]=o/t.halfTurn;for(let t=e*R;t<(e+1)*R;t++)n.setXYZ(t,u.x,u.y,u.z),r.setX(t,l[e])}n.needsUpdate=r.needsUpdate=!0}function m(e,n,r){if(c.visible=!1,!e||n<e.spiralStart||n>=e.launch)return;e!==f&&(f=e,p(e));let i=e.spiralProgress(n)/e.spiral.halfTurn+Math.max(0,n-e.touch)/(e.launch-e.touch),a=0;for(;a<I&&l[a]<=i-1;)a++;let o=a;for(;o<I&&l[o]<=i;)o++;a!==o&&(t.setDrawRange(a*R,(o-a)*R),s.progress.value=i,s.height.value=r,c.visible=!0)}return{bursts:c,update:m}}function ge(e,t,n,r){let i=document.querySelector(`#whale-invite`),{whale:a,spine:o}=n,s=[[1.55,0,0,1.53,0],[2.45,0,0,.94,0],[.28,0,0,1.27,0],[-.85,0,0,.93,3],[-1.9,0,0,.56,6],[-2.8,0,0,.48,8],[-3.45,0,0,.64,9],...[-1,1].flatMap(e=>[[-.3,-.6,e*1.82,.78,0],[-1.06,-1,e*2.45,.72,0],[-3.64,0,e*.8,.6,9],[-4.06,.12,e*1.35,.45,9]])].map(([e,t,n,r,i])=>({local:new d(e,t,n),center:new d,joint:i,radius:r,pixels:0}));function c(e,t){return s.some(({center:n,pixels:r})=>n.z>=-1&&n.z<=1&&Math.hypot(n.x-e,n.y-t)<=r+6)}let l,u=!1,f=-1e3,p=-1e3;e.addEventListener(`pointerdown`,e=>{l=void 0,!u&&e.isPrimary&&e.button===0&&(e.target===i||c(e.clientX,e.clientY))&&(l={x:e.clientX,y:e.clientY,id:e.pointerId})}),e.addEventListener(`pointermove`,e=>{l&&Math.hypot(e.clientX-l.x,e.clientY-l.y)>7&&(l=void 0),e.pointerType===`mouse`&&(f=e.clientX,p=e.clientY)}),e.addEventListener(`pointerleave`,()=>{f=p=-1e3}),e.addEventListener(`pointercancel`,()=>{l=void 0}),e.addEventListener(`pointerup`,e=>{l?.id===e.pointerId&&Math.hypot(e.clientX-l.x,e.clientY-l.y)<=7&&r(),l=void 0}),i.addEventListener(`click`,e=>{e.detail===0&&r()});function m(n){if(u=n,n){i.hidden=!0,e.classList.remove(`inviting`);return}let r=e.clientWidth,l=e.clientHeight;for(let e of s){let{center:n,local:i,joint:s,radius:c}=e;n.copy(i).applyMatrix4(o[s]).applyMatrix4(a.matrixWorld).applyMatrix4(t.matrixWorldInverse),e.pixels=c*l*t.projectionMatrix.elements[5]/(-2*n.z),n.applyMatrix4(t.projectionMatrix),n.x=(n.x+1)*r/2,n.y=(1-n.y)*l/2}e.classList.toggle(`inviting`,c(f,p));let{center:d,pixels:m}=s[0];if(i.hidden=d.z<-1||d.z>1||d.x<-m||d.x>r+m||d.y<-m||d.y>l+m,i.hidden)return;let h=i.offsetWidth,g=i.offsetHeight,v=_.clamp(d.x-h/2,10,r-h-10),y=d.y-m-g<28,b=y?d.y+m+20:d.y-m-g-20;i.classList.toggle(`below`,y),i.style.setProperty(`--tail`,_.clamp(d.x-v,18,h-18)+`px`),i.style.transform=`translate3d(`+v+`px,`+_.clamp(b,8,l-g-8)+`px,0)`}return m}var z=new n,B=320,V=17.8,_e=18;function H(e){return V+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function ve(e,t){let n=[],r=[],a=[];for(let i=0;i<=e;i++)for(let o=0;o<=B;o++){let s=o/B,c=t(s*2*Math.PI,i);if(n.push(c.x,c.y,c.z),r.push(s,i/e),i===e||o===B)continue;let l=i*321+o,u=l+B+1;a.push(l,l+1,u,u,l+1,u+1)}let o=new y;return o.setAttribute(`position`,new i(n,3)),o.setAttribute(`uv`,new i(r,2)),o.setIndex(a),o.computeVertexNormals(),o}function ye(){return ve(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),i=e+n*.31+.05*Math.sin(e*5+n*8),a=Math.cos(i),o=Math.sin(i),s=Math.sin(Math.PI*n)**.65,c=Math.abs(z.noise(8*a,8*o,2*n+5)),l=z.noise(3.4*a,3.4*o,3*n),u=z.noise(28*a,28*o,5*n),f=(1-n**1.58)**1.04,p=Math.max(0,(H(e)-.13)*f+s*(l*2.9-c*2.6+u*.73-.38)),m=-.18-_e*n+s*(z.noise(6*a,6*o,4*n)*1.24+u*.42);return new d(p*Math.cos(e)+r*1.28,m,p*Math.sin(e)-r*.67)})}function be(){return ve(7,(e,t)=>{let n=H(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,i=.19*z.noise(11*Math.cos(e),11*Math.sin(e),2),a=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],o=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],s=Math.max(0,(t-2)/5);return new d(a*Math.cos(e),o+s*(r+i),a*Math.sin(e))})}var xe=`
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,Se=`
  uniform sampler2D grainMap;
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;

  float noise2(vec2 p) {
    return texture2D(grainMap, p / 256.).r;
  }
  float fbm(vec2 p) {
    return noise2(p) * .52 + noise2(p * 2.07 + 5.) * .27
      + noise2(p * 4.31) * .14 + noise2(p * 9.12) * .07;
  }
`,Ce=Se+`
  void main() {
    vec3 V = normalize(cameraPosition - vPosition);
    vec3 facet = normalize(cross(dFdx(vPosition), dFdy(vPosition)));
    vec3 N = normalize(mix(vNormal, facet, .38));
    vec2 p = vec2(vUv.x * 256., vUv.y * 19.);
    p.x += 8. * vUv.y + 5. * fbm(p * .12) + 1.2 * fbm(p * .75);
    p.y += fbm(p * .24);
    float ridges = fbm(p * vec2(1.6, .65));
    float fine = fbm(p * vec2(5., 1.5));
    float frost = fbm(vPosition.xy * 2. + vPosition.z * .7);
    float vein = abs(fbm(p * .36 + frost * .45) - .49);
    float crack = exp(-vein * 115.) * (.2 + .8 * fine);
    float streak = smoothstep(.52, .84, ridges * .78 + .22 * fine);
    float rim = pow(1. - max(dot(N, V), 0.), 2.6);
    float sun = max(dot(N, normalize(vec3(-.8, .28, .25))), 0.);
    float fill = max(dot(N, normalize(vec3(.82, .1, -.42))), 0.);
    float light = sun * .47 + fill * .32 + .72 * exp(-vUv.y * 6.);
    light += .12 * (frost - .5) + .2 * (ridges - .5) + .25 * rim;
    vec3 ice = mix(vec3(.008,.066,.205), vec3(.045,.395,.655), smoothstep(-.1,.54,light));
    ice = mix(ice, vec3(.32,.85,1.), smoothstep(.40,1.07,light));
    ice += vec3(.35,.68,.85) * (streak * .72 + crack * .43 + fine * .08) * (.36 + light);
    ice += vec3(.51,.8,.97) * (rim * .42 + .35 * pow(sun, 12.));
    ice += vec3(.15,.38,.5) * pow(vUv.y, 5.);
    gl_FragColor = vec4(ice, 1.);
  }
`,we=Se+`
  void main() {
    vec2 p = vPosition.xz;
    float d = length(p);
    vec3 N = normalize(vNormal);
    float crystal = noise2(p * 98.);
    float drift = fbm(p * 1.45) + .14 * noise2(p * 16.);
    float light = clamp(.24 + .55 * N.y - .19 * N.x + .11 * drift, 0., 1.);
    vec3 snow = mix(vec3(.26,.57,.85), vec3(.94,.99,1.), light);
    float shade = smoothstep(3.2, 10.4, d + (drift - .5) * 1.6);
    float moon = smoothstep(4., 9., length(p - vec2(2.7, -1.8)) + drift);
    snow *= mix(vec3(.50,.63,.79), vec3(.84,.94,1.), shade);
    snow *= mix(vec3(.76,.85,.97), vec3(1.), moon);
    float glow = exp(-pow(abs(d-7.) * .58, 2.)) * (.24 + .76 * fbm(p * 1.1));
    snow += vec3(.14,.09,.12) * glow;
    snow += .065 * (drift - .55) + .032 * (crystal - .5);
    snow += .17 * smoothstep(.94, 1., crystal) * shade;
    gl_FragColor = vec4(snow, 1.);
  }
`;function Te(){let e=new s,t=F(204),n=Uint8Array.from({length:65536},()=>t()*256),i=new ce(n,256,256,E);i.minFilter=i.magFilter=g,i.wrapS=i.wrapT=re,i.needsUpdate=!0;let a={grainMap:{value:i}};e.add(new r(ye(),new D({vertexShader:xe,fragmentShader:Ce,uniforms:a})),new r(be(),new D({vertexShader:xe,fragmentShader:we,uniforms:a})));let o=new P(new C(1,1,6),new S({color:9557750}),230),c=new x;for(let e=0;e<o.count;e++){let n=t()*Math.PI*2,r=H(n)-.055,i=.19+t()**3*1.2,a=.022+i*.067;c.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),c.rotation.set(Math.PI+t()*.08,n,.07*t()),c.scale.set(a,i,a),c.updateMatrix(),o.setMatrixAt(e,c.matrix)}return e.add(o),e}var Ee=Math.PI*2,De=10,Oe=.28,ke=.38,U=13.4,W=10.6,G=Ee/2.45,K=new d(1.6,-2.2,0);function Ae(){let e=[],t=[],n=[];function r(r,i,a,o){let s=e.length/3;for(let c=0;c<=r;c++){let l=.5-.5*Math.cos(Math.PI*c/r);for(let u=0;u<i;u++){let d=Ee*u/i;if(e.push(...o(l,Math.cos(d),Math.sin(d))),t.push(a,l),c===r)continue;let f=s+c*i+u,p=s+c*i+(u+1)%i;n.push(f,f+i,p,p,f+i,p+i)}}}r(88,64,0,(e,t,n)=>{let r=3.25-6.48*e,i=Math.max(0,(1.45-r)/4.68),a=r>1.45?Math.sqrt(Math.max(0,1-((r-1.45)/1.8)**2)):.087+.913*Math.cos(i*Math.PI/2)**2;return[r,1.37*a*t,1.46*a*n]});for(let e of[-1,1])r(32,24,1,(t,n,r)=>{let i=Math.sqrt(1-t*t),a=e*r*(.35+.38*t)*i,o=n*.155*i;return[.5-1.52*t-.35*t*t+a,-.17-.7*t-.38*t*t+o,e*(1.05+1.66*t+.68*a+.55*o)]}),r(36,22,2,(t,n,r)=>{let i=-2.88-1.42*t**1.78,a=-3.52-.78*t-.26*Math.sin(Math.PI*t);return[(i+a+e*r*(i-a))*.5,.18*t*t+.135*n*(1-t**2),e*t*1.65]});r(24,16,3,(e,t,n)=>[-1.17-.9*e+.12*Math.sin(e*Math.PI)-.55*(1-e)**.65*n,.37+.67*e,.15*t*(1-e)]);let a=new y;return a.setAttribute(`position`,new i(e,3)),a.setAttribute(`section`,new i(t,2)),a.setIndex(n),a.computeVertexNormals(),a}var je=`
  attribute vec2 section;
  uniform mat4 spine[${De}];
  uniform float beat;
  uniform float hug;
  uniform vec3 cradle;
  varying vec2 part;
  varying vec3 skin;
  varying vec3 n;
  varying vec3 viewDir;
  varying float starlight;

  mat2 rotate2d(float a) {
    return mat2(cos(a), sin(a), -sin(a), cos(a));
  }

  void main() {
    skin = position;
    part = section;
    vec3 pos = position;
    vec3 norm = normal;
    if (section.x == 1.) {
      // Sweep each fin forward at the shoulder before curling the tip in.
      float side = sign(pos.z);
      float a = side * (.25 * sin(beat + 1.45 - .82 * section.y) - .06 * side * cos(beat));
      vec3 pivot = vec3(.5, -.17, side * 1.05);
      mat2 sweep = rotate2d(-side * 1.08 * smoothstep(0., .82, hug));
      float fold = smoothstep(.22, 1., hug);
      mat2 paddle = rotate2d(mix(a, side * (.14 + 1.2 * section.y), fold));
      pos -= pivot;
      pos.xz = sweep * pos.xz;
      pos.yz = paddle * pos.yz;
      pos += pivot;
      norm.xz = sweep * norm.xz;
      norm.yz = paddle * norm.yz;
    } else {
      float s = clamp((${Oe} - pos.x) / ${ke}, 0., 9.);
      int j = min(int(s), 8);
      mat4 pose = spine[j] + (spine[j+1] - spine[j]) * (s - float(j));
      pos = (pose * vec4(pos, 1.)).xyz;
      norm = mat3(pose) * norm;
    }
    vec3 toStar = cradle - pos;
    starlight = hug * (.28 + max(0., dot(norm, normalize(toStar)))) / (1. + dot(toStar, toStar));
    vec4 world = modelMatrix * vec4(pos, 1.);
    n = mat3(modelMatrix) * norm;
    viewDir = cameraPosition - world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Me=`
  varying vec2 part;
  varying vec3 skin;
  varying vec3 n;
  varying vec3 viewDir;
  varying float starlight;
  uniform float blink;

  float disc(vec2 p, vec2 radius) {
    float d = length(p / radius);
    float aa = max(.01, fwidth(d) * .57);
    return 1. - smoothstep(1. - aa, 1. + aa, d);
  }

  vec3 face(vec3 color) {
    // Angular coordinates keep the eyes and smile wrapped around the snout.
    float u = 1.46 * atan(abs(skin.z) * 1.8, (skin.x - 1.45) * 1.46);
    vec2 p = vec2(u, skin.y);
    vec2 eye = p - vec2(1.045, .079);
    vec2 cheek = p - vec2(1.3, -.207);
    color = mix(color, vec3(1., .49, .66), .85 * exp(-dot(cheek * vec2(4., 13.), cheek * vec2(4., 13.))));
    color = mix(color, vec3(1., .73, .75), .48 * disc(cheek, vec2(.15, .042)));

    vec3 ink = vec3(.036, .064, .165);
    float brow = disc(vec2(eye.x, eye.y - .39 + 1.02 * eye.x * eye.x), vec2(.144, .023));
    color = mix(color, ink, .8 * brow);
    vec2 q = vec2(eye.x, (eye.y + blink * (.03 + eye.x * eye.x * 1.85)) / (1. - .9 * blink));
    vec3 iris = mix(ink, vec3(.09, .55, .86), .82 * smoothstep(.015, .22, -q.y));
    iris = mix(iris, vec3(.015, .034, .088), disc(q - vec2(0., .04), vec2(.162, .178)));
    float spark = disc(q - vec2(.055, .087), vec2(.063)) + disc(q + vec2(.077, .043), vec2(.029));
    iris = mix(iris, vec3(1.), min(1., spark) * (1. - blink));
    color = mix(color, iris, disc(q, vec2(.199, .242)));

    float curve = u * u / .19;
    float edge = max(p.y + .173 - .084 * curve, -.338 + .249 * curve - p.y);
    float aa = max(.004, fwidth(edge) * .55);
    vec3 mouth = mix(ink, vec3(1., .43, .56), disc(p - vec2(0., -.36), vec2(.33, .101)));
    return mix(color, mouth, 1. - smoothstep(.012 - aa, .012 + aa, edge));
  }

  void main() {
    vec3 N = normalize(n);
    vec3 V = normalize(viewDir);
    vec3 L = normalize(vec3(-.46, .89, .38));
    float rim = pow(1. - clamp(dot(N, V), 0., 1.), 2.4);
    float moon = max(dot(N, L), 0.);
    vec3 blue = mix(vec3(.085, .27, .68), vec3(.16, .68, .99), smoothstep(-.35, .86, N.y));
    blue = mix(blue, vec3(.39, .87, 1.), .51 * moon);
    vec3 color = blue;
    if (part.x < .5) {
      float x = skin.x;
      float lip = -.06 - .37 * smoothstep(-3., 1.1, x) + .275 * smoothstep(1.92, 3.25, x);
      float aa = max(.008, fwidth(skin.y) * .63);
      float bib = 1. - smoothstep(lip - aa, lip + aa, skin.y);
      vec3 pearl = mix(vec3(.55, .73, .97), vec3(.99, 1., 1.), .62 + .36 * N.y + .22 * moon);
      float pleat = sin(6.8 * skin.z * (1. + .11 * x));
      pearl -= vec3(.085, .045, .018) * exp(-27. * pleat * pleat) * smoothstep(-1., 1., x);
      color = mix(color, pearl, bib);

      vec2 p = vec2(x, atan(skin.y, abs(skin.z)));
      float spots = disc(p - vec2(1.49, .67), vec2(.16, .083));
      spots += disc(p - vec2(1.22, .85), vec2(.086, .057));
      spots += disc(p - vec2(.86, .52), vec2(.091, .049));
      spots += disc(p - vec2(.38, .69), vec2(.145, .073));
      spots += disc(p - vec2(-.18, .45), vec2(.106, .067));
      spots += disc(p - vec2(-.72, .55), vec2(.073, .054));
      color = mix(color, vec3(.72, .98, 1.), .78 * spots);
    } else {
      color = mix(blue, vec3(.23, .84, 1.), .13 + .42 * part.y);
      color *= .77 + .23 * smoothstep(0., .74, part.y);
    }
    color += vec3(.22, .38, .48) * rim + vec3(.25, .27, .23) * pow(max(dot(N, normalize(V+L)), 0.), 39.);
    if (part.x < .5 && skin.x > 1.46 && abs(skin.y) < .7) color = face(color);
    gl_FragColor = vec4(color + starlight * vec3(.38, .19, .04), 1.);
  }
`;function Ne(e){return Ee*e/16-.86+.021*Math.sin(G*e)}function Pe(e){return Ee/16+.021*G*Math.cos(G*e)}function Fe(e,t,n){let r=G*e,i=Ne(e)+n,a=14.1-3.85*Math.cos(i+.26)+1.28*Math.sin(2*i+.05);return t.set(U*Math.sin(i),a+.19*Math.sin(r),W*Math.cos(i)),i}function Ie(){let e=new P(new ne(1,16,12),new D({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 n;
      void main() {
        n = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying vec3 n;
      void main() {
        vec3 N = normalize(n);
        float rim = pow(1. - max(N.z, 0.), 1.2);
        float glint = pow(max(0., dot(N, normalize(vec3(-.48,.52,.7)))), 38.);
        vec3 tint = mix(vec3(.72,.61,1.), vec3(.29,.92,1.), .5 + .5 * N.y);
        gl_FragColor = vec4(tint + glint, .06 + .8 * rim + glint);
      }
    `}),4);e.frustumCulled=!1;let t=new d,n=new f,r=[.165,.088,.22,.12];function i(i,a){e.count=0;for(let o=0;o<r.length;o++){let s=(i+1.45-o*.36)%4.9;if(s>2.6)continue;let c=Fe(i-s,t,a);t.x+=Math.cos(c)*(1.15+.55*s)+.25*Math.sin(s*2+o),t.z-=Math.sin(c)*(1.15+.55*s),t.y+=1.27+s*(1.55+.16*o);let l=r[o]*Math.min(1,s*4,(2.6-s)*1.5);n.makeScale(l,l,l).setPosition(t),e.setMatrixAt(e.count++,n)}e.instanceMatrix.needsUpdate=!0}return{bubbles:e,update:i}}function Le(){let e=Array.from({length:De},()=>new f),t={spine:{value:e},beat:{value:0},blink:{value:0},hug:{value:0},cradle:{value:K}},n=new r(Ae(),new D({uniforms:t,vertexShader:je,fragmentShader:Me})),i=Ie(),o=new a,s=new d,c=new d;function l(r,a=0,l=1,u=0){let d=G*r,f=Fe(r,n.position,a),p=U*Math.cos(f),m=-10.6*Math.sin(f),h=3.85*Math.sin(f+.26)+2.56*Math.cos(2*f+.05),g=Math.atan2(h,Math.hypot(p,m))+.085*Math.cos(d),_=.14+.115*Math.sin(f*2+.45)+.08*Math.sin(d);n.rotation.set(_,Math.atan2(-m,p),g,`YZX`),t.beat.value=d,t.hug.value=u;let v=(r+1.7)%5.35-2.675;t.blink.value=Math.exp(-v*v*128),i.update(r,a);for(let t=1;t<De;t++){let n=t/9,r=n*(.25+.59*n)*Math.sin(d-2.55*n);o.set(.29*n,-.32*n,r*l,`YZX`),s.set(Oe-(t-.5)*ke,0,0),c.copy(s).applyMatrix4(e[t-1]),e[t].makeRotationFromEuler(o),e[t].setPosition(c.sub(s.applyMatrix4(e[t])))}}return l(0),{whale:n,bubbles:i.bubbles,spine:e,update:l}}var{lerp:q,smoothstep:J,clamp:Re}=_,ze=Math.PI*2,Be=2.22,Ve=3.7,He=10.5,Ue=17,We=.27,Ge=3.25*Math.cos(We)+.42,Ke=3.25*Math.sin(We),qe=1.31,Je=e=>Math.atan2(Math.sin(e),Math.cos(e)),Y=e=>J(e,0,1),Ye=3,Xe=Ye*ze,Ze=10.8,Qe=.085,$e=1-.75*Qe,X=.5*Xe/(Ze*$e);function et(e){return e<Qe?(.5*e+.25*e*e/Qe)/$e:e>.915?1-(1-e)**2/(2*Qe*$e):(e-.25*Qe)/$e}var tt=class extends v{side;top;halfTurn=.5/Ye;constructor(e,t){super(),this.side=e,this.top=t}getPoint(e,t=new d){let n=this.side+Xe*e,r=q(Ge,He,(1-e)**1.08);return t.set(r*Math.sin(n),q(Ve,this.top,e),r*Math.cos(n))}},nt=class{viewer;startY;tilt;roll;azimuth;speed;side;carrySide;home;contactY;diveEnd;spiralStart;spiral;touch;launch;apex;lap;land;end;lapAngle;phase;camera=new se;view=new te;focus=new d;constructor(e,t,n,r){this.viewer=n;let{position:i,rotation:a}=e.whale;this.startY=i.y,this.tilt=a.z,this.roll=a.x,this.home=t.position.y,this.contactY=t.getWorldPosition(new d).y-Ke,this.azimuth=Math.atan2(i.x/U,i.z/W),this.speed=Pe(r),this.diveEnd=2.2+(i.y-9)*.085;let o=this.azimuth+this.diveEnd*(this.speed+2*X)/3+.9*X,s=Je(o-n),c=0;s<-2.3?c=-2.3-s:Math.abs(s)<1.45?c=1.45-s:s>2.3&&(c=ze-2.3-s),this.side=o+c;let l=Je(this.side-n);this.carrySide=this.side-l+Math.sign(l)*(Math.PI-.12),this.spiralStart=this.diveEnd+.9+c/X,this.spiral=new tt(this.side,this.contactY),this.touch=this.spiralStart+Ze,this.launch=this.touch+1.25,this.apex=this.launch+1.8,this.lap=this.apex+2,this.land=this.apex+8.25,this.end=this.lap+8,this.lapAngle=Math.atan2(Math.sin(this.side)/U,Math.cos(this.side)/W),this.phase=this.lapAngle+ze-Ne(r+this.end)}spiralProgress(e){return et(Re((e-this.spiralStart)/Ze,0,1))}pose(e,t,n,r){let{whale:i,bubbles:a}=n,o=i.position,s=Re((e-this.lap)/(this.end-this.lap),0,1),c=s*s*(2.5-1.5*s),l=e>=this.end?this.phase:this.lapAngle+ze*c-Ne(t),u=1-.67*J(e,0,.55)+.67*J(e,this.spiralStart,this.spiralStart+1.4),d=J(e,this.touch,this.launch-.15),f=d*(1-J(e,this.apex-.38,this.apex+.24));n.update(t,l,u,f),a.visible=e>=this.end;let p=Re((e-this.launch)/(this.apex-this.launch),0,1),m=J(e,this.apex,this.land),h=Ue*p*p*(2.45-1.45*p),g=q(.44,.68,J(p,.04,.88)),_=K.x*Math.cos(g)-K.y*Math.sin(g),v=this.contactY+Ke-K.x*Math.sin(g)-K.y*Math.cos(g);r.position.y=this.home+h*(1-m),r.rotation.y=this.viewer*J(e,this.touch-2.2,this.touch)*(1-m)+ze*m;let y=Math.exp(-(((e-this.touch-.15)/.23)**2));r.scale.setScalar(1+.15*y-.16*f),e>=this.land&&(r.position.y=this.home,r.rotation.y=0,r.scale.setScalar(1));let b=Math.sin(t*2.58);if(e<this.spiralStart){let t=Math.min(1,e/this.diveEnd),n=q(this.speed,X,t*(2-t)),r=this.azimuth+this.diveEnd*t*(this.speed+(X-this.speed)*t*(1-t/3))+Math.max(0,e-this.diveEnd)*X,a=Math.sin(r),s=Math.cos(r),c=q(U,He,Y(t)),l=q(W,He,Y(t)),u=6*t*(1-t)/this.diveEnd,d=c*s*n+(He-U)*a*u,f=-l*a*n+(He-W)*s*u,p=J(e,this.diveEnd,this.spiralStart);o.set(c*a,q(this.startY,Be,Y(t))+1.48*p,l*s);let m=Math.atan2((Be-this.startY)*u,Math.hypot(d,f)),h=q(this.tilt,m,J(t,0,.22))+.16*p;i.rotation.set(q(this.roll,.13,Y(t))+.13*Math.sin(Math.PI*t),Math.atan2(-f,d),h,`YZX`)}else if(e<this.apex){let t=this.spiralProgress(e),n=this.side+Xe*t+(this.carrySide-this.side)*d,r=J(t,0,.06),a=J(t,.932,1),s=n+q(.052*r,Math.PI/2,a),c=q(.16+.085*b*r,We,a),l=q(.13,.26+.075*b,r);if(e<this.touch)this.spiral.getPoint(t,o);else{let e=q(Ge,_,d);o.set(e*Math.sin(n),q(this.contactY,v,d)+h,e*Math.cos(n))}i.rotation.set(l*(1-a),s,q(c,g,d),`YZX`)}else if(e<this.lap){let t=(e-this.apex)/(this.lap-this.apex),n=Math.sin(Math.PI*t);o.set(q(_*Math.sin(this.carrySide),qe*U*Math.sin(this.lapAngle),Y(t)),q(v,this.contactY-5,Y(t))+Ue+3.3*n,q(_*Math.cos(this.carrySide),qe*W*Math.cos(this.lapAngle),Y(t)));let r=q(this.carrySide,this.side,J(t,0,.48))-Math.PI/2,a=Math.atan2(W*Math.sin(this.lapAngle),U*Math.cos(this.lapAngle)),s=Math.sign(this.side-this.carrySide)*(Math.PI*(1-J(t,0,.42))+.23*n);i.rotation.set(s,r+Je(a-r)*J(t,.48,1),q(Math.PI-g,-.53,J(t,0,.8)),`YZX`)}else{let e=J(s,.64,1);o.x*=q(qe,1,e),o.z*=q(qe,1,e),o.y=q(o.y,this.contactY+Ue-5,(1-s)**1.65),i.rotation.z=q(-.53,i.rotation.z,J(s,0,.9)),i.rotation.x*=J(s,0,.16)}}frame(e,t,n){let r=J(e,0,q(.45,this.spiralStart,J(t.position.distanceTo(n),5,60)))*(1-J(e,this.end-2.4,this.end)),i=J(e,this.touch-.8,this.apex+.42),a=i*(1-J(e,this.lap-.2,this.end-1)),o=J(e,this.touch-2.6,this.launch-.35)*(1-J(e,this.launch+.4,this.lap)),s=54+25*J(e,this.apex-.55,this.lap),c=q(Math.max(62+10*i,s/t.aspect),Math.max(36,28/t.aspect),o);this.camera.copy(t);let l=this.camera.position.sub(n),u=this.view.setFromVector3(l);u.radius=q(u.radius,c,r),u.phi=q(u.phi,1.47,r),l.setFromSpherical(u);let d=J(e,this.launch,this.apex),f=q(13.25+15.5*a,24.6+Ue*d,o);return this.focus.set(0,f,0).lerp(n,1-r),l.add(this.focus),this.camera.lookAt(this.focus),this.camera}};function rt(e,t){let n=V+2,i=new T(-n,n,n,-n,0,30);i.position.y=28,i.rotation.x=-Math.PI/2;let a=new ee;a.background=new M(0);let o=new j({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof r)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:i}=e.material;t.material=i?new j({map:n,alphaTest:i,side:2}):o,a.add(t)});let s=new c(512,512),l=new Uint8Array(1048576),u=e.getRenderTarget();return e.setRenderTarget(s),e.render(a,i),e.readRenderTargetPixels(s,0,0,512,512,l),e.setRenderTarget(u),s.dispose(),a.children.forEach(e=>{e instanceof P&&e.dispose(),e instanceof r&&e.material!==o&&e.material.dispose()}),o.dispose(),(e,t)=>{let r=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(r<0||r>=512||a<0||a>=512)return-1/0;let o=l[4*(a*512+r)];return o?i.position.y-i.far*(1-o/255):-1/0}}var it=112,at=`
  uniform float seconds;
  uniform float height;
  uniform float islandSize;
  attribute vec2 traits;
  attribute float settled;
  varying vec4 flake;
  varying vec3 light;
  varying vec2 tilt;

  void main() {
    float seed = traits.y;
    vec3 p = position;
    float fade;
    if (settled < 0.) {
      // Tile open-air flakes in world space around a point ahead of the
      // viewer. Fade before wrapping so panning never drags the snow along.
      vec3 back = vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z);
      vec3 centre = cameraPosition - 52. * back;
      float wind = seconds * .47 + seed;
      p += vec3(.72 * sin(wind), -seconds * (.96 + .32 * cos(seed * 3.)), .6 * cos(wind));
      const float span = ${it}.;
      vec3 local = mod(p - centre + .5 * span, span) - .5 * span;
      p = centre + local;
      fade = 1. - smoothstep(.375 * span, .5 * span, length(local));
      // Only the collision-aware flakes should land on the island.
      fade *= smoothstep(islandSize + 2., islandSize + 9., length(p.xz));
    } else {
      fade = smoothstep(-53., -35., p.y) * (1. - smoothstep(42., 60., p.y));
    }
    vec4 view = modelViewMatrix * vec4(p, 1.);
    float depth = -view.z;
    float flutter = sin(seconds * .86 + seed);
    float turn = seed + seconds * (.11 + .3 * sin(seed * 5.)) + flutter * .34;
    float gleam = pow(.5 + .5 * sin(seed * 17. + seconds * (1.1 + .52 * sin(seed))), 8.);
    float rest = smoothstep(.0, .13, settled);
    float landing = smoothstep(.0, .08, settled) * (1. - smoothstep(.08, .4, settled));
    fade *= smoothstep(7., 28., depth) * (1. - smoothstep(.14, 1., settled));
    float pixels = height * projectionMatrix[1][1] / (2. * max(depth, 1.));
    float size = clamp(traits.x * pixels, 1.8, height * .029);
    size = mix(size, clamp(pixels * (.23 + .22 * landing), 3., 12.), rest);
    float crystal = smoothstep(7., 14., size) * (1. - rest);
    float glow = .55 + .12 * sin(seed * 31.) + .33 * gleam + .45 * landing;
    // Let the projected crystal tilt in the breeze as the camera orbits.
    float yaw = seed * 3. + .32 * seconds + flutter;
    vec3 normal = normalMatrix * normalize(vec3(cos(yaw), .74 + .5 * flutter, sin(yaw)));
    tilt = normalize(normal.xy + .00001) * sqrt(.68 * (1. - abs(normal.z)));
    flake = vec4(turn, crystal, 1. / size, .5 + .5 * sin(seed * 7.));
    light = vec3(fade * glow, gleam * (1. - .58 * crystal) + landing, rest);
    gl_PointSize = size * 2.8;
    gl_Position = projectionMatrix * view;
  }
`,ot=`
  varying vec4 flake;
  varying vec3 light;
  varying vec2 tilt;
  float twig(vec2 p, vec2 start, vec2 end) {
    vec2 branch = end - start;
    float t = clamp(dot(p - start, branch) / dot(branch, branch), 0., 1.);
    return length(p - start - t * branch);
  }
  void main() {
    vec2 uv = (gl_PointCoord - .5) * vec2(2.8, -2.8);
    float r = length(uv);
    if (r > 1.4) discard;
    float snow = exp(-10. * r * r);
    // Fold into twelve sectors to draw a rotating, six-armed crystal.
    // At a distance the fine branches dissolve into a soft fleck.
    if (flake.y > .0) {
      vec2 plane = uv + tilt * dot(tilt, uv);
      float angle = mod(atan(plane.y, plane.x + .00001) + flake.x, 1.047198) - .523599;
      vec2 p = vec2(cos(angle), abs(sin(angle))) * length(plane);
      float joint = mix(.21, .325, flake.w);
      float d = twig(p, vec2(0.), vec2(.48, 0.));
      d = min(d, twig(p, vec2(joint, 0.), vec2(.39, .11 + .05 * flake.w)));
      d = min(d, twig(p, vec2(.135, 0.), vec2(joint, .062 + .058 * flake.w)));
      d = min(d, abs(p.x - .095));
      float arms = 1. - smoothstep(.003, .029 + .94 * flake.z, d);
      snow = mix(snow, .9 * arms + .49 * exp(-17. * r * r), flake.y);
    }
    float ray = exp(-min(abs(uv.x), abs(uv.y)) * 22. - 2.5 * r);
    float halo = (.21 + .25 * light.y) * exp(-2.65 * r * r) + light.y * ray;
    vec3 color = mix(vec3(.40, .72, 1.), vec3(1.), min(1., snow + .36 * light.y + light.z));
    gl_FragColor = vec4(color, min(1., (snow + halo) * light.x) * (1. - smoothstep(.96, 1.4, r)));
  }
`;function st(e,t){let n=rt(e,t),r=F(2412),a=2100,s=3600,c=new y,l=new i(s*3,3).setUsage(o),u=new i(s,1).setUsage(o),d=new i(s*2,2);c.setAttribute(`position`,l),c.setAttribute(`settled`,u),c.setAttribute(`traits`,d);let f={seconds:{value:0},height:{value:1},islandSize:{value:V}},p=new O(c,new D({uniforms:f,vertexShader:at,fragmentShader:ot,transparent:!0,depthWrite:!1}));p.frustumCulled=!1;let m=Array.from({length:a},(e,t)=>{let n=r()<.065?.43+r()*.46:.09+.24*r()**1.75,i=r()*2*Math.PI;return d.setXY(t,n,i),{radius:t<280?V+3:78,speed:(.66+.74*r())*(1-.32*n),phase:i,sway:.38+.46*r()}});function h(e,t){let i=m[e].radius*Math.sqrt(r()),a=r()*2*Math.PI,o=Math.cos(a)*i,s=Math.sin(a)*i,c=Math.max(-53,n(o,s)+.08);l.setXYZ(e,o,t?c+r()*(60-c):60,s),u.setX(e,0)}for(let e=0;e<a;e++)h(e,!0);for(let e=a;e<s;e++)l.setXYZ(e,it*r(),it*r(),it*r()),u.setX(e,-1),d.setXY(e,.1+.32*r()**2,r()*Math.PI*2);function g(e,t){if(f.height.value=t,e<=0)return;f.seconds.value+=e;let r=f.seconds.value,i=.2*Math.sin(r*.24);for(let t=0;t<a;t++){let{speed:a,phase:o,sway:s}=m[t],c=u.getX(t);if(c>0){let n=c+e/(2.6+s);n>=1?h(t,!1):u.setX(t,n);continue}let d=Math.sin(r*s*.81+o*3),f=l.getX(t)+e*(i+.36*Math.cos(r*s+o)),p=l.getZ(t)+e*.29*d,g=l.getY(t),_=g-e*a*(1+.13*d),v=n(f,p)+.045;_<-53?h(t,!1):_<=v&&g>=-2?(l.setXYZ(t,f,Math.min(g,v),p),u.setX(t,.001)):l.setXYZ(t,f,_,p)}l.addUpdateRange(0,a*3),u.addUpdateRange(0,a),l.needsUpdate=u.needsUpdate=!0}return{points:p,update:g}}function ct(){let e=new i(1440,3),t=new i(1440,3),n=new i(1440,3),r=new y;r.setAttribute(`position`,e),r.setAttribute(`velocity`,t),r.setAttribute(`life`,n);let a={seconds:{value:0},height:{value:1}},o=new O(r,new D({uniforms:a,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 velocity;
      attribute vec3 life;
      uniform float seconds;
      uniform float height;
      varying vec3 tint;
      void main() {
        float age = clamp(seconds - life.x, 0., 1.25);
        vec3 p = position + velocity * (1. - exp(-2.6 * age)) - vec3(0., .55 * age * age, 0.);
        vec4 view = modelViewMatrix * vec4(p, 1.);
        float fade = (1. - smoothstep(.04, 1.25, age)) * (.78 + .22 * cos(14. * age + life.x * 45.));
        tint = mix(vec3(.25,.81,1.), vec3(1.,.64,.17), life.z) * fade;
        gl_PointSize = max(1., life.y * height * projectionMatrix[1][1] / (-2. * view.z));
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      varying vec3 tint;
      void main() {
        vec2 p = abs(gl_PointCoord - .5);
        float r = length(p);
        float dust = exp(-13. * r) + .18 * exp(-7. * r);
        float star = exp(-min(p.x, p.y) * 62. - 7. * r);
        gl_FragColor = vec4(tint * (1.7 * dust + star) * (1. - smoothstep(.38, .5, r)), 1.);
      }
    `}));o.frustumCulled=!1,o.visible=!1;let s=F(2212),c=new d,l=new d,u=new d,f=new d,p=new d,m=0,h=-1;function g(r,i,a,o,c,l){for(let u=0;u<o;u++){p.lerpVectors(i,a,s()),e.setXYZ(m,p.x,p.y,p.z);let o=s()*Math.PI*2,u=s()*2-1,d=c*(.2+.8*s()),f=Math.sqrt(1-u*u)*d;t.setXYZ(m,f*Math.cos(o),d*u,f*Math.sin(o)),n.setXYZ(m,r,.38+1.34*s()**3,l?1:s()*.32),m=(m+1)%480}}function _(r,i,s,d,p){if(o.visible=!!r,!r){h=-1;return}d.getWorldPosition(l);let{whale:m,spine:_}=s;c.set(-3.4,0,0).applyMatrix4(_[_.length-1]).applyQuaternion(m.quaternion).add(m.position),h<0&&(n.array.fill(-10),u.copy(c),f.copy(l),h=0);let{touch:v,launch:y,land:b,end:x}=r,S=i>=r.spiralStart&&i<v?22:88,C=Math.floor(i*S)-Math.floor(h*S);i<x-1.3&&g(i,u,c,C,.48,i>v&&i<r.lap),i>y&&i<b&&g(i,f,l,C,.85,!0);for(let e of[v,b])h<e&&i>=e&&g(i,l,l,92,e===v?4.6:2.75,!0);u.copy(c),f.copy(l),h=i,a.seconds.value=i,a.height.value=p,e.needsUpdate=t.needsUpdate=n.needsUpdate=!0}return{sparks:o,update:_}}function lt(e){let t=new s,n=new P(new ne(1,16,12),new k({shininess:55,specular:0xffe9b8}),e.length),r=new P(new N(.2,.25,.24,8),new S({color:0xe6b253}),e.length),i=new x;return e.forEach(({position:e,radius:t,color:a},o)=>{i.position.copy(e),i.scale.setScalar(t),i.updateMatrix(),n.setMatrixAt(o,i.matrix),n.setColorAt(o,new M(a)),i.position.y+=t,i.updateMatrix(),r.setMatrixAt(o,i.matrix)}),t.add(n,r),t}function ut(e){let t=new s,n=[],a=[];t.position.y=22.15;let o=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],c=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new d(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let r=c[e],i=c[(e+1)%10];n.push(0,0,t*.36,r.x,r.y,0,i.x,i.y,0);let s=new M(o[e*3%5]);a.push(1,.98,.77,s.r,s.g,s.b,s.r,s.g,s.b)}e.add(new d(0,0,t*.4),8.2,!0)}for(let t=0;t<c.length;t+=2)e.add(c[t],1.32);let l=new y;l.setAttribute(`position`,new i(n,3)),l.setAttribute(`color`,new i(a,3));let u=new r(l,new S({side:2,vertexColors:!0}));return t.add(u,e.create()),t}var dt=Math.PI*2;function ft(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var pt=class{positions=[];settings=[];random=F(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}garland(e){let t=new s,n=ft(e),r=[],a=[],o=[],c=[0];for(let e=1;e<n.length;e++)c.push(c[e-1]+n[e].distanceTo(n[e-1]));let u=c[c.length-1],d=Math.round(u/.32)*4,m=1,g=0,_=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=d;e++){let t=e/d*u;for(;c[m]<t;)m++;let i=c[m]-c[m-1],s=n[m-1].clone().lerp(n[m],(t-c[m-1])/i),l=Math.atan2(s.x,s.z);g+=Math.atan2(Math.sin(l-_),Math.cos(l-_))/dt,_=l,a.push(s.x,s.y,s.z);let f=e%4==0;f&&r.push(s),o.push(g,+!!f)}let v=new P(new p(.057),new k({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),r.length),b=new f;r.forEach((e,t)=>v.setMatrixAt(t,b.makeTranslation(e)));let x=new l(new y().setFromPoints(n),new h({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),S=new y;S.setAttribute(`position`,new i(a,3)),S.setAttribute(`settings`,new i(o,2));let C=new D({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
        attribute vec2 settings;
        uniform float seconds;
        uniform float height;
        varying vec3 tint;
        varying vec3 intensity;

        vec3 palette(float phase) {
          vec3 gold = vec3(1., .52, .105);
          vec3 rose = vec3(1., .085, .21);
          vec3 ice = vec3(.125, .64, 1.);
          vec3 mint = vec3(.085, .92, .6);
          vec3 color = mix(gold, rose, smoothstep(.08, .25, phase));
          color = mix(color, ice, smoothstep(.30, .52, phase));
          color = mix(color, mint, smoothstep(.56, .71, phase));
          return mix(color, gold, smoothstep(.74, .94, phase));
        }

        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.);
          float turns = settings.x;
          float bulb = settings.y;
          // Stagger the crests between tiers. Each tail fades completely
          // before the next wave reaches the same bulb.
          float age = fract(seconds / 3.6 - 2.38 * turns + .14) - .14;
          float trail = smoothstep(-.14, .0, age) * (1. - smoothstep(.12, .84, age));
          float crest = age * (12. + 4. * length(position.xz));
          float peak = exp(-crest * crest);
          tint = palette(fract(.035 + .313 * turns - seconds / 32.));
          tint = mix(tint, vec3(1., .91, .69), .17 * peak);

          // Dim grazing angles where projected bulbs bunch up at the rim.
          vec3 tangent = normalMatrix * normalize(vec3(position.z, 0., -position.x));
          float projected = length(cross(tangent, normalize(view.xyz)));
          float brightness = mix(.31, 1., smoothstep(.07, .73, projected));
          intensity = vec3(bulb, peak, trail * brightness);
          float size = mix(.68, 1.44 + .75 * peak, bulb);
          view.xyz -= normalize(view.xyz) * .065;
          gl_PointSize = max(2., size * height * projectionMatrix[1][1] / (-2. * view.z));
          gl_Position = projectionMatrix * view;
        }
      `,fragmentShader:`
        varying vec3 tint;
        varying vec3 intensity;
        void main() {
          vec2 uv = abs(gl_PointCoord - .5);
          float d = length(uv);
          if (d > .5) discard;
          float peak = intensity.y;
          float halo = exp(-14. * d) + .045 * exp(-6. * d);
          vec3 beam = tint * (.19 * halo + .12 * exp(-46. * d));
          if (intensity.x > .5) {
            float core = 1. - smoothstep(.015, .064, d);
            float rays = exp(-min(uv.x, uv.y) * 118. - 8. * d);
            beam = tint * (1.23 + .36 * peak) * halo + mix(tint, vec3(1.), .52) * core * 1.78;
            beam += (.05 + .67 * peak) * rays * (tint + .45);
          }
          gl_FragColor = vec4(beam * intensity.z * (1. - smoothstep(.37,.5,d)), 1.);
        }
      `});return t.add(x,v,new O(S,C)),t}create(){let e=new y;e.setAttribute(`position`,new i(this.positions,3)),e.setAttribute(`settings`,new i(this.settings,3));let t=new D({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
        attribute vec3 settings;
        uniform float seconds;
        uniform float height;
        varying vec3 bulb;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.);
          float phase = settings.y;
          float pulse = .5 + .5 * sin(seconds * (1.55 + .6 * sin(phase * 13.)) + phase);
          bulb = vec3(pulse, settings.z, phase);
          float scale = settings.z > 1. ? 1. : .9;
          gl_PointSize = max(3., settings.x * scale * height * projectionMatrix[1][1] / (-2. * view.z));
          gl_Position = projectionMatrix * view;
        }
      `,fragmentShader:`
        varying vec3 bulb;
        void main() {
          vec2 uv = gl_PointCoord - .5;
          float d = length(uv);
          if (d > .5) discard;
          bool star = bulb.y > 1.;
          float flicker = star ? .78 + .12 * bulb.x : .3 + .43 * bulb.x;
          float core = 1. - smoothstep(.014, .047, d);
          float glow = exp(-15. * d) + .063 * exp(-4.8 * d);
          float ray = exp(-min(abs(uv.x), abs(uv.y)) * 138.) * exp(-8. * d);
          vec3 tint = star ? vec3(1.,.61,.14) : mix(vec3(1.,.55,.17), vec3(1.,.91,.68), .5 + .5 * sin(bulb.z * 5.));
          vec3 light = tint * (glow * (star ? .84 : .46) + core * 2.2);
          light += ray * bulb.y * vec3(1.,.82,.45) * (star ? 1. : 2.4 * pow(bulb.x, 3.));
          gl_FragColor = vec4(light * flicker * (1. - smoothstep(.36,.5,d)), 1.);
        }
      `});return new O(e,t)}};function mt(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=F(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new A(e);return s.colorSpace=oe,s.anisotropy=4,s}var ht=Math.PI*2,gt=new d(0,1,0);function _t(){return new D({vertexShader:`
      varying vec2 bark;
      varying vec3 p;
      varying vec3 n;
      void main() {
        p = position;
        n = normal;
        bark = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying vec2 bark;
      varying vec3 p;
      varying vec3 n;
      float hash(vec2 v) {
        vec3 a = fract(vec3(v.xyx) * .1031);
        a += dot(a, a.yzx + 33.33);
        return fract((a.x + a.y) * a.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f*f*(3.-2.*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
                   mix(hash(i+vec2(0,1)), hash(i+1.), f.x), f.y);
      }
      void main() {
        vec3 N = normalize(n);
        float light = max(0., dot(N, normalize(vec3(-.6, .9, .65))));
        vec2 uv = bark * vec2(32., 1.7);
        uv.x += .9 * noise(uv*.43) + .3 * noise(uv*1.3);
        float ridges = noise(uv) * .55 + noise(uv*2.6)*.3 + noise(uv*6.)*.15;
        float shade = smoothstep(.16, .82, ridges) * .62 + light * .38;
        vec3 wood = mix(vec3(.085,.037,.021), vec3(.44,.235,.105), shade);
        wood *= .7 + .3 * smoothstep(-.08, .24, p.y);
        vec2 q = (p.xz + p.y*vec2(.41, .87)) * 5.;
        float flake = .55*noise(q) + .29*noise(q*3.8) + .16*noise(q*13.);
        float wind = max(dot(N, vec3(-.65, 0., .76)), 0.);
        float drift = .22 * wind + .13 * exp(-max(p.y,0.) * 1.9);
        float patches = .54 * noise(p.xy * vec2(2.4, 3.1) + p.z) + .13 * ridges;
        float dust = smoothstep(.75, 1.13, p.y) * (1. - smoothstep(2.6, 3.6, p.y));
        float snow = smoothstep(.85, .99, max(N.y,0.)*.58 + drift + flake*.64 + dust*patches);
        vec3 frost = mix(vec3(.55,.68,.83), vec3(.96,.99,1.), light * .6 + .42*flake);
        gl_FragColor = vec4(mix(wood, frost, snow), 1.);
      }
    `})}function vt(e){let t=F(9487),n=new s,a=[],o=[],c=[];function l(e,t,n,r){let i=a.length/3;for(let s=0;s<=e;s++)for(let l=0;l<=t;l++){let u=s/e,d=r(u,ht*l/t);if(a.push(d.x,d.y,d.z),o.push(l/t,u*n),s===e||l===t)continue;let f=i+s*(t+1)+l,p=f+t+1;c.push(f,p,f+1,f+1,p,p+1)}}l(76,72,e,(t,n)=>{let r=t**1.8*e-.07,i=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),a=(.92-.86*t**1.8+i)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new d(a*Math.cos(n),r,a*Math.sin(n))});let u=document.createElement(`canvas`);u.width=u.height=512;let f=u.getContext(`2d`);f.translate(256,256),f.scale(32,32);let p=f.createRadialGradient(0,0,.6,0,0,2.6);p.addColorStop(0,`#101526cd`),p.addColorStop(1,`#10152600`),f.fillStyle=p,f.fillRect(-3,-3,6,6),f.lineCap=`round`,f.filter=`blur(5px)`,f.strokeStyle=`#18233466`;function m(e,t){let n=new b(e),r=new d;l(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),gt).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let i=n.getPoints(20);i.slice(1).forEach((e,n)=>{f.beginPath(),f.moveTo(i[n].x,i[n].z),f.lineTo(e.x,e.z),f.lineWidth=t*2.45*(1-n/20),f.stroke()})}for(let e=0;e<9;e++){let n=ht*(e+t()*.42)/9,r=4.32+t()*2.35,i=(t()-.5)*.66,a=(e,t,r=0)=>new d(Math.cos(n+r)*e,t,Math.sin(n+r)*e),o=a(r*.49,.07+.16*t(),i);if(m([a(.31,1.42),a(.97,.68),a(1.79,.21,i*.38),o,a(r*.77,.045,i*.63),a(r,-.12,i+.11)],.7+.34*t()),e%3!=0){let t=i+(e%2?-.25:.25);m([o,a(r*.62,.09,t),a(r*.82,.034,t+.05),a(r*.91,-.1,t)],.31)}}let h=new y;h.setAttribute(`position`,new i(a,3)),h.setAttribute(`uv`,new i(o,2)),h.setIndex(c),h.computeVertexNormals();let g=new r(new w(16,16),new S({map:new A(u),transparent:!0,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.y=.012,n.add(new r(h,_t()),g),n}var yt=Math.PI*2,bt=3.05,xt=class{positions=[];colors=[];uvs=[];indices=[];random=F(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new y;return e.setAttribute(`position`,new i(this.positions,3)),e.setAttribute(`uv`,new i(this.uvs,2)),e.setAttribute(`color`,new i(this.colors,3)),e.setIndex(this.indices),new r(e,new S({map:mt(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function St(e,t){let n=[new d(-.18,21.1,0)];for(let r=1;r<=62;r++){let i=Math.sqrt(1+3*r/62)-1,a=yt*(7.5*i-.25),o=.83*i+.17*i*i,s=.22+7.23*o**.89,c=new d(s*Math.sin(a),21.1-19.23*o,s*Math.cos(a)),l=t.reduce((e,t)=>t.distanceToSquared(c)<e.distanceToSquared(c)?t:e);c.lerp(l,.12);let u=c.clone().sub(l);e.add(l,Math.atan2(u.z,u.x),Math.hypot(u.x,u.z)+.11,u.y+.09,-.28,.23,r%3,.94),n.push(c)}return n}function Ct(){let e=new s,t=F(251225),n=F(771),r=new xt,i=new pt,a=[],o=[],c=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],l=new s;l.position.y=bt,e.add(vt(24.05),l);function u(e,s,l){let u=.58+.09*l,f=.14+l*(.13+.09*t()),p=(t()-.5)*.24,m=t()*2.65;function h(t){let n=e+p*(1-t);return new d(Math.cos(n)*l*t,s+f*(1-t)-.33*u*Math.sin(t*Math.PI),Math.sin(n)*l*t)}let g=Math.ceil(3+l*.74);for(let n=0;n<g;n++){let a=.09+.78*n/g,o=h(a),s=(.25+.75*a)*(.68+t()*.55);for(let n of[-1,1]){let c=e+n*(.54+t()*.75-.26*a),f=Math.min(u*(1.35+t()*.85),(1.17-a)*l+.28),p=Math.min(3,Math.floor(m+t()*1.35)),h=f*(t()*.42-.46);if(r.add(o,c,f,h,.23,t()-.5,p,s),t()<.24&&a>.23){let e=o.clone().add(new d(Math.cos(c)*f*.83,h*.8+.06,Math.sin(c)*f*.83));i.add(e,.82+t()*.78)}}n%2==0&&r.add(o,e,u*1.42,u*.25,-.45,t()*.6-.3,Math.floor(m),s)}let _=h(1);a.push(h(.86));let v=h(Math.max(.03,1-1.46*u/l));r.add(v,e,v.distanceTo(_)+.25,_.y-v.y+.23,-.48,t()*.42-.21,Math.ceil(m),.93);for(let t of[-1,1]){let i=h(.88+n()*.08),a=u*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(i.add(_.clone().setY(_.y+.18),1.26+t()*.84),t()<.54&&l>1.05){let e=(.14+t()*.13)*Math.min(1,l/2.5+.3),n=h(.87+.12*t());n.y-=e*1.15,o.push({position:n,radius:e,color:c[Math.floor(t()*c.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)u(o+yt*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new d(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let f=St(r,a),p=new pt,m=ut(p);return l.add(r.mesh(),lt(o),m,i.create(),i.garland(f)),{tree:e,lights:i,star:m,starLights:p}}var wt=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,Z=document.querySelector(`#world`),Q=document.querySelector(`#stage`),Tt=document.querySelector(`#hint`),Et=document.querySelector(`#focus`),Dt=document.querySelector(`#reset`),Ot=document.querySelector(`#fullscreen`),kt=document.querySelector(`.controls`),$=matchMedia(`(prefers-reduced-motion: reduce)`);function At(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function jt(n){let i=new t({canvas:Z,context:n,antialias:!0});i.setClearColor(398127);let a=new ee,o=!0,s=new le().load(wt,()=>{a.background=s,c(),o=!0});s.colorSpace=oe;function c(){if(!s.image)return;let e=innerWidth/innerHeight/(s.image.width/s.image.height);s.repeat.set(Math.min(e,1),Math.min(1/e,1)),s.offset.set((1-s.repeat.x)/2,(1-s.repeat.y)/2)}let l=new se(32,1,.2,600),{tree:f,lights:p,star:h,starLights:g}=Ct(),v=new m(0xc3edff,2.85);v.position.set(-10,13,6);let y=new m(0xffca77,2.25);y.position.set(6,5,8),a.add(Te(),f,v,y,new u(0xebf6ff,4482958,1.4)),h.visible=!1;let b=st(i,a);h.visible=!0;let x=Le(),S=ct(),C=he();a.add(b.points,x.whale,x.bubbles,S.sparks,C.bursts);let w=new e(l,Q);w.zoomToCursor=!0,w.screenSpacePanning=!0;let ne=1.35*V;w.cursor.set(0,3.6,0),w.maxTargetRadius=ne,w.enableDamping=!$.matches,w.dampingFactor=.085,w.minPolarAngle=.05,w.maxPolarAngle=Math.PI-.05,w.zoomSpeed=1.04,w.rotateSpeed=.65;let re=Math.PI/2-.14,T=new d,E=new te,D=0,O=0,k=!1,A=!1,j=new te,M=new d,N=new d,ce=new d(0,4.95,0),P=new d(0,11.5+bt/2,0);function F(e){l.position.setFromSpherical(e).add(w.target),w.update()}function I(){c(),o=!0;let e=D,t=innerWidth/innerHeight;i.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),i.setSize(innerWidth,innerHeight,!1),l.aspect=t,l.updateProjectionMatrix(),D=Math.max(88,4*V/t),O=Math.max(53,32/t),w.minDistance=2.5,w.maxDistance=2*D,e===0?(w.target.copy(ce),F(new te(D,re,0))):(A=!1,E.setFromVector3(T.subVectors(l.position,w.target)),E.radius*=D/e,F(E))}I(),window.addEventListener(`resize`,I);function ue(){A=!1;let e=l.position.clone(),t=w.target.clone();w.enableDamping=!1,w.update(),w.target.copy(t),l.position.copy(e),w.update(),w.enableDamping=!$.matches}function L(e){if(!w.enabled)return;Tt.style.opacity=`0`,ue();let t=e?w.getAzimuthalAngle():0;N.copy(e?P:ce),j.set(e?O:D,e?1.49:re,t),M.setFromSpherical(j),A=!0}w.addEventListener(`start`,()=>{A=!1,Tt.style.opacity=`0`});let R=new ae,de=[];a.traverse(e=>{e instanceof r&&e!==x.bubbles&&de.push(e)}),Q.addEventListener(`dblclick`,e=>{if(!w.enabled||e.button!==0)return;ue();let t=new ie(2*e.clientX/Z.clientWidth-1,1-2*e.clientY/Z.clientHeight);R.setFromCamera(t,l);let n=R.intersectObjects(de,!1)[0];if(n)N.copy(n.point);else{let e=N.copy(w.target).project(l).z;N.set(t.x,t.y,e).unproject(l)}N.sub(w.cursor).clampLength(0,ne).add(w.cursor),j.setFromVector3(T.subVectors(l.position,w.target)),n&&(j.radius=_.clamp(n.distance,w.minDistance,w.maxDistance)),M.setFromSpherical(j),A=!0}),Q.addEventListener(`contextmenu`,e=>e.preventDefault()),Q.addEventListener(`wheel`,e=>{w.enabled||e.preventDefault()},{passive:!1}),Et.addEventListener(`click`,()=>L(!k)),Dt.addEventListener(`click`,()=>L(!1)),document.fullscreenEnabled&&(Ot.hidden=!1,Ot.addEventListener(`click`,async()=>{if(w.enabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ot.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{At(Ot,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),Z.addEventListener(`keydown`,e=>{if(w.enabled){if(e.key===`Home`)return L(!1);switch(E.setFromVector3(T.subVectors(l.position,w.target)),e.key){case`ArrowLeft`:E.theta-=.1;break;case`ArrowRight`:E.theta+=.1;break;case`ArrowUp`:E.phi-=.08;break;case`ArrowDown`:E.phi+=.08;break;case`+`:case`=`:E.radius*=.9;break;case`-`:E.radius/=.9;break;default:return}e.preventDefault(),A=!1,Tt.style.opacity=`0`,F(E)}});let fe=0,pe=0,me=0,z=0,B;function _e(e){w.enabled=!e,kt.hidden=e,Tt.hidden=e,Z.classList.toggle(`playing`,e);for(let t of[Et,Dt,Ot])t.disabled=e}let H=ge(Q,l,x,()=>{B||(ue(),B=new nt(x,h,w.getAzimuthalAngle(),pe),_e(!0),z=0,o=!0,H(!0))});w.addEventListener(`change`,()=>{o=!0}),$.addEventListener(`change`,()=>{w.enableDamping=!$.matches,o=!0}),i.setAnimationLoop(e=>{let t=Math.min(e-fe,B&&z>0?200:80);if(!A&&!o&&(B?t<15:$.matches||t<32))return;if(fe=e,o=!1,A){E.setFromVector3(T.subVectors(l.position,w.target));let e=$.matches?1:1-Math.exp(-t/175),n=j.theta-E.theta;E.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,E.phi=_.lerp(E.phi,j.phi,e),E.radius=_.lerp(E.radius,j.radius,e),w.target.lerp(N,e),T.setFromSpherical(E).distanceTo(M)<.03&&w.target.distanceTo(N)<.01&&(A=!1,E.copy(j),w.target.copy(N)),F(E)}else w.enabled&&w.update();let n=w.getDistance()<(D+O)/2;k!==n&&(k=n,At(Et,k?`Thu nhỏ`:`Ngắm cây thông`),Et.setAttribute(`aria-pressed`,String(k)));let r=$.matches?0:e*.001;p.update(r,Z.height),g.update(r,Z.height),b.update($.matches?0:t*.001,Z.height),(!$.matches||B)&&(pe+=t*.001),B?(z+=t*.001,B.pose(z,pe,x,h),z>=B.end&&(me=B.phase,B=void 0,_e(!1))):x.update(pe,me),S.update(B,z,x,h,Z.height),C.update(B,z,Z.height),i.render(a,B?B.frame(z,l,w.target):l),H(!!B)})}var Mt=Z.getContext(`webgl2`,{antialias:!0});Mt?jt(Mt):(Tt.hidden=!0,kt.hidden=!0,document.querySelector(`#error`).hidden=!1);