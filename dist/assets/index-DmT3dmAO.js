import{n as e,r as t,t as n}from"./three-renderer-Bg4_Ou8a.js";import{$ as r,An as i,E as a,H as o,I as s,L as c,Nn as l,P as u,Q as d,R as f,T as p,U as m,V as h,Y as g,Z as _,_ as v,_n as ee,a as y,b,c as x,cn as S,ct as C,dn as w,dt as T,en as E,et as D,f as O,ft as k,k as A,lt as te,mn as j,nn as M,nt as N,pn as P,s as F,st as ne,u as I,un as re,w as ie}from"./three-core-CJ2Vhm3e.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function L(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var R=new n,z=320,B=17.8,ae=18;function V(e){return B+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function H(e,t){let n=[],r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=z;o++){let s=o/z,c=t(s*2*Math.PI,a);if(n.push(c.x,c.y,c.z),r.push(s,a/e),a===e||o===z)continue;let l=a*321+o,u=l+z+1;i.push(l,l+1,u,u,l+1,u+1)}let a=new y;return a.setAttribute(`position`,new A(n,3)),a.setAttribute(`uv`,new A(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function oe(){return H(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),a=e+n*.31+.05*Math.sin(e*5+n*8),o=Math.cos(a),s=Math.sin(a),c=Math.sin(Math.PI*n)**.65,l=Math.abs(R.noise(8*o,8*s,2*n+5)),u=R.noise(3.4*o,3.4*s,3*n),d=R.noise(28*o,28*s,5*n),f=(1-n**1.58)**1.04,p=Math.max(0,(V(e)-.13)*f+c*(u*2.9-l*2.6+d*.73-.38)),m=-.18-ae*n+c*(R.noise(6*o,6*s,4*n)*1.24+d*.42);return new i(p*Math.cos(e)+r*1.28,m,p*Math.sin(e)-r*.67)})}function se(){return H(7,(e,t)=>{let n=V(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,a=.19*R.noise(11*Math.cos(e),11*Math.sin(e),2),o=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],s=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],c=Math.max(0,(t-2)/5);return new i(o*Math.cos(e),s+c*(r+a),o*Math.sin(e))})}var U=`
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,W=`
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
`,ce=W+`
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
`,le=W+`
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
`;function ue(){let e=new u,t=L(204),n=Uint8Array.from({length:65536},()=>t()*256),i=new b(n,256,256,E);i.minFilter=i.magFilter=m,i.wrapS=i.wrapT=M,i.needsUpdate=!0;let a={grainMap:{value:i}};e.add(new d(oe(),new w({vertexShader:U,fragmentShader:ce,uniforms:a})),new d(se(),new w({vertexShader:U,fragmentShader:le,uniforms:a})));let o=new f(new O(1,1,6),new r({color:9557750}),230),s=new ne;for(let e=0;e<o.count;e++){let n=t()*Math.PI*2,r=V(n)-.055,i=.19+t()**3*1.2,a=.022+i*.067;s.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),s.rotation.set(Math.PI+t()*.08,n,.07*t()),s.scale.set(a,i,a),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}return e.add(o),e}function de(e,t){let n=B+2,r=new C(-n,n,n,-n,0,30);r.position.y=28,r.rotation.x=-Math.PI/2;let i=new re;i.background=new I(0);let a=new D({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof d)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:r}=e.material;t.material=r?new D({map:n,alphaTest:r,side:2}):a,i.add(t)});let o=new l(512,512),s=new Uint8Array(1048576),c=e.getRenderTarget();return e.setRenderTarget(o),e.render(i,r),e.readRenderTargetPixels(o,0,0,512,512,s),e.setRenderTarget(c),o.dispose(),i.children.forEach(e=>{e instanceof f&&e.dispose(),e instanceof d&&e.material!==a&&e.material.dispose()}),a.dispose(),(e,t)=>{let i=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(i<0||i>=512||a<0||a>=512)return-1/0;let o=s[4*(a*512+i)];return o?r.position.y-r.far*(1-o/255):-1/0}}var fe=`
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
`,pe=`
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
`;function me(e,t){let n=de(e,t),r=L(2412),i=1512,a=new y,o=new A(i*3,3).setUsage(p),s=new A(i,1).setUsage(p),c=new A(i*2,2);a.setAttribute(`position`,o),a.setAttribute(`settled`,s),a.setAttribute(`traits`,c);let l={seconds:{value:0},height:{value:1}},u=new k(a,new w({uniforms:l,vertexShader:fe,fragmentShader:pe,transparent:!0,depthWrite:!1}));u.frustumCulled=!1;let d=Array.from({length:i},(e,t)=>{let n=r()<.065?.43+r()*.46:.09+.24*r()**1.75,i=r()*2*Math.PI;return c.setXY(t,n,i),{radius:t<198?B+3:78,speed:(.66+.74*r())*(1-.32*n),phase:i,sway:.38+.46*r()}});function f(e,t){let i=d[e].radius*Math.sqrt(r()),a=r()*2*Math.PI,c=Math.cos(a)*i,l=Math.sin(a)*i,u=Math.max(-53,n(c,l)+.08);o.setXYZ(e,c,t?u+r()*(60-u):60,l),s.setX(e,0)}for(let e=0;e<i;e++)f(e,!0);function m(e,t){if(l.height.value=t,e<=0)return;l.seconds.value+=e;let r=l.seconds.value,a=.2*Math.sin(r*.24);for(let t=0;t<i;t++){let{speed:i,phase:c,sway:l}=d[t],u=s.getX(t);if(u>0){let n=u+e/(2.6+l);n>=1?f(t,!1):s.setX(t,n);continue}let p=Math.sin(r*l*.81+c*3),m=o.getX(t)+e*(a+.36*Math.cos(r*l+c)),h=o.getZ(t)+e*.29*p,g=o.getY(t),_=g-e*i*(1+.13*p),v=n(m,h)+.045;_<-53?f(t,!1):_<=v&&g>=-2?(o.setXYZ(t,m,Math.min(g,v),h),s.setX(t,.001)):o.setXYZ(t,m,_,h)}o.needsUpdate=s.needsUpdate=!0}return{points:u,update:m}}function he(e){let t=new u,n=new f(new P(1,16,12),new N({shininess:55,specular:0xffe9b8}),e.length),i=new f(new v(.2,.25,.24,8),new r({color:0xe6b253}),e.length),a=new ne;return e.forEach(({position:e,radius:t,color:r},o)=>{a.position.copy(e),a.scale.setScalar(t),a.updateMatrix(),n.setMatrixAt(o,a.matrix),n.setColorAt(o,new I(r)),a.position.y+=t,a.updateMatrix(),i.setMatrixAt(o,a.matrix)}),t.add(n,i),t}function ge(e){let t=new u,n=[],a=[],o=new i(0,22.15,0),s=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],c=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new i(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let r=c[e],i=c[(e+1)%10];n.push(0,0,t*.36,r.x,r.y,0,i.x,i.y,0);let o=new I(s[e*3%5]);a.push(1,.98,.77,o.r,o.g,o.b,o.r,o.g,o.b)}e.add(o.clone().setZ(t*.4),8.2,!0)}for(let t=0;t<c.length;t+=2)e.add(c[t].clone().add(o),1.32);let l=new y;l.setAttribute(`position`,new A(n,3)),l.setAttribute(`color`,new A(a,3));let f=new d(l,new r({side:2,vertexColors:!0}));f.position.copy(o);let p=new d(new v(.058,.09,1.27,10),new r({color:0xffcf56}));return p.position.y=21.32,t.add(f,p),t}var _e=Math.PI*2;function ve(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var ye=class{positions=[];settings=[];random=L(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}garland(e){let t=new u,n=ve(e),r=[],i=[],a=[],s=[0];for(let e=1;e<n.length;e++)s.push(s[e-1]+n[e].distanceTo(n[e-1]));let l=s[s.length-1],d=Math.round(l/.32)*4,p=1,m=0,g=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=d;e++){let t=e/d*l;for(;s[p]<t;)p++;let o=s[p]-s[p-1],c=n[p-1].clone().lerp(n[p],(t-s[p-1])/o),u=Math.atan2(c.x,c.z);m+=Math.atan2(Math.sin(u-g),Math.cos(u-g))/_e,g=u,i.push(c.x,c.y,c.z);let f=e%4==0;f&&r.push(c),a.push(m,+!!f)}let v=new f(new c(.057),new N({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),r.length),ee=new _;r.forEach((e,t)=>v.setMatrixAt(t,ee.makeTranslation(e)));let b=new h(new y().setFromPoints(n),new o({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),x=new y;x.setAttribute(`position`,new A(i,3)),x.setAttribute(`settings`,new A(a,2));let S=new w({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `});return t.add(b,v,new k(x,S)),t}create(){let e=new y;e.setAttribute(`position`,new A(this.positions,3)),e.setAttribute(`settings`,new A(this.settings,3));let t=new w({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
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
      `});return new k(e,t)}};function be(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=L(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new F(e);return s.colorSpace=S,s.anisotropy=4,s}var G=Math.PI*2,xe=new i(0,1,0);function Se(){return new w({vertexShader:`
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
    `})}function Ce(e){let t=L(9487),n=new u,a=[],o=[],s=[];function c(e,t,n,r){let i=a.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=r(u,G*l/t);if(a.push(d.x,d.y,d.z),o.push(l/t,u*n),c===e||l===t)continue;let f=i+c*(t+1)+l,p=f+t+1;s.push(f,p,f+1,f+1,p,p+1)}}c(76,72,e,(t,n)=>{let r=t**1.8*e-.07,a=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),o=(.92-.86*t**1.8+a)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new i(o*Math.cos(n),r,o*Math.sin(n))});let l=document.createElement(`canvas`);l.width=l.height=512;let f=l.getContext(`2d`);f.translate(256,256),f.scale(32,32);let p=f.createRadialGradient(0,0,.6,0,0,2.6);p.addColorStop(0,`#101526cd`),p.addColorStop(1,`#10152600`),f.fillStyle=p,f.fillRect(-3,-3,6,6),f.lineCap=`round`,f.filter=`blur(5px)`,f.strokeStyle=`#18233466`;function m(e,t){let n=new x(e),r=new i;c(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),xe).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let a=n.getPoints(20);a.slice(1).forEach((e,n)=>{f.beginPath(),f.moveTo(a[n].x,a[n].z),f.lineTo(e.x,e.z),f.lineWidth=t*2.45*(1-n/20),f.stroke()})}for(let e=0;e<9;e++){let n=G*(e+t()*.42)/9,r=4.32+t()*2.35,a=(t()-.5)*.66,o=(e,t,r=0)=>new i(Math.cos(n+r)*e,t,Math.sin(n+r)*e),s=o(r*.49,.07+.16*t(),a);if(m([o(.31,1.42),o(.97,.68),o(1.79,.21,a*.38),s,o(r*.77,.045,a*.63),o(r,-.12,a+.11)],.7+.34*t()),e%3!=0){let t=a+(e%2?-.25:.25);m([s,o(r*.62,.09,t),o(r*.82,.034,t+.05),o(r*.91,-.1,t)],.31)}}let h=new y;h.setAttribute(`position`,new A(a,3)),h.setAttribute(`uv`,new A(o,2)),h.setIndex(s),h.computeVertexNormals();let g=new d(new T(16,16),new r({map:new F(l),transparent:!0,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.y=.012,n.add(new d(h,Se()),g),n}var K=Math.PI*2,we=3.05,Te=class{positions=[];colors=[];uvs=[];indices=[];random=L(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new y;return e.setAttribute(`position`,new A(this.positions,3)),e.setAttribute(`uv`,new A(this.uvs,2)),e.setAttribute(`color`,new A(this.colors,3)),e.setIndex(this.indices),new d(e,new r({map:be(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function Ee(e,t){let n=[new i(-.18,21.1,0)];for(let r=1;r<=62;r++){let a=Math.sqrt(1+3*r/62)-1,o=K*(7.5*a-.25),s=.83*a+.17*a*a,c=.22+7.23*s**.89,l=new i(c*Math.sin(o),21.1-19.23*s,c*Math.cos(o)),u=t.reduce((e,t)=>t.distanceToSquared(l)<e.distanceToSquared(l)?t:e);l.lerp(u,.12);let d=l.clone().sub(u);e.add(u,Math.atan2(d.z,d.x),Math.hypot(d.x,d.z)+.11,d.y+.09,-.28,.23,r%3,.94),n.push(l)}return n}function De(){let e=new u,t=L(251225),n=L(771),r=new Te,a=new ye,o=[],s=[],c=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],l=new u;l.position.y=we,e.add(Ce(24.05),l);function d(e,l,u){let d=.58+.09*u,f=.14+u*(.13+.09*t()),p=(t()-.5)*.24,m=t()*2.65;function h(t){let n=e+p*(1-t);return new i(Math.cos(n)*u*t,l+f*(1-t)-.33*d*Math.sin(t*Math.PI),Math.sin(n)*u*t)}let g=Math.ceil(3+u*.74);for(let n=0;n<g;n++){let o=.09+.78*n/g,s=h(o),c=(.25+.75*o)*(.68+t()*.55);for(let n of[-1,1]){let l=e+n*(.54+t()*.75-.26*o),f=Math.min(d*(1.35+t()*.85),(1.17-o)*u+.28),p=Math.min(3,Math.floor(m+t()*1.35)),h=f*(t()*.42-.46);if(r.add(s,l,f,h,.23,t()-.5,p,c),t()<.24&&o>.23){let e=s.clone().add(new i(Math.cos(l)*f*.83,h*.8+.06,Math.sin(l)*f*.83));a.add(e,.82+t()*.78)}}n%2==0&&r.add(s,e,d*1.42,d*.25,-.45,t()*.6-.3,Math.floor(m),c)}let _=h(1);o.push(h(.86));let v=h(Math.max(.03,1-1.46*d/u));r.add(v,e,v.distanceTo(_)+.25,_.y-v.y+.23,-.48,t()*.42-.21,Math.ceil(m),.93);for(let t of[-1,1]){let i=h(.88+n()*.08),a=d*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(a.add(_.clone().setY(_.y+.18),1.26+t()*.84),t()<.54&&u>1.05){let e=(.14+t()*.13)*Math.min(1,u/2.5+.3),n=h(.87+.12*t());n.y-=e*1.15,s.push({position:n,radius:e,color:c[Math.floor(t()*c.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)d(o+K*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new i(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let f=Ee(r,o);return l.add(r.mesh(),he(s),ge(a),a.create(),a.garland(f)),{tree:e,lights:a}}var q=Math.PI*2,J=10,Oe=.28,ke=.38,Ae=13.4,je=10.6,Me=q/2.45;function Ne(){let e=[],t=[],n=[];function r(r,i,a,o){let s=e.length/3;for(let c=0;c<=r;c++){let l=.5-.5*Math.cos(Math.PI*c/r);for(let u=0;u<i;u++){let d=q*u/i;if(e.push(...o(l,Math.cos(d),Math.sin(d))),t.push(a,l),c===r)continue;let f=s+c*i+u,p=s+c*i+(u+1)%i;n.push(f,f+i,p,p,f+i,p+i)}}}r(88,64,0,(e,t,n)=>{let r=3.25-6.48*e,i=Math.max(0,(1.45-r)/4.68),a=r>1.45?Math.sqrt(Math.max(0,1-((r-1.45)/1.8)**2)):.087+.913*Math.cos(i*Math.PI/2)**2;return[r,1.37*a*t,1.46*a*n]});for(let e of[-1,1])r(32,24,1,(t,n,r)=>{let i=Math.sqrt(1-t*t),a=e*r*(.35+.38*t)*i,o=n*.155*i;return[.5-1.52*t-.35*t*t+a,-.17-.7*t-.38*t*t+o,e*(1.05+1.66*t+.68*a+.55*o)]}),r(36,22,2,(t,n,r)=>{let i=-2.88-1.42*t**1.78,a=-3.52-.78*t-.26*Math.sin(Math.PI*t);return[(i+a+e*r*(i-a))*.5,.18*t*t+.135*n*(1-t**2),e*t*1.65]});r(24,16,3,(e,t,n)=>[-1.17-.9*e+.12*Math.sin(e*Math.PI)-.55*(1-e)**.65*n,.37+.67*e,.15*t*(1-e)]);let i=new y;return i.setAttribute(`position`,new A(e,3)),i.setAttribute(`section`,new A(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var Pe=`
  attribute vec2 section;
  uniform mat4 spine[${J}];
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
      float s = clamp((${Oe} - pos.x) / ${ke}, 0., 9.);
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
`,Fe=`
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
`;function Ie(e,t){let n=Me*e,r=q*e/16-.86+.021*Math.sin(n),i=14.1-3.85*Math.cos(r+.26)+1.28*Math.sin(2*r+.05);return t.set(Ae*Math.sin(r),i+.19*Math.sin(n),je*Math.cos(r)),r}function Le(){let e=new f(new P(1,16,12),new w({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),4);e.frustumCulled=!1;let t=new i,n=new _,r=[.165,.088,.22,.12];function a(i){e.count=0;for(let a=0;a<r.length;a++){let o=(i+1.45-a*.36)%4.9;if(o>2.6)continue;let s=Ie(i-o,t);t.x+=Math.cos(s)*(1.15+.55*o)+.25*Math.sin(o*2+a),t.z-=Math.sin(s)*(1.15+.55*o),t.y+=1.27+o*(1.55+.16*a);let c=r[a]*Math.min(1,o*4,(2.6-o)*1.5);n.makeScale(c,c,c).setPosition(t),e.setMatrixAt(e.count++,n)}e.instanceMatrix.needsUpdate=!0}return{bubbles:e,update:a}}function Re(){let e=Array.from({length:J},()=>new _),t={spine:{value:e},beat:{value:0},blink:{value:0}},n=new d(Ne(),new w({uniforms:t,vertexShader:Pe,fragmentShader:Fe})),r=Le(),o=new a,s=new i,c=new i;function l(i){let a=Me*i,l=Ie(i,n.position),u=Ae*Math.cos(l),d=-10.6*Math.sin(l),f=3.85*Math.sin(l+.26)+2.56*Math.cos(2*l+.05),p=Math.atan2(f,Math.hypot(u,d))+.085*Math.cos(a),m=.14+.115*Math.sin(l*2+.45)+.08*Math.sin(a);n.rotation.set(m,Math.atan2(-d,u),p,`YZX`),t.beat.value=a;let h=(i+1.7)%5.35-2.675;t.blink.value=Math.exp(-h*h*128),r.update(i);for(let t=1;t<J;t++){let n=t/9,r=n*(.25+.59*n)*Math.sin(a-2.55*n);o.set(.29*n,-.32*n,r,`YZX`),s.set(Oe-(t-.5)*ke,0,0),c.copy(s).applyMatrix4(e[t-1]),e[t].makeRotationFromEuler(o),e[t].setPosition(c.sub(s.applyMatrix4(e[t])))}}return l(0),{whale:n,bubbles:r.bubbles,update:l}}var ze=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,Y=document.querySelector(`#world`),X=document.querySelector(`#hint`),Z=document.querySelector(`#focus`),Be=document.querySelector(`#reset`),Q=document.querySelector(`#fullscreen`),$=matchMedia(`(prefers-reduced-motion: reduce)`);function Ve(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function He(n){let r=new t({canvas:Y,context:n,antialias:!0});r.setClearColor(398127);let a=new re,o=!0,c=new ee().load(ze,()=>{a.background=c,l(),o=!0});c.colorSpace=S;function l(){if(!c.image)return;let e=innerWidth/innerHeight/(c.image.width/c.image.height);c.repeat.set(Math.min(e,1),Math.min(1/e,1)),c.offset.set((1-c.repeat.x)/2,(1-c.repeat.y)/2)}let u=new te(32,1,.2,600),{tree:d,lights:f}=De(),p=new ie(0xc3edff,2.85);p.position.set(-10,13,6);let m=new ie(0xffca77,2.25);m.position.set(6,5,8),a.add(ue(),d,p,m,new s(0xebf6ff,4482958,1.4));let h=me(r,a),_=Re();a.add(h.points,_.whale,_.bubbles);let v=new e(u,Y);v.enablePan=!1,v.enableDamping=!$.matches,v.dampingFactor=.085,v.minPolarAngle=.17,v.maxPolarAngle=2.31,v.zoomSpeed=1.04,v.rotateSpeed=.65;let y=Math.PI/2-.14,b=new i,x=new j,C=0,w=0,T=!1,E=!1,D=new j,O=new i;function k(e){return g.lerp(4.95,11.5+we/2,g.smoothstep(C-e,0,C-w))}function A(e){v.target.set(0,k(e.radius),0),u.position.setFromSpherical(e).add(v.target),v.update()}function M(){l(),o=!0;let e=C,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),u.aspect=t,u.updateProjectionMatrix(),C=Math.max(88,4*B/t),w=Math.max(53,32/t),v.minDistance=16,v.maxDistance=1.48*C,e===0?A(new j(C,y,0)):(E=!1,x.setFromVector3(b.subVectors(u.position,v.target)),x.radius*=C/e,A(x))}M(),window.addEventListener(`resize`,M);function N(e){X.style.opacity=`0`,v.update();let t=e?v.getAzimuthalAngle():0;D.set(e?w:C,e?1.49:y,t),O.setFromSpherical(D),E=!0}v.addEventListener(`start`,()=>{E=!1,X.style.opacity=`0`}),Z.addEventListener(`click`,()=>N(!T)),Be.addEventListener(`click`,()=>N(!1)),document.fullscreenEnabled&&(Q.hidden=!1,Q.addEventListener(`click`,async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Q.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{Ve(Q,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),Y.addEventListener(`keydown`,e=>{if(e.key===`Home`)return N(!1);switch(x.setFromVector3(b.subVectors(u.position,v.target)),e.key){case`ArrowLeft`:x.theta-=.1;break;case`ArrowRight`:x.theta+=.1;break;case`ArrowUp`:x.phi-=.08;break;case`ArrowDown`:x.phi+=.08;break;case`+`:case`=`:x.radius*=.9;break;case`-`:x.radius/=.9;break;default:return}e.preventDefault(),E=!1,X.style.opacity=`0`,A(x)});let P=0,F=0;v.addEventListener(`change`,()=>{o=!0}),$.addEventListener(`change`,()=>{v.enableDamping=!$.matches,o=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-P,80);if(!E&&!o&&($.matches||t<32))return;if(P=e,o=!1,E){x.setFromVector3(b.subVectors(u.position,v.target));let e=$.matches?1:1-Math.exp(-t/175),n=D.theta-x.theta;x.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,x.phi=g.lerp(x.phi,D.phi,e),x.radius=g.lerp(x.radius,D.radius,e),b.setFromSpherical(x).distanceTo(O)<.03&&(E=!1,x.copy(D)),A(x)}else{let e=k(v.getDistance())-v.target.y;v.target.y+=e,u.position.y+=e,v.update()}let n=v.getDistance()<(C+w)/2;T!==n&&(T=n,Ve(Z,T?`Thu nhỏ`:`Ngắm cây thông`),Z.setAttribute(`aria-pressed`,String(T))),f.update($.matches?0:e*.001,Y.height),h.update($.matches?0:t*.001,Y.height),$.matches||(F+=t*.001),_.update(F),r.render(a,u)})}var Ue=Y.getContext(`webgl2`,{antialias:!0});Ue?He(Ue):(X.hidden=!0,document.querySelector(`.controls`).hidden=!0,document.querySelector(`#error`).hidden=!1);