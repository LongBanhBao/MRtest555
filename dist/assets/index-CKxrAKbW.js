import{n as e,r as t,t as n}from"./three-renderer-D0wIM_u9.js";import{$ as r,$t as i,C as a,Dn as o,E as s,G as c,J as l,L as u,N as d,P as f,Q as p,R as m,Y as h,Zt as g,a as _,an as v,cn as y,d as b,dn as x,g as S,it as C,j as w,l as T,lt as E,mn as D,ot as O,s as k,sn as ee,un as A,y as j,z as M}from"./three-core-Ct9n0grS.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function N(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var P=new n,F=320,I=12.6,L=16.8;function R(e){return I+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function z(e,t){let n=[],r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=F;o++){let s=o/F,c=t(s*2*Math.PI,a);if(n.push(c.x,c.y,c.z),r.push(s,a/e),a===e||o===F)continue;let l=a*321+o,u=l+F+1;i.push(l,l+1,u,u,l+1,u+1)}let a=new _;return a.setAttribute(`position`,new s(n,3)),a.setAttribute(`uv`,new s(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function B(){return z(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),i=e+n*.31+.05*Math.sin(e*5+n*8),a=Math.cos(i),s=Math.sin(i),c=Math.sin(Math.PI*n)**.65,l=Math.abs(P.noise(8*a,8*s,2*n+5)),u=P.noise(3.4*a,3.4*s,3*n),d=P.noise(28*a,28*s,5*n),f=(1-n**1.58)**1.04,p=Math.max(0,(R(e)-.13)*f+c*(u*2.9-l*2.6+d*.73-.38)),m=-.18-L*n+c*(P.noise(6*a,6*s,4*n)*1.24+d*.42);return new o(p*Math.cos(e)+r*1.28,m,p*Math.sin(e)-r*.67)})}function V(){return z(7,(e,t)=>{let n=R(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,i=.19*P.noise(11*Math.cos(e),11*Math.sin(e),2),a=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],s=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],c=Math.max(0,(t-2)/5);return new o(a*Math.cos(e),s+c*(r+i),a*Math.sin(e))})}var H=`
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,U=`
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
`,W=U+`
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
`,G=U+`
  void main() {
    vec2 p = vPosition.xz;
    float d = length(p);
    vec3 N = normalize(vNormal);
    float crystal = noise2(p * 98.);
    float drift = fbm(p * 1.45) + .14 * noise2(p * 16.);
    float light = clamp(.24 + .55 * N.y - .19 * N.x + .11 * drift, 0., 1.);
    vec3 snow = mix(vec3(.26,.57,.85), vec3(.94,.99,1.), light);
    float shade = smoothstep(4.6, 9.8, d + (drift - .5) * 1.6);
    float moon = smoothstep(4., 9., length(p - vec2(2.7, -1.8)) + drift);
    snow *= mix(vec3(.12,.24,.44), vec3(.84,.94,1.), shade);
    snow *= mix(vec3(.76,.85,.97), vec3(1.), moon);
    float glow = exp(-pow(abs(d-7.) * .58, 2.)) * (.24 + .76 * fbm(p * 1.1));
    snow += vec3(.43,.22,.055) * glow;
    snow += .065 * (drift - .55) + .032 * (crystal - .5);
    snow += .17 * smoothstep(.94, 1., crystal) * shade;
    gl_FragColor = vec4(snow, 1.);
  }
`;function te(){let e=new w,t=N(204),n=Uint8Array.from({length:65536},()=>t()*256),r=new j(n,256,256,g);r.minFilter=r.magFilter=M,r.wrapS=r.wrapT=i,r.needsUpdate=!0;let a={grainMap:{value:r}};e.add(new l(B(),new y({vertexShader:H,fragmentShader:W,uniforms:a})),new l(V(),new y({vertexShader:H,fragmentShader:G,uniforms:a})));let o=new f(new b(1,1,6),new h({color:9557750}),230),s=new C;for(let e=0;e<o.count;e++){let n=t()*Math.PI*2,r=R(n)-.055,i=.19+t()**3*1.2,a=.022+i*.067;s.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),s.rotation.set(Math.PI+t()*.08,n,.07*t()),s.scale.set(a,i,a),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}return e.add(o),e}function ne(e){let t=new w,n=new f(new A(1,16,12),new r({shininess:55,specular:0xffe9b8}),e.length),i=new f(new S(.2,.25,.24,8),new h({color:0xe6b253}),e.length),a=new C;return e.forEach(({position:e,radius:t,color:r},o)=>{a.position.copy(e),a.scale.setScalar(t),a.updateMatrix(),n.setMatrixAt(o,a.matrix),n.setColorAt(o,new T(r)),a.position.y+=t,a.updateMatrix(),i.setMatrixAt(o,a.matrix)}),t.add(n,i),t}function re(e){let t=new w,n=[],r=[],i=new o(0,22.15,0),a=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],c=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new o(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let i=c[e],o=c[(e+1)%10];n.push(0,0,t*.36,i.x,i.y,0,o.x,o.y,0);let s=new T(a[e*3%5]);r.push(1,.98,.77,s.r,s.g,s.b,s.r,s.g,s.b)}e.add(i.clone().setZ(t*.4),8.2,!0)}for(let t=0;t<c.length;t+=2)e.add(c[t].clone().add(i),1.32);let u=new _;u.setAttribute(`position`,new s(n,3)),u.setAttribute(`color`,new s(r,3));let d=new l(u,new h({side:2,vertexColors:!0}));d.position.copy(i);let f=new l(new S(.058,.09,1.27,10),new h({color:0xffcf56}));return f.position.y=21.32,t.add(d,f),t}var ie=class{positions=[];settings=[];random=N(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}create(){let e=new _;e.setAttribute(`position`,new s(this.positions,3)),e.setAttribute(`settings`,new s(this.settings,3));let t=new y({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
        attribute vec3 settings;
        uniform float seconds;
        uniform float height;
        varying vec3 bulb;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.);
          float phase = settings.y;
          float pulse = .5 + .5 * sin(seconds * (1.55 + .6 * sin(phase * 13.)) + phase);
          bulb = vec3(pulse, settings.z, phase);
          gl_PointSize = max(3., settings.x * height * projectionMatrix[1][1] / (-2. * view.z));
          gl_Position = projectionMatrix * view;
        }
      `,fragmentShader:`
        varying vec3 bulb;
        void main() {
          vec2 uv = gl_PointCoord - .5;
          float d = length(uv);
          if (d > .5) discard;
          bool star = bulb.y > 1.;
          float flicker = star ? .78 + .12 * bulb.x : .38 + .53 * bulb.x;
          float core = 1. - smoothstep(.014, .047, d);
          float glow = exp(-15. * d) + .063 * exp(-4.8 * d);
          float ray = exp(-min(abs(uv.x), abs(uv.y)) * 138.) * exp(-8. * d);
          vec3 amber = mix(vec3(1.,.33,.045), vec3(1.,.77,.32), .5 + .5 * sin(bulb.z * 5.));
          vec3 light = amber * glow * (star ? .84 : .87) + vec3(1.,.94,.68) * core * 2.2;
          light += ray * bulb.y * vec3(1.,.82,.45) * (star ? 1. : 2.4 * pow(bulb.x, 3.));
          gl_FragColor = vec4(light * flicker * (1. - smoothstep(.36,.5,d)), 1.);
        }
      `});return new E(e,t)}};function ae(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=N(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new k(e);return s.colorSpace=v,s.anisotropy=4,s}var K=Math.PI*2,oe=class{positions=[];colors=[];uvs=[];indices=[];random=N(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new _;return e.setAttribute(`position`,new s(this.positions,3)),e.setAttribute(`uv`,new s(this.uvs,2)),e.setAttribute(`color`,new s(this.colors,3)),e.setIndex(this.indices),new l(e,new h({map:ae(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function se(){let e=new w,t=N(251225),n=N(771),r=new oe,i=new ie,a=[],s=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],c=new l(new S(.07,.56,21,14),new p({color:5518630}));c.position.y=10.5,e.add(c);function d(e,c,l){let u=.58+.09*l,d=.14+l*(.13+.09*t()),f=(t()-.5)*.24,p=t()*2.65;function m(t){let n=e+f*(1-t);return new o(Math.cos(n)*l*t,c+d*(1-t)-.33*u*Math.sin(t*Math.PI),Math.sin(n)*l*t)}let h=Math.ceil(3+l*.74);for(let n=0;n<h;n++){let a=.09+.78*n/h,s=m(a),c=(.25+.75*a)*(.68+t()*.55);for(let n of[-1,1]){let d=e+n*(.54+t()*.75-.26*a),f=Math.min(u*(1.35+t()*.85),(1.17-a)*l+.28),m=Math.min(3,Math.floor(p+t()*1.35)),h=f*(t()*.42-.46);if(r.add(s,d,f,h,.23,t()-.5,m,c),t()<.24&&a>.23){let e=s.clone().add(new o(Math.cos(d)*f*.83,h*.8+.06,Math.sin(d)*f*.83));i.add(e,.82+t()*.78)}}n%2==0&&r.add(s,e,u*1.42,u*.25,-.45,t()*.6-.3,Math.floor(p),c)}let g=m(1),_=m(Math.max(.03,1-1.46*u/l));r.add(_,e,_.distanceTo(g)+.25,g.y-_.y+.23,-.48,t()*.42-.21,Math.ceil(p),.93);for(let t of[-1,1]){let i=m(.88+n()*.08),a=u*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(i.add(g.clone().setY(g.y+.18),1.26+t()*.84),t()<.54&&l>1.05){let e=(.14+t()*.13)*Math.min(1,l/2.5+.3),n=m(.87+.12*t());n.y-=e*1.15,a.push({position:n,radius:e,color:s[Math.floor(t()*s.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)d(o+K*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new o(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let f=[];for(let e=0;e<9;e++){let n=2.05+e*2.16,r=7.48*(1-(n-1.16)/19.98)**.89,a=Math.round(r*19),s=Math.round(3+r*1.13),c=[];for(let l=0;l<a;l++){let u=K*l/a,d=Math.cos(u*s+e*2.8),f=r*(.985+.037*Math.sin(5*u+e))+.15-d*.12,p=d*(.13+r*.034)+.2*Math.cos(u*2+e),m=new o(Math.cos(u)*f,n+p,Math.sin(u)*f);c.push(m),i.add(m,1.03+t()*.57)}c.forEach((e,t)=>f.push(e,c[(t+1)%c.length]))}return e.add(new m(new _().setFromPoints(f),new u({color:0xffc15d,opacity:.43,transparent:!0,depthWrite:!1}))),e.add(r.mesh(),ne(a),re(i),i.create()),{tree:e,lights:i}}var ce=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,q=document.querySelector(`#world`),J=document.querySelector(`#hint`),Y=document.querySelector(`#focus`),le=document.querySelector(`#reset`),X=document.querySelector(`#fullscreen`),Z=matchMedia(`(prefers-reduced-motion: reduce)`);function Q(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function ue(n){let r=new t({canvas:q,context:n,antialias:!0});r.setClearColor(398127);let i=new ee,s=!0,l=new D().load(ce,()=>{i.background=l,u(),s=!0});l.colorSpace=v;function u(){if(!l.image)return;let e=innerWidth/innerHeight/(l.image.width/l.image.height);l.repeat.set(Math.min(e,1),Math.min(1/e,1)),l.offset.set((1-l.repeat.x)/2,(1-l.repeat.y)/2)}let f=new O(32,1,.2,600),{tree:p,lights:m}=se(),h=new a(0xc3edff,2.85);h.position.set(-10,13,6);let g=new a(0xffca77,2.25);g.position.set(6,5,8),i.add(te(),p,h,g,new d(0xebf6ff,4482958,1.4));let _=new e(f,q);_.enablePan=!1,_.enableDamping=!Z.matches,_.dampingFactor=.085,_.minPolarAngle=.17,_.maxPolarAngle=2.31,_.zoomSpeed=1.04,_.rotateSpeed=.65;let y=Math.PI/2-.19,b=new o,S=new x,C=0,w=0,T=!1,E=!1,k=new x,A=new o;function j(e){return c.lerp(4.05,11.2,c.smoothstep(C-e,0,C-w))}function M(e){_.target.set(0,j(e.radius),0),f.position.setFromSpherical(e).add(_.target),_.update()}function N(){u(),s=!0;let e=C,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),f.aspect=t,f.updateProjectionMatrix(),C=Math.max(79,51/t),w=Math.max(47.5,31.5/t),_.minDistance=16,_.maxDistance=1.48*C,e===0?M(new x(C,y,0)):(E=!1,S.setFromVector3(b.subVectors(f.position,_.target)),S.radius*=C/e,M(S))}N(),window.addEventListener(`resize`,N);function P(e){J.style.opacity=`0`,_.update();let t=e?_.getAzimuthalAngle():0;k.set(e?w:C,e?1.49:y,t),A.setFromSpherical(k),E=!0}_.addEventListener(`start`,()=>{E=!1,J.style.opacity=`0`}),Y.addEventListener(`click`,()=>P(!T)),le.addEventListener(`click`,()=>P(!1)),document.fullscreenEnabled&&(X.hidden=!1,X.addEventListener(`click`,async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{X.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{Q(X,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),q.addEventListener(`keydown`,e=>{if(e.key===`Home`)return P(!1);switch(S.setFromVector3(b.subVectors(f.position,_.target)),e.key){case`ArrowLeft`:S.theta-=.1;break;case`ArrowRight`:S.theta+=.1;break;case`ArrowUp`:S.phi-=.08;break;case`ArrowDown`:S.phi+=.08;break;case`+`:case`=`:S.radius*=.9;break;case`-`:S.radius/=.9;break;default:return}e.preventDefault(),E=!1,J.style.opacity=`0`,M(S)});let F=0;_.addEventListener(`change`,()=>{s=!0}),Z.addEventListener(`change`,()=>{_.enableDamping=!Z.matches,s=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-F,80);if(!E&&!s&&(Z.matches||t<32))return;if(F=e,s=!1,E){S.setFromVector3(b.subVectors(f.position,_.target));let e=Z.matches?1:1-Math.exp(-t/175),n=k.theta-S.theta;S.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,S.phi=c.lerp(S.phi,k.phi,e),S.radius=c.lerp(S.radius,k.radius,e),b.setFromSpherical(S).distanceTo(A)<.03&&(E=!1,S.copy(k)),M(S)}else{let e=j(_.getDistance())-_.target.y;_.target.y+=e,f.position.y+=e,_.update()}let n=_.getDistance()<(C+w)/2;T!==n&&(T=n,Q(Y,T?`Thu nhỏ`:`Ngắm cây thông`),Y.setAttribute(`aria-pressed`,String(T))),m.update(Z.matches?0:e*.001,q.height),r.render(i,f)})}var $=q.getContext(`webgl2`,{antialias:!0});$?ue($):(J.hidden=!0,document.querySelector(`.controls`).hidden=!0,document.querySelector(`#error`).hidden=!1);