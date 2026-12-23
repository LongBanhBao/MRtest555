import{n as e,r as t,t as n}from"./three-renderer-CFIDK4FR.js";import{A as r,B as i,D as a,E as o,F as s,Fn as c,G as l,K as u,L as d,Pn as f,Q as p,R as m,Rn as h,Sn as g,T as _,V as v,W as y,_ as b,_n as x,a as S,at as C,c as w,dt as T,et as E,f as ee,fn as te,ft as ne,gt as D,hn as O,ht as k,i as A,in as j,mn as re,mt as M,nt as N,on as ie,rn as ae,rt as P,s as F,tt as I,u as L,ut as R,v as oe,vn as se,x as ce,yn as le,z as ue}from"./three-core-X4oXOpeC.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var{PI:z,sin:B,cos:V}=Math,{lerp:H,smoothstep:U}=p;function de(){return new O({side:2,vertexShader:`
      attribute float shade;
      varying float occlusion;
      varying vec3 N;
      varying vec2 cloth;
      void main() {
        occlusion = shade;
        cloth = uv;
        N = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying float occlusion;
      varying vec3 N;
      varying vec2 cloth;
      void main() {
        vec3 n = normalize(N) * (gl_FrontFacing ? 1. : -1.);
        float key = dot(n, normalize(vec3(-.6, .8, .7)));
        float rim = pow(1. - clamp(n.z, 0., 1.), 3.);
        vec3 c = mix(vec3(.52,.61,.74), vec3(1.05,1.04,1.01), .51 + .49 * key);
        c += vec3(.16,.2,.22) * rim;
        c += vec3(.1,.085,.057) * pow(max(0., dot(n, normalize(vec3(.93,.37,.42)))), 4.);
        float loops = sin(1160. * cloth.x) * sin(440. * cloth.y);
        gl_FragColor = vec4((c + .016 * loops) * occlusion, 1.);
      }
    `})}function fe(e){let t=new s,n=new c;function i(i,a,o){let s=new M(1,1,i,a),{position:c}=s.attributes,l=new r(new Float32Array(c.count),1);for(let e=0;e<=a;e++)for(let t=0;t<=i;t++){let r=e*(i+1)+t;l.setX(r,o(t/i,e/a)),c.setXYZ(r,n.x,n.y,n.z)}s.setAttribute(`shade`,l),s.computeVertexNormals(),t.add(new I(s,e))}i(100,36,(e,t)=>{let r=(e-.5)*2*z,i=t*z/2,a=B(4*r+2.4*i)**8,o=V(i)*(.985+.028*B(7*r)-.04*a),s=-.27+.35*Math.max(0,V(r));return n.set(.724*B(r)*o,H(s,.693,B(i)),.775*V(r)*o),.95-.12*a*V(i)});for(let e of[-1,1]){i(88,24,(t,r)=>{let i=e*(t*4.23-2.33),a=-.024+.346*B(i)*e+.12*V(i)+r*.294,o=.038*B(z*r)-.021*Math.exp(-((r-.35)**2)*200),s=.19*Math.exp(-22*r)+.23*U(r,.86,1)+.26*U(Math.abs(t-.5),.388,.5),c=Math.sqrt(Math.max(.04,1-Math.max(0,a)**2/.51))*(1.022+o+.045*e-s);return n.set(.717*B(i)*c,a,.806*V(i)*c),.78+.22*U(r,0,.18)-.093*Math.exp(-((r-.35)**2)*200)});let t=new w([[.48,.13,.62],[.63,.285,.95],[.76,.321,1],[.96,.296,.98],[1.062,.288,.98],[1.086,.258,.9],[1.02,.222,.72],[.86,.179,.47],[.78,.001,.32]].map(e=>new c(...e))),r=new c;i(54,42,(i,a)=>{t.getPoint(a,r);let o=2*z*i,s=r.y*B(o),c=r.y*V(o);return n.set(e*(r.x-.16*s-.31*c),-.086+s+.18*(r.x-.72),.104+c+.33*(r.x-.72)),r.z})}return t}function W(){let e=de(),t=fe(e),n=new M(1,1,100,32),i=n.attributes.position,a=n.attributes.normal,l=new r(new Float32Array(i.count),1);n.setAttribute(`shade`,l);for(let e of[i,a,l])e.setUsage(o);let u=new I(n,e);u.frustumCulled=!1;let d=new s;d.add(t,u);let f=[new c,new c];function p(e,r,a,o){t.visible=o<1,t.position.set(0,2.28+.82*B(z*o)-1.24*o,.25-1.34*B(z/2*o)),t.rotation.x=-z*o,t.scale.setScalar(1-o**2);let s=U(a,0,.48);for(let t=0;t<=100;t++){let n=t<50?-1:1,a=f[n<0?0:1],o=Math.abs(t-50)/38,c=Math.min(1,o),u=Math.max(0,(o-1)*38/12),d=c**2,p=c*Math.abs(a.x)+.42*u,m=H(1.28,a.y,c)-.118*B(z*c)-.38*u,h=H(-.84,a.z-.06,d)-.13*u;for(let a=0;a<=32;a++){let f=a*101+t,g=a/32,_=r*B(e-g*1.54-.44*u),v=B(13.5*o+3.6*g+.8*_*g),y=B((1-o)*16/(.4+g)+4*g),b=.071*v+.074*y,x=U(g,.92,.98)+U(u,.88,.98),S=.235+.184*c+.06*u+.246*_*d-.059*v,C=p+g*(.112*B(4.4*o)+.08*d-.204*u+.058*_*c),w=H(m,S,g)-.082*B(g*z)+.012*x,T=h-.24*B(g*2.5)-.32*g+.35*_*g+b*(g+.23)+.036*x;i.setXYZ(f,n*C*s,H(.94,w,s),H(-.43,T,s)),l.setX(f,.78+.143*c+b*.74+.08*x-.13*(1-g)*(1-u))}}i.needsUpdate=l.needsUpdate=!0,n.computeVertexNormals()}return{group:d,hands:f,update:p}}function G(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var pe=new n,me=320,he=17.8,ge=18;function _e(e){return he+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function ve(e,t){let n=[],i=[],a=[];for(let r=0;r<=e;r++)for(let o=0;o<=me;o++){let s=o/me,c=t(s*2*Math.PI,r);if(n.push(c.x,c.y,c.z),i.push(s,r/e),r===e||o===me)continue;let l=r*321+o,u=l+me+1;a.push(l,l+1,u,u,l+1,u+1)}let o=new S;return o.setAttribute(`position`,new r(n,3)),o.setAttribute(`uv`,new r(i,2)),o.setIndex(a),o.computeVertexNormals(),o}function ye(){return ve(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),i=e+n*.31+.05*Math.sin(e*5+n*8),a=Math.cos(i),o=Math.sin(i),s=Math.sin(Math.PI*n)**.65,l=Math.abs(pe.noise(8*a,8*o,2*n+5)),u=pe.noise(3.4*a,3.4*o,3*n),d=pe.noise(28*a,28*o,5*n),f=(1-n**1.58)**1.04,p=Math.max(0,(_e(e)-.13)*f+s*(u*2.9-l*2.6+d*.73-.38)),m=-.18-ge*n+s*(pe.noise(6*a,6*o,4*n)*1.24+d*.42);return new c(p*Math.cos(e)+r*1.28,m,p*Math.sin(e)-r*.67)})}function be(){return ve(7,(e,t)=>{let n=_e(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,i=.19*pe.noise(11*Math.cos(e),11*Math.sin(e),2),a=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],o=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],s=Math.max(0,(t-2)/5);return new c(a*Math.cos(e),o+s*(r+i),a*Math.sin(e))})}var xe=`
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
`;function Te(){let e=new s,t=G(204),n=Uint8Array.from({length:65536},()=>t()*256),r=new ce(n,256,256,j);r.minFilter=r.magFilter=u,r.wrapS=r.wrapT=ie,r.needsUpdate=!0;let i={grainMap:{value:r}};e.add(new I(ye(),new O({vertexShader:xe,fragmentShader:Ce,uniforms:i})),new I(be(),new O({vertexShader:xe,fragmentShader:we,uniforms:i})));let a=new v(new ee(1,1,6),new N({color:9557750}),230),o=new R;for(let e=0;e<a.count;e++){let n=t()*Math.PI*2,r=_e(n)-.055,i=.19+t()**3*1.2,s=.022+i*.067;o.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),o.rotation.set(Math.PI+t()*.08,n,.07*t()),o.scale.set(s,i,s),o.updateMatrix(),a.setMatrixAt(e,o.matrix)}return e.add(a),e}var{lerp:K,smoothstep:q,clamp:Ee}=p,De=2.25,Oe=5.8,ke=6.12,Ae=6.55,je=9.67,Me=10.55,Ne=11.030000000000001,Pe=16.93,Fe=18.07,Ie=18.95,Le=22.03,Re=22.89,ze=24.05,Be=25.7,Ve=2*Math.PI,He=-52.60399999999999;function Ue(e){let t=Ee((e-De)/3.55,0,1),n=.12;return t<n?t*t/(2*n*.88):t>.88?1-(1-t)**2/(2*n*.88):(t-.5*n)/.88}function We(){let e=document.querySelector(`#cry`),t=Array.from({length:9},()=>{let e=document.createElement(`span`);return e.textContent=`A`,e});e.replaceChildren(...t);let n=new c;return(r,i,a)=>{if(e.hidden=r<Ae||r>=10.17,e.hidden)return;a.updateMatrixWorld(),n.set(0,1.36,1.43),i.body.localToWorld(n).project(a);let o=(n.x+1)*innerWidth/2,s=(1-n.y)*innerHeight/2,c=(r-Ae)/.142,l=Math.min(innerWidth-o-30,innerHeight*.51),u=Math.min(innerHeight*.46,s-24),d=Ee(Math.hypot(l,u)/11.4,16,54);for(let e=0;e<t.length;e++){let n=t[e],i=c<e?-1:(c-e)%t.length,a=i/9,f=q(i,0,.5)*(1-q(i,7.5,9))*(1-q(r,je,10.12));if(n.style.opacity=String(f),f<=0)continue;let p=l*(.1+.9*Math.sin(a*1.68)),m=u*a**1.86+Math.sin(12*a+r*5)*d*.16,h=.22*Math.cos(e*17+r*6)-.18,g=(.56+.63*Math.sin(a*2.9))*d/40;n.style.transform=`translate3d(${o+p}px,${s-m}px,0) translate(-50%,-50%) rotate(${h}rad) scale(${g})`}}}function Ge(e){let{body:t,root:n,shadow:r,sides:i}=e,a=r.material.uniforms.feet.value,o=new ne,s=document.querySelector(`#curtain`),l=document.querySelector(`#boa-reply`),u=new c,d=W(),f=We(),p=new le,m=new c,h=new D,g=_e(Math.PI/2-n.rotation.y)-n.position.length(),_=.96,v=g-2.05,y=!0;function b(e,t,n){r.rotation.set(-Math.PI/2,t,0,`YXZ`),r.position.set(.35*Math.sin(t),.016,e+.35*Math.cos(t)),r.material.uniforms.strength.value=n,r.visible=n>0}function x(n,o=!1,s=0){let l=(o?v:g-.59)-_,u=l/(o?5.5:6),d=q(n,1.33,2.18),f=q(n,1.11,1.94),p=q(n,De,2.63)*(1-q(n,5.45,Oe)),m=l*Ue(n),x=m/u,S=Ve*x,C=o?0:q(n,5.569999999999999,5.99)*(1-q(n,5.99,ke)),w=Math.max(0,n-ke),T=q(w,.08,.86),E=q(w,0,.57),ee=Math.sin(w*10),te=w*(4.8-5.6*w),ne=q(n,1.26,1.57)*(1-q(n,1.57,2.25)),D=Math.sin(Ve*s),O=.84*d-.33*C+.12*p*Math.sin(S)**2+.066*D**2,k=_*q(n,1.22,2.1)+m+2.86*(1-Math.exp(-w*2.1));t.position.set(.063*p*Math.sin(S),O+te,k),t.rotation.set(.31*ne+.16*p+.24*C+T*(1.05+.063*ee),-.105*p*Math.sin(S)+T*.13*Math.sin(w*3.9),.048*p*Math.cos(S)+T*.14*Math.sin(w*5.3),`YXZ`);let A=o?Math.PI*(1-s):0,j=o?v-m:k;b(j,A,1-q(w,0,.16)),r.material.uniforms.upright.value=d,f===0?y||=(a.forEach((e,t)=>e.set(t?.148:-.148,0,1.15)),e.pose(0,0,0),!0):(y=!1,h.copy(t.quaternion).invert(),i.forEach((e,n)=>{let r=n*2-1,i=(x+.5*n+.2)%1,o=Math.max(0,(i-.4)/.6),s=i<.4?.2-i:-.2*Math.cos(Math.PI*o),l=Math.sin(Math.PI*o),d=a[n].set(K(.148,.31,f)*r,.004+.43*p*l+.22*Math.max(0,r*D),1.15-Math.min(_,k)+p*(u*s-.18*l)).clone().sub(new c(t.position.x,O,0)).applyQuaternion(h),m=d.clone().add(new c(0,.136,-.024).applyQuaternion(h)),g=m.clone().lerp(new c(.32*r,.25,0),.54);g.z+=.16+.23*C+.31*p*l;let v=Math.sin(w*8+r*1.5);g.lerp(new c(.65*r,-.22,-.19+.12*v),E),m.lerp(new c(1.01*r,-.63+.11*v,-.62+.18*v),E),d.lerp(m.clone().add(new c(.086*r,-.098,-.078)),E);let y=r*(Math.sin(S-.45)*p+.27*D),b=new c(.84*r,.62+.14*p,.06-.48*y-.39*C),T=new c(.84*r,.14+.4*p-.24*y,.21+.17*p-.77*y-.86*C);b.lerp(new c(1.12*r,1.26+.09*v,-.13),E),T.lerp(new c(1.56*r,1.61+.16*v,-.44-.12*ee),E),e(f,g,m,d,b,T)}),o&&(t.position.set(-t.position.x,O,j),t.rotation.y+=A),e.pose(f,q(w,.16,.4),.24*Math.sin(n*9)))}let S=3.12,C=13.032727272727273;function w(e){let t=Pe-e;return t>0?S-C*(t>1?t-.5:t**2/2):K(S,.84,Ee(-t/1.1400000000000006,0,1)**1.62)}function T(n){let r=n-Ne,o=q(n,15.19,17.55),s=q(n,16.3,Fe),l=q(n,Pe,Fe),u=q(n,18.11,18.71),f=1-q(n,18.240000000000002,18.919999999999998),p=Ve*(1.47*r-.23*Math.max(0,n-Pe+1.1)**2),m=1-q(n,16.28,Fe),_=-.125*Math.cos(p-.65)*m,y=q(n,Fe,18.23)*(1-q(n,18.23,Ie)),x=w(n),S=x+_-.265*y,C=K(g+3.6+.38*Math.sin(r*1.84),v,s),T=.33*Math.sin(2.23*r)*m;t.position.set(T+1.1*Math.sin(Math.PI*o),S,C),t.rotation.set(-.036*m+.19*Math.sin(Math.PI*o)+.15*y,.105*Math.sin(r*2.23+.7)*m,-.058*Math.sin(2.23*r)*m-.235*Math.sin(Math.PI*o),`YXZ`),h.copy(t.quaternion).invert(),t.rotation.y+=Math.PI*o,b(C,Math.PI*o,q(n,17.31,Fe)),i.forEach((e,t)=>{let n=t*2-1,i=Math.sin(r*7.4+n*1.5),o=a[t].set(.31*n,.004+Math.max(0,x-.84),.19).clone().sub(new c(0,S,0)).applyQuaternion(h),u=new c(.39*n,-.425+.066*i,-.06+.14*i).lerp(o,l),g=u.clone().add(new c(0,.136,-.024).applyQuaternion(h)),_=g.clone().lerp(new c(.32*n,.25,0),.54);_.z+=.16+.22*y;let v=p+.082*n,b=.32+.47*Math.sin(v)*m-.16*s,C=new c(n*(.56+.51*Math.cos(b)),1.135+.51*Math.sin(b),.116),w=b-.102-.153*Math.cos(v)*m,T=C.clone().add(new c(.465*n*Math.cos(w),.465*Math.sin(w),.096));C.lerp(new c(.84*n,.62,.06),1-f),T.lerp(new c(.84*n,.14,.21),1-f),C.z-=.38*Math.sin(f*Math.PI),T.z-=.91*Math.sin(f*Math.PI),d.hands[t].lerpVectors(C,T,1.16),e(1,_,g,u,C,T)}),d.group.parent||t.add(d.group),d.update(p,m,f,u),e.pose(1,0,K(.19*Math.sin(r*7.4),.24*Math.sin(De*9),1-f),f)}function E(e){let n=q(e,12.170000000000002,12.500000000000002),r=n*(1-q(e,15.379999999999999,15.809999999999999));if(l.hidden=r<=0,l.hidden)return;o.updateMatrixWorld(),u.set(0,3.04,.32),t.localToWorld(u).project(o);let i=(1+u.x)*innerWidth/2,a=(1-u.y)*innerHeight/2,s=.8+.2*n+.12*Math.sin(Math.PI*n);l.style.opacity=String(r),l.style.transform=`translate3d(${i}px,${a}px,0) translate(-50%, -100%) scale(${s})`}function ee(e,r,i){o.copy(r);let a=q(e,0,1.42),s=q(e,1.95,Oe),c=q(e,5.92,7.54),l=Ee(e-ke,0,3.55),u=1.26+.63*q(e,1.36,2.25)+l*(4.8-5.6*l);m.set(0,u-.96*c,t.position.z+.33+.98*c),n.localToWorld(m).lerp(i,1-a);let d=o.position.sub(i);p.setFromVector3(d);let f=n.rotation.y+.53+s*.77-c*1.21-p.theta;p.theta+=Math.atan2(Math.sin(f),Math.cos(f))*a,p.phi=K(p.phi,1.43-.16*s+.93*c,a);let h=Math.max(8.65+2.35*s,(5.3+3.9*c)/r.aspect);if(p.radius*=(h/p.radius)**a,d.setFromSpherical(p).add(m),o.lookAt(m),c>0){let e=Math.min(innerWidth*.11,innerHeight*.105)*c;o.setViewOffset(innerWidth,innerHeight,e,0,innerWidth,innerHeight)}return o}function te(e,r,i){o.copy(r);let a=q(e,Me,12.39),s=q(e,14.809999999999999,Fe),c=q(e,Ie,Le),l=q(e,Re,ze),u=q(e,ze,Be),d=e-Ne-1,f=d<.34?He+C*Math.max(0,d+.34)**2/1.36:w(e)+1.62;m.set(t.position.x*.71*a,f-.58*s-.62*l,K(g+3.58,t.position.z+.33*(1-s+c),a)),n.localToWorld(m).lerp(i,u);let h=n.rotation.y+.09*(1-a)+1.93*s-1.57*c,_=2.2-.68*a-.27*s+.22*c,v=K(Math.max(11,9.2/r.aspect),Math.max(8.65+2.68*(s-c),(8.1-2.4*c)/r.aspect),a),y=o.position.sub(i);p.setFromVector3(y);let b=p.theta-h;if(p.theta=h+Math.atan2(Math.sin(b),Math.cos(b))*u,p.phi=K(_,p.phi,u),p.radius=v*(p.radius/v)**u,y.setFromSpherical(p).add(m),o.lookAt(m),a<1){let e=Math.min(innerWidth*.11,innerHeight*.105)*(1-a);o.setViewOffset(innerWidth,innerHeight,e,0,innerWidth,innerHeight)}return o}function O(t,n,r){let i=q(t,9.97,Me)*(1-q(t,10.65,Ne));if(s.style.opacity=String(.7*i),t<Me){x(t);let i=ee(t,n,r);return f(t,e,i),i}t<Ie?T(t):t<Re?(d.group.removeFromParent(),x(K(De,Oe,Ee((t-Ie)/3.080000000000002,0,1)),!0,q(t,Le,Re))):y||x(K(De,1.11,Math.min(1,(t-Re)/1.1600000000000001)));let a=t<Be?te(t,n,r):n;return f(t,e,a),E(t),a}return{frame:O,end:Be}}var Ke=5,qe=.86,Je=`
  uniform vec3 slots[11];
  uniform vec3 nextSlots[11];
  uniform float age, height;
  attribute vec3 velocity, tint;
  attribute vec2 shell;
  varying vec3 light;
  varying vec4 line;
  varying vec2 spark;

  vec3 path(float t, vec3 from, vec3 to, float seed) {
    #ifdef LAUNCH
      vec3 base = vec3(from.x*.22, -.69, .16);
      return mix(base, from, vec3(t*t*(2.-t), t*(1.77-.77*t), t));
    #else
      if (seed > 1.) {
        vec3 p = mix(from,to,t);
        p.y += sin(t*3.14159)*.073;
        return p;
      }
      float impulse = 1. - exp(-4.9*t);
      vec3 p = velocity * impulse;
      p.y -= (.18 + .19*seed) * t*t;
      return from + p * slots[int(shell.x)].z;
    #endif
  }

  void main() {
    float seed = shell.y;
    vec3 anchor = slots[int(shell.x)];
    vec3 from = vec3(anchor.xy, -.02);
    vec3 to = seed > 1. ? vec3(nextSlots[int(velocity.x)].xy,-.02) : from;
    float part = position.z / ${Ke}.;
    float next = part + 1. / ${Ke}.;
    float head, tail, width, gain, flare;
    vec3 drift = vec3(0.);
    #ifdef LAUNCH
      bool mainShell = seed < 0.;
      float delay = max(0., seed) * .21;
      float time = age - delay;
      head = clamp(time, 0., 1.);
      tail = max(0., head - (mainShell ? .27 : .02));
      drift = vec3(sin(seed*745.), -delay*3., cos(seed*940.)) * .061*delay;
      width = mainShell ? .0026 : .00105;
      gain = smoothstep(0., .03, time) * (1. - smoothstep(1., 1.1, time));
      if (!mainShell) gain *= (1. - seed) * (.62 + .38 * cos(65.*age + seed*314.));
      flare = mainShell ? 2.4 : .65;
    #else
      bool flash = seed < 0.;
      float clock = age * 2.86;
      head = min(1., clock);
      tail = head * mix(.05+.11*seed, 1., smoothstep(.17,.72,head));
      float pulse = .5+.5*sin(seed*438.+clock*(31.+seed*20.));
      width = (.0025+.002*seed)*anchor.z;
      gain = (.76+.52*pulse) * (1.-smoothstep(.47+.18*seed,1.,clock));
      gain *= .08 + .92*smoothstep(.005,.13,head);
      flare = .66+1.18*pulse;
      if (seed > 1.) {
        // Comets escape the fading portrait and ignite the next group.
        head = clamp((age-.65)/(${qe}-.65), 0., 1.);
        tail = max(0.,head-.34);
        width = .00165;
        gain = smoothstep(.65,.75,age)*(1.-smoothstep(${qe},${qe}+.03,age));
        flare = 2.;
      }
      if (flash) {
        head = tail = 0.;
        width = .098*anchor.z;
        gain = part == 0. ? 3. * exp(-13.*clock) : 0.;
        flare = 2.;
      }
    #endif
    if (gain < .003) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    vec3 a = (modelViewMatrix * vec4(path(mix(tail, head, part),from,to,seed) + drift,1.)).xyz;
    vec3 b = (modelViewMatrix * vec4(path(mix(tail, head, next),from,to,seed) + drift,1.)).xyz;
    float pixels = height * projectionMatrix[1][1] / (-a.z - b.z);
    width = max(width*height/pixels, .76/pixels);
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
`,Ye=`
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
`;function Xe(e,t,n=!1){let a=new i,o=[],s=[];for(let e=0;e<Ke;e++){o.push(0,-1,e,1,-1,e,1,1,e,0,1,e);let t=e*4;s.push(t,t+1,t+2,t,t+2,t+3)}a.setAttribute(`position`,new r(o,3)),a.setIndex(s);let c=t=>Array.from({length:11},(n,r)=>(t[r]??e[0]).anchor),l={slots:{value:c(e)},nextSlots:{value:c(t)},age:{value:0},height:{value:1}},u=new I(a,new O({uniforms:l,defines:n?{LAUNCH:1}:{},vertexShader:Je,fragmentShader:Ye,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,forceSinglePass:!0}));u.frustumCulled=!1,u.renderOrder=-2;let d=[],f=[],p=[];function m(e,t,n,r=0,i=0,a=0){d.push(e,n),f.push(r,i,a),p.push(...t)}function h(){a.instanceCount=d.length/2,a.setAttribute(`shell`,new ue(new Float32Array(d),2)),a.setAttribute(`velocity`,new ue(new Float32Array(f),3)),a.setAttribute(`tint`,new ue(new Float32Array(p),3)),d.length=f.length=p.length=0}function g(e,r){let i=t.length>0&&e>.65&&e<.89;u.visible=e>=0&&(n?e<1.33:e<.35||i),l.age.value=e,l.height.value=r}return{mesh:u,add:m,finish:h,update:g}}var Ze=[1,.62,.13],Qe=[1,.92,.68],$e=[.29,.88,1];function et(e,t,n=!1){let r=G(e.length*123),{mesh:i,add:a,finish:o,update:s}=Xe(e,t,n);e.forEach(({accent:t},i)=>{if(a(i,Qe,-1),n){for(let e=0;e<80;e++)a(i,e%3?Ze:Qe,r());return}let o=t.toArray(),s=t.z>.7?Ze:$e,c=e.length===5?204:152;for(let e=0;e<c;e++){let t=2*(e+.5)/c-1,n=i+e*2.39996+.12*r(),l=Math.sqrt(1-t*t),u=(e%4?.61:.34)*(.85+.22*r());a(i,e%4?e%7?o:Qe:s,r(),l*Math.cos(n)*u,t*u,l*Math.sin(n)*u)}let l=r()*6;for(let e=0;e<81;e++){let t=e*2*Math.PI/81,n=.54+.072*Math.cos(t*9+l);a(i,e%3?s:Qe,.84+.14*r(),Math.cos(t)*n,Math.sin(t)*n)}}),t.forEach((e,t)=>a(0,Qe,2,t)),o();function c(){let n=i.geometry.getAttribute(`shell`);t.forEach(({anchor:r},a)=>{let o=1/0,s=0;e.forEach(({anchor:e},t)=>{let n=(e.x-r.x)**2+(e.y-r.y)**2;n<o&&(s=t,o=n)}),n.setX(i.geometry.instanceCount-t.length+a,s)}),n.needsUpdate=!0}return{mesh:i,link:c,update:s}}var tt=new URL(`portraits-BTsZI8w-.bin`,import.meta.url).href,nt=`
  attribute vec4 pigment;
  uniform vec3 anchor, accent;
  uniform float age, height, ratio, rows, phase;
  varying vec3 light;
  varying vec3 shape;

  void main() {
    vec2 uv = position.xy;
    float seed = float(gl_VertexID) + 1.;
    vec3 rnd = fract(seed * vec3(.61803399,.75487767,.5698403) + phase);
    float edge = pigment.a;
    float clock = 5.5 * age;
    float pulse = .5 + .5 * sin(clock * (4. + 3.*rnd.x) + rnd.y*92.);
    float sweep = sin(13.*uv.y + 6.*uv.x - clock*3.4 + phase);
    float glint = pow(pulse, 7.) * (.5 + .5*sweep);
    // Let the points settle before their colour comes in. On release,
    // return to incandescent sparks before the individual paths diverge.
    float cue = .012*sin(phase);
    float start = .027*rnd.z + cue;
    float t = clamp((age - start) / .165, 0., 1.);
    float gather = smoothstep(.21, 1., t);
    float release = .748 + cue + .052*rnd.y + .023*sin(phase+uv.x*6.+uv.y*5.);
    float depart = smoothstep(release, 1., age);
    float hold = smoothstep(.18,.248,age-cue) * (1.-smoothstep(.665,.746,age-cue));
    float focus = smoothstep(.115,.195,age-cue) * (1.-smoothstep(.73,.82,age-cue));
    float fade = smoothstep(0., .085, age) * (1.-smoothstep(.79+.13*rnd.x, 1., age));

    // The burst turns in depth before folding onto a gently convex surface.
    float turn = 6.283185*rnd.x + .63*t;
    float shell = (.24 + .38*rnd.y) * (1.-exp(-6.*t));
    vec3 spark = vec3(cos(turn), sin(turn), (rnd.z-.5)*1.5) * shell;
    vec2 xy = vec2((uv.x-.5)*ratio, .5-uv.y);
    vec3 target = vec3(xy, .016 - .10*dot(xy,xy) + .006*(rnd.z-.5));
    target.xy += .006*vec2(cos(clock*1.24+phase), sin(clock*1.6+phase));
    vec3 p = mix(spark,target,gather);
    float wind = sin(phase + clock*2. + uv.y*6.);
    p += vec3((rnd.x-.5)*.7 + .18*wind, .3*rnd.z-(.71+rnd.y)*depart, rnd.z-.5)*depart;

    // Feather only where the original cutout meets the frame. Keep the
    // hands, neckline and full length of the veil intact until release.
    float hem = uv.y + .036*sin(uv.x*7.4+phase) + .21*abs(uv.x-.5);
    float skirt = 1.-smoothstep(.79,1.04,hem);
    float crop = smoothstep(0.,.134,min(uv.x,1.-uv.x)) * (1.-smoothstep(.94,1.,uv.y));
    float mask = skirt*crop;
    float spacing = height*anchor.z/rows;
    vec3 rgb = pigment.rgb;
    float luma = dot(rgb,vec3(.26,.64,.10));
    vec3 ice = mix(vec3(.62,.76,1.),accent,.54);
    vec3 pearl = mix(ice,vec3(1.,.92,.74),rnd.z*rnd.z);
    vec3 fire = mix(accent,vec3(1.,.81,.47),rnd.z*rnd.z);
    #if defined(BEAD) || defined(HALO)
      // Keep the fine stippling across the whole figure. Reserve the
      // stronger reflections for the outline, veil and lower garment.
      float rim = smoothstep(.57,1.,edge);
      float cloth = smoothstep(.39,.65,uv.y+.56*abs(uv.x-.5));
      float skin = smoothstep(.016,.105,rgb.r-rgb.g)*smoothstep(.46,.73,luma);
      float reflectance = max(rim,cloth)*(1.-.82*skin);
      float glimmer = pow(pulse,6.)*(.53+.47*sweep)*reflectance*hold;
    #endif
    #ifdef DUST
      // Emit a thin train of gold or ice from the sampled outline. The
      // cropped edges trail further, so a veil or sleeve tapers into sparks.
      float flight = fract(rnd.z + age*(1.4+.9*rnd.x));
      float stream = .11+.65*(1.-mask)+.13*uv.y;
      float side = sign(xy.x);
      vec3 flow = vec3(side*(.17 + .17*rnd.x)+.11*wind, .08*(rnd.y-.32)-.41*flight, .24*(rnd.z-.5));
      flow.x += .096*sin(uv.y*11.+phase+clock*1.32+flight*3.);
      p = target + flight*stream*flow;
      float glimmer = pow(pulse,4.);
      float bright = smoothstep(0.,.09,flight)*(1.-smoothstep(.16,.98,flight));
      float strength = bright * hold * (.16+.81*glimmer) * (1.-.51*mask);
      light = mix(fire,vec3(1.,.96,.82),glimmer*.64);
      gl_PointSize = clamp(height*anchor.z*.012,2.7,6.2) * (.8+.69*glimmer);
      shape = vec3(strength,3.8,.48*glimmer);
    #elif defined(BEAD)
      // Tiny neutral cores on skin, pearl and ice along lace and hair.
      // Vary the reflectance continuously rather than along a face mask.
      float energy = .13 + .43*smoothstep(.23,.92,luma) + edge*.39 + rim*.32;
      float shine = (.59+.48*rnd.z+.49*glint)*energy + .63*glimmer;
      float diameter = clamp(spacing*.714,.83,2.2) * (.73+.415*rnd.y+edge*.37);
      float twinkle = 1.+.45*glint+.15*edge+.19*rim+.5*glimmer;
      float opacity = mix(.30+.63*pow(pulse,4.), shine, hold);
      opacity += (focus-hold)*.32;
      float silhouette = smoothstep(.3,.98,gather)*(1.-smoothstep(.08,.4,depart));
      opacity *= fade * mix(1.,pow(mask,.68),silhouette);
      float size = max(.91,diameter * mix(1.2,twinkle,hold));
      // Only a few of the existing beads produce a diffraction star at
      // once. Keep their cores small as the rays open and close.
      float rays = smoothstep(.971,.998,rnd.x)*glimmer*mask;
      gl_PointSize = size*3.65 + clamp(height*anchor.z*.077,9.,39.)*sqrt(rays);
      light = mix(fire, mix(vec3(1.,.975,.95),pearl,.26+.58*edge),hold);
      light = mix(light,accent,.38*glimmer);
      shape = vec3(opacity,gl_PointSize/size,rays);
    #elif defined(HALO)
      gl_PointSize = max(4.,height*anchor.z*(.072+.085*rnd.y+.037*rim*hold));
      light = mix(fire,mix(pearl,accent,.64*rim),hold);
      float glow = .014+.125*edge+.063*glint + .066*rim*hold + .20*glimmer;
      shape = vec3(fade*glow*mix(1.,mask,hold),0.,0.);
    #else
      // Soft colour grading leaves headroom for the white cores on
      // pale surfaces and preserves the warm reflected light on skin.
      vec3 color = max(vec3(0.), (rgb-.115)*.963 + (rgb-luma)*.44);
      float bounce = smoothstep(.318,.65,uv.y+.65*abs(uv.x-.5));
      float silk = smoothstep(.52,.97,luma)*(1.-smoothstep(-.08,.19,rgb.r-rgb.g))*bounce;
      color *= vec3(.966,.89,.911);
      color *= mix(vec3(1.),vec3(.58,.67,.85)+.18*ice,silk);
      color += vec3(.022,.024,.046) * (1.-luma) + ice*edge*.125;
      light = color * (.94+.069*pulse+.029*sweep);
      gl_PointSize = max(2.,spacing*2.9);
      shape = vec3(fade * hold * hold * pow(mask,1.58),0.,0.);
    #endif
    vec3 world = vec3(anchor.xy,0.) + anchor.z*p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(world,1.);
  }
`,rt=`
  varying vec3 light;
  varying vec3 shape;

  void main() {
    vec2 p = abs(gl_PointCoord-.5)*2.;
    float r2 = dot(p,p);
    #if defined(BEAD) || defined(DUST)
      vec2 d = p * (.5*shape.y);
      float rr = dot(d,d);
      float core = 1.34*exp(-3.86*rr) + .07*exp(-.88*rr);
      #ifdef DUST
        core += 1.9*shape.z*exp(-7.*min(d.x,d.y)-.64*max(d.x,d.y));
      #endif
      float brightness = core*shape.x;
      vec3 color = light*brightness;
      #ifdef BEAD
        if (shape.z > .001) {
          float reach = max(p.x,p.y);
          float spike = exp(-min(p.x,p.y)*(14.+30.*reach))*(1.-reach);
          float glow = .36*exp(-5.*r2) + .72*exp(-29.*r2);
          color += shape.z * (light*glow + vec3(1.,.98,.91)*spike*1.65);
        }
      #endif
      gl_FragColor = vec4(color,.48*brightness);
    #elif defined(HALO)
      gl_FragColor = vec4(light*shape.x*exp(-4.5*r2),0.);
    #else
      float alpha = shape.x * (1.-smoothstep(.055,.96,r2));
      gl_FragColor = vec4(light * alpha, alpha);
    #endif
  }
`;function it(e){let t=new s,n=e.map(()=>({value:0})),r=e.map(()=>new s),i=e.map(()=>[]);t.add(...r);let a={value:1};async function o(){let t=new URL(tt,document.baseURI);t.searchParams.set(`v`,`2`);let o=await fetch(t);if(o.status!==200)throw Error(`Unable to load portrait particles`);let s=await o.arrayBuffer(),u=0;e.forEach((e,t)=>{e.forEach(({anchor:e,accent:o},l)=>{let[d,f,p,m]=new Float32Array(s,u,4);u+=16;let h=new A(new Uint16Array(s,u,2*d),2,!0);u+=4*d;let g=new A(new Uint8Array(s,u,4*d),4,!0);u+=4*d;let _={anchor:{value:e},accent:{value:o},age:n[t],height:a,phase:{value:l*2.4},ratio:{value:f},rows:{value:p}};function v(e){let t=new S;if(t.boundingSphere=new x(new c,2),t.setAttribute(`position`,h),t.setAttribute(`pigment`,g),e===`DUST`){let e=[];for(let t=0;t<m;t++){let n=h.getX(t),r=h.getY(t);(g.getW(t)>.9||r>.785||n<.098||n>.902)&&e.push(t)}t.setIndex(e)}e===`BEAD`&&t.setDrawRange(0,m),e===`HALO`&&t.setIndex(Array.from({length:Math.floor(m/11)},(e,t)=>t*11));let n=new k(t,new O({uniforms:_,vertexShader:nt,fragmentShader:rt,defines:{[e]:1},transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));return n.frustumCulled=!1,n}let y=v(`GRAIN`),b=v(`BEAD`),C=v(`HALO`);C.renderOrder=-3;let w=v(`DUST`);w.renderOrder=-2.1,y.add(b,C,w),i[t].push({anchor:e,figure:y,beadsLayer:b,dust:w}),r[t].add(y)})}),l()}function l(){i.forEach(e=>e.forEach(({anchor:e,figure:t,beadsLayer:n})=>{t.renderOrder=-1.9+e.z,n.renderOrder=t.renderOrder+.001}))}o().catch(e=>console.warn(e));function u(e,t,o){if(r[e].visible=t>0&&t<1,r[e].visible)for(let{figure:n,dust:r}of i[e])n.material.visible=r.visible=t>.165&&t<.76;n[e].value=t,a.value=o}return{group:t,update:u,sort:l}}function at(){let e=G(2612),t=new r(22200,3);for(let n=0;n<t.count;n++)t.setXYZ(n,e(),e(),e());let n=new S;n.setAttribute(`position`,t);let i={aspect:{value:1},height:{value:1},origin:{value:0},wave:{value:0},age:{value:0}},a=new k(n,new O({uniforms:i,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:`
      uniform float aspect, height, origin, wave, age;
      varying vec3 tint;
      varying float glint;
      void main() {
        float side = sign(position.x-.5);
        float t = abs(position.x-.5)*2.;
        float time = (age-.15)*1.62;
        float phase = t*6. + time*2. + side + wave*1.8;
        float ripple = .028*sin(phase);
        float branch = mod(float(gl_VertexID),3.);
        float h = .29*t*t + ripple;
        if (wave > .5) h = side < 0. ? .225*sin(4.*t)-.162*t : .34*t-.235*sin(t*3.24);
        if (wave > 1.5) h = side*(.251*sin(5.*t)-.094*t);
        float trail = pow(position.y,4.);
        float theta = 6.283185 * position.z;
        float scatter = (.0025+.113*trail)*cos(theta);
        float thickness = (.018+.02*sin(t*3.14)) * sin(phase+branch*.95);
        float arc = h + ripple + thickness + scatter;
        vec3 p = vec3(.555*side*t*aspect, origin + arc*smoothstep(0.,.35,t),
                      -.08+.062*trail*sin(theta));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
        float pulse = pow(.5+.5*cos(phase*3.+theta*4.-time*25.),5.);
        float tip = smoothstep(.0,.13,time-.24*t)*(1.-smoothstep(.56,.87,time-.16*t));
        float gain = tip*smoothstep(.012,.14,t)*(.52+.48*sin(t*14.+phase+theta));
        float bright = smoothstep(.955,1.,position.y)*pulse;
        glint = bright;
        float scale = min(1.,sqrt(aspect));
        gl_PointSize = max(2.,height*.0033*scale) * (1.+1.86*pulse+3.*bright);
        vec3 ice = vec3(.19,.65,1.), gold = vec3(1.,.64,.22);
        vec3 color = mix(ice,gold,.5+.5*sin(phase+1.17*branch));
        tint = mix(color,vec3(1.),.35*pulse)*gain*(.245+.56*pulse+.93*bright);
      }
    `,fragmentShader:`
      varying vec3 tint;
      varying float glint;
      void main() {
        vec2 p = abs(gl_PointCoord-.5)*2.;
        float d = dot(p,p);
        float star = exp(-18.*min(p.x,p.y)-1.84*max(p.x,p.y));
        float core = exp(-12.*d)+.14*exp(-3.7*d);
        gl_FragColor = vec4(tint*(core+glint*star),0.);
      }
    `}));a.frustumCulled=!1,a.renderOrder=-4;function o(e,t,n,r,o){a.visible=t>.15&&t<.79,i.wave.value=e,i.age.value=t,i.origin.value=n,i.aspect.value=r,i.height.value=o}return{sparks:a,update:o}}var ot=[[[.131,.607,.449],[.317,.332,.487],[.494,.252,.443],[.691,.327,.502],[.877,.606,.54]],[[.166,.44,.672],[.838,.743,.404],[.606,.208,.268],[.333,.216,.36],[.356,.673,.352],[.917,.227,.284],[.761,.345,.455],[.481,.283,.296],[.634,.634,.407]],[[.651,.759,.316],[.584,.47,.242],[.302,.383,.411],[.211,.159,.234],[.334,.733,.29],[.912,.204,.292],[.092,.317,.362],[.149,.692,.395],[.737,.27,.463],[.858,.704,.473],[.477,.243,.41]]],st=[[[.21,.332,.393],[.222,.752,.385],[.51,.232,.387],[.786,.744,.35],[.795,.314,.387]],[[.187,.265,.422],[.621,.396,.229],[.67,.142,.221],[.457,.185,.287],[.865,.331,.276],[.131,.627,.245],[.778,.679,.417],[.398,.457,.216],[.322,.767,.261]],[[.672,.768,.225],[.62,.508,.214],[.32,.363,.253],[.235,.14,.202],[.341,.715,.184],[.441,.151,.222],[.118,.313,.265],[.163,.61,.309],[.741,.229,.378],[.852,.625,.323],[.47,.416,.198]]],ct=[[[.239,.368,.215],[.226,.763,.252],[.504,.146,.237],[.772,.761,.26],[.767,.404,.248]],[[.248,.187,.268],[.205,.765,.205],[.838,.294,.177],[.601,.15,.169],[.187,.534,.182],[.855,.098,.14],[.796,.534,.213],[.441,.419,.168],[.787,.796,.186]],[[.803,.791,.155],[.808,.625,.141],[.435,.36,.177],[.346,.2,.121],[.227,.516,.156],[.176,.112,.168],[.148,.315,.169],[.182,.687,.181],[.663,.137,.217],[.839,.335,.18],[.656,.496,.163]]];function lt(e,t){let n=t<.78?ct:t<1.38?st:ot,r=Math.min(1,t/(n===ct?.46:n===st?.98:1.7)),i=Math.min(t,2.25);e.forEach((e,t)=>e.forEach(({anchor:e},a)=>{let[o,s,c]=n[t][a];e.set((o-.5)*i,.5-s,c*r)}))}function ut(e){let t=new s,n=[1,.675,.265],r=[.29,.77,1],i=[.18,1,.76],a=[.33,.44,1],o=[[r,n,r,n,r],[r,n,r,a,n,i,n,a,r],[n,n,r,i,a,n,r,n,r,a,n]].map(e=>e.map(e=>({anchor:new c,accent:new c().fromArray(e)}))),l=it(o),u=at(),d=new c,f=et(o[0],[],!0),m=o.map((e,t)=>et(e,o[t+1]??[]));t.add(f.mesh,...m.map(e=>e.mesh),l.group,u.sparks),t.visible=!1;let h=0;function g(n,r,i,a){if(t.visible=!!n&&r>=n.launch&&r<n.land,!n||!t.visible)return;if(h!==a.aspect){h=a.aspect,lt(o,h),l.sort();for(let e of m)e.link()}let s=Math.hypot(a.position.x,a.position.z)+34;t.quaternion.copy(a.quaternion),t.position.set(0,0,-s).applyQuaternion(a.quaternion).add(a.position),t.scale.setScalar(2*s*Math.tan(p.degToRad(a.fov/2)));let c=(r-n.launch)/(n.apex-n.launch);f.update(c,i);let g=(r-n.apex)/(n.land-n.apex)*(1+2*qe),_=p.clamp(Math.floor(g/qe),0,2);a.updateMatrixWorld(),e.getWorldPosition(d).project(a),u.update(_,g-_*qe,d.y/2,h,i),m.forEach((e,t)=>{let n=g-t*qe;e.update(n,i),l.update(t,n,i)})}return{group:t,update:g}}var J=34,dt=[{rays:108,radius:1},{rays:48,radius:.76},{rays:36,radius:.45}],ft=3,Y=1+dt.reduce((e,t)=>e+t.rays*ft,0),pt=[[[1,.43,.035],[1,.78,.16],[.04,.65,1]],[[.02,.67,1],[.05,1,.85],[1,.64,.11]],[[1,.32,.015],[1,.55,.04],[1,.9,.33]],[[.055,.38,1],[.09,.87,1],[1,.66,.09]],[[1,.66,.06],[1,.86,.34],[.02,.97,.56]],[[.04,.82,.94],[.36,.79,1],[1,.85,.4]],[[1,.78,.28],[1,.43,.03],[.12,.55,1]],[[.015,.96,.38],[.02,.82,.76],[1,.76,.15]]],mt=class extends b{journey;constructor(e){super(),this.journey=e}getPoint(e,t=new c){let{spiral:n,viewer:r}=this.journey,{x:i,y:a,z:o}=n.getPoint(e,t),s=Math.cos(r),l=Math.sin(r);return t.set(i*s-o*l,a,.56*(i*l+o*s))}},ht=`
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
    float stepSize = 1. / ${ft}.;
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
`,gt=`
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
`;function _t(){let e=G(241225),t=new S,n=new r(J*Y*3,3),i=new r(J*Y*3,3),a=new r(J*Y*3,3),o=new r(J*Y*3,3);t.setAttribute(`position`,n),t.setAttribute(`fuse`,i),t.setAttribute(`ray`,a),t.setAttribute(`tint`,o);for(let t=0;t<J;t++){let n=pt[t%pt.length],r=e()*Math.PI*2,s=2.12+.25*e(),c=t*Y;for(let[t,{rays:l,radius:u}]of dt.entries()){let[d,f,p]=n[t];for(let n=0;n<l;n++){let m=e(),h=2*(n+.5)/l-1,g=r+t+n*2.39996+.09*e(),_=s*(.9+.12*e())*u,v=Math.sqrt(1-h*h)*_,y=m>.88?.36:0;for(let e=0;e<ft;e++,c++)a.setXYZ(c,v*Math.cos(g),h*_,v*Math.sin(g)),o.setXYZ(c,d+y,f+y,p+y),i.setXYZ(c,0,m,e/ft)}}o.setXYZ(c,1,.9,.56),i.setZ(c,-1)}let s={progress:{value:0},height:{value:1}},l=new k(t,new O({uniforms:s,vertexShader:ht,fragmentShader:gt,transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));l.frustumCulled=!1,l.visible=!1;let u=new Float32Array(J),d=new c,f;function p(e){let{spiral:t}=e,r=new mt(e),a=(r.getLength()-2.3)/J;for(let e=0;e<J;e++){let o=r.getUtoTmapping(0,(e+.5)*a);t.getPoint(o,d),u[e]=o/t.halfTurn;for(let t=e*Y;t<(e+1)*Y;t++)n.setXYZ(t,d.x,d.y,d.z),i.setX(t,u[e])}n.needsUpdate=i.needsUpdate=!0}function m(e,n,r){if(l.visible=!1,!e||n<e.spiralStart||n>=e.launch)return;e!==f&&(f=e,p(e));let i=e.spiralProgress(n)/e.spiral.halfTurn+Math.max(0,n-e.touch)/(e.launch-e.touch),a=0;for(;a<J&&u[a]<=i-1;)a++;let o=a;for(;o<J&&u[o]<=i;)o++;a!==o&&(t.setDrawRange(a*Y,(o-a)*Y),s.progress.value=i,s.height.value=r,l.visible=!0)}return{bursts:l,update:m}}function vt(e,t,n,r,i){let a=document.querySelector(`#whale-invite`),o=document.querySelector(`#boa-invite`),{whale:s,spine:l}=n,u=[[1.55,0,0,1.53,0],[2.45,0,0,.94,0],[.28,0,0,1.27,0],[-.85,0,0,.93,3],[-1.9,0,0,.56,6],[-2.8,0,0,.48,8],[-3.45,0,0,.64,9],...[-1,1].flatMap(e=>[[-.3,-.6,e*1.82,.78,0],[-1.06,-1,e*2.45,.72,0],[-3.64,0,e*.8,.6,9],[-4.06,.12,e*1.35,.45,9]])].map(([e,t,n,r,i])=>({local:new c(e,t,n),center:new c,joint:i,radius:r,pixels:0})),d=new c,m=new c,h=new ae,g=new f,_=0;function v(n,i,a=!1){if(!o.hidden&&Math.abs(n-d.x)<=_*1.05+6&&Math.abs(i-d.y)<=_*1.46+6&&(!a||_<24||(g.set(2*n/e.clientWidth-1,1-2*i/e.clientHeight),h.setFromCamera(g,t),h.intersectObject(r.body,!0).length)))return`boa`;if(u.some(({center:e,pixels:t})=>e.z>=-1&&e.z<=1&&Math.hypot(e.x-n,e.y-i)<=t+6))return`whale`}let y,b=!1,x=-1e3,S=-1e3;e.addEventListener(`pointerdown`,e=>{if(y=void 0,b||!e.isPrimary||e.button!==0)return;let t=e.target===a?`whale`:e.target===o?`boa`:v(e.clientX,e.clientY,!0);t&&(y={x:e.clientX,y:e.clientY,id:e.pointerId,character:t})}),e.addEventListener(`pointermove`,t=>{y&&Math.hypot(t.clientX-y.x,t.clientY-y.y)>7&&(y=void 0),t.pointerType===`mouse`&&(x=t.clientX,S=t.clientY,b||e.classList.toggle(`inviting`,!!v(x,S)))}),e.addEventListener(`pointerleave`,()=>{x=S=-1e3}),e.addEventListener(`pointercancel`,()=>{y=void 0}),e.addEventListener(`pointerup`,e=>{y?.id===e.pointerId&&Math.hypot(e.clientX-y.x,e.clientY-y.y)<=7&&i(y.character),y=void 0}),a.addEventListener(`click`,e=>{!b&&e.detail===0&&i(`whale`)}),o.addEventListener(`click`,e=>{!b&&e.detail===0&&i(`boa`)});function C(n){if(b=n,n){a.hidden=o.hidden=!0,y=void 0,e.classList.remove(`inviting`);return}let i=e.clientWidth,c=e.clientHeight;for(let e of u){let{center:n,local:r,joint:a,radius:o}=e;n.copy(r).applyMatrix4(l[a]).applyMatrix4(s.matrixWorld).applyMatrix4(t.matrixWorldInverse),e.pixels=o*c*t.projectionMatrix.elements[5]/(-2*n.z),n.applyMatrix4(t.projectionMatrix),n.x=(n.x+1)*i/2,n.y=(1-n.y)*c/2}d.set(0,1.31,.34).applyMatrix4(r.root.matrixWorld),m.subVectors(t.position,d);let f=Math.hypot(m.x,m.z),h=m.dot(r.root.position)<-.82*f*r.root.position.length()||t.position.y<-.15||f>6&&m.y>.42*f;d.applyMatrix4(t.matrixWorldInverse),_=c*t.projectionMatrix.elements[5]/(-2*d.z),d.applyMatrix4(t.projectionMatrix),d.x=(d.x+1)*i/2,d.y=(1-d.y)*c/2,o.hidden=h||d.z<-1||d.z>1||d.x<-_||d.x>i+_||d.y<-_||d.y>c+_,e.classList.toggle(`inviting`,!!v(x,S));let{center:g,pixels:C}=u[0];a.hidden=g.z<-1||g.z>1||g.x<-C||g.x>i+C||g.y<-C||g.y>c+C;function w(e,t,n,r){if(e.hidden)return;let a=e.offsetWidth,o=e.offsetHeight,s=p.clamp(t.x-a/2,10,i-a-10),l=t.y-n-o,u=r&&s<r.right+5&&s+a>r.left-5&&l<r.bottom+10&&l+o>r.top-10,d=l<8||!!u,f=p.clamp(d?t.y+n:l,8,c-o-8);return e.classList.toggle(`below`,d),e.style.setProperty(`--tail`,p.clamp(t.x-s,18,a-18)+`px`),e.style.transform=`translate3d(`+s+`px,`+f+`px,0)`,{left:s,right:s+a,top:f,bottom:f+o}}let T=w(a,g,C+20);w(o,d,_*1.4+11,T)}return C}var yt=Math.PI*2,bt=10,xt=.28,St=.38,Ct=13.4,wt=10.6,Tt=yt/2.45,Et=new c(1.6,-2.2,0);function Dt(){let e=[],t=[],n=[];function i(r,i,a,o){let s=e.length/3;for(let c=0;c<=r;c++){let l=.5-.5*Math.cos(Math.PI*c/r);for(let u=0;u<i;u++){let d=yt*u/i;if(e.push(...o(l,Math.cos(d),Math.sin(d))),t.push(a,l),c===r)continue;let f=s+c*i+u,p=s+c*i+(u+1)%i;n.push(f,f+i,p,p,f+i,p+i)}}}i(88,64,0,(e,t,n)=>{let r=3.25-6.48*e,i=Math.max(0,(1.45-r)/4.68),a=r>1.45?Math.sqrt(Math.max(0,1-((r-1.45)/1.8)**2)):.087+.913*Math.cos(i*Math.PI/2)**2;return[r,1.37*a*t,1.46*a*n]});for(let e of[-1,1])i(32,24,1,(t,n,r)=>{let i=Math.sqrt(1-t*t),a=e*r*(.35+.38*t)*i,o=n*.155*i;return[.5-1.52*t-.35*t*t+a,-.17-.7*t-.38*t*t+o,e*(1.05+1.66*t+.68*a+.55*o)]}),i(36,22,2,(t,n,r)=>{let i=-2.88-1.42*t**1.78,a=-3.52-.78*t-.26*Math.sin(Math.PI*t);return[(i+a+e*r*(i-a))*.5,.18*t*t+.135*n*(1-t**2),e*t*1.65]});i(24,16,3,(e,t,n)=>[-1.17-.9*e+.12*Math.sin(e*Math.PI)-.55*(1-e)**.65*n,.37+.67*e,.15*t*(1-e)]);let a=new S;return a.setAttribute(`position`,new r(e,3)),a.setAttribute(`section`,new r(t,2)),a.setIndex(n),a.computeVertexNormals(),a}var Ot=`
  attribute vec2 section;
  uniform mat4 spine[${bt}];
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
      float s = clamp((${xt} - pos.x) / ${St}, 0., 9.);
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
`,kt=`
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
`;function At(e){return yt*e/16-.86+.021*Math.sin(Tt*e)}function jt(e){return yt/16+.021*Tt*Math.cos(Tt*e)}function Mt(e,t,n){let r=Tt*e,i=At(e)+n,a=14.1-3.85*Math.cos(i+.26)+1.28*Math.sin(2*i+.05);return t.set(Ct*Math.sin(i),a+.19*Math.sin(r),wt*Math.cos(i)),i}function Nt(){let e=new v(new se(1,16,12),new O({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),4);e.frustumCulled=!1;let t=new c,n=new E,r=[.165,.088,.22,.12];function i(i,a){e.count=0;for(let o=0;o<r.length;o++){let s=(i+1.45-o*.36)%4.9;if(s>2.6)continue;let c=Mt(i-s,t,a);t.x+=Math.cos(c)*(1.15+.55*s)+.25*Math.sin(s*2+o),t.z-=Math.sin(c)*(1.15+.55*s),t.y+=1.27+s*(1.55+.16*o);let l=r[o]*Math.min(1,s*4,(2.6-s)*1.5);n.makeScale(l,l,l).setPosition(t),e.setMatrixAt(e.count++,n)}e.instanceMatrix.needsUpdate=!0}return{bubbles:e,update:i}}function Pt(){let e=Array.from({length:bt},()=>new E),t={spine:{value:e},beat:{value:0},blink:{value:0},hug:{value:0},cradle:{value:Et}},n=new I(Dt(),new O({uniforms:t,vertexShader:Ot,fragmentShader:kt})),r=Nt(),i=new a,o=new c,s=new c;function l(a,c=0,l=1,u=0){let d=Tt*a,f=Mt(a,n.position,c),p=Ct*Math.cos(f),m=-10.6*Math.sin(f),h=3.85*Math.sin(f+.26)+2.56*Math.cos(2*f+.05),g=Math.atan2(h,Math.hypot(p,m))+.085*Math.cos(d),_=.14+.115*Math.sin(f*2+.45)+.08*Math.sin(d);n.rotation.set(_,Math.atan2(-m,p),g,`YZX`),t.beat.value=d,t.hug.value=u;let v=(a+1.7)%5.35-2.675;t.blink.value=Math.exp(-v*v*128),r.update(a,c);for(let t=1;t<bt;t++){let n=t/9,r=n*(.25+.59*n)*Math.sin(d-2.55*n);i.set(.29*n,-.32*n,r*l,`YZX`),o.set(xt-(t-.5)*St,0,0),s.copy(o).applyMatrix4(e[t-1]),e[t].makeRotationFromEuler(i),e[t].setPosition(s.sub(o.applyMatrix4(e[t])))}}return l(0),{whale:n,bubbles:r.bubbles,spine:e,update:l}}var{lerp:X,smoothstep:Z,clamp:Ft}=p,It=Math.PI*2,Lt=2.22,Rt=3.7,zt=10.5,Bt=21,Vt=.27,Ht=3.25*Math.cos(Vt)+.42,Ut=3.25*Math.sin(Vt),Wt=1.31,Gt=e=>Math.atan2(Math.sin(e),Math.cos(e)),Kt=e=>Z(e,0,1),qt=3,Jt=qt*It,Yt=10.8,Xt=.085,Zt=1-.75*Xt,Qt=.5*Jt/(Yt*Zt);function $t(e){return e<Xt?(.5*e+.25*e*e/Xt)/Zt:e>.915?1-(1-e)**2/(2*Xt*Zt):(e-.25*Xt)/Zt}var en=class extends b{side;top;halfTurn=.5/qt;constructor(e,t){super(),this.side=e,this.top=t}getPoint(e,t=new c){let n=this.side+Jt*e,r=X(Ht,zt,(1-e)**1.08);return t.set(r*Math.sin(n),X(Rt,this.top,e),r*Math.cos(n))}},tn=class{viewer;startY;tilt;roll;azimuth;speed;side;carrySide;home;contactY;diveEnd;spiralStart;spiral;touch;launch;apex;apexY;lap;land;end;lapAngle;phase;camera=new ne;view=new le;focus=new c;constructor(e,t,n,r){this.viewer=n;let{position:i,rotation:a}=e.whale;this.startY=i.y,this.tilt=a.z,this.roll=a.x,this.home=t.position.y,this.contactY=t.getWorldPosition(new c).y-Ut,this.azimuth=Math.atan2(i.x/Ct,i.z/wt),this.speed=jt(r),this.diveEnd=2.2+(i.y-9)*.085;let o=this.azimuth+this.diveEnd*(this.speed+2*Qt)/3+.9*Qt,s=Gt(o-n),l=0;s<-2.3?l=-2.3-s:Math.abs(s)<1.45?l=1.45-s:s>2.3&&(l=It-2.3-s),this.side=o+l;let u=Gt(this.side-n);this.carrySide=this.side-u+Math.sign(u)*(Math.PI-.12),this.spiralStart=this.diveEnd+.9+l/Qt,this.spiral=new en(this.side,this.contactY),this.touch=this.spiralStart+Yt,this.launch=this.touch+1.25,this.apex=this.launch+2.1,this.apexY=this.contactY+Ut+Bt,this.lap=this.apex+2,this.land=this.apex+15,this.end=this.land+1.75,this.lapAngle=Math.atan2(Math.sin(this.side)/Ct,Math.cos(this.side)/wt),this.phase=this.lapAngle+It-At(r+this.end)}spiralProgress(e){return $t(Ft((e-this.spiralStart)/Yt,0,1))}pose(e,t,n,r){let{whale:i,bubbles:a}=n,o=i.position,s=Ft((e-this.lap)/(this.end-this.lap),0,1),c=(this.end-this.lap)/16,l=s*s*(3-c+(c-2)*s),u=e>=this.end?this.phase:this.lapAngle+It*l-At(t),d=1-.67*Z(e,0,.55)+.67*Z(e,this.spiralStart,this.spiralStart+1.4),f=Z(e,this.touch,this.launch-.15),p=f*(1-Z(e,this.apex-.12,this.apex+.32));n.update(t,u,d,p),a.visible=e>=this.end;let m=Ft((e-this.launch)/(this.apex-this.launch),0,1),h=Z(e,this.apex,this.land),g=X(1.3*f,Bt,Kt(m)),_=X(.44,.68,Z(m,.04,.88)),v=Et.x*Math.cos(_)-Et.y*Math.sin(_),y=this.contactY+Ut-Et.x*Math.sin(_)-Et.y*Math.cos(_);r.position.y=this.home+g*(1-h),r.rotation.y=this.viewer*Z(e,this.touch-2.2,this.touch)*(1-h)+It*h;let b=Math.exp(-(((e-this.touch-.15)/.23)**2));r.scale.setScalar(1+.15*b-.16*p),e>=this.land&&(r.position.y=this.home,r.rotation.y=0,r.scale.setScalar(1));let x=Math.sin(t*2.58);if(e<this.spiralStart){let t=Math.min(1,e/this.diveEnd),n=X(this.speed,Qt,t*(2-t)),r=this.azimuth+this.diveEnd*t*(this.speed+(Qt-this.speed)*t*(1-t/3))+Math.max(0,e-this.diveEnd)*Qt,a=Math.sin(r),s=Math.cos(r),c=X(Ct,zt,Kt(t)),l=X(wt,zt,Kt(t)),u=6*t*(1-t)/this.diveEnd,d=c*s*n+(zt-Ct)*a*u,f=-l*a*n+(zt-wt)*s*u,p=Z(e,this.diveEnd,this.spiralStart);o.set(c*a,X(this.startY,Lt,Kt(t))+1.48*p,l*s);let m=Math.atan2((Lt-this.startY)*u,Math.hypot(d,f)),h=X(this.tilt,m,Z(t,0,.22))+.16*p;i.rotation.set(X(this.roll,.13,Kt(t))+.13*Math.sin(Math.PI*t),Math.atan2(-f,d),h,`YZX`)}else if(e<this.apex){let t=this.spiralProgress(e),n=this.side+Jt*t+(this.carrySide-this.side)*f,r=Z(t,0,.06),a=Z(t,.932,1),s=n+X(.052*r,Math.PI/2,a),c=X(.16+.085*x*r,Vt,a),l=X(.13,.26+.075*x,r);if(e<this.touch)this.spiral.getPoint(t,o);else{let e=X(Ht,v,f);o.set(e*Math.sin(n),X(this.contactY,y,f)+g,e*Math.cos(n))}i.rotation.set(l*(1-a),s,X(c,_,f),`YZX`)}else if(e<this.lap){let t=(e-this.apex)/(this.lap-this.apex),n=Math.sin(Math.PI*t);o.set(X(v*Math.sin(this.carrySide),Wt*Ct*Math.sin(this.lapAngle),Kt(t)),X(y,this.contactY-5,Kt(t))+Bt+3.3*n,X(v*Math.cos(this.carrySide),Wt*wt*Math.cos(this.lapAngle),Kt(t)));let r=X(this.carrySide,this.side,Z(t,0,.48))-Math.PI/2,a=Math.atan2(wt*Math.sin(this.lapAngle),Ct*Math.cos(this.lapAngle)),s=Math.sign(this.side-this.carrySide)*(Math.PI*(1-Z(t,0,.42))+.23*n);i.rotation.set(s,r+Gt(a-r)*Z(t,.48,1),X(Math.PI-_,-.53,Z(t,0,.8)),`YZX`)}else{let e=Z(s,.64,1);o.x*=X(Wt,1,e),o.z*=X(Wt,1,e),o.y=X(o.y,this.contactY+Bt-5,(1-s)**1.65),i.rotation.z=X(-.53,i.rotation.z,Z(s,0,.9)),i.rotation.x*=Z(s,0,.16)}}frame(e,t,n){let r=Z(e,0,X(.45,this.spiralStart,Z(t.position.distanceTo(n),5,60)))*(1-Z(e,this.land,this.end)),i=Z(e,this.touch-.8,this.apex+.42),a=Z(e,this.apex,this.land),o=i*(1-a),s=Z(e,this.touch-2.6,this.launch-.35)*(1-Z(e,this.launch+.15,this.apex)),c=54+25*Z(e,this.apex-.55,this.lap),l=Z(e,this.apex,this.apex+4)*(1-Z(e,this.land,this.end)),u=X(Math.max(62+14*i+24*l,c/t.aspect),Math.max(36,28/t.aspect),s);this.camera.copy(t);let d=this.camera.position.sub(n),f=this.view.setFromVector3(d);f.radius=X(f.radius,u,r),f.phi=X(f.phi,1.47,r),d.setFromSpherical(f);let p=Z(e,this.launch,this.apex),m=Z(e,this.launch,this.apex)*(1-Z(e,this.land,this.end)),h=1-Z(t.aspect,.77,.97),g=this.apexY-Bt*a+u*(.03+.012*a+h*.048*a),_=X(X(13.25+26.6*o,g,m),24.6+Bt*p,s);return this.focus.set(0,_,0).lerp(n,1-r),d.add(this.focus),this.camera.lookAt(this.focus),this.camera}};function nn(e,t){let n=he+2,r=new T(-n,n,n,-n,0,30);r.position.y=28,r.rotation.x=-Math.PI/2;let i=new re;i.background=new L(0);let a=new P({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof I)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:r}=e.material;t.material=r?new P({map:n,alphaTest:r,side:2}):a,i.add(t)});let o=new h(512,512),s=new Uint8Array(1048576),c=e.getRenderTarget();return e.setRenderTarget(o),e.render(i,r),e.readRenderTargetPixels(o,0,0,512,512,s),e.setRenderTarget(c),o.dispose(),i.children.forEach(e=>{e instanceof v&&e.dispose(),e instanceof I&&e.material!==a&&e.material.dispose()}),a.dispose(),(e,t)=>{let i=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(i<0||i>=512||a<0||a>=512)return-1/0;let o=s[4*(a*512+i)];return o?r.position.y-r.far*(1-o/255):-1/0}}var rn=112,an=`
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
      const float span = ${rn}.;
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
`,on=`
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
`;function sn(e,t){let n=nn(e,t),i=G(2412),a=2100,s=3600,c=new S,l=new r(s*3,3).setUsage(o),u=new r(s,1).setUsage(o),d=new r(s*2,2);c.setAttribute(`position`,l),c.setAttribute(`settled`,u),c.setAttribute(`traits`,d);let f={seconds:{value:0},height:{value:1},islandSize:{value:he}},p=new k(c,new O({uniforms:f,vertexShader:an,fragmentShader:on,transparent:!0,depthWrite:!1}));p.frustumCulled=!1;let m=Array.from({length:a},(e,t)=>{let n=i()<.065?.43+i()*.46:.09+.24*i()**1.75,r=i()*2*Math.PI;return d.setXY(t,n,r),{radius:t<280?he+3:78,speed:(.66+.74*i())*(1-.32*n),phase:r,sway:.38+.46*i()}});function h(e,t){let r=m[e].radius*Math.sqrt(i()),a=i()*2*Math.PI,o=Math.cos(a)*r,s=Math.sin(a)*r,c=Math.max(-53,n(o,s)+.08);l.setXYZ(e,o,t?c+i()*(60-c):60,s),u.setX(e,0)}for(let e=0;e<a;e++)h(e,!0);for(let e=a;e<s;e++)l.setXYZ(e,rn*i(),rn*i(),rn*i()),u.setX(e,-1),d.setXY(e,.1+.32*i()**2,i()*Math.PI*2);function g(e,t){if(f.height.value=t,e<=0)return;f.seconds.value+=e;let r=f.seconds.value,i=.2*Math.sin(r*.24);for(let t=0;t<a;t++){let{speed:a,phase:o,sway:s}=m[t],c=u.getX(t);if(c>0){let n=c+e/(2.6+s);n>=1?h(t,!1):u.setX(t,n);continue}let d=Math.sin(r*s*.81+o*3),f=l.getX(t)+e*(i+.36*Math.cos(r*s+o)),p=l.getZ(t)+e*.29*d,g=l.getY(t),_=g-e*a*(1+.13*d),v=n(f,p)+.045;_<-53?h(t,!1):_<=v&&g>=-2?(l.setXYZ(t,f,Math.min(g,v),p),u.setX(t,.001)):l.setXYZ(t,f,_,p)}l.addUpdateRange(0,a*3),u.addUpdateRange(0,a),l.needsUpdate=u.needsUpdate=!0}return{points:p,update:g}}function cn(){let e=new r(1440,3),t=new r(1440,3),n=new r(1440,3),i=new S;i.setAttribute(`position`,e),i.setAttribute(`velocity`,t),i.setAttribute(`life`,n);let a={seconds:{value:0},height:{value:1}},o=new k(i,new O({uniforms:a,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));o.frustumCulled=!1,o.visible=!1;let s=G(2212),l=new c,u=new c,d=new c,f=new c,p=new c,m=0,h=-1;function g(r,i,a,o,c,l){for(let u=0;u<o;u++){p.lerpVectors(i,a,s()),e.setXYZ(m,p.x,p.y,p.z);let o=s()*Math.PI*2,u=s()*2-1,d=c*(.2+.8*s()),f=Math.sqrt(1-u*u)*d;t.setXYZ(m,f*Math.cos(o),d*u,f*Math.sin(o)),n.setXYZ(m,r,.38+1.34*s()**3,l?1:s()*.32),m=(m+1)%480}}function _(r,i,s,c,p){if(o.visible=!!r,!r){h=-1;return}c.getWorldPosition(u);let{whale:m,spine:_}=s;l.set(-3.4,0,0).applyMatrix4(_[_.length-1]).applyQuaternion(m.quaternion).add(m.position),h<0&&(n.array.fill(-10),d.copy(l),f.copy(u),h=0);let{touch:v,launch:y,land:b,end:x}=r,S=i>=r.spiralStart&&i<v?22:88,C=Math.floor(i*S)-Math.floor(h*S);i<x-1.3&&g(i,d,l,C,.48,i>v&&i<r.lap),i>y&&i<b&&g(i,f,u,C,.85,!0);for(let e of[v,b])h<e&&i>=e&&g(i,u,u,92,e===v?4.6:2.75,!0);d.copy(l),f.copy(u),h=i,a.seconds.value=i,a.height.value=p,e.needsUpdate=t.needsUpdate=n.needsUpdate=!0}return{sparks:o,update:_}}var ln=Math.PI*2,un=0xfff8e8,dn=3157290,fn=3748655;function pn(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.translate(512,0),n.scale(640,640);let r=(e,t)=>{n.fillStyle=t,n.fill(new Path2D(e))};function i(e,t,r,i,a,o=0){n.beginPath(),n.ellipse(e,t,r,i,o,0,ln),n.fillStyle=a,n.fill()}for(let t of[-1,1]){if(n.save(),n.scale(t,1),n.shadowColor=`#403630a6`,n.shadowBlur=13,e===`annoyed`){n.shadowColor=`#8c1d43ad`,n.shadowBlur=24,i(.267,.616,.193,.092,`#ad5266`,-.17),n.shadowBlur=0;let e=`M.103 .656 Q.236 .486 .411 .592 Q.304 .711 .103 .656`;r(e,`#fff0e4`),n.save(),n.clip(new Path2D(e)),i(.245,.602,.092,.093,`#281520`),i(.245,.618,.079,.072,`#713c40`),i(.239,.594,.068,.073,`#1a101b`),i(.214,.594,.015,.016,`#fff`),i(.274,.621,.007,.008,`#fff4d9`),n.restore(),r(`M.084 .664 Q.189 .477 .38 .535 L.444 .503 L.415 .552 L.46 .534 L.411 .607 Q.242 .504 .084 .664`,`#371423`),n.shadowColor=`#27121bbc`,n.shadowBlur=9,r(`M.024 .529 Q.202 .469 .415 .433 Q.373 .475 .269 .503 Q.132 .533 .082 .599 Z`,`#211923`)}else if(e===`startled`)i(.25,.606,.142,.151,`#302724`),n.shadowBlur=0,i(.25,.611,.132,.139,`#fffcf4`),i(.233,.62,.065,.081,`#231c19`),i(.211,.58,.017,.021,`#fff`),r(`M.074 .426 Q.17 .25 .374 .421 Q.194 .356 .102 .458 Z`,`#2e221e`);else{let e=new Path2D(`M.131 .578 Q.254 .554 .374 .58 C.379 .731 .14 .73 .131 .578`);n.fillStyle=`#e9e5d9`,n.fill(e),n.shadowBlur=0,n.save(),n.clip(e),i(.249,.604,.081,.096,`#332e2a`),i(.249,.607,.078,.09,`#60594f`),i(.249,.582,.072,.086,`#110f0e`),n.restore(),n.shadowBlur=11,r(`M.08 .601 L.099 .541 Q.363 .523 .395 .567 Q.406 .591 .379 .616 Q.359 .577 .08 .601`,`#171410`),r(`M.073 .599 L.079 .521 Q.209 .471 .323 .453 Q.314 .482 .146 .568 Z`,`#211e1b`)}n.shadowBlur=5,i(.17,.981,.041,.014,`#39221c`,-.31),i(.172,.984,.033,.01,`#1a1010`,-.31),n.restore()}if(e===`annoyed`){n.shadowColor=`#37222b88`,n.shadowBlur=9,r(`M-.036 .395 L.035 .383 L.024 .511 L.073 .545 L0 .532 L-.062 .553 L-.024 .508 Z`,`#2c2226`);let e=n.createLinearGradient(0,1.036,0,1.405);e.addColorStop(0,`#ff93a5`),e.addColorStop(.34,`#c21a4c`),e.addColorStop(.73,`#f73166`),e.addColorStop(1,`#ff899e`),n.shadowColor=`#ee335ec0`,n.shadowBlur=23,r(`M-.289 1.182 C-.284 1.127 -.067 1.014 0 1.06 C.086 1.012 .306 1.104 .292 1.16 C.271 1.319 .173 1.394 .012 1.39 C-.186 1.393 -.24 1.312 -.289 1.182`,e),n.shadowBlur=0;let i=`M-.278 1.17 Q-.238 1.187 -.176 1.15 Q.011 1.099 .211 1.144 Q.261 1.164 .273 1.144 C.245 1.317 .071 1.193 -.181 1.261 Q-.253 1.262 -.278 1.17`;r(i,`#741227`),n.clip(new Path2D(i));let a=n.createLinearGradient(0,1.12,0,1.25);a.addColorStop(0,`#e69991`),a.addColorStop(.54,`#fff8e9`),a.addColorStop(1,`#f5d2c5`);for(let e=-3;e<3;e++)n.fillStyle=a,n.beginPath(),n.roundRect(.076*e,1.098,.075,.148-.005*(e+.5),.017),n.fill();return new F(t)}return e===`startled`?(n.shadowColor=`#723d2b91`,n.shadowBlur=12,i(0,1.24,.162,.151,`#502220`),i(0,1.244,.153,.14,`#230e12`),i(0,1.321,.102,.049,`#db7367`),new F(t)):(n.shadowColor=`#483e39a0`,n.shadowBlur=10,r(`M-.025 .528 Q-.042 .377 .031 .37 Q.009 .418 .016 .526 Z`,`#403833`),n.shadowColor=`#723d2b8a`,n.shadowBlur=12,r(`M-.15 1.235 Q-.043 1.178 .147 1.247 C.19 1.272 -.163 1.265 -.15 1.235`,`#48291e`),i(-.03,1.232,.109,.017,`#210f0f`),i(-.007,1.322,.057,.012,`#987260bb`,.08),new F(t))}var mn=`
  attribute vec4 pigment;
  attribute vec3 rest;
  uniform float upright;
  uniform float flying;
  attribute float region;
  varying vec3 coat, point, n, viewNormal;
  varying float part;
  void main() {
    part = region;
    point = rest;
    coat = pigment.rgb * mix(pigment.a, 1., upright * .83);
    n = normal;
    viewNormal = normalMatrix * normal;
    vec3 p = position;
    if (region < -1.5) {
      coat *= 1. + vec3(3.38, 3.74, 3.96) * flying;
    } else if (region < -.5) {
      // Tuck both ears into the towel rolls.
      p = mix(p, vec3(.43 * sign(p.x), 2.24, .25), smoothstep(.75, 1., flying));
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }
`,hn=`
  uniform sampler2D face;
  uniform sampler2D gasp;
  uniform sampler2D scowl;
  uniform float surprise;
  uniform float flying;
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
      float flank = .218 - length((point.xy - vec2(sign(point.x) * .61, .61 + .12 * point.x)) * vec2(1.12, .72)) + edge;
      pattern = mix(pattern, max(pattern - .115, flank), flying);
      c = mix(c, ink, max(smoothstep(0., .017, pattern), 1. - smoothstep(.127, .14, hip + .37 * edge)));
      float muzzle = smoothstep(.78, 1.31, z) * (1. - smoothstep(1.53, 1.95, y));
      c = mix(c, vec3(1., .9, .82), muzzle * smoothstep(1.02, 1.26, y));
      if (z > .39 && y > 1.) {
        vec2 uv = (point.xy - vec2(-.8, 1.)) / 1.6;
        vec4 features = mix(texture2D(face, uv), texture2D(gasp, uv), surprise);
        if (flying > 0.) features = mix(features, texture2D(scowl, uv), smoothstep(.42, .62, flying));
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
`;function gn(){let e=[],t=[],n=[],i=[],a=new L,l=new L(0xffdcaf);function u(r,o,s,c){let l=e.length/3;for(let u=0;u<r;u++){let d=c(ln*u/r);if(e.push(d.x,d.y,d.z),t.push(a.r,a.g,a.b,1),i.push(s),o)continue;let f=l+u,p=l+(u+1)%r;n.push(f-r,p-r,f,f,p-r,p)}}function d(e){let t=new w(e.map(([e,t,n])=>new c(t,e,n)),!1,`catmullrom`),n=new w(e.map(([,,,e,t=0])=>new c(t,0,e)),!1,`catmullrom`),r=(e.length-1)*7;for(let e=0;e<=r;e++){let{x:i,y:o,z:s}=t.getPoint(e/r),{x:l,z:d}=n.getPoint(e/r);u(128,!e,1,e=>{let t=i*Math.sin(e),n=Math.cos(e),r=new c(t,o,s+(d-s)*(.5+.5*n)+l*Math.max(n,0)**2);if(a.setHex(un).convertLinearToSRGB(),o>1&&n>0){let e=(e,n,r,i)=>Math.exp(-(((Math.abs(t)-e)/r)**2+((o-n)/i)**2)),n=e(.25,1.99,.15,.087),i=e(.199,2.065+Math.abs(t)*.26,.169,.053),s=e(.17,1.619,.048,.026);r.z+=.021*i-.022*n-.026*s-.014*e(0,1.36,.15,.04),r.z+=.138*Math.exp(-((t/.475)**4+((o-1.49)/.24)**2)),a.multiplyScalar(1-.35*n-.3*s)}return r})}}d([[-.008,.002,.02,.03],[-.003,.4,-.358,.42],[.082,.553,-.52,.585],[.32,.67,-.64,.72],[.65,.694,-.72,.82],[.82,.685,-.762,.868],[.909,.691,-.774,.89,.019],[.964,.699,-.776,.908,.034],[1.01,.71,-.777,.93,.109],[1.079,.727,-.775,.957,.182],[1.17,.745,-.758,.995,.231],[1.28,.759,-.738,1.042,.246],[1.44,.762,-.692,1.096,.205],[1.605,.749,-.64,1.123,.132],[1.79,.693,-.59,1.1,.024],[1.99,.648,-.49,1.028],[2.16,.601,-.424,.952],[2.32,.525,-.32,.847],[2.47,.375,-.16,.672],[2.565,.2,.006,.47],[2.6,.002,.235,.24]]);function f(t,n,r=!1,i=0,o=0){let s=new w(t.map(([e,t,n])=>new c(e,t,n)),!1,`catmullrom`),l=s.points.map(e=>e.clone()),d=new w(t.map(([,,,e])=>new c(0,e,0)),!1,`catmullrom`),f=new c,p=new c,m=new c,h=new c,g=t.length*4,_=r?30:20,y=e.length/3,b=[];function x(e){e||p.set(0,0,1),s.getPoint(e/g,h),s.getTangent(e/g,m),Math.abs(p.dot(m))>.9999&&p.set(0,1,0),f.crossVectors(p,m).normalize(),p.crossVectors(m,f).normalize()}for(let e=0;e<=g;e++){x(e);let t=Math.max(1e-4,d.getPoint(e/g).y);u(_,!e,i,e=>{let i=r?Math.exp(-40*Math.sin(e-o)**2)*.22:0;a.setHex(n).convertLinearToSRGB().multiplyScalar(1-i*2);let s=-Math.sin(e)*t,c=Math.cos(e)*t*(1-i);return b.push(s,c),h.clone().addScaledVector(f,s).addScaledVector(p,c)})}let S=new c;return(e,t,n=1)=>{s.points.forEach((n,r)=>n.lerpVectors(l[r],t[r],e));let r=0,i=y;for(let e=0;e<=g;e++){x(e);for(let e=0;e<_;e++)S.copy(h).addScaledVector(f,n*b[r++]).addScaledVector(p,n*b[r++]),v.setXYZ(i++,S.x,S.y,S.z)}}}for(let e of[-1,1])for(let t=0;t<=42;t++){let n=t/42,r=Math.sin(Math.PI*n)**.68;u(48,!t,-1,t=>{let i=Math.cos(t),o=-e*Math.sin(t)*r,s=Math.max(0,i)**3*r,u=Math.min(1,Math.max(0,(i*r-.564-.15*o)*9));return a.setHex(dn).lerp(l,u).convertLinearToSRGB(),a.multiplyScalar(1-.31*s),new c(e*(.465+n*.46-.069*o*e),2.16+.211*n+.135*o+.061*r,.179-.07*n+.104*i*r-.119*s)})}let p=ee(),m=[-1,1].map(e=>{let t=f([[.33*e,.187,.07,.01],[.337*e,.248,.29,.25],[.304*e,.399,.585,.269],[.221*e,.631,.83,.213],[.18*e,.724,.969,.02]],un,!1,2),n=f([[.147*e,.078,1.12,.02],[.15*e,.144,1.116,.125],[.166*e,.355,1.071,.14],[.196*e,.66,1.01,.182],[.202*e,.758,.998,.172],[.205*e,.837,.994,.103],[.205*e,.862,.993,.001]],un),r=f([[.148*e,.002,1.15,.01],[.148*e,.014,1.15,.12],[.148*e,.06,1.143,.128],[.15*e,.135,1.12,.119],[.152*e,.162,1.115,.025]],fn,!0),i=.708-.05*e,a=f([[.431*e,1.23,-.086,.04],[.558*e,1.138,.179,.223],[.6*e,.925,.524,.208],[.562*e,.755,.789,.181],[.455*e,.704,1.042,.165],[.3*e,i,1.154,.155],[.166*e,i,1.192,.132],[.114*e,i,1.206,.024]],un),o=1.236-.049*e,s=f([[.222*e,i,1.17,.035],[.154*e,i,o-.021,.127],[.09*e,i,o,.135],[.022*e,i,o+.017,.106],[-.016*e,i,o+.02,.002]],fn,!0,-2,e<0?.94:.18),l=new c(.315*e,.26,0),u=new c(.56*e,1.135,.11),d=(e,t,n)=>e.clone().lerp(t,n);return(i,o,f,p,m,h)=>{let g=Math.min(1,i*13);o.lerp(new c(.21*e,.71,.97),1-i),t(g,[l,d(l,o,.25),d(l,o,.59),d(l,o,.88),d(l,o,1.19)],1-.17*i),n(g,[d(f,p,.48),f,d(f,o,.38),d(f,o,.8),o,d(f,o,1.15),d(f,o,1.21)]),r(g,[p,d(p,f,.09),d(p,f,.42),f,d(p,f,1.16)]);let _=e=>d(m,h,e),v=d(m,d(u,h,.5),.17);a(i,[new c(.42*e,1.2,0),u,d(u,m,.64),v,_(.37),_(.77),h,_(1.1)]),s(i,[_(.89),h,_(1.17),_(1.31),_(1.38)])}}),h=f([[.521,.226,.037,.021],[.642,.12,.132,.029],[.682,.038,.255,.03],[.627,.025,.392,.024],[.578,.04,.588,.016]],un),g=f([[.618,.047,.462,.005],[.594,.056,.57,.056],[.549,.067,.661,.073],[.484,.071,.745,.007]],dn),_=ee(),v=_.getAttribute(`position`);v.setUsage(o);let y=_.getAttribute(`normal`);y.setUsage(o);let b=y.clone(),x=new O({uniforms:{face:{value:pn(`seated`)},gasp:{value:pn(`startled`)},scowl:{value:pn(`annoyed`)},flying:{value:0},surprise:{value:0},upright:{value:0}},vertexShader:mn,fragmentShader:hn}),C=new s,T=new I(_,x);T.frustumCulled=!1,C.add(new I(p,x),T);function E(e,t,n,r=0){x.uniforms.upright.value=e,x.uniforms.surprise.value=t,x.uniforms.flying.value=r,e===0?(v.copyArray(_.getAttribute(`rest`).array),y.copyArray(b.array),y.needsUpdate=!0):(h(e,[new c(.37,.26,-.36),new c(.42,.24,-.63),new c(.38,.2,-.81),new c(.27+n*.5,.15,-.98),new c(.16+n,.09,-1.15)]),g(e,[new c(.23+n*.7,.13,-1.05),new c(.16+n,.09,-1.15),new c(.11+n,.05,-1.22),new c(.04+n,0,-1.32)]),_.computeVertexNormals()),v.needsUpdate=!0}return{body:C,sides:m,pose:E};function ee(){let a=new S;a.setAttribute(`position`,new r(e,3)),a.setAttribute(`rest`,new r(e,3)),a.setAttribute(`pigment`,new r(t,4)),a.setAttribute(`region`,new r(i,1)),a.setIndex(n),a.computeVertexNormals();let o=a.getAttribute(`normal`),s=a.getAttribute(`pigment`),l=new c,u=new c,d=[[0,1.78,.225,.65],[0,1.493,.844,.473],[0,.637,0,.65],[.562,.755,.789,.181],[.355,.702,1.14,.15],[.109,.708,1.23,.123],[.2,.695,1.01,.172],[.185,.492,1.049,.15],[.304,.399,.585,.25]];for(let t=0;t<s.count;t++){let n=e[t*3],r=e[t*3+1],i=e[t*3+2];if(l.fromBufferAttribute(o,t),Math.abs(n)>.4&&r>.74&&r<1.44&&i>-.21&&i<.86){u.set(n,-.1,.67*(i-.12)).normalize();let e=Math.min(1,(r-.74)/.29,(1.44-r)/.16,(i+.21)/.3,(.86-i)/.36,(Math.abs(n)-.4)/.12);l.lerp(u,e*e*(3-2*e)).normalize(),o.setXYZ(t,l.x,l.y,l.z)}let a=1;for(let[e,t,o,s]of d){let c=(n<0?-e:e)-n,u=t-r,d=o-i,f=Math.max(s*s,c*c+u*u+d*d),p=Math.max(0,l.x*c+l.y*u+l.z*d+.15*s);a*=1-.5*p*s*s/(f*Math.sqrt(f))}s.setW(t,a)}return e.length=n.length=t.length=i.length=0,a}}function _n(){let e=new I(new M(3.2,3.2),new O({transparent:!0,depthWrite:!1,uniforms:{upright:{value:0},strength:{value:1},feet:{value:[new c(-.148,0,1.15),new c(.148,0,1.15)]}},vertexShader:`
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
    `}));return e.rotation.x=-Math.PI/2,e.position.set(0,.016,.35),e}function vn(){let e=new s,t=_n(),n=gn();e.name=`Boà`,e.add(n.body,t);let r=-.255;return e.position.set(1.704*Math.sin(r),0,1.704*Math.cos(r)),e.rotation.y=r,{root:e,shadow:t,...n}}function yn(e){let t=new s,n=new v(new se(1,16,12),new C({shininess:55,specular:0xffe9b8}),e.length),r=new v(new oe(.2,.25,.24,8),new N({color:0xe6b253}),e.length),i=new R;return e.forEach(({position:e,radius:t,color:a},o)=>{i.position.copy(e),i.scale.setScalar(t),i.updateMatrix(),n.setMatrixAt(o,i.matrix),n.setColorAt(o,new L(a)),i.position.y+=t,i.updateMatrix(),r.setMatrixAt(o,i.matrix)}),t.add(n,r),t}function bn(e){let t=new s,n=[],i=[];t.position.y=22.15;let a=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],o=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new c(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let r=o[e],s=o[(e+1)%10];n.push(0,0,t*.36,r.x,r.y,0,s.x,s.y,0);let c=new L(a[e*3%5]);i.push(1,.98,.77,c.r,c.g,c.b,c.r,c.g,c.b)}e.add(new c(0,0,t*.4),8.2,!0)}for(let t=0;t<o.length;t+=2)e.add(o[t],1.32);let l=new S;l.setAttribute(`position`,new r(n,3)),l.setAttribute(`color`,new r(i,3));let u=new I(l,new N({side:2,vertexColors:!0}));return t.add(u,e.create()),t}var xn=Math.PI*2;function Sn(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var Cn=class{positions=[];settings=[];random=G(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}garland(e){let t=new s,n=Sn(e),i=[],a=[],o=[],c=[0];for(let e=1;e<n.length;e++)c.push(c[e-1]+n[e].distanceTo(n[e-1]));let u=c[c.length-1],d=Math.round(u/.32)*4,f=1,p=0,h=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=d;e++){let t=e/d*u;for(;c[f]<t;)f++;let r=c[f]-c[f-1],s=n[f-1].clone().lerp(n[f],(t-c[f-1])/r),l=Math.atan2(s.x,s.z);p+=Math.atan2(Math.sin(l-h),Math.cos(l-h))/xn,h=l,a.push(s.x,s.y,s.z);let m=e%4==0;m&&i.push(s),o.push(p,+!!m)}let g=new v(new m(.057),new C({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),i.length),_=new E;i.forEach((e,t)=>g.setMatrixAt(t,_.makeTranslation(e)));let b=new y(new S().setFromPoints(n),new l({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),x=new S;x.setAttribute(`position`,new r(a,3)),x.setAttribute(`settings`,new r(o,2));let w=new O({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `});return t.add(b,g,new k(x,w)),t}create(){let e=new S;e.setAttribute(`position`,new r(this.positions,3)),e.setAttribute(`settings`,new r(this.settings,3));let t=new O({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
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
      `});return new k(e,t)}};function wn(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=G(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new F(e);return s.colorSpace=te,s.anisotropy=4,s}var Tn=Math.PI*2,En=new c(0,1,0);function Dn(){return new O({vertexShader:`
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
    `})}function On(e){let t=G(9487),n=new s,i=[],a=[],o=[];function l(e,t,n,r){let s=i.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=r(u,Tn*l/t);if(i.push(d.x,d.y,d.z),a.push(l/t,u*n),c===e||l===t)continue;let f=s+c*(t+1)+l,p=f+t+1;o.push(f,p,f+1,f+1,p,p+1)}}l(76,72,e,(t,n)=>{let r=t**1.8*e-.07,i=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),a=(.92-.86*t**1.8+i)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new c(a*Math.cos(n),r,a*Math.sin(n))});let u=document.createElement(`canvas`);u.width=u.height=512;let d=u.getContext(`2d`);d.translate(256,256),d.scale(32,32);let f=d.createRadialGradient(0,0,.6,0,0,2.6);f.addColorStop(0,`#101526cd`),f.addColorStop(1,`#10152600`),d.fillStyle=f,d.fillRect(-3,-3,6,6),d.lineCap=`round`,d.filter=`blur(5px)`,d.strokeStyle=`#18233466`;function p(e,t){let n=new w(e),r=new c;l(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),En).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let i=n.getPoints(20);i.slice(1).forEach((e,n)=>{d.beginPath(),d.moveTo(i[n].x,i[n].z),d.lineTo(e.x,e.z),d.lineWidth=t*2.45*(1-n/20),d.stroke()})}for(let e=0;e<9;e++){let n=Tn*(e+t()*.42)/9,r=4.32+t()*2.35,i=(t()-.5)*.66,a=e===2?-.2:e===3?.235:0,o=(e,t,r=0)=>{let i=n+r+a*Math.max(0,Math.min(1,3.5-e));return new c(Math.cos(i)*e,t,Math.sin(i)*e)},s=o(r*.49,.07+.16*t(),i);if(p([o(.31,1.42),o(.97,.68),o(1.79,.21,i*.38),s,o(r*.77,.045,i*.63),o(r,-.12,i+.11)],.7+.34*t()),e%3!=0){let t=i+(e%2?-.25:.25);p([s,o(r*.62,.09,t),o(r*.82,.034,t+.05),o(r*.91,-.1,t)],.31)}}let m=new S;m.setAttribute(`position`,new r(i,3)),m.setAttribute(`uv`,new r(a,2)),m.setIndex(o),m.computeVertexNormals();let h=new I(new M(16,16),new N({map:new F(u),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.012,n.add(new I(m,Dn()),h),n}var kn=Math.PI*2,An=3.05,jn=class{positions=[];colors=[];uvs=[];indices=[];random=G(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new S;return e.setAttribute(`position`,new r(this.positions,3)),e.setAttribute(`uv`,new r(this.uvs,2)),e.setAttribute(`color`,new r(this.colors,3)),e.setIndex(this.indices),new I(e,new N({map:wn(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function Mn(e,t){let n=[new c(-.18,21.1,0)];for(let r=1;r<=62;r++){let i=Math.sqrt(1+3*r/62)-1,a=kn*(7.5*i-.25),o=.83*i+.17*i*i,s=.22+7.23*o**.89,l=new c(s*Math.sin(a),21.1-19.23*o,s*Math.cos(a)),u=t.reduce((e,t)=>t.distanceToSquared(l)<e.distanceToSquared(l)?t:e);l.lerp(u,.12);let d=l.clone().sub(u);e.add(u,Math.atan2(d.z,d.x),Math.hypot(d.x,d.z)+.11,d.y+.09,-.28,.23,r%3,.94),n.push(l)}return n}function Nn(){let e=new s,t=G(251225),n=G(771),r=new jn,i=new Cn,a=[],o=[],l=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],u=new s;u.position.y=An;let d=vn();e.add(On(24.05),d.root,u);function f(e,s,u){let d=.58+.09*u,f=.14+u*(.13+.09*t()),p=(t()-.5)*.24,m=t()*2.65;function h(t){let n=e+p*(1-t);return new c(Math.cos(n)*u*t,s+f*(1-t)-.33*d*Math.sin(t*Math.PI),Math.sin(n)*u*t)}let g=Math.ceil(3+u*.74);for(let n=0;n<g;n++){let a=.09+.78*n/g,o=h(a),s=(.25+.75*a)*(.68+t()*.55);for(let n of[-1,1]){let l=e+n*(.54+t()*.75-.26*a),f=Math.min(d*(1.35+t()*.85),(1.17-a)*u+.28),p=Math.min(3,Math.floor(m+t()*1.35)),h=f*(t()*.42-.46);if(r.add(o,l,f,h,.23,t()-.5,p,s),t()<.24&&a>.23){let e=o.clone().add(new c(Math.cos(l)*f*.83,h*.8+.06,Math.sin(l)*f*.83));i.add(e,.82+t()*.78)}}n%2==0&&r.add(o,e,d*1.42,d*.25,-.45,t()*.6-.3,Math.floor(m),s)}let _=h(1);a.push(h(.86));let v=h(Math.max(.03,1-1.46*d/u));r.add(v,e,v.distanceTo(_)+.25,_.y-v.y+.23,-.48,t()*.42-.21,Math.ceil(m),.93);for(let t of[-1,1]){let i=h(.88+n()*.08),a=d*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(i.add(_.clone().setY(_.y+.18),1.26+t()*.84),t()<.54&&u>1.05){let e=(.14+t()*.13)*Math.min(1,u/2.5+.3),n=h(.87+.12*t());n.y-=e*1.15,o.push({position:n,radius:e,color:l[Math.floor(t()*l.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)f(o+kn*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new c(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let p=Mn(r,a),m=new Cn,h=bn(m);return u.add(r.mesh(),yn(o),h,i.create(),i.garland(p)),{tree:e,lights:i,star:h,starLights:m,boa:d}}var Pn=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,Q=document.querySelector(`#world`),Fn=document.querySelector(`#stage`),In=document.querySelector(`#hint`),Ln=document.querySelector(`#focus`),Rn=document.querySelector(`#reset`),zn=document.querySelector(`#fullscreen`),Bn=document.querySelector(`.controls`),$=matchMedia(`(prefers-reduced-motion: reduce)`);function Vn(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function Hn(n){let r=new t({canvas:Q,context:n,antialias:!0});r.setClearColor(398127);let i=new re,a=!0,o=new g().load(Pn,()=>{i.background=o,s(),a=!0});o.colorSpace=te;function s(){if(!o.image)return;let e=innerWidth/innerHeight/(o.image.width/o.image.height);o.repeat.set(Math.min(e,1),Math.min(1/e,1)),o.offset.set((1-o.repeat.x)/2,(1-o.repeat.y)/2)}let l=new ne(32,1,.2,600),{tree:u,lights:m,star:h,starLights:v,boa:y}=Nn(),b=Ge(y),x=new _(0xc3edff,2.85);x.position.set(-10,13,6);let S=new _(0xffca77,2.25);S.position.set(6,5,8),i.add(Te(),u,x,S,new d(0xebf6ff,4482958,1.4)),h.visible=!1;let C=sn(r,i);h.visible=!0;let w=Pt(),T=cn(),E=_t(),ee=ut(h);i.add(C.points,w.whale,w.bubbles,T.sparks,E.bursts);let D=new e(l,Fn);D.zoomToCursor=!0,D.screenSpacePanning=!0;let O=1.35*he;D.cursor.set(0,3.6,0),D.maxTargetRadius=O,D.enableDamping=!$.matches,D.dampingFactor=.085,D.minPolarAngle=.05,D.maxPolarAngle=Math.PI-.05,D.zoomSpeed=1.04,D.rotateSpeed=.65;let k=Math.PI/2-.14,A=new c,j=new le,M=0,N=0,ie=!1,P=!1,F=new le,L=new c,R=new c,oe=new c(0,4.95,0),se=new c(0,11.5+An/2,0);function ce(e){l.position.setFromSpherical(e).add(D.target),D.update()}function ue(){s(),a=!0;let e=M,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),l.aspect=t,l.updateProjectionMatrix(),M=Math.max(88,4*he/t),N=Math.max(53,32/t),D.minDistance=2.5,D.maxDistance=2*M,e===0?(D.target.copy(oe),ce(new le(M,k,0))):(P=!1,j.setFromVector3(A.subVectors(l.position,D.target)),j.radius*=M/e,ce(j))}ue(),window.addEventListener(`resize`,ue);function z(){P=!1;let e=l.position.clone(),t=D.target.clone();D.enableDamping=!1,D.update(),D.target.copy(t),l.position.copy(e),D.update(),D.enableDamping=!$.matches}function B(e){if(!D.enabled)return;In.style.opacity=`0`,z();let t=e?D.getAzimuthalAngle():0;R.copy(e?se:oe),F.set(e?N:M,e?1.49:k,t),L.setFromSpherical(F),P=!0}D.addEventListener(`start`,()=>{P=!1,In.style.opacity=`0`});let V=new ae,H=[];i.traverse(e=>{e instanceof I&&e!==w.bubbles&&H.push(e)}),i.add(ee.group),Fn.addEventListener(`dblclick`,e=>{if(!D.enabled||e.button!==0)return;z();let t=new f(2*e.clientX/Q.clientWidth-1,1-2*e.clientY/Q.clientHeight);V.setFromCamera(t,l);let n=V.intersectObjects(H,!1)[0];if(n)R.copy(n.point);else{let e=R.copy(D.target).project(l).z;R.set(t.x,t.y,e).unproject(l)}R.sub(D.cursor).clampLength(0,O).add(D.cursor),F.setFromVector3(A.subVectors(l.position,D.target)),n&&(F.radius=p.clamp(n.distance,D.minDistance,D.maxDistance)),L.setFromSpherical(F),P=!0}),Fn.addEventListener(`contextmenu`,e=>e.preventDefault()),Fn.addEventListener(`wheel`,e=>{D.enabled||e.preventDefault()},{passive:!1}),Ln.addEventListener(`click`,()=>B(!ie)),Rn.addEventListener(`click`,()=>B(!1)),document.fullscreenEnabled&&(zn.hidden=!1,zn.addEventListener(`click`,async()=>{if(D.enabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{zn.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{Vn(zn,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),Q.addEventListener(`keydown`,e=>{if(D.enabled){if(e.key===`Home`)return B(!1);switch(j.setFromVector3(A.subVectors(l.position,D.target)),e.key){case`ArrowLeft`:j.theta-=.1;break;case`ArrowRight`:j.theta+=.1;break;case`ArrowUp`:j.phi-=.08;break;case`ArrowDown`:j.phi+=.08;break;case`+`:case`=`:j.radius*=.9;break;case`-`:j.radius/=.9;break;default:return}e.preventDefault(),P=!1,In.style.opacity=`0`,ce(j)}});let U=0,de=0,fe=0,W=0,G;function pe(e){D.enabled=!e,Bn.hidden=e,In.hidden=e,Q.classList.toggle(`playing`,e);for(let t of[Ln,Rn,zn])t.disabled=e}let me=vt(Fn,l,w,y,e=>{G||(z(),G=e===`boa`?b:new tn(w,h,D.getAzimuthalAngle(),de),G===b&&(w.whale.visible=w.bubbles.visible=!1),pe(!0),W=0,a=!0,me(!0))});D.addEventListener(`change`,()=>{a=!0}),$.addEventListener(`change`,()=>{D.enableDamping=!$.matches,a=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-U,G&&W>0?200:80);if(!P&&!a&&(G?t<15:$.matches||t<32))return;if(U=e,a=!1,P){j.setFromVector3(A.subVectors(l.position,D.target));let e=$.matches?1:1-Math.exp(-t/175),n=F.theta-j.theta;j.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,j.phi=p.lerp(j.phi,F.phi,e),j.radius=p.lerp(j.radius,F.radius,e),D.target.lerp(R,e),A.setFromSpherical(j).distanceTo(L)<.03&&D.target.distanceTo(R)<.01&&(P=!1,j.copy(F),D.target.copy(R)),ce(j)}else D.enabled&&D.update();let n=D.getDistance()<(M+N)/2;ie!==n&&(ie=n,Vn(Ln,ie?`Thu nhỏ`:`Ngắm cây thông`),Ln.setAttribute(`aria-pressed`,String(ie)));let o=$.matches?0:e*.001;m.update(o,Q.height),v.update(o,Q.height),C.update($.matches?0:t*.001,Q.height),G&&(W+=t*.001),G!==b&&(!$.matches||G)&&(de+=t*.001);let s=G instanceof tn?G:void 0;s?(s.pose(W,de,w,h),W>=s.end&&(fe=s.phase,G=s=void 0)):G||w.update(de,fe),T.update(s,W,w,h,Q.height),E.update(s,W,Q.height);let c=G?G.frame(W,l,D.target):l;ee.update(s,W,Q.height,c),G===b&&c===l&&(w.whale.visible=w.bubbles.visible=!0,W>=b.end&&(G=void 0)),!G&&!D.enabled&&pe(!1),r.render(i,c),me(!!G)})}var Un=Q.getContext(`webgl2`,{antialias:!0});Un?Hn(Un):(In.hidden=!0,Bn.hidden=!0,document.querySelector(`#error`).hidden=!1);