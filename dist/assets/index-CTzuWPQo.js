import{n as e,r as t,t as n}from"./three-renderer-CnbPVucq.js";import{A as r,B as i,D as a,E as o,F as s,G as c,K as l,L as u,Ln as d,Nn as f,Pn as p,Q as m,R as h,T as g,V as _,W as v,_ as y,_n as b,a as x,at as S,c as C,dt as w,et as T,f as E,fn as D,ft as ee,gt as O,hn as k,ht as A,in as te,mn as ne,mt as j,nt as M,on as re,rn as ie,rt as N,s as P,tt as F,u as I,ut as ae,v as L,vn as oe,x as se,xn as ce,z as le}from"./three-core-CcPJhMEf.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function R(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var z=new n,B=320,V=17.8,ue=18;function de(e){return V+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function fe(e,t){let n=[],i=[],a=[];for(let r=0;r<=e;r++)for(let o=0;o<=B;o++){let s=o/B,c=t(s*2*Math.PI,r);if(n.push(c.x,c.y,c.z),i.push(s,r/e),r===e||o===B)continue;let l=r*321+o,u=l+B+1;a.push(l,l+1,u,u,l+1,u+1)}let o=new x;return o.setAttribute(`position`,new r(n,3)),o.setAttribute(`uv`,new r(i,2)),o.setIndex(a),o.computeVertexNormals(),o}function pe(){return fe(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),i=e+n*.31+.05*Math.sin(e*5+n*8),a=Math.cos(i),o=Math.sin(i),s=Math.sin(Math.PI*n)**.65,c=Math.abs(z.noise(8*a,8*o,2*n+5)),l=z.noise(3.4*a,3.4*o,3*n),u=z.noise(28*a,28*o,5*n),d=(1-n**1.58)**1.04,f=Math.max(0,(de(e)-.13)*d+s*(l*2.9-c*2.6+u*.73-.38)),m=-.18-ue*n+s*(z.noise(6*a,6*o,4*n)*1.24+u*.42);return new p(f*Math.cos(e)+r*1.28,m,f*Math.sin(e)-r*.67)})}function me(){return fe(7,(e,t)=>{let n=de(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,i=.19*z.noise(11*Math.cos(e),11*Math.sin(e),2),a=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],o=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],s=Math.max(0,(t-2)/5);return new p(a*Math.cos(e),o+s*(r+i),a*Math.sin(e))})}var he=`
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
`,U=H+`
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
`,ge=H+`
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
`;function _e(){let e=new s,t=R(204),n=Uint8Array.from({length:65536},()=>t()*256),r=new se(n,256,256,te);r.minFilter=r.magFilter=l,r.wrapS=r.wrapT=re,r.needsUpdate=!0;let i={grainMap:{value:r}};e.add(new F(pe(),new k({vertexShader:he,fragmentShader:U,uniforms:i})),new F(me(),new k({vertexShader:he,fragmentShader:ge,uniforms:i})));let a=new _(new E(1,1,6),new M({color:9557750}),230),o=new ae;for(let e=0;e<a.count;e++){let n=t()*Math.PI*2,r=de(n)-.055,i=.19+t()**3*1.2,s=.022+i*.067;o.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),o.rotation.set(Math.PI+t()*.08,n,.07*t()),o.scale.set(s,i,s),o.updateMatrix(),a.setMatrixAt(e,o.matrix)}return e.add(a),e}var{lerp:ve,smoothstep:W,clamp:ye}=m,be=2.25,xe=5.8,Se=6.12,Ce=6.55,we=9.67,Te=10.55,Ee=2*Math.PI;function De(e){let t=ye((e-be)/3.55,0,1),n=.12;return t<n?t*t/(2*n*.88):t>.88?1-(1-t)**2/(2*n*.88):(t-.5*n)/.88}function Oe(){let e=document.querySelector(`#cry`),t=Array.from({length:9},()=>{let e=document.createElement(`span`);return e.textContent=`A`,e});e.replaceChildren(...t);let n=new p;return(r,i,a)=>{if(e.hidden=r<Ce||r>=10.17,e.hidden)return;a.updateMatrixWorld(),n.set(0,1.36,1.43),i.body.localToWorld(n).project(a);let o=(n.x+1)*innerWidth/2,s=(1-n.y)*innerHeight/2,c=(r-Ce)/.142,l=Math.min(innerWidth-o-30,innerHeight*.51),u=Math.min(innerHeight*.46,s-24),d=ye(Math.hypot(l,u)/11.4,16,54);for(let e=0;e<t.length;e++){let n=t[e],i=c<e?-1:(c-e)%t.length,a=i/9,f=W(i,0,.5)*(1-W(i,7.5,9))*(1-W(r,we,10.12));if(n.style.opacity=String(f),f<=0)continue;let p=l*(.1+.9*Math.sin(a*1.68)),m=u*a**1.86+Math.sin(12*a+r*5)*d*.16,h=.22*Math.cos(e*17+r*6)-.18,g=(.56+.63*Math.sin(a*2.9))*d/40;n.style.transform=`translate3d(${o+p}px,${s-m}px,0) translate(-50%,-50%) rotate(${h}rad) scale(${g})`}}}function ke(e){let{body:t,root:n,shadow:r,sides:i}=e,a=r.material.uniforms.feet.value,o=new ee,s=document.querySelector(`#curtain`),c=Oe(),l=new oe,u=new p,d=new O,f=de(Math.PI/2-n.rotation.y)-n.position.length(),m=.96,h=f-.59-m,g=h/6;function _(n){let o=W(n,1.33,2.18),s=W(n,1.11,1.94),c=W(n,be,2.63)*(1-W(n,5.45,xe)),l=h*De(n),u=l/g,f=Ee*u,_=W(n,5.569999999999999,5.99)*(1-W(n,5.99,Se)),v=Math.max(0,n-Se),y=W(v,.08,.86),b=W(v,0,.57),x=Math.sin(v*10),S=v*(4.8-5.6*v),C=W(n,1.26,1.57)*(1-W(n,1.57,2.25)),w=.84*o-.33*_+.12*c*Math.sin(f)**2,T=m*W(n,1.22,2.1)+l+2.86*(1-Math.exp(-v*2.1));t.position.set(.063*c*Math.sin(f),w+S,T),t.rotation.set(.31*C+.16*c+.24*_+y*(1.05+.063*x),-.105*c*Math.sin(f)+y*.13*Math.sin(v*3.9),.048*c*Math.cos(f)+y*.14*Math.sin(v*5.3),`YXZ`),r.position.z=T+.35,r.material.uniforms.upright.value=o,r.material.uniforms.strength.value=1-W(v,0,.16),r.visible=v<.16,n<1.11||(d.copy(t.quaternion).invert(),i.forEach((e,n)=>{let r=n*2-1,i=(u+.5*n+.2)%1,o=Math.max(0,(i-.4)/.6),l=i<.4?.2-i:-.2*Math.cos(Math.PI*o),h=Math.sin(Math.PI*o),y=a[n].set(ve(.148,.31,s)*r,.004+.43*c*h,1.15-Math.min(m,T)+c*(g*l-.18*h)).clone().sub(new p(t.position.x,w,0)).applyQuaternion(d),S=y.clone().add(new p(0,.136,-.024).applyQuaternion(d)),C=S.clone().lerp(new p(.32*r,.25,0),.54);C.z+=.16+.23*_+.31*c*h;let E=Math.sin(v*8+r*1.5);C.lerp(new p(.65*r,-.22,-.19+.12*E),b),S.lerp(new p(1.01*r,-.63+.11*E,-.62+.18*E),b),y.lerp(S.clone().add(new p(.086*r,-.098,-.078)),b);let D=r*Math.sin(f-.45)*c,ee=new p(.84*r,.62+.14*c,.06-.48*D-.39*_),O=new p(.84*r,.14+.4*c-.24*D,.21+.17*c-.77*D-.86*_);ee.lerp(new p(1.12*r,1.26+.09*E,-.13),b),O.lerp(new p(1.56*r,1.61+.16*E,-.44-.12*x),b),e(s,C,S,y,ee,O)}),e.pose(s,W(v,.16,.4),.24*Math.sin(n*9)))}function v(e,r,i){o.copy(r);let a=W(e,0,1.42),s=W(e,1.95,xe),c=W(e,5.92,7.54),d=ye(e-Se,0,3.55),f=1.26+.63*W(e,1.36,2.25)+d*(4.8-5.6*d);u.set(0,f-.96*c,t.position.z+.33+.98*c),n.localToWorld(u).lerp(i,1-a);let p=o.position.sub(i);l.setFromVector3(p);let m=n.rotation.y+.53+s*.77-c*1.21-l.theta;l.theta+=Math.atan2(Math.sin(m),Math.cos(m))*a,l.phi=ve(l.phi,1.43-.16*s+.93*c,a);let h=Math.max(8.65+2.35*s,(5.3+3.9*c)/r.aspect);if(l.radius*=(h/l.radius)**a,p.setFromSpherical(l).add(u),o.lookAt(u),c>0){let e=Math.min(innerWidth*.11,innerHeight*.105)*c;o.setViewOffset(innerWidth,innerHeight,e,0,innerWidth,innerHeight)}return o}function y(n,i,o){if(s.style.opacity=String(W(n,9.97,Te)*(1-W(n,Te,11.270000000000001))),n>=Te)return t.position.z!==0&&(t.position.set(0,0,0),t.rotation.set(0,0,0),r.position.z=.35,r.visible=!0,r.material.uniforms.strength.value=1,r.material.uniforms.upright.value=0,a.forEach((e,t)=>e.set(t?.148:-.148,0,1.15)),e.pose(0,0,0)),c(n,e,i),i;_(n);let l=v(n,i,o);return c(n,e,l),l}return{frame:y,end:11.270000000000001}}var Ae=.75,je=.4,Me=5,Ne=5.8,Pe=`
  attribute vec3 origin;
  uniform float span;
  uniform float narrow;
  attribute vec3 velocity;
  attribute vec3 tint;
  attribute float seed;
  uniform float age;
  uniform float height;
  varying vec3 light;
  varying vec4 line;
  varying vec2 spark;

  // Stretch the positions vertically on phones, but keep shells spherical.
  vec3 location(vec3 point) {
    float y = point.y + narrow * (.68 * max(point.y, -16.) + 8.);
    return vec3(point.x * span, y, point.z);
  }

  vec3 at(float t) {
    vec3 center = location(origin);
    #ifdef LAUNCH
      // Fan out from a low row of mortars. The head and the trailing
      // flecks all sample the same decelerating flight.
      vec3 base = vec3(center.x * .36, -43., -20.);
      return mix(base, center, vec3(t, t * (1.72 - .72 * t), t));
    #else
      vec3 gravity = vec3(0., 10. + 5. * min(seed, 1.), 0.);
      vec3 impulse = velocity * (1. - .3 * narrow);
      // For a branching ember, velocity holds its destination. Solve for
      // the impulse that puts it exactly there when the next wave ignites.
      if (seed > 1.) {
        const float split = ${Ae};
        impulse = (location(velocity) - center + gravity * split * split)
          / (1. - exp(-${Ne} * split));
      }
      return center + impulse * (1. - exp(-${Ne} * t)) - gravity * t * t;
    #endif
  }

  void main() {
    float part = position.z / ${Me}.;
    float next = part + 1. / ${Me}.;
    float head, tail, width, gain, flare;
    vec3 drift = vec3(0.);
    #ifdef LAUNCH
      float delay = max(0., seed) * .32;
      float time = age - delay;
      bool mainShell = seed < 0.;
      head = clamp(time, 0., 1.);
      tail = max(0., head - (mainShell ? .26 : .021));
      float spread = 1.9 * delay;
      drift = vec3(sin(seed * 745.), -2. * delay, cos(seed * 940.)) * spread;
      width = mainShell ? .185 : .065;
      gain = smoothstep(0., .025, time) * (1. - smoothstep(1., 1.13, time));
      if (!mainShell) gain *= (1. - seed) * (.62 + .38 * cos(65. * age + seed * 314.));
      flare = mainShell ? 2. : .6;
    #else
      bool flash = seed < 0.;
      head = age;
      tail = age * mix(.05 + .12 * seed, 1., smoothstep(.37, .94, age));
      float pulse = .5 + .5 * sin(seed * 438. + age * (31. + seed * 20.));
      width = .064 + .052 * seed;
      gain = (.76 + .44 * pulse) * (1. - smoothstep(.52 + .11 * seed, .9 + .1 * min(seed, 1.), age));
      gain *= .08 + .92 * smoothstep(.005, .12, age);
      flare = .75 + .94 * pulse;
      if (seed > 1.) {
        width = .104;
        gain *= smoothstep(.32, .68, age);
      }
      if (flash) {
        head = tail = 0.;
        width = 1.5;
        gain = part == 0. ? 3. * exp(-8. * age) : 0.;
        flare = 2.;
      }
    #endif

    vec3 a = (modelViewMatrix * vec4(at(mix(tail, head, part)) + drift, 1.)).xyz;
    vec3 b = (modelViewMatrix * vec4(at(mix(tail, head, next)) + drift, 1.)).xyz;
    float pixels = height * projectionMatrix[1][1] / (-a.z - b.z);
    width = max(width, .83 / pixels);
    vec2 delta = b.xy - a.xy;
    float len = length(delta);
    vec2 axis = len > .00001 ? delta / len : vec2(1., 0.);
    float x = mix(-3. * width, len + 3. * width, position.x);
    float y = position.y * 3. * width;
    vec2 point = a.xy + x * axis + y * vec2(-axis.y, axis.x);
    gl_Position = projectionMatrix * vec4(point, mix(a.z, b.z, position.x), 1.);
    line = vec4(x / width, y / width, len / width, part);
    light = tint * gain;
    spark = vec2(next, flare);
  }
