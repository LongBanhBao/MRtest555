import{n as e,r as t,t as n}from"./three-renderer-Bg4_Ou8a.js";import{$ as r,An as i,E as a,H as o,I as s,L as c,Nn as l,P as u,Q as d,R as f,T as p,U as m,V as h,Y as g,Z as _,_ as v,_n as y,a as b,b as x,c as S,cn as ee,ct as te,dn as C,dt as w,en as T,et as E,f as D,ft as O,k,lt as ne,mn as A,nn as re,nt as ie,pn as j,s as ae,st as M,u as N,un as oe,w as se}from"./three-core-CJ2Vhm3e.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function ce(e,t,n,r){let a=document.querySelector(`#whale-invite`),{whale:o,spine:s}=n,c=[[1.55,0,0,1.53,0],[2.45,0,0,.94,0],[.28,0,0,1.27,0],[-.85,0,0,.93,3],[-1.9,0,0,.56,6],[-2.8,0,0,.48,8],[-3.45,0,0,.64,9],...[-1,1].flatMap(e=>[[-.3,-.6,e*1.82,.78,0],[-1.06,-1,e*2.45,.72,0],[-3.64,0,e*.8,.6,9],[-4.06,.12,e*1.35,.45,9]])].map(([e,t,n,r,a])=>({local:new i(e,t,n),center:new i,joint:a,radius:r,pixels:0}));function l(e,t){return c.some(({center:n,pixels:r})=>n.z>=-1&&n.z<=1&&Math.hypot(n.x-e,n.y-t)<=r+6)}let u,d=!1,f=-1e3,p=-1e3;e.addEventListener(`pointerdown`,e=>{u=void 0,!d&&e.isPrimary&&e.button===0&&l(e.clientX,e.clientY)&&(u={x:e.clientX,y:e.clientY,id:e.pointerId})}),e.addEventListener(`pointermove`,e=>{u&&Math.hypot(e.clientX-u.x,e.clientY-u.y)>7&&(u=void 0),e.pointerType===`mouse`&&(f=e.clientX,p=e.clientY)}),e.addEventListener(`pointerleave`,()=>{f=p=-1e3}),e.addEventListener(`pointercancel`,()=>{u=void 0}),e.addEventListener(`pointerup`,e=>{u?.id===e.pointerId&&Math.hypot(e.clientX-u.x,e.clientY-u.y)<=7&&r(),u=void 0}),a.addEventListener(`pointerdown`,e=>a.setPointerCapture(e.pointerId)),a.addEventListener(`click`,r);function m(n){if(d=n,n){a.hidden=!0,e.classList.remove(`inviting`);return}let r=e.clientWidth,i=e.clientHeight;for(let e of c){let{center:n,local:a,joint:c,radius:l}=e;n.copy(a).applyMatrix4(s[c]).applyMatrix4(o.matrixWorld).applyMatrix4(t.matrixWorldInverse),e.pixels=l*i*t.projectionMatrix.elements[5]/(-2*n.z),n.applyMatrix4(t.projectionMatrix),n.x=(n.x+1)*r/2,n.y=(1-n.y)*i/2}e.classList.toggle(`inviting`,l(f,p));let{center:u,pixels:m}=c[0];if(a.hidden=u.z<-1||u.z>1||u.x<-m||u.x>r+m||u.y<-m||u.y>i+m,a.hidden)return;let h=a.offsetWidth,_=a.offsetHeight,v=g.clamp(u.x-h/2,10,r-h-10),y=u.y-m-_<28,b=y?u.y+m+20:u.y-m-_-20;a.classList.toggle(`below`,y),a.style.setProperty(`--tail`,g.clamp(u.x-v,18,h-18)+`px`),a.style.transform=`translate3d(`+v+`px,`+g.clamp(b,8,i-_-8)+`px,0)`}return m}function P(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var F=new n,I=320,L=17.8,R=18;function z(e){return L+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function le(e,t){let n=[],r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=I;o++){let s=o/I,c=t(s*2*Math.PI,a);if(n.push(c.x,c.y,c.z),r.push(s,a/e),a===e||o===I)continue;let l=a*321+o,u=l+I+1;i.push(l,l+1,u,u,l+1,u+1)}let a=new b;return a.setAttribute(`position`,new k(n,3)),a.setAttribute(`uv`,new k(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function ue(){return le(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),a=e+n*.31+.05*Math.sin(e*5+n*8),o=Math.cos(a),s=Math.sin(a),c=Math.sin(Math.PI*n)**.65,l=Math.abs(F.noise(8*o,8*s,2*n+5)),u=F.noise(3.4*o,3.4*s,3*n),d=F.noise(28*o,28*s,5*n),f=(1-n**1.58)**1.04,p=Math.max(0,(z(e)-.13)*f+c*(u*2.9-l*2.6+d*.73-.38)),m=-.18-R*n+c*(F.noise(6*o,6*s,4*n)*1.24+d*.42);return new i(p*Math.cos(e)+r*1.28,m,p*Math.sin(e)-r*.67)})}function de(){return le(7,(e,t)=>{let n=z(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,a=.19*F.noise(11*Math.cos(e),11*Math.sin(e),2),o=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],s=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],c=Math.max(0,(t-2)/5);return new i(o*Math.cos(e),s+c*(r+a),o*Math.sin(e))})}var fe=`
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,pe=`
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
`,me=pe+`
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
`,he=pe+`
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
`;function ge(){let e=new u,t=P(204),n=Uint8Array.from({length:65536},()=>t()*256),i=new x(n,256,256,T);i.minFilter=i.magFilter=m,i.wrapS=i.wrapT=re,i.needsUpdate=!0;let a={grainMap:{value:i}};e.add(new d(ue(),new C({vertexShader:fe,fragmentShader:me,uniforms:a})),new d(de(),new C({vertexShader:fe,fragmentShader:he,uniforms:a})));let o=new f(new D(1,1,6),new r({color:9557750}),230),s=new M;for(let e=0;e<o.count;e++){let n=t()*Math.PI*2,r=z(n)-.055,i=.19+t()**3*1.2,a=.022+i*.067;s.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),s.rotation.set(Math.PI+t()*.08,n,.07*t()),s.scale.set(a,i,a),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}return e.add(o),e}var B=Math.PI*2,_e=10,ve=.28,ye=.38,V=13.4,H=10.6,U=B/2.45,W=new i(1.6,-2.2,0);function be(){let e=[],t=[],n=[];function r(r,i,a,o){let s=e.length/3;for(let c=0;c<=r;c++){let l=.5-.5*Math.cos(Math.PI*c/r);for(let u=0;u<i;u++){let d=B*u/i;if(e.push(...o(l,Math.cos(d),Math.sin(d))),t.push(a,l),c===r)continue;let f=s+c*i+u,p=s+c*i+(u+1)%i;n.push(f,f+i,p,p,f+i,p+i)}}}r(88,64,0,(e,t,n)=>{let r=3.25-6.48*e,i=Math.max(0,(1.45-r)/4.68),a=r>1.45?Math.sqrt(Math.max(0,1-((r-1.45)/1.8)**2)):.087+.913*Math.cos(i*Math.PI/2)**2;return[r,1.37*a*t,1.46*a*n]});for(let e of[-1,1])r(32,24,1,(t,n,r)=>{let i=Math.sqrt(1-t*t),a=e*r*(.35+.38*t)*i,o=n*.155*i;return[.5-1.52*t-.35*t*t+a,-.17-.7*t-.38*t*t+o,e*(1.05+1.66*t+.68*a+.55*o)]}),r(36,22,2,(t,n,r)=>{let i=-2.88-1.42*t**1.78,a=-3.52-.78*t-.26*Math.sin(Math.PI*t);return[(i+a+e*r*(i-a))*.5,.18*t*t+.135*n*(1-t**2),e*t*1.65]});r(24,16,3,(e,t,n)=>[-1.17-.9*e+.12*Math.sin(e*Math.PI)-.55*(1-e)**.65*n,.37+.67*e,.15*t*(1-e)]);let i=new b;return i.setAttribute(`position`,new k(e,3)),i.setAttribute(`section`,new k(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var xe=`
  attribute vec2 section;
  uniform mat4 spine[${_e}];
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
      float s = clamp((${ve} - pos.x) / ${ye}, 0., 9.);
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
`,Se=`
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
`;function Ce(e){return B*e/16-.86+.021*Math.sin(U*e)}function we(e){return B/16+.021*U*Math.cos(U*e)}function Te(e,t,n){let r=U*e,i=Ce(e)+n,a=14.1-3.85*Math.cos(i+.26)+1.28*Math.sin(2*i+.05);return t.set(V*Math.sin(i),a+.19*Math.sin(r),H*Math.cos(i)),i}function Ee(){let e=new f(new j(1,16,12),new C({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),4);e.frustumCulled=!1;let t=new i,n=new _,r=[.165,.088,.22,.12];function a(i,a){e.count=0;for(let o=0;o<r.length;o++){let s=(i+1.45-o*.36)%4.9;if(s>2.6)continue;let c=Te(i-s,t,a);t.x+=Math.cos(c)*(1.15+.55*s)+.25*Math.sin(s*2+o),t.z-=Math.sin(c)*(1.15+.55*s),t.y+=1.27+s*(1.55+.16*o);let l=r[o]*Math.min(1,s*4,(2.6-s)*1.5);n.makeScale(l,l,l).setPosition(t),e.setMatrixAt(e.count++,n)}e.instanceMatrix.needsUpdate=!0}return{bubbles:e,update:a}}function De(){let e=Array.from({length:_e},()=>new _),t={spine:{value:e},beat:{value:0},blink:{value:0},hug:{value:0},cradle:{value:W}},n=new d(be(),new C({uniforms:t,vertexShader:xe,fragmentShader:Se})),r=Ee(),o=new a,s=new i,c=new i;function l(i,a=0,l=1,u=0){let d=U*i,f=Te(i,n.position,a),p=V*Math.cos(f),m=-10.6*Math.sin(f),h=3.85*Math.sin(f+.26)+2.56*Math.cos(2*f+.05),g=Math.atan2(h,Math.hypot(p,m))+.085*Math.cos(d),_=.14+.115*Math.sin(f*2+.45)+.08*Math.sin(d);n.rotation.set(_,Math.atan2(-m,p),g,`YZX`),t.beat.value=d,t.hug.value=u;let v=(i+1.7)%5.35-2.675;t.blink.value=Math.exp(-v*v*128),r.update(i,a);for(let t=1;t<_e;t++){let n=t/9,r=n*(.25+.59*n)*Math.sin(d-2.55*n);o.set(.29*n,-.32*n,r*l,`YZX`),s.set(ve-(t-.5)*ye,0,0),c.copy(s).applyMatrix4(e[t-1]),e[t].makeRotationFromEuler(o),e[t].setPosition(c.sub(s.applyMatrix4(e[t])))}}return l(0),{whale:n,bubbles:r.bubbles,spine:e,update:l}}var{lerp:G,smoothstep:K,clamp:Oe}=g,q=Math.PI*2,ke=2.22,Ae=3.7,J=10.5,je=17,Me=.27,Ne=3.25*Math.cos(Me)+.42,Pe=3.25*Math.sin(Me),Fe=1.31,Ie=e=>Math.atan2(Math.sin(e),Math.cos(e)),Y=e=>K(e,0,1),Le=3*q,Re=10.8,X=.085,ze=1-.75*X,Z=.5*Le/(Re*ze);function Be(e){return e<X?(.5*e+.25*e*e/X)/ze:e>.915?1-(1-e)**2/(2*X*ze):(e-.25*X)/ze}var Ve=class{viewer;startY;tilt;roll;azimuth;speed;side;carrySide;home;contactY;diveEnd;spiralStart;touch;launch;apex;lap;land;end;lapAngle;phase;camera=new ne;view=new A;constructor(e,t,n,r){this.viewer=n;let{position:a,rotation:o}=e.whale;this.startY=a.y,this.tilt=o.z,this.roll=o.x,this.home=t.position.y,this.contactY=t.getWorldPosition(new i).y-Pe,this.azimuth=Math.atan2(a.x/V,a.z/H),this.speed=we(r),this.diveEnd=2.2+(a.y-9)*.085;let s=this.azimuth+this.diveEnd*(this.speed+2*Z)/3+.9*Z,c=Ie(s-n),l=0;c<-2.3?l=-2.3-c:Math.abs(c)<1.45?l=1.45-c:c>2.3&&(l=q-2.3-c),this.side=s+l;let u=Ie(this.side-n);this.carrySide=this.side-u+Math.sign(u)*(Math.PI-.12),this.spiralStart=this.diveEnd+.9+l/Z,this.touch=this.spiralStart+Re,this.launch=this.touch+1.25,this.apex=this.launch+1.8,this.lap=this.apex+2,this.land=this.apex+8.25,this.end=this.lap+8,this.lapAngle=Math.atan2(Math.sin(this.side)/V,Math.cos(this.side)/H),this.phase=this.lapAngle+q-Ce(r+this.end)}pose(e,t,n,r){let{whale:i,bubbles:a}=n,o=i.position,s=Oe((e-this.lap)/(this.end-this.lap),0,1),c=s*s*(2.5-1.5*s),l=e>=this.end?this.phase:this.lapAngle+q*c-Ce(t),u=1-.67*K(e,0,.55)+.67*K(e,this.spiralStart,this.spiralStart+1.4),d=K(e,this.touch,this.launch-.15),f=d*(1-K(e,this.apex-.38,this.apex+.24));n.update(t,l,u,f),a.visible=e>=this.end;let p=Oe((e-this.launch)/(this.apex-this.launch),0,1),m=K(e,this.apex,this.land),h=je*p*p*(2.45-1.45*p),g=G(.44,.68,K(p,.04,.88)),_=W.x*Math.cos(g)-W.y*Math.sin(g),v=this.contactY+Pe-W.x*Math.sin(g)-W.y*Math.cos(g);r.position.y=this.home+h*(1-m),r.rotation.y=this.viewer*K(e,this.touch-2.2,this.touch)*(1-m)+q*m;let y=Math.exp(-(((e-this.touch-.15)/.23)**2));r.scale.setScalar(1+.15*y-.16*f),e>=this.land&&(r.position.y=this.home,r.rotation.y=0,r.scale.setScalar(1));let b=Math.sin(t*2.58);if(e<this.spiralStart){let t=Math.min(1,e/this.diveEnd),n=G(this.speed,Z,t*(2-t)),r=this.azimuth+this.diveEnd*t*(this.speed+(Z-this.speed)*t*(1-t/3))+Math.max(0,e-this.diveEnd)*Z,a=Math.sin(r),s=Math.cos(r),c=G(V,J,Y(t)),l=G(H,J,Y(t)),u=6*t*(1-t)/this.diveEnd,d=c*s*n+(J-V)*a*u,f=-l*a*n+(J-H)*s*u,p=K(e,this.diveEnd,this.spiralStart);o.set(c*a,G(this.startY,ke,Y(t))+1.48*p,l*s);let m=Math.atan2((ke-this.startY)*u,Math.hypot(d,f)),h=G(this.tilt,m,K(t,0,.22))+.16*p;i.rotation.set(G(this.roll,.13,Y(t))+.13*Math.sin(Math.PI*t),Math.atan2(-f,d),h,`YZX`)}else if(e<this.apex){let t=Be(Oe((e-this.spiralStart)/(this.touch-this.spiralStart),0,1)),n=this.side+Le*t+(this.carrySide-this.side)*d,r=G(G(Ne,J,(1-t)**1.08),_,d),a=K(t,0,.06),s=K(t,.932,1),c=n+G(.052*a,Math.PI/2,s),l=G(.16+.085*b*a,Me,s),u=G(.13,.26+.075*b,a),f=G(G(Ae,this.contactY,t),v,d);o.set(r*Math.sin(n),f+h,r*Math.cos(n)),i.rotation.set(u*(1-s),c,G(l,g,d),`YZX`)}else if(e<this.lap){let t=(e-this.apex)/(this.lap-this.apex),n=Math.sin(Math.PI*t);o.set(G(_*Math.sin(this.carrySide),Fe*V*Math.sin(this.lapAngle),Y(t)),G(v,this.contactY-5,Y(t))+je+3.3*n,G(_*Math.cos(this.carrySide),Fe*H*Math.cos(this.lapAngle),Y(t)));let r=G(this.carrySide,this.side,K(t,0,.48))-Math.PI/2,a=Math.atan2(H*Math.sin(this.lapAngle),V*Math.cos(this.lapAngle)),s=Math.sign(this.side-this.carrySide)*(Math.PI*(1-K(t,0,.42))+.23*n);i.rotation.set(s,r+Ie(a-r)*K(t,.48,1),G(Math.PI-g,-.53,K(t,0,.8)),`YZX`)}else{let e=K(s,.64,1);o.x*=G(Fe,1,e),o.z*=G(Fe,1,e),o.y=G(o.y,this.contactY+je-5,(1-s)**1.65),i.rotation.z=G(-.53,i.rotation.z,K(s,0,.9)),i.rotation.x*=K(s,0,.16)}}frame(e,t,n){let r=K(e,.08,this.spiralStart)*(1-K(e,this.end-2.4,this.end)),i=K(e,this.touch-.8,this.apex+.42),a=i*(1-K(e,this.lap-.2,this.end-1)),o=K(e,this.touch-2.6,this.launch-.35)*(1-K(e,this.launch+.4,this.lap)),s=54+25*K(e,this.apex-.55,this.lap),c=G(Math.max(62+10*i,s/t.aspect),Math.max(36,28/t.aspect),o);this.camera.copy(t);let l=this.camera.position.sub(n),u=this.view.setFromVector3(l);u.radius=G(u.radius,c,r),u.phi=G(u.phi,1.47,r),l.setFromSpherical(u);let d=K(e,this.launch,this.apex),f=G(n.y,G(13.25+15.5*a,24.6+je*d,o),r);return l.y+=f,this.camera.lookAt(0,f,0),this.camera}};function He(e,t){let n=L+2,r=new te(-n,n,n,-n,0,30);r.position.y=28,r.rotation.x=-Math.PI/2;let i=new oe;i.background=new N(0);let a=new E({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof d)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:r}=e.material;t.material=r?new E({map:n,alphaTest:r,side:2}):a,i.add(t)});let o=new l(512,512),s=new Uint8Array(1048576),c=e.getRenderTarget();return e.setRenderTarget(o),e.render(i,r),e.readRenderTargetPixels(o,0,0,512,512,s),e.setRenderTarget(c),o.dispose(),i.children.forEach(e=>{e instanceof f&&e.dispose(),e instanceof d&&e.material!==a&&e.material.dispose()}),a.dispose(),(e,t)=>{let i=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(i<0||i>=512||a<0||a>=512)return-1/0;let o=s[4*(a*512+i)];return o?r.position.y-r.far*(1-o/255):-1/0}}var Ue=`
  uniform float seconds;
  uniform float height;
  attribute vec2 traits;
  attribute float settled;
  varying vec4 flake;
  varying vec3 light;
  varying vec2 tilt;

  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.);
    float depth = -view.z;
    float seed = traits.y;
    float flutter = sin(seconds * .86 + seed);
    float turn = seed + seconds * (.11 + .3 * sin(seed * 5.)) + flutter * .34;
    float gleam = pow(.5 + .5 * sin(seed * 17. + seconds * (1.1 + .52 * sin(seed))), 8.);
    float rest = smoothstep(.0, .13, settled);
    float landing = smoothstep(.0, .08, settled) * (1. - smoothstep(.08, .4, settled));
    float fade = smoothstep(-53., -35., position.y) * (1. - smoothstep(42., 60., position.y));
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
`,We=`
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
`;function Ge(e,t){let n=He(e,t),r=P(2412),i=1512,a=new b,o=new k(i*3,3).setUsage(p),s=new k(i,1).setUsage(p),c=new k(i*2,2);a.setAttribute(`position`,o),a.setAttribute(`settled`,s),a.setAttribute(`traits`,c);let l={seconds:{value:0},height:{value:1}},u=new O(a,new C({uniforms:l,vertexShader:Ue,fragmentShader:We,transparent:!0,depthWrite:!1}));u.frustumCulled=!1;let d=Array.from({length:i},(e,t)=>{let n=r()<.065?.43+r()*.46:.09+.24*r()**1.75,i=r()*2*Math.PI;return c.setXY(t,n,i),{radius:t<198?L+3:78,speed:(.66+.74*r())*(1-.32*n),phase:i,sway:.38+.46*r()}});function f(e,t){let i=d[e].radius*Math.sqrt(r()),a=r()*2*Math.PI,c=Math.cos(a)*i,l=Math.sin(a)*i,u=Math.max(-53,n(c,l)+.08);o.setXYZ(e,c,t?u+r()*(60-u):60,l),s.setX(e,0)}for(let e=0;e<i;e++)f(e,!0);function m(e,t){if(l.height.value=t,e<=0)return;l.seconds.value+=e;let r=l.seconds.value,a=.2*Math.sin(r*.24);for(let t=0;t<i;t++){let{speed:i,phase:c,sway:l}=d[t],u=s.getX(t);if(u>0){let n=u+e/(2.6+l);n>=1?f(t,!1):s.setX(t,n);continue}let p=Math.sin(r*l*.81+c*3),m=o.getX(t)+e*(a+.36*Math.cos(r*l+c)),h=o.getZ(t)+e*.29*p,g=o.getY(t),_=g-e*i*(1+.13*p),v=n(m,h)+.045;_<-53?f(t,!1):_<=v&&g>=-2?(o.setXYZ(t,m,Math.min(g,v),h),s.setX(t,.001)):o.setXYZ(t,m,_,h)}o.needsUpdate=s.needsUpdate=!0}return{points:u,update:m}}function Ke(){let e=new k(1440,3),t=new k(1440,3),n=new k(1440,3),r=new b;r.setAttribute(`position`,e),r.setAttribute(`velocity`,t),r.setAttribute(`life`,n);let a={seconds:{value:0},height:{value:1}},o=new O(r,new C({uniforms:a,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));o.frustumCulled=!1,o.visible=!1;let s=P(2212),c=new i,l=new i,u=new i,d=new i,f=new i,p=0,m=-1;function h(r,i,a,o,c,l){for(let u=0;u<o;u++){f.lerpVectors(i,a,s()),e.setXYZ(p,f.x,f.y,f.z);let o=s()*Math.PI*2,u=s()*2-1,d=c*(.2+.8*s()),m=Math.sqrt(1-u*u)*d;t.setXYZ(p,m*Math.cos(o),d*u,m*Math.sin(o)),n.setXYZ(p,r,.38+1.34*s()**3,l?1:s()*.32),p=(p+1)%480}}function g(r,i,s,f,p){if(o.visible=!!r,!r){m=-1;return}f.getWorldPosition(l);let{whale:g,spine:_}=s;c.set(-3.4,0,0).applyMatrix4(_[_.length-1]).applyQuaternion(g.quaternion).add(g.position),m<0&&(n.array.fill(-10),u.copy(c),d.copy(l),m=0);let v=Math.floor(i*88)-Math.floor(m*88),{touch:y,launch:b,land:x,end:S}=r;i<S-1.3&&h(i,u,c,v,.48,i>y&&i<r.lap),i>b&&i<x&&h(i,d,l,v,.85,!0);for(let e of[y,x])m<e&&i>=e&&h(i,l,l,92,e===y?4.6:2.75,!0);u.copy(c),d.copy(l),m=i,a.seconds.value=i,a.height.value=p,e.needsUpdate=t.needsUpdate=n.needsUpdate=!0}return{sparks:o,update:g}}function qe(e){let t=new u,n=new f(new j(1,16,12),new ie({shininess:55,specular:0xffe9b8}),e.length),i=new f(new v(.2,.25,.24,8),new r({color:0xe6b253}),e.length),a=new M;return e.forEach(({position:e,radius:t,color:r},o)=>{a.position.copy(e),a.scale.setScalar(t),a.updateMatrix(),n.setMatrixAt(o,a.matrix),n.setColorAt(o,new N(r)),a.position.y+=t,a.updateMatrix(),i.setMatrixAt(o,a.matrix)}),t.add(n,i),t}function Je(e){let t=new u,n=[],a=[];t.position.y=22.15;let o=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],s=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new i(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let r=s[e],i=s[(e+1)%10];n.push(0,0,t*.36,r.x,r.y,0,i.x,i.y,0);let c=new N(o[e*3%5]);a.push(1,.98,.77,c.r,c.g,c.b,c.r,c.g,c.b)}e.add(new i(0,0,t*.4),8.2,!0)}for(let t=0;t<s.length;t+=2)e.add(s[t],1.32);let c=new b;c.setAttribute(`position`,new k(n,3)),c.setAttribute(`color`,new k(a,3));let l=new d(c,new r({side:2,vertexColors:!0}));return t.add(l,e.create()),t}var Ye=Math.PI*2;function Xe(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var Ze=class{positions=[];settings=[];random=P(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}garland(e){let t=new u,n=Xe(e),r=[],i=[],a=[],s=[0];for(let e=1;e<n.length;e++)s.push(s[e-1]+n[e].distanceTo(n[e-1]));let l=s[s.length-1],d=Math.round(l/.32)*4,p=1,m=0,g=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=d;e++){let t=e/d*l;for(;s[p]<t;)p++;let o=s[p]-s[p-1],c=n[p-1].clone().lerp(n[p],(t-s[p-1])/o),u=Math.atan2(c.x,c.z);m+=Math.atan2(Math.sin(u-g),Math.cos(u-g))/Ye,g=u,i.push(c.x,c.y,c.z);let f=e%4==0;f&&r.push(c),a.push(m,+!!f)}let v=new f(new c(.057),new ie({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),r.length),y=new _;r.forEach((e,t)=>v.setMatrixAt(t,y.makeTranslation(e)));let x=new h(new b().setFromPoints(n),new o({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),S=new b;S.setAttribute(`position`,new k(i,3)),S.setAttribute(`settings`,new k(a,2));let ee=new C({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `});return t.add(x,v,new O(S,ee)),t}create(){let e=new b;e.setAttribute(`position`,new k(this.positions,3)),e.setAttribute(`settings`,new k(this.settings,3));let t=new C({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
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
      `});return new O(e,t)}};function Qe(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=P(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new ae(e);return s.colorSpace=ee,s.anisotropy=4,s}var $e=Math.PI*2,et=new i(0,1,0);function tt(){return new C({vertexShader:`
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
    `})}function nt(e){let t=P(9487),n=new u,a=[],o=[],s=[];function c(e,t,n,r){let i=a.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=r(u,$e*l/t);if(a.push(d.x,d.y,d.z),o.push(l/t,u*n),c===e||l===t)continue;let f=i+c*(t+1)+l,p=f+t+1;s.push(f,p,f+1,f+1,p,p+1)}}c(76,72,e,(t,n)=>{let r=t**1.8*e-.07,a=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),o=(.92-.86*t**1.8+a)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new i(o*Math.cos(n),r,o*Math.sin(n))});let l=document.createElement(`canvas`);l.width=l.height=512;let f=l.getContext(`2d`);f.translate(256,256),f.scale(32,32);let p=f.createRadialGradient(0,0,.6,0,0,2.6);p.addColorStop(0,`#101526cd`),p.addColorStop(1,`#10152600`),f.fillStyle=p,f.fillRect(-3,-3,6,6),f.lineCap=`round`,f.filter=`blur(5px)`,f.strokeStyle=`#18233466`;function m(e,t){let n=new S(e),r=new i;c(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),et).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let a=n.getPoints(20);a.slice(1).forEach((e,n)=>{f.beginPath(),f.moveTo(a[n].x,a[n].z),f.lineTo(e.x,e.z),f.lineWidth=t*2.45*(1-n/20),f.stroke()})}for(let e=0;e<9;e++){let n=$e*(e+t()*.42)/9,r=4.32+t()*2.35,a=(t()-.5)*.66,o=(e,t,r=0)=>new i(Math.cos(n+r)*e,t,Math.sin(n+r)*e),s=o(r*.49,.07+.16*t(),a);if(m([o(.31,1.42),o(.97,.68),o(1.79,.21,a*.38),s,o(r*.77,.045,a*.63),o(r,-.12,a+.11)],.7+.34*t()),e%3!=0){let t=a+(e%2?-.25:.25);m([s,o(r*.62,.09,t),o(r*.82,.034,t+.05),o(r*.91,-.1,t)],.31)}}let h=new b;h.setAttribute(`position`,new k(a,3)),h.setAttribute(`uv`,new k(o,2)),h.setIndex(s),h.computeVertexNormals();let g=new d(new w(16,16),new r({map:new ae(l),transparent:!0,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.y=.012,n.add(new d(h,tt()),g),n}var rt=Math.PI*2,it=3.05,at=class{positions=[];colors=[];uvs=[];indices=[];random=P(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new b;return e.setAttribute(`position`,new k(this.positions,3)),e.setAttribute(`uv`,new k(this.uvs,2)),e.setAttribute(`color`,new k(this.colors,3)),e.setIndex(this.indices),new d(e,new r({map:Qe(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function ot(e,t){let n=[new i(-.18,21.1,0)];for(let r=1;r<=62;r++){let a=Math.sqrt(1+3*r/62)-1,o=rt*(7.5*a-.25),s=.83*a+.17*a*a,c=.22+7.23*s**.89,l=new i(c*Math.sin(o),21.1-19.23*s,c*Math.cos(o)),u=t.reduce((e,t)=>t.distanceToSquared(l)<e.distanceToSquared(l)?t:e);l.lerp(u,.12);let d=l.clone().sub(u);e.add(u,Math.atan2(d.z,d.x),Math.hypot(d.x,d.z)+.11,d.y+.09,-.28,.23,r%3,.94),n.push(l)}return n}function st(){let e=new u,t=P(251225),n=P(771),r=new at,a=new Ze,o=[],s=[],c=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],l=new u;l.position.y=it,e.add(nt(24.05),l);function d(e,l,u){let d=.58+.09*u,f=.14+u*(.13+.09*t()),p=(t()-.5)*.24,m=t()*2.65;function h(t){let n=e+p*(1-t);return new i(Math.cos(n)*u*t,l+f*(1-t)-.33*d*Math.sin(t*Math.PI),Math.sin(n)*u*t)}let g=Math.ceil(3+u*.74);for(let n=0;n<g;n++){let o=.09+.78*n/g,s=h(o),c=(.25+.75*o)*(.68+t()*.55);for(let n of[-1,1]){let l=e+n*(.54+t()*.75-.26*o),f=Math.min(d*(1.35+t()*.85),(1.17-o)*u+.28),p=Math.min(3,Math.floor(m+t()*1.35)),h=f*(t()*.42-.46);if(r.add(s,l,f,h,.23,t()-.5,p,c),t()<.24&&o>.23){let e=s.clone().add(new i(Math.cos(l)*f*.83,h*.8+.06,Math.sin(l)*f*.83));a.add(e,.82+t()*.78)}}n%2==0&&r.add(s,e,d*1.42,d*.25,-.45,t()*.6-.3,Math.floor(m),c)}let _=h(1);o.push(h(.86));let v=h(Math.max(.03,1-1.46*d/u));r.add(v,e,v.distanceTo(_)+.25,_.y-v.y+.23,-.48,t()*.42-.21,Math.ceil(m),.93);for(let t of[-1,1]){let i=h(.88+n()*.08),a=d*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(a.add(_.clone().setY(_.y+.18),1.26+t()*.84),t()<.54&&u>1.05){let e=(.14+t()*.13)*Math.min(1,u/2.5+.3),n=h(.87+.12*t());n.y-=e*1.15,s.push({position:n,radius:e,color:c[Math.floor(t()*c.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)d(o+rt*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new i(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let f=ot(r,o),p=new Ze,m=Je(p);return l.add(r.mesh(),qe(s),m,a.create(),a.garland(f)),{tree:e,lights:a,star:m,starLights:p}}var ct=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,Q=document.querySelector(`#world`),lt=document.querySelector(`#hint`),ut=document.querySelector(`#focus`),dt=document.querySelector(`#reset`),ft=document.querySelector(`#fullscreen`),$=matchMedia(`(prefers-reduced-motion: reduce)`);function pt(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function mt(n){let r=new t({canvas:Q,context:n,antialias:!0});r.setClearColor(398127);let a=new oe,o=!0,c=new y().load(ct,()=>{a.background=c,l(),o=!0});c.colorSpace=ee;function l(){if(!c.image)return;let e=innerWidth/innerHeight/(c.image.width/c.image.height);c.repeat.set(Math.min(e,1),Math.min(1/e,1)),c.offset.set((1-c.repeat.x)/2,(1-c.repeat.y)/2)}let u=new ne(32,1,.2,600),{tree:d,lights:f,star:p,starLights:m}=st(),h=new se(0xc3edff,2.85);h.position.set(-10,13,6);let _=new se(0xffca77,2.25);_.position.set(6,5,8),a.add(ge(),d,h,_,new s(0xebf6ff,4482958,1.4)),p.visible=!1;let v=Ge(r,a);p.visible=!0;let b=De(),x=Ke();a.add(v.points,b.whale,b.bubbles,x.sparks);let S=new e(u,Q);S.enablePan=!1,S.enableDamping=!$.matches,S.dampingFactor=.085,S.minPolarAngle=.17,S.maxPolarAngle=2.31,S.zoomSpeed=1.04,S.rotateSpeed=.65;let te=Math.PI/2-.14,C=new i,w=new A,T=0,E=0,D=!1,O=!1,k=new A,re=new i;function ie(e){return g.lerp(4.95,11.5+it/2,g.smoothstep(T-e,0,T-E))}function j(e){S.target.set(0,ie(e.radius),0),u.position.setFromSpherical(e).add(S.target),S.update()}function ae(){l(),o=!0;let e=T,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),u.aspect=t,u.updateProjectionMatrix(),T=Math.max(88,4*L/t),E=Math.max(53,32/t),S.minDistance=16,S.maxDistance=1.48*T,e===0?j(new A(T,te,0)):(O=!1,w.setFromVector3(C.subVectors(u.position,S.target)),w.radius*=T/e,j(w))}ae(),window.addEventListener(`resize`,ae);function M(e){lt.style.opacity=`0`,S.update();let t=e?S.getAzimuthalAngle():0;k.set(e?E:T,e?1.49:te,t),re.setFromSpherical(k),O=!0}S.addEventListener(`start`,()=>{O=!1,lt.style.opacity=`0`}),ut.addEventListener(`click`,()=>M(!D)),dt.addEventListener(`click`,()=>M(!1)),document.fullscreenEnabled&&(ft.hidden=!1,ft.addEventListener(`click`,async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ft.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{pt(ft,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),Q.addEventListener(`keydown`,e=>{if(e.key===`Home`)return M(!1);switch(w.setFromVector3(C.subVectors(u.position,S.target)),e.key){case`ArrowLeft`:w.theta-=.1;break;case`ArrowRight`:w.theta+=.1;break;case`ArrowUp`:w.phi-=.08;break;case`ArrowDown`:w.phi+=.08;break;case`+`:case`=`:w.radius*=.9;break;case`-`:w.radius/=.9;break;default:return}e.preventDefault(),O=!1,lt.style.opacity=`0`,j(w)});let N=0,P=0,F=0,I=0,R,z=ce(Q,u,b,()=>{R||(R=new Ve(b,p,S.getAzimuthalAngle(),P),I=0,o=!0,z(!0))});S.addEventListener(`change`,()=>{o=!0}),$.addEventListener(`change`,()=>{S.enableDamping=!$.matches,o=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-N,R&&I>0?200:80);if(!O&&!o&&(R?t<15:$.matches||t<32))return;if(N=e,o=!1,O){w.setFromVector3(C.subVectors(u.position,S.target));let e=$.matches?1:1-Math.exp(-t/175),n=k.theta-w.theta;w.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,w.phi=g.lerp(w.phi,k.phi,e),w.radius=g.lerp(w.radius,k.radius,e),C.setFromSpherical(w).distanceTo(re)<.03&&(O=!1,w.copy(k)),j(w)}else{let e=ie(S.getDistance())-S.target.y;S.target.y+=e,u.position.y+=e,S.update()}let n=S.getDistance()<(T+E)/2;D!==n&&(D=n,pt(ut,D?`Thu nhỏ`:`Ngắm cây thông`),ut.setAttribute(`aria-pressed`,String(D)));let i=$.matches?0:e*.001;f.update(i,Q.height),m.update(i,Q.height),v.update($.matches?0:t*.001,Q.height),(!$.matches||R)&&(P+=t*.001),R?(I+=t*.001,R.pose(I,P,b,p),I>=R.end&&(F=R.phase,R=void 0)):b.update(P,F),x.update(R,I,b,p,Q.height),r.render(a,R?R.frame(I,u,S.target):u),z(!!R)})}var ht=Q.getContext(`webgl2`,{antialias:!0});ht?mt(ht):(lt.hidden=!0,document.querySelector(`.controls`).hidden=!0,document.querySelector(`#error`).hidden=!1);