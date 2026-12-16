import{n as e,r as t,t as n}from"./three-renderer-Bg4_Ou8a.js";import{$ as r,An as i,E as a,H as o,I as s,L as c,Nn as l,P as u,Q as d,R as f,T as p,U as m,V as h,Y as g,Z as _,_ as v,_n as y,a as b,b as x,c as S,cn as ee,ct as te,dn as C,dt as w,en as T,et as E,f as D,ft as O,k,lt as ne,mn as A,nn as re,nt as j,pn as M,s as N,st as P,u as F,un as ie,w as ae}from"./three-core-CJ2Vhm3e.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function oe(e,t,n,r){let a=document.querySelector(`#whale-invite`),{whale:o,spine:s}=n,c=[[1.55,0,0,1.53,0],[2.45,0,0,.94,0],[.28,0,0,1.27,0],[-.85,0,0,.93,3],[-1.9,0,0,.56,6],[-2.8,0,0,.48,8],[-3.45,0,0,.64,9],...[-1,1].flatMap(e=>[[-.3,-.6,e*1.82,.78,0],[-1.06,-1,e*2.45,.72,0],[-3.64,0,e*.8,.6,9],[-4.06,.12,e*1.35,.45,9]])].map(([e,t,n,r,a])=>({local:new i(e,t,n),center:new i,joint:a,radius:r,pixels:0}));function l(e,t){return c.some(({center:n,pixels:r})=>n.z>=-1&&n.z<=1&&Math.hypot(n.x-e,n.y-t)<=r+6)}let u,d=!1,f=-1e3,p=-1e3;e.addEventListener(`pointerdown`,e=>{u=void 0,!d&&e.isPrimary&&e.button===0&&l(e.clientX,e.clientY)&&(u={x:e.clientX,y:e.clientY,id:e.pointerId})}),e.addEventListener(`pointermove`,e=>{u&&Math.hypot(e.clientX-u.x,e.clientY-u.y)>7&&(u=void 0),e.pointerType===`mouse`&&(f=e.clientX,p=e.clientY)}),e.addEventListener(`pointerleave`,()=>{f=p=-1e3}),e.addEventListener(`pointercancel`,()=>{u=void 0}),e.addEventListener(`pointerup`,e=>{u?.id===e.pointerId&&Math.hypot(e.clientX-u.x,e.clientY-u.y)<=7&&r(),u=void 0}),a.addEventListener(`pointerdown`,e=>a.setPointerCapture(e.pointerId)),a.addEventListener(`click`,r);function m(n){if(d=n,n){a.hidden=!0,e.classList.remove(`inviting`);return}let r=e.clientWidth,i=e.clientHeight;for(let e of c){let{center:n,local:a,joint:c,radius:l}=e;n.copy(a).applyMatrix4(s[c]).applyMatrix4(o.matrixWorld).applyMatrix4(t.matrixWorldInverse),e.pixels=l*i*t.projectionMatrix.elements[5]/(-2*n.z),n.applyMatrix4(t.projectionMatrix),n.x=(n.x+1)*r/2,n.y=(1-n.y)*i/2}e.classList.toggle(`inviting`,l(f,p));let{center:u,pixels:m}=c[0];if(a.hidden=u.z<-1||u.z>1||u.x<-m||u.x>r+m||u.y<-m||u.y>i+m,a.hidden)return;let h=a.offsetWidth,_=a.offsetHeight,v=g.clamp(u.x-h/2,10,r-h-10),y=u.y-m-_<28,b=y?u.y+m+20:u.y-m-_-20;a.classList.toggle(`below`,y),a.style.setProperty(`--tail`,g.clamp(u.x-v,18,h-18)+`px`),a.style.transform=`translate3d(`+v+`px,`+g.clamp(b,8,i-_-8)+`px,0)`}return m}function I(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var L=new n,R=320,z=17.8,B=18;function V(e){return z+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function se(e,t){let n=[],r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=R;o++){let s=o/R,c=t(s*2*Math.PI,a);if(n.push(c.x,c.y,c.z),r.push(s,a/e),a===e||o===R)continue;let l=a*321+o,u=l+R+1;i.push(l,l+1,u,u,l+1,u+1)}let a=new b;return a.setAttribute(`position`,new k(n,3)),a.setAttribute(`uv`,new k(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function ce(){return se(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),a=e+n*.31+.05*Math.sin(e*5+n*8),o=Math.cos(a),s=Math.sin(a),c=Math.sin(Math.PI*n)**.65,l=Math.abs(L.noise(8*o,8*s,2*n+5)),u=L.noise(3.4*o,3.4*s,3*n),d=L.noise(28*o,28*s,5*n),f=(1-n**1.58)**1.04,p=Math.max(0,(V(e)-.13)*f+c*(u*2.9-l*2.6+d*.73-.38)),m=-.18-B*n+c*(L.noise(6*o,6*s,4*n)*1.24+d*.42);return new i(p*Math.cos(e)+r*1.28,m,p*Math.sin(e)-r*.67)})}function le(){return se(7,(e,t)=>{let n=V(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,a=.19*L.noise(11*Math.cos(e),11*Math.sin(e),2),o=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],s=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],c=Math.max(0,(t-2)/5);return new i(o*Math.cos(e),s+c*(r+a),o*Math.sin(e))})}var ue=`
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,de=`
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
`,fe=de+`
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
`,pe=de+`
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
`;function me(){let e=new u,t=I(204),n=Uint8Array.from({length:65536},()=>t()*256),i=new x(n,256,256,T);i.minFilter=i.magFilter=m,i.wrapS=i.wrapT=re,i.needsUpdate=!0;let a={grainMap:{value:i}};e.add(new d(ce(),new C({vertexShader:ue,fragmentShader:fe,uniforms:a})),new d(le(),new C({vertexShader:ue,fragmentShader:pe,uniforms:a})));let o=new f(new D(1,1,6),new r({color:9557750}),230),s=new P;for(let e=0;e<o.count;e++){let n=t()*Math.PI*2,r=V(n)-.055,i=.19+t()**3*1.2,a=.022+i*.067;s.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),s.rotation.set(Math.PI+t()*.08,n,.07*t()),s.scale.set(a,i,a),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}return e.add(o),e}var he=Math.PI*2,ge=10,_e=.28,ve=.38,H=13.4,U=10.6,ye=he/2.45;function be(){let e=[],t=[],n=[];function r(r,i,a,o){let s=e.length/3;for(let c=0;c<=r;c++){let l=.5-.5*Math.cos(Math.PI*c/r);for(let u=0;u<i;u++){let d=he*u/i;if(e.push(...o(l,Math.cos(d),Math.sin(d))),t.push(a,l),c===r)continue;let f=s+c*i+u,p=s+c*i+(u+1)%i;n.push(f,f+i,p,p,f+i,p+i)}}}r(88,64,0,(e,t,n)=>{let r=3.25-6.48*e,i=Math.max(0,(1.45-r)/4.68),a=r>1.45?Math.sqrt(Math.max(0,1-((r-1.45)/1.8)**2)):.087+.913*Math.cos(i*Math.PI/2)**2;return[r,1.37*a*t,1.46*a*n]});for(let e of[-1,1])r(32,24,1,(t,n,r)=>{let i=Math.sqrt(1-t*t),a=e*r*(.35+.38*t)*i,o=n*.155*i;return[.5-1.52*t-.35*t*t+a,-.17-.7*t-.38*t*t+o,e*(1.05+1.66*t+.68*a+.55*o)]}),r(36,22,2,(t,n,r)=>{let i=-2.88-1.42*t**1.78,a=-3.52-.78*t-.26*Math.sin(Math.PI*t);return[(i+a+e*r*(i-a))*.5,.18*t*t+.135*n*(1-t**2),e*t*1.65]});r(24,16,3,(e,t,n)=>[-1.17-.9*e+.12*Math.sin(e*Math.PI)-.55*(1-e)**.65*n,.37+.67*e,.15*t*(1-e)]);let i=new b;return i.setAttribute(`position`,new k(e,3)),i.setAttribute(`section`,new k(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var xe=`
  attribute vec2 section;
  uniform mat4 spine[${ge}];
  uniform float beat;
  varying vec2 part;
  varying vec3 skin;
  varying vec3 n;
  varying vec3 viewDir;

  void main() {
    skin = position;
    part = section;
    vec3 pos = position;
    vec3 norm = normal;
    if (section.x == 1.) {
      // Each flipper folds from the shoulder, then flexes towards its tip.
      float side = sign(pos.z);
      float a = side * (.25 * sin(beat + 1.45 - .82 * section.y) - .06 * side * cos(beat));
      mat2 paddle = mat2(cos(a), sin(a), -sin(a), cos(a));
      vec2 pivot = vec2(-.17, side * 1.05);
      pos.yz = pivot + paddle * (pos.yz - pivot);
      norm.yz = paddle * norm.yz;
    } else {
      float s = clamp((${_e} - pos.x) / ${ve}, 0., 9.);
      int j = min(int(s), 8);
      mat4 pose = spine[j] + (spine[j+1] - spine[j]) * (s - float(j));
      pos = (pose * vec4(pos, 1.)).xyz;
      norm = mat3(pose) * norm;
    }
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
    gl_FragColor = vec4(color, 1.);
  }
`;function Ce(e){return he*e/16-.86+.021*Math.sin(ye*e)}function we(e,t,n){let r=ye*e,i=Ce(e)+n,a=14.1-3.85*Math.cos(i+.26)+1.28*Math.sin(2*i+.05);return t.set(H*Math.sin(i),a+.19*Math.sin(r),U*Math.cos(i)),i}function Te(){let e=new f(new M(1,16,12),new C({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),4);e.frustumCulled=!1;let t=new i,n=new _,r=[.165,.088,.22,.12];function a(i,a){e.count=0;for(let o=0;o<r.length;o++){let s=(i+1.45-o*.36)%4.9;if(s>2.6)continue;let c=we(i-s,t,a);t.x+=Math.cos(c)*(1.15+.55*s)+.25*Math.sin(s*2+o),t.z-=Math.sin(c)*(1.15+.55*s),t.y+=1.27+s*(1.55+.16*o);let l=r[o]*Math.min(1,s*4,(2.6-s)*1.5);n.makeScale(l,l,l).setPosition(t),e.setMatrixAt(e.count++,n)}e.instanceMatrix.needsUpdate=!0}return{bubbles:e,update:a}}function Ee(){let e=Array.from({length:ge},()=>new _),t={spine:{value:e},beat:{value:0},blink:{value:0}},n=new d(be(),new C({uniforms:t,vertexShader:xe,fragmentShader:Se})),r=Te(),o=new a,s=new i,c=new i;function l(i,a=0,l=1){let u=ye*i,d=we(i,n.position,a),f=H*Math.cos(d),p=-10.6*Math.sin(d),m=3.85*Math.sin(d+.26)+2.56*Math.cos(2*d+.05),h=Math.atan2(m,Math.hypot(f,p))+.085*Math.cos(u),g=.14+.115*Math.sin(d*2+.45)+.08*Math.sin(u);n.rotation.set(g,Math.atan2(-p,f),h,`YZX`),t.beat.value=u;let _=(i+1.7)%5.35-2.675;t.blink.value=Math.exp(-_*_*128),r.update(i,a);for(let t=1;t<ge;t++){let n=t/9,r=n*(.25+.59*n)*Math.sin(u-2.55*n);o.set(.29*n,-.32*n,r*l,`YZX`),s.set(_e-(t-.5)*ve,0,0),c.copy(s).applyMatrix4(e[t-1]),e[t].makeRotationFromEuler(o),e[t].setPosition(c.sub(s.applyMatrix4(e[t])))}}return l(0),{whale:n,bubbles:r.bubbles,spine:e,update:l}}var{lerp:W,smoothstep:G,clamp:K}=g,q=Math.PI*2,De=2.22,Oe=3.7,ke=10.5,Ae=17,je=.27,Me=3.25*Math.cos(je)+.42,J=1.31,Ne=e=>Math.atan2(Math.sin(e),Math.cos(e)),Y=e=>G(e,0,1);function Pe(e){let t=.085;return e<t?e*e/(2*t*.915):e>.915?1-Pe(1-e):(e-t/2)/.915}var Fe=class{viewer;start;heading;tilt;roll;azimuth;approach;side;direction;home;contactY;diveEnd;spiralStart;touch;launch;apex;lap;land;end;lapAngle;phase;camera=new ne;view=new A;constructor(e,t,n,r){this.viewer=n;let{position:a,rotation:o}=e.whale;this.start=a.clone(),this.heading=o.y,this.tilt=o.z,this.roll=o.x,this.home=t.position.y,this.contactY=t.getWorldPosition(new i).y-3.25*Math.sin(je),this.azimuth=Math.atan2(a.x,a.z);let s=Ne(this.azimuth-n),c=Math.sign(s||1)*K(Math.abs(s),1.19,1.89);this.approach=c-s,this.side=this.azimuth+this.approach,this.direction=this.approach<0?-1:1,this.diveEnd=1.95+(a.y-9)*.052,this.spiralStart=this.diveEnd+.98+.93*Math.abs(this.approach),this.touch=this.spiralStart+10.8,this.launch=this.touch+.4,this.apex=this.launch+1.8,this.lap=this.apex+2,this.land=this.apex+8.25,this.end=this.lap+8,this.lapAngle=Math.atan2(Math.sin(this.side)/H,Math.cos(this.side)/U),this.phase=this.lapAngle+q-Ce(r+this.end)}pose(e,t,n,r){let{whale:i,bubbles:a}=n,o=i.position,s=K((e-this.lap)/(this.end-this.lap),0,1),c=s*s*(2.5-1.5*s),l=e>=this.end?this.phase:this.lapAngle+q*c-Ce(t),u=1-.67*G(e,0,.55)+.67*G(e,this.spiralStart,this.spiralStart+1.4);n.update(t,l,u),a.visible=e>=this.end;let d=K((e-this.launch)/(this.apex-this.launch),0,1),f=G(e,this.apex,this.land),p=Ae*d*d*(2.45-1.45*d);r.position.y=this.home+p*(1-f),r.rotation.y=this.viewer*G(e,this.touch-2.2,this.touch)*(1-f)+q*f;let m=Math.exp(-(((e-this.touch-.15)/.23)**2));r.scale.setScalar(1+.18*m),e>=this.land&&(r.position.y=this.home,r.rotation.y=0,r.scale.setScalar(1));let h=this.direction>0?0:Math.PI,g=Math.hypot(this.start.x,this.start.z),_=Math.atan2(g-ke,this.approach*g),v=Math.sin(t*2.58);if(e<this.diveEnd){let t=e/this.diveEnd,n=G(t,0,.31),r=G(t,.5,1),a=this.heading+Ne(this.azimuth+_-this.heading)*G(t,.23,.93),s=W(W(this.tilt,-1.38,n),0,r);o.copy(this.start),o.y=W(this.start.y,De,Y(t)),i.rotation.set(this.roll*(1-n),a,s,`YZX`)}else if(e<this.spiralStart){let t=Y((e-this.diveEnd)/(this.spiralStart-this.diveEnd)),n=this.azimuth+this.approach*t,r=W(g,ke,t);o.set(r*Math.sin(n),W(De,Oe,t),r*Math.cos(n)),i.rotation.set(.13*t,n+W(_,h,t),.16*t,`YZX`)}else if(e<this.apex){let t=Pe(K((e-this.spiralStart)/(this.touch-this.spiralStart),0,1)),n=this.side+this.direction*3*q*t,r=W(Me,ke,(1-t)**1.08),a=G(t,0,.06),s=G(t,.932,1),c=n+W(h+this.direction*.052*a,Math.PI/2,s),l=W(.16+.085*v*a,je,s),u=W(.13,this.direction*.26+.075*v,a);o.set(r*Math.sin(n),W(Oe,this.contactY,t)+p,r*Math.cos(n)),i.rotation.set(u*(1-s),c,W(l,1.47,G(d,0,.48)),`YZX`)}else if(e<this.lap){let t=(e-this.apex)/(this.lap-this.apex),n=Math.sin(Math.PI*t);o.set(W(Me*Math.sin(this.side),J*H*Math.sin(this.lapAngle),Y(t)),this.contactY+Ae+3.3*n-5*Y(t),W(Me*Math.cos(this.side),J*U*Math.cos(this.lapAngle),Y(t)));let r=this.side-Math.PI/2,a=Math.atan2(U*Math.sin(this.lapAngle),H*Math.cos(this.lapAngle));i.rotation.set(Math.PI*(1-G(t,0,.42))+.23*n,r+Ne(a-r)*G(t,.48,1),W(Math.PI-1.47,-.53,G(t,0,.8)),`YZX`)}else{let e=G(s,.64,1);o.x*=W(J,1,e),o.z*=W(J,1,e),o.y=W(o.y,this.contactY+Ae-5,(1-s)**1.65),i.rotation.z=W(-.53,i.rotation.z,G(s,0,.9)),i.rotation.x*=G(s,0,.16)}}frame(e,t,n){let r=G(e,.08,this.spiralStart)*(1-G(e,this.end-2.4,this.end)),i=G(e,this.touch-.8,this.apex+.42),a=i*(1-G(e,this.lap-.2,this.end-1)),o=54+25*G(e,this.apex-.55,this.lap),s=Math.max(62+10*i,o/t.aspect);this.camera.copy(t);let c=this.camera.position.sub(n),l=this.view.setFromVector3(c);l.radius=W(l.radius,s,r),l.phi=W(l.phi,1.47,r),c.setFromSpherical(l);let u=W(n.y,13.25+15.5*a,r);return c.y+=u,this.camera.lookAt(0,u,0),this.camera}};function Ie(e,t){let n=z+2,r=new te(-n,n,n,-n,0,30);r.position.y=28,r.rotation.x=-Math.PI/2;let i=new ie;i.background=new F(0);let a=new E({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof d)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:r}=e.material;t.material=r?new E({map:n,alphaTest:r,side:2}):a,i.add(t)});let o=new l(512,512),s=new Uint8Array(1048576),c=e.getRenderTarget();return e.setRenderTarget(o),e.render(i,r),e.readRenderTargetPixels(o,0,0,512,512,s),e.setRenderTarget(c),o.dispose(),i.children.forEach(e=>{e instanceof f&&e.dispose(),e instanceof d&&e.material!==a&&e.material.dispose()}),a.dispose(),(e,t)=>{let i=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(i<0||i>=512||a<0||a>=512)return-1/0;let o=s[4*(a*512+i)];return o?r.position.y-r.far*(1-o/255):-1/0}}var Le=`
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
`,Re=`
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
`;function ze(e,t){let n=Ie(e,t),r=I(2412),i=1512,a=new b,o=new k(i*3,3).setUsage(p),s=new k(i,1).setUsage(p),c=new k(i*2,2);a.setAttribute(`position`,o),a.setAttribute(`settled`,s),a.setAttribute(`traits`,c);let l={seconds:{value:0},height:{value:1}},u=new O(a,new C({uniforms:l,vertexShader:Le,fragmentShader:Re,transparent:!0,depthWrite:!1}));u.frustumCulled=!1;let d=Array.from({length:i},(e,t)=>{let n=r()<.065?.43+r()*.46:.09+.24*r()**1.75,i=r()*2*Math.PI;return c.setXY(t,n,i),{radius:t<198?z+3:78,speed:(.66+.74*r())*(1-.32*n),phase:i,sway:.38+.46*r()}});function f(e,t){let i=d[e].radius*Math.sqrt(r()),a=r()*2*Math.PI,c=Math.cos(a)*i,l=Math.sin(a)*i,u=Math.max(-53,n(c,l)+.08);o.setXYZ(e,c,t?u+r()*(60-u):60,l),s.setX(e,0)}for(let e=0;e<i;e++)f(e,!0);function m(e,t){if(l.height.value=t,e<=0)return;l.seconds.value+=e;let r=l.seconds.value,a=.2*Math.sin(r*.24);for(let t=0;t<i;t++){let{speed:i,phase:c,sway:l}=d[t],u=s.getX(t);if(u>0){let n=u+e/(2.6+l);n>=1?f(t,!1):s.setX(t,n);continue}let p=Math.sin(r*l*.81+c*3),m=o.getX(t)+e*(a+.36*Math.cos(r*l+c)),h=o.getZ(t)+e*.29*p,g=o.getY(t),_=g-e*i*(1+.13*p),v=n(m,h)+.045;_<-53?f(t,!1):_<=v&&g>=-2?(o.setXYZ(t,m,Math.min(g,v),h),s.setX(t,.001)):o.setXYZ(t,m,_,h)}o.needsUpdate=s.needsUpdate=!0}return{points:u,update:m}}function Be(){let e=new k(1440,3),t=new k(1440,3),n=new k(1440,3),r=new b;r.setAttribute(`position`,e),r.setAttribute(`velocity`,t),r.setAttribute(`life`,n);let a={seconds:{value:0},height:{value:1}},o=new O(r,new C({uniforms:a,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));o.frustumCulled=!1,o.visible=!1;let s=I(2212),c=new i,l=new i,u=new i,d=new i,f=new i,p=0,m=-1;function h(r,i,a,o,c,l){for(let u=0;u<o;u++){f.lerpVectors(i,a,s()),e.setXYZ(p,f.x,f.y,f.z);let o=s()*Math.PI*2,u=s()*2-1,d=c*(.2+.8*s()),m=Math.sqrt(1-u*u)*d;t.setXYZ(p,m*Math.cos(o),d*u,m*Math.sin(o)),n.setXYZ(p,r,.38+1.34*s()**3,l?1:s()*.32),p=(p+1)%480}}function g(r,i,s,f,p){if(o.visible=!!r,!r){m=-1;return}f.getWorldPosition(l);let{whale:g,spine:_}=s;c.set(-3.4,0,0).applyMatrix4(_[_.length-1]).applyQuaternion(g.quaternion).add(g.position),m<0&&(n.array.fill(-10),u.copy(c),d.copy(l),m=0);let v=Math.floor(i*88)-Math.floor(m*88),{touch:y,launch:b,land:x,end:S}=r;i<S-1.3&&h(i,u,c,v,.48,i>y&&i<r.lap),i>b&&i<x&&h(i,d,l,v,.85,!0);for(let e of[y,x])m<e&&i>=e&&h(i,l,l,92,e===y?4.6:2.75,!0);u.copy(c),d.copy(l),m=i,a.seconds.value=i,a.height.value=p,e.needsUpdate=t.needsUpdate=n.needsUpdate=!0}return{sparks:o,update:g}}function Ve(e){let t=new u,n=new f(new M(1,16,12),new j({shininess:55,specular:0xffe9b8}),e.length),i=new f(new v(.2,.25,.24,8),new r({color:0xe6b253}),e.length),a=new P;return e.forEach(({position:e,radius:t,color:r},o)=>{a.position.copy(e),a.scale.setScalar(t),a.updateMatrix(),n.setMatrixAt(o,a.matrix),n.setColorAt(o,new F(r)),a.position.y+=t,a.updateMatrix(),i.setMatrixAt(o,a.matrix)}),t.add(n,i),t}function He(e){let t=new u,n=[],a=[];t.position.y=22.15;let o=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],s=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new i(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let r=s[e],i=s[(e+1)%10];n.push(0,0,t*.36,r.x,r.y,0,i.x,i.y,0);let c=new F(o[e*3%5]);a.push(1,.98,.77,c.r,c.g,c.b,c.r,c.g,c.b)}e.add(new i(0,0,t*.4),8.2,!0)}for(let t=0;t<s.length;t+=2)e.add(s[t],1.32);let c=new b;c.setAttribute(`position`,new k(n,3)),c.setAttribute(`color`,new k(a,3));let l=new d(c,new r({side:2,vertexColors:!0}));return t.add(l,e.create()),t}var Ue=Math.PI*2;function We(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var Ge=class{positions=[];settings=[];random=I(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}garland(e){let t=new u,n=We(e),r=[],i=[],a=[],s=[0];for(let e=1;e<n.length;e++)s.push(s[e-1]+n[e].distanceTo(n[e-1]));let l=s[s.length-1],d=Math.round(l/.32)*4,p=1,m=0,g=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=d;e++){let t=e/d*l;for(;s[p]<t;)p++;let o=s[p]-s[p-1],c=n[p-1].clone().lerp(n[p],(t-s[p-1])/o),u=Math.atan2(c.x,c.z);m+=Math.atan2(Math.sin(u-g),Math.cos(u-g))/Ue,g=u,i.push(c.x,c.y,c.z);let f=e%4==0;f&&r.push(c),a.push(m,+!!f)}let v=new f(new c(.057),new j({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),r.length),y=new _;r.forEach((e,t)=>v.setMatrixAt(t,y.makeTranslation(e)));let x=new h(new b().setFromPoints(n),new o({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),S=new b;S.setAttribute(`position`,new k(i,3)),S.setAttribute(`settings`,new k(a,2));let ee=new C({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `});return new O(e,t)}};function Ke(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=I(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new N(e);return s.colorSpace=ee,s.anisotropy=4,s}var qe=Math.PI*2,Je=new i(0,1,0);function Ye(){return new C({vertexShader:`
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
    `})}function Xe(e){let t=I(9487),n=new u,a=[],o=[],s=[];function c(e,t,n,r){let i=a.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=r(u,qe*l/t);if(a.push(d.x,d.y,d.z),o.push(l/t,u*n),c===e||l===t)continue;let f=i+c*(t+1)+l,p=f+t+1;s.push(f,p,f+1,f+1,p,p+1)}}c(76,72,e,(t,n)=>{let r=t**1.8*e-.07,a=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),o=(.92-.86*t**1.8+a)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new i(o*Math.cos(n),r,o*Math.sin(n))});let l=document.createElement(`canvas`);l.width=l.height=512;let f=l.getContext(`2d`);f.translate(256,256),f.scale(32,32);let p=f.createRadialGradient(0,0,.6,0,0,2.6);p.addColorStop(0,`#101526cd`),p.addColorStop(1,`#10152600`),f.fillStyle=p,f.fillRect(-3,-3,6,6),f.lineCap=`round`,f.filter=`blur(5px)`,f.strokeStyle=`#18233466`;function m(e,t){let n=new S(e),r=new i;c(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),Je).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let a=n.getPoints(20);a.slice(1).forEach((e,n)=>{f.beginPath(),f.moveTo(a[n].x,a[n].z),f.lineTo(e.x,e.z),f.lineWidth=t*2.45*(1-n/20),f.stroke()})}for(let e=0;e<9;e++){let n=qe*(e+t()*.42)/9,r=4.32+t()*2.35,a=(t()-.5)*.66,o=(e,t,r=0)=>new i(Math.cos(n+r)*e,t,Math.sin(n+r)*e),s=o(r*.49,.07+.16*t(),a);if(m([o(.31,1.42),o(.97,.68),o(1.79,.21,a*.38),s,o(r*.77,.045,a*.63),o(r,-.12,a+.11)],.7+.34*t()),e%3!=0){let t=a+(e%2?-.25:.25);m([s,o(r*.62,.09,t),o(r*.82,.034,t+.05),o(r*.91,-.1,t)],.31)}}let h=new b;h.setAttribute(`position`,new k(a,3)),h.setAttribute(`uv`,new k(o,2)),h.setIndex(s),h.computeVertexNormals();let g=new d(new w(16,16),new r({map:new N(l),transparent:!0,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.y=.012,n.add(new d(h,Ye()),g),n}var Ze=Math.PI*2,Qe=3.05,$e=class{positions=[];colors=[];uvs=[];indices=[];random=I(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new b;return e.setAttribute(`position`,new k(this.positions,3)),e.setAttribute(`uv`,new k(this.uvs,2)),e.setAttribute(`color`,new k(this.colors,3)),e.setIndex(this.indices),new d(e,new r({map:Ke(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function et(e,t){let n=[new i(-.18,21.1,0)];for(let r=1;r<=62;r++){let a=Math.sqrt(1+3*r/62)-1,o=Ze*(7.5*a-.25),s=.83*a+.17*a*a,c=.22+7.23*s**.89,l=new i(c*Math.sin(o),21.1-19.23*s,c*Math.cos(o)),u=t.reduce((e,t)=>t.distanceToSquared(l)<e.distanceToSquared(l)?t:e);l.lerp(u,.12);let d=l.clone().sub(u);e.add(u,Math.atan2(d.z,d.x),Math.hypot(d.x,d.z)+.11,d.y+.09,-.28,.23,r%3,.94),n.push(l)}return n}function tt(){let e=new u,t=I(251225),n=I(771),r=new $e,a=new Ge,o=[],s=[],c=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],l=new u;l.position.y=Qe,e.add(Xe(24.05),l);function d(e,l,u){let d=.58+.09*u,f=.14+u*(.13+.09*t()),p=(t()-.5)*.24,m=t()*2.65;function h(t){let n=e+p*(1-t);return new i(Math.cos(n)*u*t,l+f*(1-t)-.33*d*Math.sin(t*Math.PI),Math.sin(n)*u*t)}let g=Math.ceil(3+u*.74);for(let n=0;n<g;n++){let o=.09+.78*n/g,s=h(o),c=(.25+.75*o)*(.68+t()*.55);for(let n of[-1,1]){let l=e+n*(.54+t()*.75-.26*o),f=Math.min(d*(1.35+t()*.85),(1.17-o)*u+.28),p=Math.min(3,Math.floor(m+t()*1.35)),h=f*(t()*.42-.46);if(r.add(s,l,f,h,.23,t()-.5,p,c),t()<.24&&o>.23){let e=s.clone().add(new i(Math.cos(l)*f*.83,h*.8+.06,Math.sin(l)*f*.83));a.add(e,.82+t()*.78)}}n%2==0&&r.add(s,e,d*1.42,d*.25,-.45,t()*.6-.3,Math.floor(m),c)}let _=h(1);o.push(h(.86));let v=h(Math.max(.03,1-1.46*d/u));r.add(v,e,v.distanceTo(_)+.25,_.y-v.y+.23,-.48,t()*.42-.21,Math.ceil(m),.93);for(let t of[-1,1]){let i=h(.88+n()*.08),a=d*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(a.add(_.clone().setY(_.y+.18),1.26+t()*.84),t()<.54&&u>1.05){let e=(.14+t()*.13)*Math.min(1,u/2.5+.3),n=h(.87+.12*t());n.y-=e*1.15,s.push({position:n,radius:e,color:c[Math.floor(t()*c.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)d(o+Ze*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new i(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let f=et(r,o),p=new Ge,m=He(p);return l.add(r.mesh(),Ve(s),m,a.create(),a.garland(f)),{tree:e,lights:a,star:m,starLights:p}}var nt=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,X=document.querySelector(`#world`),Z=document.querySelector(`#hint`),rt=document.querySelector(`#focus`),it=document.querySelector(`#reset`),Q=document.querySelector(`#fullscreen`),$=matchMedia(`(prefers-reduced-motion: reduce)`);function at(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function ot(n){let r=new t({canvas:X,context:n,antialias:!0});r.setClearColor(398127);let a=new ie,o=!0,c=new y().load(nt,()=>{a.background=c,l(),o=!0});c.colorSpace=ee;function l(){if(!c.image)return;let e=innerWidth/innerHeight/(c.image.width/c.image.height);c.repeat.set(Math.min(e,1),Math.min(1/e,1)),c.offset.set((1-c.repeat.x)/2,(1-c.repeat.y)/2)}let u=new ne(32,1,.2,600),{tree:d,lights:f,star:p,starLights:m}=tt(),h=new ae(0xc3edff,2.85);h.position.set(-10,13,6);let _=new ae(0xffca77,2.25);_.position.set(6,5,8),a.add(me(),d,h,_,new s(0xebf6ff,4482958,1.4)),p.visible=!1;let v=ze(r,a);p.visible=!0;let b=Ee(),x=Be();a.add(v.points,b.whale,b.bubbles,x.sparks);let S=new e(u,X);S.enablePan=!1,S.enableDamping=!$.matches,S.dampingFactor=.085,S.minPolarAngle=.17,S.maxPolarAngle=2.31,S.zoomSpeed=1.04,S.rotateSpeed=.65;let te=Math.PI/2-.14,C=new i,w=new A,T=0,E=0,D=!1,O=!1,k=new A,re=new i;function j(e){return g.lerp(4.95,11.5+Qe/2,g.smoothstep(T-e,0,T-E))}function M(e){S.target.set(0,j(e.radius),0),u.position.setFromSpherical(e).add(S.target),S.update()}function N(){l(),o=!0;let e=T,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),u.aspect=t,u.updateProjectionMatrix(),T=Math.max(88,4*z/t),E=Math.max(53,32/t),S.minDistance=16,S.maxDistance=1.48*T,e===0?M(new A(T,te,0)):(O=!1,w.setFromVector3(C.subVectors(u.position,S.target)),w.radius*=T/e,M(w))}N(),window.addEventListener(`resize`,N);function P(e){Z.style.opacity=`0`,S.update();let t=e?S.getAzimuthalAngle():0;k.set(e?E:T,e?1.49:te,t),re.setFromSpherical(k),O=!0}S.addEventListener(`start`,()=>{O=!1,Z.style.opacity=`0`}),rt.addEventListener(`click`,()=>P(!D)),it.addEventListener(`click`,()=>P(!1)),document.fullscreenEnabled&&(Q.hidden=!1,Q.addEventListener(`click`,async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Q.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{at(Q,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),X.addEventListener(`keydown`,e=>{if(e.key===`Home`)return P(!1);switch(w.setFromVector3(C.subVectors(u.position,S.target)),e.key){case`ArrowLeft`:w.theta-=.1;break;case`ArrowRight`:w.theta+=.1;break;case`ArrowUp`:w.phi-=.08;break;case`ArrowDown`:w.phi+=.08;break;case`+`:case`=`:w.radius*=.9;break;case`-`:w.radius/=.9;break;default:return}e.preventDefault(),O=!1,Z.style.opacity=`0`,M(w)});let F=0,I=0,L=0,R=0,B,V=oe(X,u,b,()=>{B||(B=new Fe(b,p,S.getAzimuthalAngle(),I),R=0,o=!0,V(!0))});S.addEventListener(`change`,()=>{o=!0}),$.addEventListener(`change`,()=>{S.enableDamping=!$.matches,o=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-F,B&&R>0?200:80);if(!O&&!o&&(B?t<15:$.matches||t<32))return;if(F=e,o=!1,O){w.setFromVector3(C.subVectors(u.position,S.target));let e=$.matches?1:1-Math.exp(-t/175),n=k.theta-w.theta;w.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,w.phi=g.lerp(w.phi,k.phi,e),w.radius=g.lerp(w.radius,k.radius,e),C.setFromSpherical(w).distanceTo(re)<.03&&(O=!1,w.copy(k)),M(w)}else{let e=j(S.getDistance())-S.target.y;S.target.y+=e,u.position.y+=e,S.update()}let n=S.getDistance()<(T+E)/2;D!==n&&(D=n,at(rt,D?`Thu nhỏ`:`Ngắm cây thông`),rt.setAttribute(`aria-pressed`,String(D)));let i=$.matches?0:e*.001;f.update(i,X.height),m.update(i,X.height),v.update($.matches?0:t*.001,X.height),(!$.matches||B)&&(I+=t*.001),B?(R+=t*.001,B.pose(R,I,b,p),R>=B.end&&(L=B.phase,B=void 0)):b.update(I,L),x.update(B,R,b,p,X.height),r.render(a,B?B.frame(R,u,S.target):u),V(!!B)})}var st=X.getContext(`webgl2`,{antialias:!0});st?ot(st):(Z.hidden=!0,document.querySelector(`.controls`).hidden=!0,document.querySelector(`#error`).hidden=!1);