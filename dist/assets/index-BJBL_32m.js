import{n as e,r as t,t as n}from"./three-renderer-DQfb_1hb.js";import{$ as r,$t as i,B as a,F as o,H as s,I as c,J as l,L as u,Mn as d,N as f,O as p,Q as m,T as h,V as g,X as _,Z as v,_ as y,a as b,b as x,c as S,ct as C,dt as w,f as T,fn as E,gn as ee,kn as D,ln as O,ot as k,pn as A,s as j,sn as M,st as N,tn as P,tt as F,u as I,un as L,ut as te,w as ne}from"./three-core-Bzv1AI2s.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function R(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var z=new n,B=320,V=17.8,re=18;function H(e){return V+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function ie(e,t){let n=[],r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=B;o++){let s=o/B,c=t(s*2*Math.PI,a);if(n.push(c.x,c.y,c.z),r.push(s,a/e),a===e||o===B)continue;let l=a*321+o,u=l+B+1;i.push(l,l+1,u,u,l+1,u+1)}let a=new b;return a.setAttribute(`position`,new p(n,3)),a.setAttribute(`uv`,new p(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function ae(){return ie(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),i=e+n*.31+.05*Math.sin(e*5+n*8),a=Math.cos(i),o=Math.sin(i),s=Math.sin(Math.PI*n)**.65,c=Math.abs(z.noise(8*a,8*o,2*n+5)),l=z.noise(3.4*a,3.4*o,3*n),u=z.noise(28*a,28*o,5*n),d=(1-n**1.58)**1.04,f=Math.max(0,(H(e)-.13)*d+s*(l*2.9-c*2.6+u*.73-.38)),p=-.18-re*n+s*(z.noise(6*a,6*o,4*n)*1.24+u*.42);return new D(f*Math.cos(e)+r*1.28,p,f*Math.sin(e)-r*.67)})}function oe(){return ie(7,(e,t)=>{let n=H(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,i=.19*z.noise(11*Math.cos(e),11*Math.sin(e),2),a=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],o=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],s=Math.max(0,(t-2)/5);return new D(a*Math.cos(e),o+s*(r+i),a*Math.sin(e))})}var U=`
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
`,se=W+`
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
`,ce=W+`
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
`;function le(){let e=new f,t=R(204),n=Uint8Array.from({length:65536},()=>t()*256),r=new x(n,256,256,i);r.minFilter=r.magFilter=s,r.wrapS=r.wrapT=P,r.needsUpdate=!0;let a={grainMap:{value:r}};e.add(new v(ae(),new L({vertexShader:U,fragmentShader:se,uniforms:a})),new v(oe(),new L({vertexShader:U,fragmentShader:ce,uniforms:a})));let o=new u(new T(1,1,6),new m({color:9557750}),230),c=new k;for(let e=0;e<o.count;e++){let n=t()*Math.PI*2,r=H(n)-.055,i=.19+t()**3*1.2,a=.022+i*.067;c.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),c.rotation.set(Math.PI+t()*.08,n,.07*t()),c.scale.set(a,i,a),c.updateMatrix(),o.setMatrixAt(e,c.matrix)}return e.add(o),e}function ue(e,t){let n=V+2,i=new N(-n,n,n,-n,0,30);i.position.y=28,i.rotation.x=-Math.PI/2;let a=new O;a.background=new I(0);let o=new r({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof v)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:i}=e.material;t.material=i?new r({map:n,alphaTest:i,side:2}):o,a.add(t)});let s=new d(512,512),c=new Uint8Array(1048576),l=e.getRenderTarget();return e.setRenderTarget(s),e.render(a,i),e.readRenderTargetPixels(s,0,0,512,512,c),e.setRenderTarget(l),s.dispose(),a.children.forEach(e=>{e instanceof u&&e.dispose(),e instanceof v&&e.material!==o&&e.material.dispose()}),o.dispose(),(e,t)=>{let r=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(r<0||r>=512||a<0||a>=512)return-1/0;let o=c[4*(a*512+r)];return o?i.position.y-i.far*(1-o/255):-1/0}}var de=`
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
`,fe=`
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
`;function pe(e,t){let n=ue(e,t),r=R(2412),i=1260,a=new b,o=new p(i*3,3).setUsage(h),s=new p(i,1).setUsage(h),c=new p(i*2,2);a.setAttribute(`position`,o),a.setAttribute(`settled`,s),a.setAttribute(`traits`,c);let l={seconds:{value:0},height:{value:1}},u=new w(a,new L({uniforms:l,vertexShader:de,fragmentShader:fe,transparent:!0,depthWrite:!1}));u.frustumCulled=!1;let d=Array.from({length:i},(e,t)=>{let n=r()<.065?.43+r()*.46:.09+.24*r()**1.75,i=r()*2*Math.PI;return c.setXY(t,n,i),{radius:t<165?V+3:78,speed:(.66+.74*r())*(1-.32*n),phase:i,sway:.38+.46*r()}});function f(e,t){let i=d[e].radius*Math.sqrt(r()),a=r()*2*Math.PI,c=Math.cos(a)*i,l=Math.sin(a)*i,u=Math.max(-53,n(c,l)+.08);o.setXYZ(e,c,t?u+r()*(60-u):60,l),s.setX(e,0)}for(let e=0;e<i;e++)f(e,!0);function m(e,t){if(l.height.value=t,e<=0)return;l.seconds.value+=e;let r=l.seconds.value,a=.2*Math.sin(r*.24);for(let t=0;t<i;t++){let{speed:i,phase:c,sway:l}=d[t],u=s.getX(t);if(u>0){let n=u+e/(2.6+l);n>=1?f(t,!1):s.setX(t,n);continue}let p=Math.sin(r*l*.81+c*3),m=o.getX(t)+e*(a+.36*Math.cos(r*l+c)),h=o.getZ(t)+e*.29*p,g=o.getY(t),_=g-e*i*(1+.13*p),v=n(m,h)+.045;_<-53?f(t,!1):_<=v&&g>=-2?(o.setXYZ(t,m,Math.min(g,v),h),s.setX(t,.001)):o.setXYZ(t,m,_,h)}o.needsUpdate=s.needsUpdate=!0}return{points:u,update:m}}function me(e){let t=new f,n=new u(new E(1,16,12),new F({shininess:55,specular:0xffe9b8}),e.length),r=new u(new y(.2,.25,.24,8),new m({color:0xe6b253}),e.length),i=new k;return e.forEach(({position:e,radius:t,color:a},o)=>{i.position.copy(e),i.scale.setScalar(t),i.updateMatrix(),n.setMatrixAt(o,i.matrix),n.setColorAt(o,new I(a)),i.position.y+=t,i.updateMatrix(),r.setMatrixAt(o,i.matrix)}),t.add(n,r),t}function he(e){let t=new f,n=[],r=[],i=new D(0,22.15,0),a=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],o=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new D(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let i=o[e],s=o[(e+1)%10];n.push(0,0,t*.36,i.x,i.y,0,s.x,s.y,0);let c=new I(a[e*3%5]);r.push(1,.98,.77,c.r,c.g,c.b,c.r,c.g,c.b)}e.add(i.clone().setZ(t*.4),8.2,!0)}for(let t=0;t<o.length;t+=2)e.add(o[t].clone().add(i),1.32);let s=new b;s.setAttribute(`position`,new p(n,3)),s.setAttribute(`color`,new p(r,3));let c=new v(s,new m({side:2,vertexColors:!0}));c.position.copy(i);let l=new v(new y(.058,.09,1.27,10),new m({color:0xffcf56}));return l.position.y=21.32,t.add(c,l),t}var ge=Math.PI*2;function _e(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var ve=class{positions=[];settings=[];random=R(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}garland(e){let t=new f,n=_e(e),r=[],i=[],o=[],s=[0];for(let e=1;e<n.length;e++)s.push(s[e-1]+n[e].distanceTo(n[e-1]));let l=s[s.length-1],d=Math.round(l/.32)*4,m=1,h=0,v=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=d;e++){let t=e/d*l;for(;s[m]<t;)m++;let a=s[m]-s[m-1],c=n[m-1].clone().lerp(n[m],(t-s[m-1])/a),u=Math.atan2(c.x,c.z);h+=Math.atan2(Math.sin(u-v),Math.cos(u-v))/ge,v=u,i.push(c.x,c.y,c.z);let f=e%4==0;f&&r.push(c),o.push(h,+!!f)}let y=new u(new c(.057),new F({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),r.length),x=new _;r.forEach((e,t)=>y.setMatrixAt(t,x.makeTranslation(e)));let S=new a(new b().setFromPoints(n),new g({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),C=new b;C.setAttribute(`position`,new p(i,3)),C.setAttribute(`settings`,new p(o,2));let T=new L({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `});return t.add(S,y,new w(C,T)),t}create(){let e=new b;e.setAttribute(`position`,new p(this.positions,3)),e.setAttribute(`settings`,new p(this.settings,3));let t=new L({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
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
      `});return new w(e,t)}};function ye(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=R(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new j(e);return s.colorSpace=M,s.anisotropy=4,s}var G=Math.PI*2,be=new D(0,1,0);function xe(){return new L({vertexShader:`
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
    `})}function Se(e){let t=R(9487),n=new f,r=[],i=[],a=[];function o(e,t,n,o){let s=r.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=o(u,G*l/t);if(r.push(d.x,d.y,d.z),i.push(l/t,u*n),c===e||l===t)continue;let f=s+c*(t+1)+l,p=f+t+1;a.push(f,p,f+1,f+1,p,p+1)}}o(76,72,e,(t,n)=>{let r=t**1.8*e-.07,i=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),a=(.92-.86*t**1.8+i)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new D(a*Math.cos(n),r,a*Math.sin(n))});let s=document.createElement(`canvas`);s.width=s.height=512;let c=s.getContext(`2d`);c.translate(256,256),c.scale(32,32);let l=c.createRadialGradient(0,0,.6,0,0,2.6);l.addColorStop(0,`#101526cd`),l.addColorStop(1,`#10152600`),c.fillStyle=l,c.fillRect(-3,-3,6,6),c.lineCap=`round`,c.filter=`blur(5px)`,c.strokeStyle=`#18233466`;function u(e,t){let n=new S(e),r=new D;o(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),be).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let i=n.getPoints(20);i.slice(1).forEach((e,n)=>{c.beginPath(),c.moveTo(i[n].x,i[n].z),c.lineTo(e.x,e.z),c.lineWidth=t*2.45*(1-n/20),c.stroke()})}for(let e=0;e<9;e++){let n=G*(e+t()*.42)/9,r=4.32+t()*2.35,i=(t()-.5)*.66,a=(e,t,r=0)=>new D(Math.cos(n+r)*e,t,Math.sin(n+r)*e),o=a(r*.49,.07+.16*t(),i);if(u([a(.31,1.42),a(.97,.68),a(1.79,.21,i*.38),o,a(r*.77,.045,i*.63),a(r,-.12,i+.11)],.7+.34*t()),e%3!=0){let t=i+(e%2?-.25:.25);u([o,a(r*.62,.09,t),a(r*.82,.034,t+.05),a(r*.91,-.1,t)],.31)}}let d=new b;d.setAttribute(`position`,new p(r,3)),d.setAttribute(`uv`,new p(i,2)),d.setIndex(a),d.computeVertexNormals();let h=new v(new te(16,16),new m({map:new j(s),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.012,n.add(new v(d,xe()),h),n}var K=Math.PI*2,q=3.05,Ce=class{positions=[];colors=[];uvs=[];indices=[];random=R(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new b;return e.setAttribute(`position`,new p(this.positions,3)),e.setAttribute(`uv`,new p(this.uvs,2)),e.setAttribute(`color`,new p(this.colors,3)),e.setIndex(this.indices),new v(e,new m({map:ye(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function we(e,t){let n=[new D(-.18,21.1,0)];for(let r=1;r<=62;r++){let i=Math.sqrt(1+3*r/62)-1,a=K*(7.5*i-.25),o=.83*i+.17*i*i,s=.22+7.23*o**.89,c=new D(s*Math.sin(a),21.1-19.23*o,s*Math.cos(a)),l=t.reduce((e,t)=>t.distanceToSquared(c)<e.distanceToSquared(c)?t:e);c.lerp(l,.12);let u=c.clone().sub(l);e.add(l,Math.atan2(u.z,u.x),Math.hypot(u.x,u.z)+.11,u.y+.09,-.28,.23,r%3,.94),n.push(c)}return n}function Te(){let e=new f,t=R(251225),n=R(771),r=new Ce,i=new ve,a=[],o=[],s=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],c=new f;c.position.y=q,e.add(Se(24.05),c);function l(e,c,l){let u=.58+.09*l,d=.14+l*(.13+.09*t()),f=(t()-.5)*.24,p=t()*2.65;function m(t){let n=e+f*(1-t);return new D(Math.cos(n)*l*t,c+d*(1-t)-.33*u*Math.sin(t*Math.PI),Math.sin(n)*l*t)}let h=Math.ceil(3+l*.74);for(let n=0;n<h;n++){let a=.09+.78*n/h,o=m(a),s=(.25+.75*a)*(.68+t()*.55);for(let n of[-1,1]){let c=e+n*(.54+t()*.75-.26*a),d=Math.min(u*(1.35+t()*.85),(1.17-a)*l+.28),f=Math.min(3,Math.floor(p+t()*1.35)),m=d*(t()*.42-.46);if(r.add(o,c,d,m,.23,t()-.5,f,s),t()<.24&&a>.23){let e=o.clone().add(new D(Math.cos(c)*d*.83,m*.8+.06,Math.sin(c)*d*.83));i.add(e,.82+t()*.78)}}n%2==0&&r.add(o,e,u*1.42,u*.25,-.45,t()*.6-.3,Math.floor(p),s)}let g=m(1);a.push(m(.86));let _=m(Math.max(.03,1-1.46*u/l));r.add(_,e,_.distanceTo(g)+.25,g.y-_.y+.23,-.48,t()*.42-.21,Math.ceil(p),.93);for(let t of[-1,1]){let i=m(.88+n()*.08),a=u*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(i.add(g.clone().setY(g.y+.18),1.26+t()*.84),t()<.54&&l>1.05){let e=(.14+t()*.13)*Math.min(1,l/2.5+.3),n=m(.87+.12*t());n.y-=e*1.15,o.push({position:n,radius:e,color:s[Math.floor(t()*s.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)l(o+K*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new D(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let u=we(r,a);return c.add(r.mesh(),me(o),he(i),i.create(),i.garland(u)),{tree:e,lights:i}}var Ee=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,J=document.querySelector(`#world`),Y=document.querySelector(`#hint`),X=document.querySelector(`#focus`),De=document.querySelector(`#reset`),Z=document.querySelector(`#fullscreen`),Q=matchMedia(`(prefers-reduced-motion: reduce)`);function Oe(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function ke(n){let r=new t({canvas:J,context:n,antialias:!0});r.setClearColor(398127);let i=new O,a=!0,s=new ee().load(Ee,()=>{i.background=s,c(),a=!0});s.colorSpace=M;function c(){if(!s.image)return;let e=innerWidth/innerHeight/(s.image.width/s.image.height);s.repeat.set(Math.min(e,1),Math.min(1/e,1)),s.offset.set((1-s.repeat.x)/2,(1-s.repeat.y)/2)}let u=new C(32,1,.2,600),{tree:d,lights:f}=Te(),p=new ne(0xc3edff,2.85);p.position.set(-10,13,6);let m=new ne(0xffca77,2.25);m.position.set(6,5,8),i.add(le(),d,p,m,new o(0xebf6ff,4482958,1.4));let h=pe(r,i);i.add(h.points);let g=new e(u,J);g.enablePan=!1,g.enableDamping=!Q.matches,g.dampingFactor=.085,g.minPolarAngle=.17,g.maxPolarAngle=2.31,g.zoomSpeed=1.04,g.rotateSpeed=.65;let _=Math.PI/2-.14,v=new D,y=new A,b=0,x=0,S=!1,w=!1,T=new A,E=new D;function k(e){return l.lerp(4.95,11.5+q/2,l.smoothstep(b-e,0,b-x))}function j(e){g.target.set(0,k(e.radius),0),u.position.setFromSpherical(e).add(g.target),g.update()}function N(){c(),a=!0;let e=b,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),u.aspect=t,u.updateProjectionMatrix(),b=Math.max(88,4*V/t),x=Math.max(53,32/t),g.minDistance=16,g.maxDistance=1.48*b,e===0?j(new A(b,_,0)):(w=!1,y.setFromVector3(v.subVectors(u.position,g.target)),y.radius*=b/e,j(y))}N(),window.addEventListener(`resize`,N);function P(e){Y.style.opacity=`0`,g.update();let t=e?g.getAzimuthalAngle():0;T.set(e?x:b,e?1.49:_,t),E.setFromSpherical(T),w=!0}g.addEventListener(`start`,()=>{w=!1,Y.style.opacity=`0`}),X.addEventListener(`click`,()=>P(!S)),De.addEventListener(`click`,()=>P(!1)),document.fullscreenEnabled&&(Z.hidden=!1,Z.addEventListener(`click`,async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Z.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{Oe(Z,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),J.addEventListener(`keydown`,e=>{if(e.key===`Home`)return P(!1);switch(y.setFromVector3(v.subVectors(u.position,g.target)),e.key){case`ArrowLeft`:y.theta-=.1;break;case`ArrowRight`:y.theta+=.1;break;case`ArrowUp`:y.phi-=.08;break;case`ArrowDown`:y.phi+=.08;break;case`+`:case`=`:y.radius*=.9;break;case`-`:y.radius/=.9;break;default:return}e.preventDefault(),w=!1,Y.style.opacity=`0`,j(y)});let F=0;g.addEventListener(`change`,()=>{a=!0}),Q.addEventListener(`change`,()=>{g.enableDamping=!Q.matches,a=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-F,80);if(!w&&!a&&(Q.matches||t<32))return;if(F=e,a=!1,w){y.setFromVector3(v.subVectors(u.position,g.target));let e=Q.matches?1:1-Math.exp(-t/175),n=T.theta-y.theta;y.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,y.phi=l.lerp(y.phi,T.phi,e),y.radius=l.lerp(y.radius,T.radius,e),v.setFromSpherical(y).distanceTo(E)<.03&&(w=!1,y.copy(T)),j(y)}else{let e=k(g.getDistance())-g.target.y;g.target.y+=e,u.position.y+=e,g.update()}let n=g.getDistance()<(b+x)/2;S!==n&&(S=n,Oe(X,S?`Thu nhỏ`:`Ngắm cây thông`),X.setAttribute(`aria-pressed`,String(S))),f.update(Q.matches?0:e*.001,J.height),h.update(Q.matches?0:t*.001,J.height),r.render(i,u)})}var $=J.getContext(`webgl2`,{antialias:!0});$?ke($):(Y.hidden=!0,document.querySelector(`.controls`).hidden=!0,document.querySelector(`#error`).hidden=!1);