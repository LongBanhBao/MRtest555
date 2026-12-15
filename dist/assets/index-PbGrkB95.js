import{n as e,r as t,t as n}from"./three-renderer-BjJsvFTf.js";import{B as r,D as i,F as a,I as o,M as s,On as c,P as l,Qt as u,V as d,X as f,Y as p,Z as m,_ as h,a as g,at as _,b as v,c as y,cn as ee,dn as b,en as x,et as S,f as C,fn as w,hn as te,ln as T,lt as E,on as D,q as O,s as k,st as A,u as j,ut as M,w as N,z as P}from"./three-core-Cb81GhxD.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function F(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var I=new n,L=320,R=17.8,ne=18;function z(e){return R+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function B(e,t){let n=[],r=[],a=[];for(let i=0;i<=e;i++)for(let o=0;o<=L;o++){let s=o/L,c=t(s*2*Math.PI,i);if(n.push(c.x,c.y,c.z),r.push(s,i/e),i===e||o===L)continue;let l=i*321+o,u=l+L+1;a.push(l,l+1,u,u,l+1,u+1)}let o=new g;return o.setAttribute(`position`,new i(n,3)),o.setAttribute(`uv`,new i(r,2)),o.setIndex(a),o.computeVertexNormals(),o}function re(){return B(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),i=e+n*.31+.05*Math.sin(e*5+n*8),a=Math.cos(i),o=Math.sin(i),s=Math.sin(Math.PI*n)**.65,l=Math.abs(I.noise(8*a,8*o,2*n+5)),u=I.noise(3.4*a,3.4*o,3*n),d=I.noise(28*a,28*o,5*n),f=(1-n**1.58)**1.04,p=Math.max(0,(z(e)-.13)*f+s*(u*2.9-l*2.6+d*.73-.38)),m=-.18-ne*n+s*(I.noise(6*a,6*o,4*n)*1.24+d*.42);return new c(p*Math.cos(e)+r*1.28,m,p*Math.sin(e)-r*.67)})}function ie(){return B(7,(e,t)=>{let n=z(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,i=.19*I.noise(11*Math.cos(e),11*Math.sin(e),2),a=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],o=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],s=Math.max(0,(t-2)/5);return new c(a*Math.cos(e),o+s*(r+i),a*Math.sin(e))})}var V=`
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,H=`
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
`,ae=H+`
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
`,oe=H+`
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
`;function se(){let e=new s,t=F(204),n=Uint8Array.from({length:65536},()=>t()*256),r=new v(n,256,256,u);r.minFilter=r.magFilter=d,r.wrapS=r.wrapT=x,r.needsUpdate=!0;let i={grainMap:{value:r}};e.add(new f(re(),new T({vertexShader:V,fragmentShader:ae,uniforms:i})),new f(ie(),new T({vertexShader:V,fragmentShader:oe,uniforms:i})));let a=new o(new C(1,1,6),new m({color:9557750}),230),c=new _;for(let e=0;e<a.count;e++){let n=t()*Math.PI*2,r=z(n)-.055,i=.19+t()**3*1.2,o=.022+i*.067;c.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),c.rotation.set(Math.PI+t()*.08,n,.07*t()),c.scale.set(o,i,o),c.updateMatrix(),a.setMatrixAt(e,c.matrix)}return e.add(a),e}function ce(e){let t=new s,n=new o(new b(1,16,12),new S({shininess:55,specular:0xffe9b8}),e.length),r=new o(new h(.2,.25,.24,8),new m({color:0xe6b253}),e.length),i=new _;return e.forEach(({position:e,radius:t,color:a},o)=>{i.position.copy(e),i.scale.setScalar(t),i.updateMatrix(),n.setMatrixAt(o,i.matrix),n.setColorAt(o,new j(a)),i.position.y+=t,i.updateMatrix(),r.setMatrixAt(o,i.matrix)}),t.add(n,r),t}function U(e){let t=new s,n=[],r=[],a=new c(0,22.15,0),o=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],l=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new c(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let i=l[e],a=l[(e+1)%10];n.push(0,0,t*.36,i.x,i.y,0,a.x,a.y,0);let s=new j(o[e*3%5]);r.push(1,.98,.77,s.r,s.g,s.b,s.r,s.g,s.b)}e.add(a.clone().setZ(t*.4),8.2,!0)}for(let t=0;t<l.length;t+=2)e.add(l[t].clone().add(a),1.32);let u=new g;u.setAttribute(`position`,new i(n,3)),u.setAttribute(`color`,new i(r,3));let d=new f(u,new m({side:2,vertexColors:!0}));d.position.copy(a);let p=new f(new h(.058,.09,1.27,10),new m({color:0xffcf56}));return p.position.y=21.32,t.add(d,p),t}var W=Math.PI*2;function le(e,t){let n=[];for(let r=0;r<=22;r++){let i=r/22,a=W*(t/3+2*i),o=.18+7.48*i**.89,s=21.1-19.58*i;if(r===0){n.push(new c(.18*Math.sin(a),s,.18*Math.cos(a)));continue}let l=1/0,u=e[0];for(let t of e){let e=Math.atan2(t.x,t.z)-a,n=Math.atan2(Math.sin(e),Math.cos(e)),r=Math.hypot(t.x,t.z)-o,i=(n*3.7)**2+(t.y-s)**2+2*r**2;i<l&&(l=i,u=t)}n.push(u)}let r=[n[0]];for(let e=1;e<n.length;e++){let t=n[e-1],i=n[e],a=Math.hypot(t.x-i.x,t.z-i.z),o=Math.min(.76,a*.18),s=Math.hypot(t.x,t.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=t.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.32,a*.13)*l)/Math.hypot(u.x,u.z);r.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return r}var ue=class{positions=[];settings=[];random=F(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}spirals(e){let t=new s,n=[],c=[],l=[],u=[];for(let t=0;t<3;t++){let r=le(e,t),i=[0];for(let e=1;e<r.length;e++)n.push(r[e-1],r[e]),i.push(i[e-1]+r[e].distanceTo(r[e-1]));let a=i[i.length-1],o=Math.round(a/.36),s=1;for(let e=0;e<=o*5;e++){let n=e/(o*5),d=n*a;for(;i[s]<d;)s++;let f=i[s]-i[s-1],p=r[s-1].clone().lerp(r[s],(d-i[s-1])/f);l.push(p.x,p.y,p.z);let m=e%5==0;m&&c.push(p),u.push(n,t/3,+!!m)}}let d=new o(new a(.057),new S({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),c.length),f=new p;c.forEach((e,t)=>d.setMatrixAt(t,f.makeTranslation(e)));let m=new r(new g().setFromPoints(n),new P({color:0xc9ad75,transparent:!0,opacity:.58,depthWrite:!1})),h=new g;h.setAttribute(`position`,new i(l,3)),h.setAttribute(`settings`,new i(u,3));let _=new T({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
        attribute vec3 settings;
        uniform float seconds;
        uniform float height;
        varying vec3 tint;
        varying vec3 intensity;

        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.);
          float cycle = mod(seconds, 9.) / 9.;
          float strand = settings.y;
          float bulb = settings.z;
          float hue = .885 - strand + cycle + .045 * (1. - settings.x);
          vec3 spectrum = abs(fract(hue + vec3(0., 2./3., 1./3.)) * 6. - 3.) - 1.;
          tint = mix(vec3(.025), vec3(1.), smoothstep(-.12, 1., spectrum));

          // Only the light moves. Each bulb flares at the leading edge,
          // trails off and goes dark before the next pulse arrives.
          float age = fract(3. * (cycle - settings.x) + strand * 1.25 + .08) - .08;
          float trail = smoothstep(-.036, .0, age) * (1. - smoothstep(.07, .69, age));
          float peak = exp(-age * age * 1450.);
          intensity = vec3(bulb, peak, trail);
          float size = mix(.74, 1.58 + 1.1 * peak, bulb);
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
          vec3 beam = tint * (.32 * halo + .16 * exp(-46. * d));
          if (intensity.x > .5) {
            float core = 1. - smoothstep(.01, .065, d);
            float rays = exp(-min(uv.x, uv.y) * 118. - 8. * d);
            beam = tint * (1.42 + peak) * halo + mix(tint, vec3(1.), .65) * core * 1.9;
            beam += (.12 + 1.9 * peak) * rays * (tint + .68);
          }
          gl_FragColor = vec4(beam * intensity.z * (1. - smoothstep(.37,.5,d)), 1.);
        }
      `});return t.add(m,d,new M(h,_)),t}create(){let e=new g;e.setAttribute(`position`,new i(this.positions,3)),e.setAttribute(`settings`,new i(this.settings,3));let t=new T({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
        attribute vec3 settings;
        uniform float seconds;
        uniform float height;
        varying vec3 bulb;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.);
          float phase = settings.y;
          float pulse = .5 + .5 * sin(seconds * (1.55 + .6 * sin(phase * 13.)) + phase);
          bulb = vec3(pulse, settings.z, phase);
          float scale = settings.z > 1. ? 1. : .76;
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
          float flicker = star ? .78 + .12 * bulb.x : .16 + .36 * bulb.x;
          float core = 1. - smoothstep(.014, .047, d);
          float glow = exp(-15. * d) + .063 * exp(-4.8 * d);
          float ray = exp(-min(abs(uv.x), abs(uv.y)) * 138.) * exp(-8. * d);
          vec3 tint = star ? vec3(1.,.61,.14) : mix(vec3(.55,.79,1.), vec3(1.,.85,.64), .5 + .5 * sin(bulb.z * 5.));
          vec3 light = tint * (glow * (star ? .84 : .46) + core * 2.2);
          light += ray * bulb.y * vec3(1.,.82,.45) * (star ? 1. : 2.4 * pow(bulb.x, 3.));
          gl_FragColor = vec4(light * flicker * (1. - smoothstep(.36,.5,d)), 1.);
        }
      `});return new M(e,t)}};function de(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=F(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new k(e);return s.colorSpace=D,s.anisotropy=4,s}var G=Math.PI*2,fe=new c(0,1,0);function pe(){return new T({vertexShader:`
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
    `})}function me(e){let t=F(9487),n=new s,r=[],a=[],o=[];function l(e,t,n,i){let s=r.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=i(u,G*l/t);if(r.push(d.x,d.y,d.z),a.push(l/t,u*n),c===e||l===t)continue;let f=s+c*(t+1)+l,p=f+t+1;o.push(f,p,f+1,f+1,p,p+1)}}l(76,72,e,(t,n)=>{let r=t**1.8*e-.07,i=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),a=(.92-.86*t**1.8+i)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new c(a*Math.cos(n),r,a*Math.sin(n))});let u=document.createElement(`canvas`);u.width=u.height=512;let d=u.getContext(`2d`);d.translate(256,256),d.scale(32,32);let p=d.createRadialGradient(0,0,.6,0,0,2.6);p.addColorStop(0,`#101526cd`),p.addColorStop(1,`#10152600`),d.fillStyle=p,d.fillRect(-3,-3,6,6),d.lineCap=`round`,d.filter=`blur(5px)`,d.strokeStyle=`#18233466`;function h(e,t){let n=new y(e),r=new c;l(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),fe).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let i=n.getPoints(20);i.slice(1).forEach((e,n)=>{d.beginPath(),d.moveTo(i[n].x,i[n].z),d.lineTo(e.x,e.z),d.lineWidth=t*2.45*(1-n/20),d.stroke()})}for(let e=0;e<9;e++){let n=G*(e+t()*.42)/9,r=4.32+t()*2.35,i=(t()-.5)*.66,a=(e,t,r=0)=>new c(Math.cos(n+r)*e,t,Math.sin(n+r)*e),o=a(r*.49,.07+.16*t(),i);if(h([a(.31,1.42),a(.97,.68),a(1.79,.21,i*.38),o,a(r*.77,.045,i*.63),a(r,-.12,i+.11)],.7+.34*t()),e%3!=0){let t=i+(e%2?-.25:.25);h([o,a(r*.62,.09,t),a(r*.82,.034,t+.05),a(r*.91,-.1,t)],.31)}}let _=new g;_.setAttribute(`position`,new i(r,3)),_.setAttribute(`uv`,new i(a,2)),_.setIndex(o),_.computeVertexNormals();let v=new f(new E(16,16),new m({map:new k(u),transparent:!0,depthWrite:!1}));return v.rotation.x=-Math.PI/2,v.position.y=.012,n.add(new f(_,pe()),v),n}var he=Math.PI*2,K=3.05,ge=class{positions=[];colors=[];uvs=[];indices=[];random=F(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new g;return e.setAttribute(`position`,new i(this.positions,3)),e.setAttribute(`uv`,new i(this.uvs,2)),e.setAttribute(`color`,new i(this.colors,3)),e.setIndex(this.indices),new f(e,new m({map:de(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function _e(){let e=new s,t=F(251225),n=F(771),r=new ge,i=new ue,a=[],o=[],l=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],u=new s;u.position.y=K,e.add(me(24.05),u);function d(e,s,u){let d=.58+.09*u,f=.14+u*(.13+.09*t()),p=(t()-.5)*.24,m=t()*2.65;function h(t){let n=e+p*(1-t);return new c(Math.cos(n)*u*t,s+f*(1-t)-.33*d*Math.sin(t*Math.PI),Math.sin(n)*u*t)}let g=Math.ceil(3+u*.74);for(let n=0;n<g;n++){let a=.09+.78*n/g,o=h(a),s=(.25+.75*a)*(.68+t()*.55);for(let n of[-1,1]){let l=e+n*(.54+t()*.75-.26*a),f=Math.min(d*(1.35+t()*.85),(1.17-a)*u+.28),p=Math.min(3,Math.floor(m+t()*1.35)),h=f*(t()*.42-.46);if(r.add(o,l,f,h,.23,t()-.5,p,s),t()<.24&&a>.23){let e=o.clone().add(new c(Math.cos(l)*f*.83,h*.8+.06,Math.sin(l)*f*.83));i.add(e,.82+t()*.78)}}n%2==0&&r.add(o,e,d*1.42,d*.25,-.45,t()*.6-.3,Math.floor(m),s)}let _=h(1);a.push(_.clone().add(new c(.15*Math.cos(e),.13,.15*Math.sin(e))));let v=h(Math.max(.03,1-1.46*d/u));r.add(v,e,v.distanceTo(_)+.25,_.y-v.y+.23,-.48,t()*.42-.21,Math.ceil(m),.93);for(let t of[-1,1]){let i=h(.88+n()*.08),a=d*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(i.add(_.clone().setY(_.y+.18),1.26+t()*.84),t()<.54&&u>1.05){let e=(.14+t()*.13)*Math.min(1,u/2.5+.3),n=h(.87+.12*t());n.y-=e*1.15,o.push({position:n,radius:e,color:l[Math.floor(t()*l.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)d(o+he*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new c(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);return u.add(r.mesh(),ce(o),U(i),i.create(),i.spirals(a)),{tree:e,lights:i}}var ve=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,q=document.querySelector(`#world`),J=document.querySelector(`#hint`),Y=document.querySelector(`#focus`),ye=document.querySelector(`#reset`),X=document.querySelector(`#fullscreen`),Z=matchMedia(`(prefers-reduced-motion: reduce)`);function Q(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function be(n){let r=new t({canvas:q,context:n,antialias:!0});r.setClearColor(398127);let i=new ee,a=!0,o=new te().load(ve,()=>{i.background=o,s(),a=!0});o.colorSpace=D;function s(){if(!o.image)return;let e=innerWidth/innerHeight/(o.image.width/o.image.height);o.repeat.set(Math.min(e,1),Math.min(1/e,1)),o.offset.set((1-o.repeat.x)/2,(1-o.repeat.y)/2)}let u=new A(32,1,.2,600),{tree:d,lights:f}=_e(),p=new N(0xc3edff,2.85);p.position.set(-10,13,6);let m=new N(0xffca77,2.25);m.position.set(6,5,8),i.add(se(),d,p,m,new l(0xebf6ff,4482958,1.4));let h=new e(u,q);h.enablePan=!1,h.enableDamping=!Z.matches,h.dampingFactor=.085,h.minPolarAngle=.17,h.maxPolarAngle=2.31,h.zoomSpeed=1.04,h.rotateSpeed=.65;let g=Math.PI/2-.14,_=new c,v=new w,y=0,b=0,x=!1,S=!1,C=new w,T=new c;function E(e){return O.lerp(4.95,11.5+K/2,O.smoothstep(y-e,0,y-b))}function k(e){h.target.set(0,E(e.radius),0),u.position.setFromSpherical(e).add(h.target),h.update()}function j(){s(),a=!0;let e=y,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),u.aspect=t,u.updateProjectionMatrix(),y=Math.max(88,4*R/t),b=Math.max(53,32/t),h.minDistance=16,h.maxDistance=1.48*y,e===0?k(new w(y,g,0)):(S=!1,v.setFromVector3(_.subVectors(u.position,h.target)),v.radius*=y/e,k(v))}j(),window.addEventListener(`resize`,j);function M(e){J.style.opacity=`0`,h.update();let t=e?h.getAzimuthalAngle():0;C.set(e?b:y,e?1.49:g,t),T.setFromSpherical(C),S=!0}h.addEventListener(`start`,()=>{S=!1,J.style.opacity=`0`}),Y.addEventListener(`click`,()=>M(!x)),ye.addEventListener(`click`,()=>M(!1)),document.fullscreenEnabled&&(X.hidden=!1,X.addEventListener(`click`,async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{X.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{Q(X,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),q.addEventListener(`keydown`,e=>{if(e.key===`Home`)return M(!1);switch(v.setFromVector3(_.subVectors(u.position,h.target)),e.key){case`ArrowLeft`:v.theta-=.1;break;case`ArrowRight`:v.theta+=.1;break;case`ArrowUp`:v.phi-=.08;break;case`ArrowDown`:v.phi+=.08;break;case`+`:case`=`:v.radius*=.9;break;case`-`:v.radius/=.9;break;default:return}e.preventDefault(),S=!1,J.style.opacity=`0`,k(v)});let P=0;h.addEventListener(`change`,()=>{a=!0}),Z.addEventListener(`change`,()=>{h.enableDamping=!Z.matches,a=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-P,80);if(!S&&!a&&(Z.matches||t<32))return;if(P=e,a=!1,S){v.setFromVector3(_.subVectors(u.position,h.target));let e=Z.matches?1:1-Math.exp(-t/175),n=C.theta-v.theta;v.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,v.phi=O.lerp(v.phi,C.phi,e),v.radius=O.lerp(v.radius,C.radius,e),_.setFromSpherical(v).distanceTo(T)<.03&&(S=!1,v.copy(C)),k(v)}else{let e=E(h.getDistance())-h.target.y;h.target.y+=e,u.position.y+=e,h.update()}let n=h.getDistance()<(y+b)/2;x!==n&&(x=n,Q(Y,x?`Thu nhỏ`:`Ngắm cây thông`),Y.setAttribute(`aria-pressed`,String(x))),f.update(Z.matches?0:e*.001,q.height),r.render(i,u)})}var $=q.getContext(`webgl2`,{antialias:!0});$?be($):(J.hidden=!0,document.querySelector(`.controls`).hidden=!0,document.querySelector(`#error`).hidden=!1);