`,Fe=`
  varying vec3 light;
  varying vec4 line;
  varying vec2 spark;

  void main() {
    float lengthAlong = max(.001, line.z);
    float along = clamp(line.x / lengthAlong, 0., 1.);
    float t = mix(line.w, spark.x, along);
    float d = length(vec2(line.x - lengthAlong * along, line.y));
    vec2 tip = abs(line.xy - vec2(lengthAlong, 0.));
    float r = length(tip);
    float glow = exp(-1.4 * d);
    float streak = (.06 + .84 * t) * (exp(-2.4 * d * d) + .24 * glow) * min(1., line.z);
    float bead = mix(.2, 1.95, step(.99, spark.x)) * spark.y;
    float lightPoint = bead * (exp(-2. * r * r) + .38 * exp(-1.24 * r));
    lightPoint += smoothstep(2.7, 3.3, bead) * exp(-3. * min(tip.x, tip.y) - .55 * r);
    vec3 color = light * (streak + lightPoint);
    float brightness = max(color.r, max(color.g, color.b));
    gl_FragColor = vec4(color, min(.68, .45 * brightness));
  }
`;function Ie(e=!1){let t=new i,n=[],a=[];for(let e=0;e<Me;e++){n.push(0,-1,e,1,-1,e,1,1,e,0,1,e);let t=e*4;a.push(t,t+1,t+2,t,t+2,t+3)}t.setAttribute(`position`,new r(n,3)),t.setIndex(a);let o={span:{value:0},narrow:{value:0},age:{value:0},height:{value:1}},s=new F(t,new k({uniforms:o,defines:e?{LAUNCH:1}:{},vertexShader:Pe,fragmentShader:Fe,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,forceSinglePass:!0}));s.frustumCulled=!1;let c=[],l=[],u=[],d=[];function f(e,t,n,r){c.push(e.x,e.y,e.z),l.push(t.x,t.y,t.z),u.push(...n),d.push(r)}function p(){t.instanceCount=d.length,t.setAttribute(`origin`,new le(new Float32Array(c),3)),t.setAttribute(`velocity`,new le(new Float32Array(l),3)),t.setAttribute(`tint`,new le(new Float32Array(u),3)),t.setAttribute(`seed`,new le(new Float32Array(d),1)),c.length=l.length=u.length=d.length=0}return{mesh:s,uniforms:o,add:f,finish:p}}var Le=[1,.59,.08],Re=[.36,.9,1],ze=[.025,1,.53],Be=[1,.32,.025],Ve=[.05,.43,1],He=[1,.92,.64],Ue=[Le,Ve,Be,ze,Re,Le];function We(){let e=R(31225),t=new s,n=Ie(!0),r=[Ie(),Ie(),Ie()],i=[n,...r],a=new p,o=new p,c=[[[.265,4],[.45,-13],[.73,0]],[[.16,1],[.366,-6],[.318,-18],[.544,-23],[.602,-3],[.8,-11]],[[.106,-4],[.24,-9],[.345,-16],[.447,-10],[.185,-24],[.331,-30],[.489,-34],[.63,-28],[.582,-16],[.705,-7],[.735,-23],[.85,-15]]];function l(t,n,i,s,u){let{add:d}=r[t],f=Ue[u],m=f===Le||f===Be?Re:Le,h=[334,206,136][t],g=e()*Math.PI*2;d(i,a,He,-1);for(let t=0;t<h;t++){let n=2*(t+.5)/h-1,r=g+2.39996*t+.12*e(),a=Math.sqrt(1-n*n),c=t%4==0,l=s*(.89+.15*e())*(c?.51:1);o.set(a*Math.cos(r),n,a*Math.sin(r)).multiplyScalar(l);let u=c?m:t%9==0?He:f;d(i,o,u,e())}if(t===1&&n%2==0)for(let e=0;e<64;e++){let t=e*Math.PI/32;o.set(Math.cos(t),.42*Math.sin(t),.91*Math.sin(t));let n=Math.sign(i.x)*.48,r=o.x*Math.cos(n)-o.y*Math.sin(n);o.y=o.x*Math.sin(n)+o.y*Math.cos(n),o.x=r,d(i,o.multiplyScalar(s*1.29),e%4?Le:He,.86)}if(t+1!==r.length)for(let r of[2*n,2*n+1]){let[n,a]=c[t+1][r],o=new p(Math.sign(i.x)*n,a,i.z+4*e()-2);d(i,o,He,2);let f=(u+(r%2?1:3))%Ue.length;l(t+1,r,o,s*.71,f)}}for(let t of[-1,1])for(let[r,[i,o]]of c[0].entries()){let s=new p(i*t,o,[-28,-25,-31][r]);n.add(s,a,He,-1);for(let t=0;t<60;t++)n.add(s,a,t%3?Le:He,e());l(0,r,s,[10.3,9.4,10.5][r],r+(t>0?3:0))}for(let{mesh:e,finish:n}of i)n(),t.add(e);t.visible=!1;function u(e,n,r,a){if(t.visible=!!e&&n>=e.launch&&n<e.land,!e||!t.visible)return;let{launch:o,apex:s,land:c,viewer:l,apexY:u}=e;t.rotation.y=l,t.position.y=u;let d=Math.min(1,Math.max(0,(1.5-a)*1.25)),f=Math.min(62,(Math.max(76*a,79)+26*a)*.287)*(1-.08*d),p=(n-o)/(s-o),m=(n-s)/((c-s)*je);for(let[e,{mesh:t,uniforms:n}]of i.entries()){let i=e===0?p:m-(e-1)*Ae;t.visible=i>=0&&i<(e===0?1.45:1),n.age.value=i,n.height.value=r,n.span.value=f,n.narrow.value=d}}return{group:t,update:u}}var G=34,Ge=[{rays:108,radius:1},{rays:48,radius:.76},{rays:36,radius:.45}],Ke=3,K=1+Ge.reduce((e,t)=>e+t.rays*Ke,0),qe=[[[1,.43,.035],[1,.78,.16],[.04,.65,1]],[[.02,.67,1],[.05,1,.85],[1,.64,.11]],[[1,.32,.015],[1,.55,.04],[1,.9,.33]],[[.055,.38,1],[.09,.87,1],[1,.66,.09]],[[1,.66,.06],[1,.86,.34],[.02,.97,.56]],[[.04,.82,.94],[.36,.79,1],[1,.85,.4]],[[1,.78,.28],[1,.43,.03],[.12,.55,1]],[[.015,.96,.38],[.02,.82,.76],[1,.76,.15]]],Je=class extends y{journey;constructor(e){super(),this.journey=e}getPoint(e,t=new p){let{spiral:n,viewer:r}=this.journey,{x:i,y:a,z:o}=n.getPoint(e,t),s=Math.cos(r),c=Math.sin(r);return t.set(i*s-o*c,a,.56*(i*c+o*s))}},Ye=`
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
    float stepSize = 1. / ${Ke}.;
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
`,Xe=`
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
`;function Ze(){let e=R(241225),t=new x,n=new r(G*K*3,3),i=new r(G*K*3,3),a=new r(G*K*3,3),o=new r(G*K*3,3);t.setAttribute(`position`,n),t.setAttribute(`fuse`,i),t.setAttribute(`ray`,a),t.setAttribute(`tint`,o);for(let t=0;t<G;t++){let n=qe[t%qe.length],r=e()*Math.PI*2,s=2.12+.25*e(),c=t*K;for(let[t,{rays:l,radius:u}]of Ge.entries()){let[d,f,p]=n[t];for(let n=0;n<l;n++){let m=e(),h=2*(n+.5)/l-1,g=r+t+n*2.39996+.09*e(),_=s*(.9+.12*e())*u,v=Math.sqrt(1-h*h)*_,y=m>.88?.36:0;for(let e=0;e<Ke;e++,c++)a.setXYZ(c,v*Math.cos(g),h*_,v*Math.sin(g)),o.setXYZ(c,d+y,f+y,p+y),i.setXYZ(c,0,m,e/Ke)}}o.setXYZ(c,1,.9,.56),i.setZ(c,-1)}let s={progress:{value:0},height:{value:1}},c=new A(t,new k({uniforms:s,vertexShader:Ye,fragmentShader:Xe,transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));c.frustumCulled=!1,c.visible=!1;let l=new Float32Array(G),u=new p,d;function f(e){let{spiral:t}=e,r=new Je(e),a=(r.getLength()-2.3)/G;for(let e=0;e<G;e++){let o=r.getUtoTmapping(0,(e+.5)*a);t.getPoint(o,u),l[e]=o/t.halfTurn;for(let t=e*K;t<(e+1)*K;t++)n.setXYZ(t,u.x,u.y,u.z),i.setX(t,l[e])}n.needsUpdate=i.needsUpdate=!0}function m(e,n,r){if(c.visible=!1,!e||n<e.spiralStart||n>=e.launch)return;e!==d&&(d=e,f(e));let i=e.spiralProgress(n)/e.spiral.halfTurn+Math.max(0,n-e.touch)/(e.launch-e.touch),a=0;for(;a<G&&l[a]<=i-1;)a++;let o=a;for(;o<G&&l[o]<=i;)o++;a!==o&&(t.setDrawRange(a*K,(o-a)*K),s.progress.value=i,s.height.value=r,c.visible=!0)}return{bursts:c,update:m}}function Qe(e,t,n,r,i){let a=document.querySelector(`#whale-invite`),o=document.querySelector(`#boa-invite`),{whale:s,spine:c}=n,l=[[1.55,0,0,1.53,0],[2.45,0,0,.94,0],[.28,0,0,1.27,0],[-.85,0,0,.93,3],[-1.9,0,0,.56,6],[-2.8,0,0,.48,8],[-3.45,0,0,.64,9],...[-1,1].flatMap(e=>[[-.3,-.6,e*1.82,.78,0],[-1.06,-1,e*2.45,.72,0],[-3.64,0,e*.8,.6,9],[-4.06,.12,e*1.35,.45,9]])].map(([e,t,n,r,i])=>({local:new p(e,t,n),center:new p,joint:i,radius:r,pixels:0})),u=new p,d=new p,h=new ie,g=new f,_=0;function v(n,i,a=!1){if(!o.hidden&&Math.abs(n-u.x)<=_*1.05+6&&Math.abs(i-u.y)<=_*1.46+6&&(!a||_<24||(g.set(2*n/e.clientWidth-1,1-2*i/e.clientHeight),h.setFromCamera(g,t),h.intersectObject(r.body,!0).length)))return`boa`;if(l.some(({center:e,pixels:t})=>e.z>=-1&&e.z<=1&&Math.hypot(e.x-n,e.y-i)<=t+6))return`whale`}let y,b=!1,x=-1e3,S=-1e3;e.addEventListener(`pointerdown`,e=>{if(y=void 0,b||!e.isPrimary||e.button!==0)return;let t=e.target===a?`whale`:e.target===o?`boa`:v(e.clientX,e.clientY,!0);t&&(y={x:e.clientX,y:e.clientY,id:e.pointerId,character:t})}),e.addEventListener(`pointermove`,t=>{y&&Math.hypot(t.clientX-y.x,t.clientY-y.y)>7&&(y=void 0),t.pointerType===`mouse`&&(x=t.clientX,S=t.clientY,b||e.classList.toggle(`inviting`,!!v(x,S)))}),e.addEventListener(`pointerleave`,()=>{x=S=-1e3}),e.addEventListener(`pointercancel`,()=>{y=void 0}),e.addEventListener(`pointerup`,e=>{y?.id===e.pointerId&&Math.hypot(e.clientX-y.x,e.clientY-y.y)<=7&&i(y.character),y=void 0}),a.addEventListener(`click`,e=>{!b&&e.detail===0&&i(`whale`)}),o.addEventListener(`click`,e=>{!b&&e.detail===0&&i(`boa`)});function C(n){if(b=n,n){a.hidden=o.hidden=!0,y=void 0,e.classList.remove(`inviting`);return}let i=e.clientWidth,f=e.clientHeight;for(let e of l){let{center:n,local:r,joint:a,radius:o}=e;n.copy(r).applyMatrix4(c[a]).applyMatrix4(s.matrixWorld).applyMatrix4(t.matrixWorldInverse),e.pixels=o*f*t.projectionMatrix.elements[5]/(-2*n.z),n.applyMatrix4(t.projectionMatrix),n.x=(n.x+1)*i/2,n.y=(1-n.y)*f/2}u.set(0,1.31,.34).applyMatrix4(r.root.matrixWorld),d.subVectors(t.position,u);let p=Math.hypot(d.x,d.z),h=d.dot(r.root.position)<-.82*p*r.root.position.length()||t.position.y<-.15||p>6&&d.y>.42*p;u.applyMatrix4(t.matrixWorldInverse),_=f*t.projectionMatrix.elements[5]/(-2*u.z),u.applyMatrix4(t.projectionMatrix),u.x=(u.x+1)*i/2,u.y=(1-u.y)*f/2,o.hidden=h||u.z<-1||u.z>1||u.x<-_||u.x>i+_||u.y<-_||u.y>f+_,e.classList.toggle(`inviting`,!!v(x,S));let{center:g,pixels:C}=l[0];a.hidden=g.z<-1||g.z>1||g.x<-C||g.x>i+C||g.y<-C||g.y>f+C;function w(e,t,n,r){if(e.hidden)return;let a=e.offsetWidth,o=e.offsetHeight,s=m.clamp(t.x-a/2,10,i-a-10),c=t.y-n-o,l=r&&s<r.right+5&&s+a>r.left-5&&c<r.bottom+10&&c+o>r.top-10,u=c<8||!!l,d=m.clamp(u?t.y+n:c,8,f-o-8);return e.classList.toggle(`below`,u),e.style.setProperty(`--tail`,m.clamp(t.x-s,18,a-18)+`px`),e.style.transform=`translate3d(`+s+`px,`+d+`px,0)`,{left:s,right:s+a,top:d,bottom:d+o}}let T=w(a,g,C+20);w(o,u,_*1.4+11,T)}return C}var $e=Math.PI*2,et=10,tt=.28,nt=.38,q=13.4,J=10.6,rt=$e/2.45,it=new p(1.6,-2.2,0);function at(){let e=[],t=[],n=[];function i(r,i,a,o){let s=e.length/3;for(let c=0;c<=r;c++){let l=.5-.5*Math.cos(Math.PI*c/r);for(let u=0;u<i;u++){let d=$e*u/i;if(e.push(...o(l,Math.cos(d),Math.sin(d))),t.push(a,l),c===r)continue;let f=s+c*i+u,p=s+c*i+(u+1)%i;n.push(f,f+i,p,p,f+i,p+i)}}}i(88,64,0,(e,t,n)=>{let r=3.25-6.48*e,i=Math.max(0,(1.45-r)/4.68),a=r>1.45?Math.sqrt(Math.max(0,1-((r-1.45)/1.8)**2)):.087+.913*Math.cos(i*Math.PI/2)**2;return[r,1.37*a*t,1.46*a*n]});for(let e of[-1,1])i(32,24,1,(t,n,r)=>{let i=Math.sqrt(1-t*t),a=e*r*(.35+.38*t)*i,o=n*.155*i;return[.5-1.52*t-.35*t*t+a,-.17-.7*t-.38*t*t+o,e*(1.05+1.66*t+.68*a+.55*o)]}),i(36,22,2,(t,n,r)=>{let i=-2.88-1.42*t**1.78,a=-3.52-.78*t-.26*Math.sin(Math.PI*t);return[(i+a+e*r*(i-a))*.5,.18*t*t+.135*n*(1-t**2),e*t*1.65]});i(24,16,3,(e,t,n)=>[-1.17-.9*e+.12*Math.sin(e*Math.PI)-.55*(1-e)**.65*n,.37+.67*e,.15*t*(1-e)]);let a=new x;return a.setAttribute(`position`,new r(e,3)),a.setAttribute(`section`,new r(t,2)),a.setIndex(n),a.computeVertexNormals(),a}var ot=`
  attribute vec2 section;
  uniform mat4 spine[${et}];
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
      float s = clamp((${tt} - pos.x) / ${nt}, 0., 9.);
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
`,st=`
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
`;function ct(e){return $e*e/16-.86+.021*Math.sin(rt*e)}function lt(e){return $e/16+.021*rt*Math.cos(rt*e)}function ut(e,t,n){let r=rt*e,i=ct(e)+n,a=14.1-3.85*Math.cos(i+.26)+1.28*Math.sin(2*i+.05);return t.set(q*Math.sin(i),a+.19*Math.sin(r),J*Math.cos(i)),i}function dt(){let e=new _(new b(1,16,12),new k({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),4);e.frustumCulled=!1;let t=new p,n=new T,r=[.165,.088,.22,.12];function i(i,a){e.count=0;for(let o=0;o<r.length;o++){let s=(i+1.45-o*.36)%4.9;if(s>2.6)continue;let c=ut(i-s,t,a);t.x+=Math.cos(c)*(1.15+.55*s)+.25*Math.sin(s*2+o),t.z-=Math.sin(c)*(1.15+.55*s),t.y+=1.27+s*(1.55+.16*o);let l=r[o]*Math.min(1,s*4,(2.6-s)*1.5);n.makeScale(l,l,l).setPosition(t),e.setMatrixAt(e.count++,n)}e.instanceMatrix.needsUpdate=!0}return{bubbles:e,update:i}}function ft(){let e=Array.from({length:et},()=>new T),t={spine:{value:e},beat:{value:0},blink:{value:0},hug:{value:0},cradle:{value:it}},n=new F(at(),new k({uniforms:t,vertexShader:ot,fragmentShader:st})),r=dt(),i=new a,o=new p,s=new p;function c(a,c=0,l=1,u=0){let d=rt*a,f=ut(a,n.position,c),p=q*Math.cos(f),m=-10.6*Math.sin(f),h=3.85*Math.sin(f+.26)+2.56*Math.cos(2*f+.05),g=Math.atan2(h,Math.hypot(p,m))+.085*Math.cos(d),_=.14+.115*Math.sin(f*2+.45)+.08*Math.sin(d);n.rotation.set(_,Math.atan2(-m,p),g,`YZX`),t.beat.value=d,t.hug.value=u;let v=(a+1.7)%5.35-2.675;t.blink.value=Math.exp(-v*v*128),r.update(a,c);for(let t=1;t<et;t++){let n=t/9,r=n*(.25+.59*n)*Math.sin(d-2.55*n);i.set(.29*n,-.32*n,r*l,`YZX`),o.set(tt-(t-.5)*nt,0,0),s.copy(o).applyMatrix4(e[t-1]),e[t].makeRotationFromEuler(i),e[t].setPosition(s.sub(o.applyMatrix4(e[t])))}}return c(0),{whale:n,bubbles:r.bubbles,spine:e,update:c}}var{lerp:Y,smoothstep:X,clamp:pt}=m,mt=Math.PI*2,ht=2.22,gt=3.7,_t=10.5,vt=21,yt=.27,bt=3.25*Math.cos(yt)+.42,xt=3.25*Math.sin(yt),St=1.31,Ct=e=>Math.atan2(Math.sin(e),Math.cos(e)),Z=e=>X(e,0,1),wt=3,Tt=wt*mt,Et=10.8,Dt=.085,Ot=1-.75*Dt,kt=.5*Tt/(Et*Ot);function At(e){return e<Dt?(.5*e+.25*e*e/Dt)/Ot:e>.915?1-(1-e)**2/(2*Dt*Ot):(e-.25*Dt)/Ot}var jt=class extends y{side;top;halfTurn=.5/wt;constructor(e,t){super(),this.side=e,this.top=t}getPoint(e,t=new p){let n=this.side+Tt*e,r=Y(bt,_t,(1-e)**1.08);return t.set(r*Math.sin(n),Y(gt,this.top,e),r*Math.cos(n))}},Mt=class{viewer;startY;tilt;roll;azimuth;speed;side;carrySide;home;contactY;diveEnd;spiralStart;spiral;touch;launch;apex;apexY;lap;land;end;lapAngle;phase;camera=new ee;view=new oe;focus=new p;constructor(e,t,n,r){this.viewer=n;let{position:i,rotation:a}=e.whale;this.startY=i.y,this.tilt=a.z,this.roll=a.x,this.home=t.position.y,this.contactY=t.getWorldPosition(new p).y-xt,this.azimuth=Math.atan2(i.x/q,i.z/J),this.speed=lt(r),this.diveEnd=2.2+(i.y-9)*.085;let o=this.azimuth+this.diveEnd*(this.speed+2*kt)/3+.9*kt,s=Ct(o-n),c=0;s<-2.3?c=-2.3-s:Math.abs(s)<1.45?c=1.45-s:s>2.3&&(c=mt-2.3-s),this.side=o+c;let l=Ct(this.side-n);this.carrySide=this.side-l+Math.sign(l)*(Math.PI-.12),this.spiralStart=this.diveEnd+.9+c/kt,this.spiral=new jt(this.side,this.contactY),this.touch=this.spiralStart+Et,this.launch=this.touch+1.25,this.apex=this.launch+2.1,this.apexY=this.contactY+xt+vt,this.lap=this.apex+2,this.land=this.apex+8.25,this.end=this.lap+8,this.lapAngle=Math.atan2(Math.sin(this.side)/q,Math.cos(this.side)/J),this.phase=this.lapAngle+mt-ct(r+this.end)}spiralProgress(e){return At(pt((e-this.spiralStart)/Et,0,1))}pose(e,t,n,r){let{whale:i,bubbles:a}=n,o=i.position,s=pt((e-this.lap)/(this.end-this.lap),0,1),c=s*s*(2.5-1.5*s),l=e>=this.end?this.phase:this.lapAngle+mt*c-ct(t),u=1-.67*X(e,0,.55)+.67*X(e,this.spiralStart,this.spiralStart+1.4),d=X(e,this.touch,this.launch-.15),f=d*(1-X(e,this.apex-.12,this.apex+.32));n.update(t,l,u,f),a.visible=e>=this.end;let p=pt((e-this.launch)/(this.apex-this.launch),0,1),m=X(e,this.apex,this.land),h=Y(1.3*d,vt,Z(p)),g=Y(.44,.68,X(p,.04,.88)),_=it.x*Math.cos(g)-it.y*Math.sin(g),v=this.contactY+xt-it.x*Math.sin(g)-it.y*Math.cos(g);r.position.y=this.home+h*(1-m),r.rotation.y=this.viewer*X(e,this.touch-2.2,this.touch)*(1-m)+mt*m;let y=Math.exp(-(((e-this.touch-.15)/.23)**2));r.scale.setScalar(1+.15*y-.16*f),e>=this.land&&(r.position.y=this.home,r.rotation.y=0,r.scale.setScalar(1));let b=Math.sin(t*2.58);if(e<this.spiralStart){let t=Math.min(1,e/this.diveEnd),n=Y(this.speed,kt,t*(2-t)),r=this.azimuth+this.diveEnd*t*(this.speed+(kt-this.speed)*t*(1-t/3))+Math.max(0,e-this.diveEnd)*kt,a=Math.sin(r),s=Math.cos(r),c=Y(q,_t,Z(t)),l=Y(J,_t,Z(t)),u=6*t*(1-t)/this.diveEnd,d=c*s*n+(_t-q)*a*u,f=-l*a*n+(_t-J)*s*u,p=X(e,this.diveEnd,this.spiralStart);o.set(c*a,Y(this.startY,ht,Z(t))+1.48*p,l*s);let m=Math.atan2((ht-this.startY)*u,Math.hypot(d,f)),h=Y(this.tilt,m,X(t,0,.22))+.16*p;i.rotation.set(Y(this.roll,.13,Z(t))+.13*Math.sin(Math.PI*t),Math.atan2(-f,d),h,`YZX`)}else if(e<this.apex){let t=this.spiralProgress(e),n=this.side+Tt*t+(this.carrySide-this.side)*d,r=X(t,0,.06),a=X(t,.932,1),s=n+Y(.052*r,Math.PI/2,a),c=Y(.16+.085*b*r,yt,a),l=Y(.13,.26+.075*b,r);if(e<this.touch)this.spiral.getPoint(t,o);else{let e=Y(bt,_,d);o.set(e*Math.sin(n),Y(this.contactY,v,d)+h,e*Math.cos(n))}i.rotation.set(l*(1-a),s,Y(c,g,d),`YZX`)}else if(e<this.lap){let t=(e-this.apex)/(this.lap-this.apex),n=Math.sin(Math.PI*t);o.set(Y(_*Math.sin(this.carrySide),St*q*Math.sin(this.lapAngle),Z(t)),Y(v,this.contactY-5,Z(t))+vt+3.3*n,Y(_*Math.cos(this.carrySide),St*J*Math.cos(this.lapAngle),Z(t)));let r=Y(this.carrySide,this.side,X(t,0,.48))-Math.PI/2,a=Math.atan2(J*Math.sin(this.lapAngle),q*Math.cos(this.lapAngle)),s=Math.sign(this.side-this.carrySide)*(Math.PI*(1-X(t,0,.42))+.23*n);i.rotation.set(s,r+Ct(a-r)*X(t,.48,1),Y(Math.PI-g,-.53,X(t,0,.8)),`YZX`)}else{let e=X(s,.64,1);o.x*=Y(St,1,e),o.z*=Y(St,1,e),o.y=Y(o.y,this.contactY+vt-5,(1-s)**1.65),i.rotation.z=Y(-.53,i.rotation.z,X(s,0,.9)),i.rotation.x*=X(s,0,.16)}}frame(e,t,n){let r=X(e,0,Y(.45,this.spiralStart,X(t.position.distanceTo(n),5,60)))*(1-X(e,this.land,this.end)),i=X(e,this.touch-.8,this.apex+.42),a=i*(1-X(e,this.apex+1.35,this.end-.6)),o=X(e,this.touch-2.6,this.launch-.35)*(1-X(e,this.launch+.15,this.apex)),s=54+25*X(e,this.apex-.55,this.lap),c=Y(Math.max(62+14*i,s/t.aspect),Math.max(36,28/t.aspect),o);this.camera.copy(t);let l=this.camera.position.sub(n),u=this.view.setFromVector3(l);u.radius=Y(u.radius,c,r),u.phi=Y(u.phi,1.47,r),l.setFromSpherical(u);let d=X(e,this.launch,this.apex),f=Y(13.25+26.6*a,24.6+vt*d,o);return this.focus.set(0,f,0).lerp(n,1-r),l.add(this.focus),this.camera.lookAt(this.focus),this.camera}};function Nt(e,t){let n=V+2,r=new w(-n,n,n,-n,0,30);r.position.y=28,r.rotation.x=-Math.PI/2;let i=new ne;i.background=new I(0);let a=new N({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof F)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:r}=e.material;t.material=r?new N({map:n,alphaTest:r,side:2}):a,i.add(t)});let o=new d(512,512),s=new Uint8Array(1048576),c=e.getRenderTarget();return e.setRenderTarget(o),e.render(i,r),e.readRenderTargetPixels(o,0,0,512,512,s),e.setRenderTarget(c),o.dispose(),i.children.forEach(e=>{e instanceof _&&e.dispose(),e instanceof F&&e.material!==a&&e.material.dispose()}),a.dispose(),(e,t)=>{let i=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(i<0||i>=512||a<0||a>=512)return-1/0;let o=s[4*(a*512+i)];return o?r.position.y-r.far*(1-o/255):-1/0}}var Pt=112,Ft=`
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
      const float span = ${Pt}.;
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
`,It=`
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
`;function Lt(e,t){let n=Nt(e,t),i=R(2412),a=2100,s=3600,c=new x,l=new r(s*3,3).setUsage(o),u=new r(s,1).setUsage(o),d=new r(s*2,2);c.setAttribute(`position`,l),c.setAttribute(`settled`,u),c.setAttribute(`traits`,d);let f={seconds:{value:0},height:{value:1},islandSize:{value:V}},p=new A(c,new k({uniforms:f,vertexShader:Ft,fragmentShader:It,transparent:!0,depthWrite:!1}));p.frustumCulled=!1;let m=Array.from({length:a},(e,t)=>{let n=i()<.065?.43+i()*.46:.09+.24*i()**1.75,r=i()*2*Math.PI;return d.setXY(t,n,r),{radius:t<280?V+3:78,speed:(.66+.74*i())*(1-.32*n),phase:r,sway:.38+.46*i()}});function h(e,t){let r=m[e].radius*Math.sqrt(i()),a=i()*2*Math.PI,o=Math.cos(a)*r,s=Math.sin(a)*r,c=Math.max(-53,n(o,s)+.08);l.setXYZ(e,o,t?c+i()*(60-c):60,s),u.setX(e,0)}for(let e=0;e<a;e++)h(e,!0);for(let e=a;e<s;e++)l.setXYZ(e,Pt*i(),Pt*i(),Pt*i()),u.setX(e,-1),d.setXY(e,.1+.32*i()**2,i()*Math.PI*2);function g(e,t){if(f.height.value=t,e<=0)return;f.seconds.value+=e;let r=f.seconds.value,i=.2*Math.sin(r*.24);for(let t=0;t<a;t++){let{speed:a,phase:o,sway:s}=m[t],c=u.getX(t);if(c>0){let n=c+e/(2.6+s);n>=1?h(t,!1):u.setX(t,n);continue}let d=Math.sin(r*s*.81+o*3),f=l.getX(t)+e*(i+.36*Math.cos(r*s+o)),p=l.getZ(t)+e*.29*d,g=l.getY(t),_=g-e*a*(1+.13*d),v=n(f,p)+.045;_<-53?h(t,!1):_<=v&&g>=-2?(l.setXYZ(t,f,Math.min(g,v),p),u.setX(t,.001)):l.setXYZ(t,f,_,p)}l.addUpdateRange(0,a*3),u.addUpdateRange(0,a),l.needsUpdate=u.needsUpdate=!0}return{points:p,update:g}}function Rt(){let e=new r(1440,3),t=new r(1440,3),n=new r(1440,3),i=new x;i.setAttribute(`position`,e),i.setAttribute(`velocity`,t),i.setAttribute(`life`,n);let a={seconds:{value:0},height:{value:1}},o=new A(i,new k({uniforms:a,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));o.frustumCulled=!1,o.visible=!1;let s=R(2212),c=new p,l=new p,u=new p,d=new p,f=new p,m=0,h=-1;function g(r,i,a,o,c,l){for(let u=0;u<o;u++){f.lerpVectors(i,a,s()),e.setXYZ(m,f.x,f.y,f.z);let o=s()*Math.PI*2,u=s()*2-1,d=c*(.2+.8*s()),p=Math.sqrt(1-u*u)*d;t.setXYZ(m,p*Math.cos(o),d*u,p*Math.sin(o)),n.setXYZ(m,r,.38+1.34*s()**3,l?1:s()*.32),m=(m+1)%480}}function _(r,i,s,f,p){if(o.visible=!!r,!r){h=-1;return}f.getWorldPosition(l);let{whale:m,spine:_}=s;c.set(-3.4,0,0).applyMatrix4(_[_.length-1]).applyQuaternion(m.quaternion).add(m.position),h<0&&(n.array.fill(-10),u.copy(c),d.copy(l),h=0);let{touch:v,launch:y,land:b,end:x}=r,S=i>=r.spiralStart&&i<v?22:88,C=Math.floor(i*S)-Math.floor(h*S);i<x-1.3&&g(i,u,c,C,.48,i>v&&i<r.lap),i>y&&i<b&&g(i,d,l,C,.85,!0);for(let e of[v,b])h<e&&i>=e&&g(i,l,l,92,e===v?4.6:2.75,!0);u.copy(c),d.copy(l),h=i,a.seconds.value=i,a.height.value=p,e.needsUpdate=t.needsUpdate=n.needsUpdate=!0}return{sparks:o,update:_}}var zt=Math.PI*2,Bt=0xfff8e8,Vt=3157290,Ht=3748655;function Ut(e=!1){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.translate(512,0),n.scale(640,640);let r=(e,t)=>{n.fillStyle=t,n.fill(new Path2D(e))};function i(e,t,r,i,a,o=0){n.beginPath(),n.ellipse(e,t,r,i,o,0,zt),n.fillStyle=a,n.fill()}for(let t of[-1,1]){if(n.save(),n.scale(t,1),n.shadowColor=`#403630a6`,n.shadowBlur=13,e)i(.25,.606,.142,.151,`#302724`),n.shadowBlur=0,i(.25,.611,.132,.139,`#fffcf4`),i(.233,.62,.065,.081,`#231c19`),i(.211,.58,.017,.021,`#fff`),r(`M.074 .426 Q.17 .25 .374 .421 Q.194 .356 .102 .458 Z`,`#2e221e`);else{let e=new Path2D(`M.131 .578 Q.254 .554 .374 .58 C.379 .731 .14 .73 .131 .578`);n.fillStyle=`#e9e5d9`,n.fill(e),n.shadowBlur=0,n.save(),n.clip(e),i(.249,.604,.081,.096,`#332e2a`),i(.249,.607,.078,.09,`#60594f`),i(.249,.582,.072,.086,`#110f0e`),n.restore(),n.shadowBlur=11,r(`M.08 .601 L.099 .541 Q.363 .523 .395 .567 Q.406 .591 .379 .616 Q.359 .577 .08 .601`,`#171410`),r(`M.073 .599 L.079 .521 Q.209 .471 .323 .453 Q.314 .482 .146 .568 Z`,`#211e1b`)}n.shadowBlur=5,i(.17,.981,.041,.014,`#39221c`,-.31),i(.172,.984,.033,.01,`#1a1010`,-.31),n.restore()}return e?(n.shadowColor=`#723d2b91`,n.shadowBlur=12,i(0,1.24,.162,.151,`#502220`),i(0,1.244,.153,.14,`#230e12`),i(0,1.321,.102,.049,`#db7367`),new P(t)):(n.shadowColor=`#483e39a0`,n.shadowBlur=10,r(`M-.025 .528 Q-.042 .377 .031 .37 Q.009 .418 .016 .526 Z`,`#403833`),n.shadowColor=`#723d2b8a`,n.shadowBlur=12,r(`M-.15 1.235 Q-.043 1.178 .147 1.247 C.19 1.272 -.163 1.265 -.15 1.235`,`#48291e`),i(-.03,1.232,.109,.017,`#210f0f`),i(-.007,1.322,.057,.012,`#987260bb`,.08),new P(t))}var Wt=`
  attribute vec4 pigment;
  attribute vec3 rest;
  uniform float upright;
  attribute float region;
  varying vec3 coat, point, n, viewNormal;
  varying float part;
  void main() {
    part = region;
    point = rest;
    coat = pigment.rgb * mix(pigment.a, 1., upright * .83);
    n = normal;
    viewNormal = normalMatrix * normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,Gt=`
  uniform sampler2D face;
  uniform sampler2D gasp;
  uniform float surprise;
  uniform float upright;
  varying vec3 coat, point, n, viewNormal;
  varying float part;
  void main() {
    vec3 N = normalize(n);
    vec3 c = coat;
    float x = abs(point.x), y = point.y, z = point.z;
    float edge = .023 * sin(18. * x + y * 11.) + .019 * cos(21. * y + 4. * z)
      + .01 * sin(42. * z + 8. * y);
    vec3 ink = vec3(.174, .16, .15);
    if (part > 1.5) {
      float spot = length((point.yz - vec2(.294, .51)) * vec2(1., .85));
      c = mix(c, ink, 1. - smoothstep(.039, .052, spot + .32 * edge));
    } else if (part > .5) {
      // The dark cap parts in a white blaze above the eyes.
      float blaze = .99 * (y - 2.145) + .86 * x - .355 * z + .106 * point.x + edge;
      float saddle = -.87 * z + .142 * y + edge;
      float hip = length((point.yz - vec2(.092, .12)) * vec2(1.7, 1.));
      float pattern = mix(saddle - .044, blaze - .11, smoothstep(.85, 1.5, y));
      c = mix(c, ink, max(smoothstep(0., .017, pattern), 1. - smoothstep(.127, .14, hip + .37 * edge)));
      float muzzle = smoothstep(.78, 1.31, z) * (1. - smoothstep(1.53, 1.95, y));
      c = mix(c, vec3(1., .9, .82), muzzle * smoothstep(1.02, 1.26, y));
      if (z > .39 && y > 1.) {
        vec2 uv = (point.xy - vec2(-.8, 1.)) / 1.6;
        vec4 features = mix(texture2D(face, uv), texture2D(gasp, uv), surprise);
        c = mix(c, features.rgb, features.a);
      }
    }
    vec3 key = normalize(vec3(-.55, .83, .74));
    float diffuse = clamp(.52 + dot(N, key) * .48, 0., 1.);
    vec3 shade = mix(vec3(.565,.61,.70), vec3(1.04,1.,.96), diffuse);
    float rim = pow(1. - clamp(normalize(viewNormal).z, 0., 1.), 3.);
    float gleam = pow(max(0., dot(N, normalize(vec3(-.36, .42, 1.)))), 18.);
    vec3 light = c * shade + vec3(.088,.14,.2) * rim + .038 * gleam;
    light += vec3(.16,.107,.052) * pow(max(0., dot(N, normalize(vec3(.84,.52,-.34)))), 4.);
    light *= 1. - .27 * (1. - smoothstep(0., .39, y)) * (1. - upright);
    gl_FragColor = vec4(light, 1.);
  }
`;function Kt(){let e=[],t=[],n=[],i=[],a=new I,c=new I(0xffdcaf);function l(r,o,s,c){let l=e.length/3;for(let u=0;u<r;u++){let d=c(zt*u/r);if(e.push(d.x,d.y,d.z),t.push(a.r,a.g,a.b,1),i.push(s),o)continue;let f=l+u,p=l+(u+1)%r;n.push(f-r,p-r,f,f,p-r,p)}}function u(e){let t=new C(e.map(([e,t,n])=>new p(t,e,n)),!1,`catmullrom`),n=new C(e.map(([,,,e,t=0])=>new p(t,0,e)),!1,`catmullrom`),r=(e.length-1)*7;for(let e=0;e<=r;e++){let{x:i,y:o,z:s}=t.getPoint(e/r),{x:c,z:u}=n.getPoint(e/r);l(128,!e,1,e=>{let t=i*Math.sin(e),n=Math.cos(e),r=new p(t,o,s+(u-s)*(.5+.5*n)+c*Math.max(n,0)**2);if(a.setHex(Bt).convertLinearToSRGB(),o>1&&n>0){let e=(e,n,r,i)=>Math.exp(-(((Math.abs(t)-e)/r)**2+((o-n)/i)**2)),n=e(.25,1.99,.15,.087),i=e(.199,2.065+Math.abs(t)*.26,.169,.053),s=e(.17,1.619,.048,.026);r.z+=.021*i-.022*n-.026*s-.014*e(0,1.36,.15,.04),r.z+=.138*Math.exp(-((t/.475)**4+((o-1.49)/.24)**2)),a.multiplyScalar(1-.35*n-.3*s)}return r})}}u([[-.008,.002,.02,.03],[-.003,.4,-.358,.42],[.082,.553,-.52,.585],[.32,.67,-.64,.72],[.65,.694,-.72,.82],[.82,.685,-.762,.868],[.909,.691,-.774,.89,.019],[.964,.699,-.776,.908,.034],[1.01,.71,-.777,.93,.109],[1.079,.727,-.775,.957,.182],[1.17,.745,-.758,.995,.231],[1.28,.759,-.738,1.042,.246],[1.44,.762,-.692,1.096,.205],[1.605,.749,-.64,1.123,.132],[1.79,.693,-.59,1.1,.024],[1.99,.648,-.49,1.028],[2.16,.601,-.424,.952],[2.32,.525,-.32,.847],[2.47,.375,-.16,.672],[2.565,.2,.006,.47],[2.6,.002,.235,.24]]);function d(t,n,r=!1,i=0,o=0){let s=new C(t.map(([e,t,n])=>new p(e,t,n)),!1,`catmullrom`),c=s.points.map(e=>e.clone()),u=new C(t.map(([,,,e])=>new p(0,e,0)),!1,`catmullrom`),d=new p,f=new p,m=new p,h=new p,g=t.length*4,_=r?30:20,y=e.length/3,b=[];function x(e){e||f.set(0,0,1),s.getPoint(e/g,h),s.getTangent(e/g,m),Math.abs(f.dot(m))>.9999&&f.set(0,1,0),d.crossVectors(f,m).normalize(),f.crossVectors(m,d).normalize()}for(let e=0;e<=g;e++){x(e);let t=Math.max(1e-4,u.getPoint(e/g).y);l(_,!e,i,e=>{let i=r?Math.exp(-40*Math.sin(e-o)**2)*.22:0;a.setHex(n).convertLinearToSRGB().multiplyScalar(1-i*2);let s=-Math.sin(e)*t,c=Math.cos(e)*t*(1-i);return b.push(s,c),h.clone().addScaledVector(d,s).addScaledVector(f,c)})}let S=new p;return(e,t,n=1)=>{s.points.forEach((n,r)=>n.lerpVectors(c[r],t[r],e));let r=0,i=y;for(let e=0;e<=g;e++){x(e);for(let e=0;e<_;e++)S.copy(h).addScaledVector(d,n*b[r++]).addScaledVector(f,n*b[r++]),v.setXYZ(i++,S.x,S.y,S.z)}}}for(let e of[-1,1])for(let t=0;t<=42;t++){let n=t/42,r=Math.sin(Math.PI*n)**.68;l(48,!t,0,t=>{let i=Math.cos(t),o=-e*Math.sin(t)*r,s=Math.max(0,i)**3*r,l=Math.min(1,Math.max(0,(i*r-.564-.15*o)*9));return a.setHex(Vt).lerp(c,l).convertLinearToSRGB(),a.multiplyScalar(1-.31*s),new p(e*(.465+n*.46-.069*o*e),2.16+.211*n+.135*o+.061*r,.179-.07*n+.104*i*r-.119*s)})}let f=D(),m=[-1,1].map(e=>{let t=d([[.33*e,.187,.07,.01],[.337*e,.248,.29,.25],[.304*e,.399,.585,.269],[.221*e,.631,.83,.213],[.18*e,.724,.969,.02]],Bt,!1,2),n=d([[.147*e,.078,1.12,.02],[.15*e,.144,1.116,.125],[.166*e,.355,1.071,.14],[.196*e,.66,1.01,.182],[.202*e,.758,.998,.172],[.205*e,.837,.994,.103],[.205*e,.862,.993,.001]],Bt),r=d([[.148*e,.002,1.15,.01],[.148*e,.014,1.15,.12],[.148*e,.06,1.143,.128],[.15*e,.135,1.12,.119],[.152*e,.162,1.115,.025]],Ht,!0),i=.708-.05*e,a=d([[.431*e,1.23,-.086,.04],[.558*e,1.138,.179,.223],[.6*e,.925,.524,.208],[.562*e,.755,.789,.181],[.455*e,.704,1.042,.165],[.3*e,i,1.154,.155],[.166*e,i,1.192,.132],[.114*e,i,1.206,.024]],Bt),o=1.236-.049*e,s=d([[.222*e,i,1.17,.035],[.154*e,i,o-.021,.127],[.09*e,i,o,.135],[.022*e,i,o+.017,.106],[-.016*e,i,o+.02,.002]],Ht,!0,0,e<0?.94:.18),c=new p(.315*e,.26,0),l=new p(.56*e,1.135,.11),u=(e,t,n)=>e.clone().lerp(t,n);return(i,o,d,f,m,h)=>{let g=Math.min(1,i*13);o.lerp(new p(.21*e,.71,.97),1-i),t(g,[c,u(c,o,.25),u(c,o,.59),u(c,o,.88),u(c,o,1.19)],1-.17*i),n(g,[u(d,f,.48),d,u(d,o,.38),u(d,o,.8),o,u(d,o,1.15),u(d,o,1.21)]),r(g,[f,u(f,d,.09),u(f,d,.42),d,u(f,d,1.16)]);let _=e=>u(m,h,e),v=u(m,u(l,h,.5),.17);a(i,[new p(.42*e,1.2,0),l,u(l,m,.64),v,_(.37),_(.77),h,_(1.1)]),s(i,[_(.89),h,_(1.17),_(1.31),_(1.38)])}}),h=d([[.521,.226,.037,.021],[.642,.12,.132,.029],[.682,.038,.255,.03],[.627,.025,.392,.024],[.578,.04,.588,.016]],Bt),g=d([[.618,.047,.462,.005],[.594,.056,.57,.056],[.549,.067,.661,.073],[.484,.071,.745,.007]],Vt),_=D(),v=_.getAttribute(`position`);v.setUsage(o);let y=_.getAttribute(`normal`);y.setUsage(o);let b=y.clone(),S=new k({uniforms:{face:{value:Ut()},gasp:{value:Ut(!0)},surprise:{value:0},upright:{value:0}},vertexShader:Wt,fragmentShader:Gt}),w=new s,T=new F(_,S);T.frustumCulled=!1,w.add(new F(f,S),T);function E(e,t,n){S.uniforms.upright.value=e,S.uniforms.surprise.value=t,e===0?(v.copyArray(_.getAttribute(`rest`).array),y.copyArray(b.array),y.needsUpdate=!0):(h(e,[new p(.37,.26,-.36),new p(.42,.24,-.63),new p(.38,.2,-.81),new p(.27+n*.5,.15,-.98),new p(.16+n,.09,-1.15)]),g(e,[new p(.23+n*.7,.13,-1.05),new p(.16+n,.09,-1.15),new p(.11+n,.05,-1.22),new p(.04+n,0,-1.32)]),_.computeVertexNormals()),v.needsUpdate=!0}return{body:w,sides:m,pose:E};function D(){let a=new x;a.setAttribute(`position`,new r(e,3)),a.setAttribute(`rest`,new r(e,3)),a.setAttribute(`pigment`,new r(t,4)),a.setAttribute(`region`,new r(i,1)),a.setIndex(n),a.computeVertexNormals();let o=a.getAttribute(`normal`),s=a.getAttribute(`pigment`),c=new p,l=new p,u=[[0,1.78,.225,.65],[0,1.493,.844,.473],[0,.637,0,.65],[.562,.755,.789,.181],[.355,.702,1.14,.15],[.109,.708,1.23,.123],[.2,.695,1.01,.172],[.185,.492,1.049,.15],[.304,.399,.585,.25]];for(let t=0;t<s.count;t++){let n=e[t*3],r=e[t*3+1],i=e[t*3+2];if(c.fromBufferAttribute(o,t),Math.abs(n)>.4&&r>.74&&r<1.44&&i>-.21&&i<.86){l.set(n,-.1,.67*(i-.12)).normalize();let e=Math.min(1,(r-.74)/.29,(1.44-r)/.16,(i+.21)/.3,(.86-i)/.36,(Math.abs(n)-.4)/.12);c.lerp(l,e*e*(3-2*e)).normalize(),o.setXYZ(t,c.x,c.y,c.z)}let a=1;for(let[e,t,o,s]of u){let l=(n<0?-e:e)-n,u=t-r,d=o-i,f=Math.max(s*s,l*l+u*u+d*d),p=Math.max(0,c.x*l+c.y*u+c.z*d+.15*s);a*=1-.5*p*s*s/(f*Math.sqrt(f))}s.setW(t,a)}return e.length=n.length=t.length=i.length=0,a}}function qt(){let e=new F(new j(3.2,3.2),new k({transparent:!0,depthWrite:!1,uniforms:{upright:{value:0},strength:{value:1},feet:{value:[new p(-.148,0,1.15),new p(.148,0,1.15)]}},vertexShader:`
      varying vec2 ground;
      void main() {
        ground = vec2(position.x, .35 - position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying vec2 ground;
      uniform float upright, strength;
      uniform vec3 feet[2];
      float contact(vec3 foot) {
        float d = length(ground - foot.xz);
        return (1. - smoothstep(.084, .254 + foot.y * .4, d)) * (1. - smoothstep(0., .41, foot.y));
      }
      void main() {
        float body = length((ground - vec2(0., .19)) / vec2(.79, .94));
        float shade = .84 * (1. - smoothstep(.29, 1.38, body));
        shade += .68 * (1. - smoothstep(.04, .164, length(ground - vec2(.56, .63))));
        float running = .53 * (1. - smoothstep(.05, 1.12, length(ground * vec2(1.2,.98))));
        float shadow = mix(shade, running, upright) + .68 * (contact(feet[0]) + contact(feet[1]));
        gl_FragColor = vec4(.045,.064,.13, strength * min(.94, shadow));
      }
    `}));return e.rotation.x=-Math.PI/2,e.position.set(0,.016,.35),e}function Jt(){let e=new s,t=qt(),n=Kt();e.name=`Boà`,e.add(n.body,t);let r=-.255;return e.position.set(1.704*Math.sin(r),0,1.704*Math.cos(r)),e.rotation.y=r,{root:e,shadow:t,...n}}function Yt(e){let t=new s,n=new _(new b(1,16,12),new S({shininess:55,specular:0xffe9b8}),e.length),r=new _(new L(.2,.25,.24,8),new M({color:0xe6b253}),e.length),i=new ae;return e.forEach(({position:e,radius:t,color:a},o)=>{i.position.copy(e),i.scale.setScalar(t),i.updateMatrix(),n.setMatrixAt(o,i.matrix),n.setColorAt(o,new I(a)),i.position.y+=t,i.updateMatrix(),r.setMatrixAt(o,i.matrix)}),t.add(n,r),t}function Xt(e){let t=new s,n=[],i=[];t.position.y=22.15;let a=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],o=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new p(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let r=o[e],s=o[(e+1)%10];n.push(0,0,t*.36,r.x,r.y,0,s.x,s.y,0);let c=new I(a[e*3%5]);i.push(1,.98,.77,c.r,c.g,c.b,c.r,c.g,c.b)}e.add(new p(0,0,t*.4),8.2,!0)}for(let t=0;t<o.length;t+=2)e.add(o[t],1.32);let c=new x;c.setAttribute(`position`,new r(n,3)),c.setAttribute(`color`,new r(i,3));let l=new F(c,new M({side:2,vertexColors:!0}));return t.add(l,e.create()),t}var Zt=Math.PI*2;function Qt(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var $t=class{positions=[];settings=[];random=R(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}garland(e){let t=new s,n=Qt(e),i=[],a=[],o=[],l=[0];for(let e=1;e<n.length;e++)l.push(l[e-1]+n[e].distanceTo(n[e-1]));let u=l[l.length-1],d=Math.round(u/.32)*4,f=1,p=0,m=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=d;e++){let t=e/d*u;for(;l[f]<t;)f++;let r=l[f]-l[f-1],s=n[f-1].clone().lerp(n[f],(t-l[f-1])/r),c=Math.atan2(s.x,s.z);p+=Math.atan2(Math.sin(c-m),Math.cos(c-m))/Zt,m=c,a.push(s.x,s.y,s.z);let h=e%4==0;h&&i.push(s),o.push(p,+!!h)}let g=new _(new h(.057),new S({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),i.length),y=new T;i.forEach((e,t)=>g.setMatrixAt(t,y.makeTranslation(e)));let b=new v(new x().setFromPoints(n),new c({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),C=new x;C.setAttribute(`position`,new r(a,3)),C.setAttribute(`settings`,new r(o,2));let w=new k({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `});return t.add(b,g,new A(C,w)),t}create(){let e=new x;e.setAttribute(`position`,new r(this.positions,3)),e.setAttribute(`settings`,new r(this.settings,3));let t=new k({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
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
      `});return new A(e,t)}};function en(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=R(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new P(e);return s.colorSpace=D,s.anisotropy=4,s}var tn=Math.PI*2,nn=new p(0,1,0);function rn(){return new k({vertexShader:`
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
    `})}function an(e){let t=R(9487),n=new s,i=[],a=[],o=[];function c(e,t,n,r){let s=i.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=r(u,tn*l/t);if(i.push(d.x,d.y,d.z),a.push(l/t,u*n),c===e||l===t)continue;let f=s+c*(t+1)+l,p=f+t+1;o.push(f,p,f+1,f+1,p,p+1)}}c(76,72,e,(t,n)=>{let r=t**1.8*e-.07,i=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),a=(.92-.86*t**1.8+i)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new p(a*Math.cos(n),r,a*Math.sin(n))});let l=document.createElement(`canvas`);l.width=l.height=512;let u=l.getContext(`2d`);u.translate(256,256),u.scale(32,32);let d=u.createRadialGradient(0,0,.6,0,0,2.6);d.addColorStop(0,`#101526cd`),d.addColorStop(1,`#10152600`),u.fillStyle=d,u.fillRect(-3,-3,6,6),u.lineCap=`round`,u.filter=`blur(5px)`,u.strokeStyle=`#18233466`;function f(e,t){let n=new C(e),r=new p;c(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),nn).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let i=n.getPoints(20);i.slice(1).forEach((e,n)=>{u.beginPath(),u.moveTo(i[n].x,i[n].z),u.lineTo(e.x,e.z),u.lineWidth=t*2.45*(1-n/20),u.stroke()})}for(let e=0;e<9;e++){let n=tn*(e+t()*.42)/9,r=4.32+t()*2.35,i=(t()-.5)*.66,a=e===2?-.2:e===3?.235:0,o=(e,t,r=0)=>{let i=n+r+a*Math.max(0,Math.min(1,3.5-e));return new p(Math.cos(i)*e,t,Math.sin(i)*e)},s=o(r*.49,.07+.16*t(),i);if(f([o(.31,1.42),o(.97,.68),o(1.79,.21,i*.38),s,o(r*.77,.045,i*.63),o(r,-.12,i+.11)],.7+.34*t()),e%3!=0){let t=i+(e%2?-.25:.25);f([s,o(r*.62,.09,t),o(r*.82,.034,t+.05),o(r*.91,-.1,t)],.31)}}let m=new x;m.setAttribute(`position`,new r(i,3)),m.setAttribute(`uv`,new r(a,2)),m.setIndex(o),m.computeVertexNormals();let h=new F(new j(16,16),new M({map:new P(l),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.012,n.add(new F(m,rn()),h),n}var on=Math.PI*2,sn=3.05,cn=class{positions=[];colors=[];uvs=[];indices=[];random=R(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new x;return e.setAttribute(`position`,new r(this.positions,3)),e.setAttribute(`uv`,new r(this.uvs,2)),e.setAttribute(`color`,new r(this.colors,3)),e.setIndex(this.indices),new F(e,new M({map:en(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function ln(e,t){let n=[new p(-.18,21.1,0)];for(let r=1;r<=62;r++){let i=Math.sqrt(1+3*r/62)-1,a=on*(7.5*i-.25),o=.83*i+.17*i*i,s=.22+7.23*o**.89,c=new p(s*Math.sin(a),21.1-19.23*o,s*Math.cos(a)),l=t.reduce((e,t)=>t.distanceToSquared(c)<e.distanceToSquared(c)?t:e);c.lerp(l,.12);let u=c.clone().sub(l);e.add(l,Math.atan2(u.z,u.x),Math.hypot(u.x,u.z)+.11,u.y+.09,-.28,.23,r%3,.94),n.push(c)}return n}function un(){let e=new s,t=R(251225),n=R(771),r=new cn,i=new $t,a=[],o=[],c=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],l=new s;l.position.y=sn;let u=Jt();e.add(an(24.05),u.root,l);function d(e,s,l){let u=.58+.09*l,d=.14+l*(.13+.09*t()),f=(t()-.5)*.24,m=t()*2.65;function h(t){let n=e+f*(1-t);return new p(Math.cos(n)*l*t,s+d*(1-t)-.33*u*Math.sin(t*Math.PI),Math.sin(n)*l*t)}let g=Math.ceil(3+l*.74);for(let n=0;n<g;n++){let a=.09+.78*n/g,o=h(a),s=(.25+.75*a)*(.68+t()*.55);for(let n of[-1,1]){let c=e+n*(.54+t()*.75-.26*a),d=Math.min(u*(1.35+t()*.85),(1.17-a)*l+.28),f=Math.min(3,Math.floor(m+t()*1.35)),h=d*(t()*.42-.46);if(r.add(o,c,d,h,.23,t()-.5,f,s),t()<.24&&a>.23){let e=o.clone().add(new p(Math.cos(c)*d*.83,h*.8+.06,Math.sin(c)*d*.83));i.add(e,.82+t()*.78)}}n%2==0&&r.add(o,e,u*1.42,u*.25,-.45,t()*.6-.3,Math.floor(m),s)}let _=h(1);a.push(h(.86));let v=h(Math.max(.03,1-1.46*u/l));r.add(v,e,v.distanceTo(_)+.25,_.y-v.y+.23,-.48,t()*.42-.21,Math.ceil(m),.93);for(let t of[-1,1]){let i=h(.88+n()*.08),a=u*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(i.add(_.clone().setY(_.y+.18),1.26+t()*.84),t()<.54&&l>1.05){let e=(.14+t()*.13)*Math.min(1,l/2.5+.3),n=h(.87+.12*t());n.y-=e*1.15,o.push({position:n,radius:e,color:c[Math.floor(t()*c.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)d(o+on*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new p(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let f=ln(r,a),m=new $t,h=Xt(m);return l.add(r.mesh(),Yt(o),h,i.create(),i.garland(f)),{tree:e,lights:i,star:h,starLights:m,boa:u}}var dn=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,Q=document.querySelector(`#world`),fn=document.querySelector(`#stage`),pn=document.querySelector(`#hint`),mn=document.querySelector(`#focus`),hn=document.querySelector(`#reset`),gn=document.querySelector(`#fullscreen`),_n=document.querySelector(`.controls`),$=matchMedia(`(prefers-reduced-motion: reduce)`);function vn(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function yn(n){let r=new t({canvas:Q,context:n,antialias:!0});r.setClearColor(398127);let i=new ne,a=!0,o=new ce().load(dn,()=>{i.background=o,s(),a=!0});o.colorSpace=D;function s(){if(!o.image)return;let e=innerWidth/innerHeight/(o.image.width/o.image.height);o.repeat.set(Math.min(e,1),Math.min(1/e,1)),o.offset.set((1-o.repeat.x)/2,(1-o.repeat.y)/2)}let c=new ee(32,1,.2,600),{tree:l,lights:d,star:h,starLights:_,boa:v}=un(),y=ke(v),b=new g(0xc3edff,2.85);b.position.set(-10,13,6);let x=new g(0xffca77,2.25);x.position.set(6,5,8),i.add(_e(),l,b,x,new u(0xebf6ff,4482958,1.4)),h.visible=!1;let S=Lt(r,i);h.visible=!0;let C=ft(),w=Rt(),T=Ze(),E=We();i.add(S.points,C.whale,C.bubbles,w.sparks,T.bursts);let O=new e(c,fn);O.zoomToCursor=!0,O.screenSpacePanning=!0;let k=1.35*V;O.cursor.set(0,3.6,0),O.maxTargetRadius=k,O.enableDamping=!$.matches,O.dampingFactor=.085,O.minPolarAngle=.05,O.maxPolarAngle=Math.PI-.05,O.zoomSpeed=1.04,O.rotateSpeed=.65;let A=Math.PI/2-.14,te=new p,j=new oe,M=0,re=0,N=!1,P=!1,I=new oe,ae=new p,L=new p,se=new p(0,4.95,0),le=new p(0,11.5+sn/2,0);function R(e){c.position.setFromSpherical(e).add(O.target),O.update()}function z(){s(),a=!0;let e=M,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),c.aspect=t,c.updateProjectionMatrix(),M=Math.max(88,4*V/t),re=Math.max(53,32/t),O.minDistance=2.5,O.maxDistance=2*M,e===0?(O.target.copy(se),R(new oe(M,A,0))):(P=!1,j.setFromVector3(te.subVectors(c.position,O.target)),j.radius*=M/e,R(j))}z(),window.addEventListener(`resize`,z);function B(){P=!1;let e=c.position.clone(),t=O.target.clone();O.enableDamping=!1,O.update(),O.target.copy(t),c.position.copy(e),O.update(),O.enableDamping=!$.matches}function ue(e){if(!O.enabled)return;pn.style.opacity=`0`,B();let t=e?O.getAzimuthalAngle():0;L.copy(e?le:se),I.set(e?re:M,e?1.49:A,t),ae.setFromSpherical(I),P=!0}O.addEventListener(`start`,()=>{P=!1,pn.style.opacity=`0`});let de=new ie,fe=[];i.traverse(e=>{e instanceof F&&e!==C.bubbles&&fe.push(e)}),i.add(E.group),fn.addEventListener(`dblclick`,e=>{if(!O.enabled||e.button!==0)return;B();let t=new f(2*e.clientX/Q.clientWidth-1,1-2*e.clientY/Q.clientHeight);de.setFromCamera(t,c);let n=de.intersectObjects(fe,!1)[0];if(n)L.copy(n.point);else{let e=L.copy(O.target).project(c).z;L.set(t.x,t.y,e).unproject(c)}L.sub(O.cursor).clampLength(0,k).add(O.cursor),I.setFromVector3(te.subVectors(c.position,O.target)),n&&(I.radius=m.clamp(n.distance,O.minDistance,O.maxDistance)),ae.setFromSpherical(I),P=!0}),fn.addEventListener(`contextmenu`,e=>e.preventDefault()),fn.addEventListener(`wheel`,e=>{O.enabled||e.preventDefault()},{passive:!1}),mn.addEventListener(`click`,()=>ue(!N)),hn.addEventListener(`click`,()=>ue(!1)),document.fullscreenEnabled&&(gn.hidden=!1,gn.addEventListener(`click`,async()=>{if(O.enabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{gn.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{vn(gn,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),Q.addEventListener(`keydown`,e=>{if(O.enabled){if(e.key===`Home`)return ue(!1);switch(j.setFromVector3(te.subVectors(c.position,O.target)),e.key){case`ArrowLeft`:j.theta-=.1;break;case`ArrowRight`:j.theta+=.1;break;case`ArrowUp`:j.phi-=.08;break;case`ArrowDown`:j.phi+=.08;break;case`+`:case`=`:j.radius*=.9;break;case`-`:j.radius/=.9;break;default:return}e.preventDefault(),P=!1,pn.style.opacity=`0`,R(j)}});let pe=0,me=0,he=0,H=0,U;function ge(e){O.enabled=!e,_n.hidden=e,pn.hidden=e,Q.classList.toggle(`playing`,e);for(let t of[mn,hn,gn])t.disabled=e}let ve=Qe(fn,c,C,v,e=>{U||(B(),U=e===`boa`?y:new Mt(C,h,O.getAzimuthalAngle(),me),U===y&&(C.whale.visible=C.bubbles.visible=!1),ge(!0),H=0,a=!0,ve(!0))});O.addEventListener(`change`,()=>{a=!0}),$.addEventListener(`change`,()=>{O.enableDamping=!$.matches,a=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-pe,U&&H>0?200:80);if(!P&&!a&&(U?t<15:$.matches||t<32))return;if(pe=e,a=!1,P){j.setFromVector3(te.subVectors(c.position,O.target));let e=$.matches?1:1-Math.exp(-t/175),n=I.theta-j.theta;j.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,j.phi=m.lerp(j.phi,I.phi,e),j.radius=m.lerp(j.radius,I.radius,e),O.target.lerp(L,e),te.setFromSpherical(j).distanceTo(ae)<.03&&O.target.distanceTo(L)<.01&&(P=!1,j.copy(I),O.target.copy(L)),R(j)}else O.enabled&&O.update();let n=O.getDistance()<(M+re)/2;N!==n&&(N=n,vn(mn,N?`Thu nhỏ`:`Ngắm cây thông`),mn.setAttribute(`aria-pressed`,String(N)));let o=$.matches?0:e*.001;d.update(o,Q.height),_.update(o,Q.height),S.update($.matches?0:t*.001,Q.height),U&&(H+=t*.001),U!==y&&(!$.matches||U)&&(me+=t*.001);let s=U instanceof Mt?U:void 0;s?(s.pose(H,me,C,h),H>=s.end&&(he=s.phase,U=s=void 0)):U||C.update(me,he),w.update(s,H,C,h,Q.height),T.update(s,H,Q.height),E.update(s,H,Q.height,c.aspect);let l=U?U.frame(H,c,O.target):c;U===y&&l===c&&(C.whale.visible=C.bubbles.visible=!0,H>=y.end&&(U=void 0)),!U&&!O.enabled&&ge(!1),r.render(i,l),ve(!!U)})}var bn=Q.getContext(`webgl2`,{antialias:!0});bn?yn(bn):(pn.hidden=!0,_n.hidden=!0,document.querySelector(`#error`).hidden=!1);