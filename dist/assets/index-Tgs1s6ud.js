import{n as e,r as t,t as n}from"./three-renderer-cCvO9B9T.js";import{B as r,Bn as i,Cn as a,D as o,Dn as s,E as c,H as l,Hn as u,J as d,K as f,L as p,M as m,O as h,On as g,S as _,Sn as v,U as y,V as b,Vn as x,Wn as S,_ as C,_n as w,_t as T,a as E,at as D,bn as O,c as k,et as A,f as j,ft as M,hn as ee,ht as te,i as N,it as P,j as F,ln as I,mt as L,nt as R,on as ne,pt as z,q as re,rt as B,s as ie,sn as ae,st as oe,u as V,v as se,vn as H,vt as U,wn as ce,y as le,yn as ue,yt as de,z as fe}from"./three-core-DiOXtwEQ.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function W(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var{smoothstep:G,lerp:pe}=A,{sin:me,cos:he,exp:ge}=Math,_e=31.6,ve=3.6;function ye(e,t){let n=Math.max(0,-19-e),r=A.clamp(e,-19,19),i=2*ve/19,a=Math.max(0,e-19);return t.set(r-8*(1-ge(-n/8))+a,_e-ve*(r/19)**2-n+4.347368421052631*(1-ge(-n/7))+a*(.074*a-i),2+14*G(n,0,29)+2.7*G(a,0,6))}var be={M:[[[0,0],[0,5],[9,9],[9,91],[0,95],[0,100],[31,100],[53,39],[74,100],[105,100],[105,95],[96,91],[96,9],[105,5],[105,0],[66,0],[66,5],[75,9],[75,76],[48,0],[44,0],[18,74],[18,9],[28,5],[28,0]]],E:[[[0,0],[0,5],[9,9],[9,91],[0,95],[0,100],[72,100],[73,75],[68,75],[61,92],[31,92],[31,57],[53,57],[58,68],[63,68],[63,37],[58,37],[53,49],[31,49],[31,8],[62,8],[72,28],[77,28],[74,0]]],R:[[[0,0],[0,5],[9,9],[9,91],[0,95],[0,100],[42,100],[71,100,76,90,76,74],[76,59,57,52],[72,42,70,14,88,4],[87,0],[65,0],[53,3,51,43,39,46],[31,46],[31,9],[41,5],[41,0]],[[31,54],[38,54],[58,54,58,92,38,92],[31,92]]],Y:[[[22,0],[22,5],[34,9],[34,44],[7,92],[0,95],[0,100],[42,100],[42,95],[32,92],[51,55],[70,91],[60,95],[60,100],[89,100],[89,95],[81,91],[56,45],[56,9],[68,5],[68,0]]],C:[[[81,75],[76,75],[66,102,25,106,25,51],[25,-3,63,-5,77,26],[82,26],[79,4],[50,-8,1,-4,1,50],[1,94,39,113,80,96]]],H:[[[0,0],[0,5],[9,9],[9,91],[0,95],[0,100],[40,100],[40,95],[31,91],[31,58],[61,58],[61,91],[52,95],[52,100],[92,100],[92,95],[83,91],[83,9],[92,5],[92,0],[52,0],[52,5],[61,9],[61,49],[31,49],[31,9],[40,5],[40,0]]],I:[[[0,0],[0,5],[10,9],[10,91],[0,95],[0,100],[42,100],[42,95],[32,91],[32,9],[42,5],[42,0]]],S:[[[62,74],[57,74],[51,101,14,98,16,80],[17,65,68,59,68,29],[68,3,40,-10,3,4],[1,31],[6,31],[13,-2,54,1,51,22],[48,40,2,41,2,73],[2,99,32,109,61,97]]],T:[[[19,0],[19,5],[31,9],[31,92],[13,92],[5,73],[0,73],[1,100],[83,100],[84,73],[79,73],[71,92],[53,92],[53,9],[65,5],[65,0]]],A:[[[0,0],[0,5],[7,9],[41,100],[51,100],[86,9],[93,5],[93,0],[52,0],[52,5],[62,9],[54,32],[26,32],[18,9],[29,5],[29,0]],[[29,40],[51,40],[40,73]]]};function xe([e,...t]){function n(e,[t,...n]){e.moveTo(t[0],t[1]);for(let[t,r,i,a,o,s]of n)s===void 0?a===void 0?e.lineTo(t,r):e.quadraticCurveTo(t,r,i,a):e.bezierCurveTo(t,r,i,a,o,s);e.closePath()}let r=new ue;n(r,e);for(let e of t){let t=new L;n(t,e),r.holes.push(t)}let i=new F(r,{depth:9,bevelSize:3.55,bevelThickness:4,bevelSegments:4,curveSegments:12});i.computeBoundingBox();let a=i.boundingBox,o=a.max.x-a.min.x;return i.translate(-(a.min.x+a.max.x)/2,-50,-4.5),{geo:i,width:o}}var Se=`
  attribute float order;
  varying float id;
  varying vec3 v, n;
  void main() {
    id = order;
    v = position;
    n = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,Ce=`
  uniform float clock, party, dissolve;
  varying float id;
  varying vec3 v, n;
  void main() {
    float h = v.y * .01 + .5;
    float u = id + v.x*.009;
    float wash = smoothstep(.0, .42, dissolve);
    float burn = smoothstep(.0, .52, dissolve - .41 * (1.-u/14.));
    float cell = fract(sin(dot(floor(v.xy*.46),vec2(12.77,64.31))) * 4257.2);
    if (burn > cell) discard;
    float sweep = fract(.38 * clock - .047 * u - .034 * h);
    float beam = exp(-pow(abs(sweep - .5) * 18., 2.));
    float wink = .5 + .5*cos(clock * 5.3 - u * 1.14);
    vec3 gold = mix(vec3(.82,.318,.044), vec3(1.,.962,.6), smoothstep(-.6,.74,n.y));
    gold += vec3(.9,.62,.43) * pow(abs(sin(h * 8. + n.x * 2. + .68)), 12.);
    vec3 front = id < 4.5 ? mix(vec3(.57,.006,.024),vec3(1.,.224,.115), h)
                          : mix(vec3(.0,.245,.2), vec3(.04,1.,.67), h);
    front += vec3(.27,.18,.122) * smoothstep(.0,.17,h) * (1.-smoothstep(.18,.37,h));
    front += vec3(.32,.265,.17) * exp(-abs(h-.74)*20.);
    float top = smoothstep(8.32,8.49,v.z);
    vec3 c = mix(gold * (.4 + .6*smoothstep(-4.,6.,v.z)), front, top);
    c += vec3(1.,.85,.55) * (beam * (.48 + .38 * party) + .32 * party * wink * wink);
    c = mix(c,vec3(1.3,1.,.63), .48 * wash + .52 * burn);
    gl_FragColor = vec4(c,1.);
  }
`;function we(e,t,n){let r=[],i=[],a=e.attributes.position,o=new x,s=new x,c=new x,l=new x;for(let e=0;e<a.count;e+=3){if(a.getZ(e)<8.49||a.getZ(e+1)<8.49||a.getZ(e+2)<8.49)continue;o.fromBufferAttribute(a,e),s.fromBufferAttribute(a,e+1).sub(o),c.fromBufferAttribute(a,e+2).sub(o);let u=Math.round(.033*l.crossVectors(s,c).length());for(let e=0;e<u;e++){let e=Math.sqrt(n()),a=n();l.copy(o).addScaledVector(s,e*(1-a)).addScaledVector(c,e*a),r.push(l.x,l.y,9),i.push(t,n(),n())}}let u=new E;return u.setAttribute(`position`,new m(r,3)),u.setAttribute(`seed`,new m(i,3)),u}function Te(){let e=new p,t=W(2512),n={clock:{value:0},party:{value:0},dissolve:{value:0},pixels:{value:1}},r=new H({uniforms:n,vertexShader:Se,fragmentShader:Ce}),i=new H({uniforms:n,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 seed;
      uniform float clock, party, dissolve, pixels;
      varying vec3 glow;
      varying float big;
      void main() {
        float time = clock * (1.5 + seed.z) + seed.y * 63.;
        float t = smoothstep(.0, .64, dissolve - .34 * (1. - seed.x/14.) - seed.z * .14);
        vec3 p = position + t * vec3((seed.y-.5)*260. + sin(time)*22., seed.z*240. - 35., 200.*seed.y);
        vec4 view = modelViewMatrix * vec4(p, 1.);
        float sparkle = pow(.5 + .5 * sin(time * 2.), 9.);
        big = step(.959, seed.y) * sparkle * (1. - t);
        float power = (.24 + .76 * sparkle) * (.42 + .58 * party) + .38 * t;
        glow = mix(vec3(1.,.52,.14), vec3(1.,1.,.81),seed.z) * power *
          (1.-smoothstep(.36,1.,t)) * (1.-smoothstep(.83,1.,dissolve));
        float size = length(modelViewMatrix[0].xyz)*pixels*projectionMatrix[1][1]/(-2.*view.z);
        gl_PointSize = clamp((6. + 13.*t + 88.*big)*size, 1.25, 86.);
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      varying vec3 glow;
      varying float big;
      void main() {
        vec2 q = abs(gl_PointCoord-.5);
        float r = length(q);
        float glint = exp(-15.*r) + big * (exp(-6.*r - 98.*min(q.x,q.y)) + .18*exp(-7.*r));
        gl_FragColor = vec4(glow * glint * (2.2 + 2.5*big) * (1.-smoothstep(.38,.5,r)),1.);
      }
    `});e.name=`Merry Christmas`;let a=0,o=[...`MERRYCHRISTMAS`].map((n,o)=>{let{geo:s,width:c}=xe(be[n]);s.setAttribute(`order`,new m(new Float32Array(s.attributes.position.count).fill(o),1));let l=new B(s,r),u=new U(we(s,o,t),i);u.frustumCulled=!1,l.add(u),e.add(l);let d=o===0||o===5?1.17:1,f=a+c*d/2;return a+=c*d+(o===4?57:9),{mesh:l,centre:f,size:d,width:c}}),s=38/(a-9),c=new x,l=new x;function u(e,t,r,i,a,u){n.clock.value=e,n.party.value=i,n.dissolve.value=a,n.pixels.value=u;let d=.53+.47*G(e,1,6.5),f=1-G(e,5.6,8.6);for(let[n,{mesh:i,centre:a,size:u,width:p}]of o.entries()){let o=t-(38-a*s)*d,m=G(e,.86+(13-n)*.154,1.27+(13-n)*.154);i.visible=m>0,ye(o,i.position),ye(o+.05,l).sub(i.position),i.position.add(r),i.position.y+=f*.32*me(.38*o-e*4.1),i.rotation.set(.18*f*he(o*.44+e*3),.1*f*me(o*.42-e*2),Math.atan2(l.y,l.x)+.075*f*me(.38*o-e*4.1)),i.scale.setScalar(s*u*d*m),n===13&&c.set(p/2,-15,0).multiplyScalar(i.scale.x).applyQuaternion(i.quaternion).add(i.position)}return c}return{group:e,update:u}}var{lerp:Ee,smoothstep:De}=A,{sin:Oe,cos:ke}=Math,Ae=Math.PI*2,je=8,Me=`
  uniform float age, pixels;
  uniform vec3 hue, core;
  attribute vec3 velocity;
  attribute vec3 fuse;
  varying vec3 light;
  varying vec4 line;
  varying vec3 flame;
  vec3 path(float t) {
    vec3 p = velocity * (1. - exp(-4.6*t));
    p.y -= t*t * (.58 + .39*fuse.y);
    return p;
  }
  void main(){
    float seed = fuse.x;
    float t = max(0.,age - .035*seed);
    bool flash = seed < 0.;
    float flicker = .5 + .5*sin(77.*seed + t*(25. + 63.*seed));
    float fade = 1.-smoothstep(.54 + .21*seed,.79 + .21*seed,t);
    float power = fade * (.71 + .55*flicker) * smoothstep(.0,.145,t);
    float radius = .008 + .006*seed;
    float trail = t * mix(.048+.13*fuse.y,.92,smoothstep(.19,.93,t));
    float start = position.z / ${je}.;
    float end = start + 1./${je}.;
    vec3 a = path(mix(trail,t,start));
    vec3 b = path(mix(trail,t,end));
    if (flash) {
      power = start == 0. ? 2.7*exp(-16.*age) : 0.;
      a = b = vec3(0.);
      radius = .24;
    }
    if (power < .002) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    vec3 tint = mix(hue,core,fuse.z);
    vec3 white = vec3(1.,.9,.63);
    light = mix(tint,white,flash ? .6 : .58*smoothstep(.84,.99,seed)) * power;
    vec3 p = (modelViewMatrix * vec4(a,1.)).xyz;
    vec3 q = (modelViewMatrix * vec4(b,1.)).xyz;
    vec2 axis = q.xy-p.xy;
    float len = length(axis);
    axis = len < .00001 ? vec2(1.,0.) : axis/len;
    float pixelSize = (-p.z-q.z)/(pixels*projectionMatrix[1][1]);
    float w = max(length(modelViewMatrix[0].xyz)*radius,.68*pixelSize);
    float x = mix(-3.*w,len+3.*w,position.x);
    float y = position.y*3.*w;
    vec2 vertex = p.xy + x*axis + y*vec2(-axis.y,axis.x);
    gl_Position = projectionMatrix * vec4(vertex,mix(p.z,q.z,position.x),1.);
    line = vec4(x/w,y/w,len/w,start);
    flame = vec3(flash || end > .99 ? 1. : 0.,flicker,seed*33.+t*5.);
  }
`,Ne=`
  uniform vec4 arch;
  varying vec3 light;
  varying vec4 line;
  varying vec3 flame;
  void main(){
    float along = clamp(line.x / max(line.z,.001),0.,1.);
    float u = line.w + along/${je}.;
    float d = length(line.xy - vec2(along*line.z,0.));
    vec2 q = abs(line.xy - vec2(line.z,0.));
    float r = length(q);
    float beads = pow(.5+.5*sin(56.*u+flame.z),6.);
    float trail = (.095+.74*u+.46*beads)*min(1.,line.z) * (exp(-2.65*d*d)+.17*exp(-1.28*d));
    float tip = flame.x * (1.+1.3*flame.y) * (exp(-1.6*r*r)+.4*exp(-1.23*r));
    float ray = flame.x * pow(flame.y,5.) * exp(-4.*min(q.x,q.y)-.61*r);
    vec3 c = light * (tip+trail+ray) * (1.-smoothstep(1.7,2.99,d));
    // Keep the gold rims legible when a burst passes behind the lettering.
    float x = abs(gl_FragCoord.x-arch.x)/arch.z;
    float y = (arch.y-gl_FragCoord.y)/arch.w;
    c *= 1.-.83*(1.-smoothstep(.91,1.12,x))*(1.-smoothstep(.32,.84,abs(y-x*x)));
    gl_FragColor = vec4(c,min(.8,.43*max(c.r,max(c.g,c.b))));
  }
`;function Pe(e){let t=W(9934+e),n=new l,r=[],i=[];for(let e=0;e<je;e++){r.push(0,-1,e,1,-1,e,1,1,e,0,1,e);let t=e*4;i.push(t,t+1,t+2,t,t+2,t+3)}n.setIndex(i),n.setAttribute(`position`,new m(r,3));let a=[0,0,0],o=[-1,0,0];for(let n=0;n<336;n++){let r=n>=234,i=2*t()-1,s=2.39996*n+.11*t(),c=Math.sqrt(1-i*i)*(.88+.15*t());e===1&&!r&&(c=.99+.063*Math.sin(9*s)+.03*t()),e===2&&!r&&(c=.98-.5*t()**1.9),r&&(c*=.51),a.push(c*Math.cos(s),c*Math.sin(s),i*.49),o.push(t(),t(),r?1:t()**6)}return n.instanceCount=337,n.setAttribute(`velocity`,new b(new Float32Array(a),3)),n.setAttribute(`fuse`,new b(new Float32Array(o),3)),n}var Fe=[1,.54,.063],Ie=[1,.048,.014],Le=[.012,1,.56],Re=[.054,.39,1],ze=[.27,.89,1],Be=[[Fe,[1,.93,.64]],[Ie,Fe],[Le,Fe],[Re,ze],[ze,Fe],[Fe,Ie]],Ve=[[0,-.354,.294,.227,.192,0,2],[0,.352,.291,.224,.191,1,0],[.18,-.197,.46,.512,.132,3,1],[.26,.207,.44,.488,.145,2,1],[.61,.012,.096,.126,.128,0,0],[1.22,-.403,.53,.626,.124,2,0],[1.42,.389,.526,.61,.137,3,0],[1.77,-.235,.118,.181,.128,1,1],[1.93,.244,.124,.203,.138,4,1],[2.44,.355,.363,.524,.216,5,2],[2.64,-.347,.321,.51,.215,0,2],[3.14,-.115,.38,.258,.089,1,0],[3.28,.107,.36,.257,.101,2,0],[3.7,-.41,.19,.163,.147,4,1],[3.9,.378,.177,.175,.164,1,0],[4.28,-.25,.512,.622,.173,1,0],[4.46,.226,.486,.59,.17,3,1],[4.92,0,.071,.145,.16,0,2],[5.37,-.379,.393,.442,.189,2,1],[5.58,.39,.389,.46,.176,4,0],[5.91,-.208,.139,.209,.118,5,2],[6.06,.199,.137,.189,.121,0,2],[6.56,-.233,.457,.586,.164,4,0],[6.56,.237,.443,.576,.175,2,0],[6.84,.379,.244,.265,.219,1,0],[6.84,-.366,.246,.26,.216,1,0],[7.06,-.09,.091,.12,.131,0,2],[7.06,.095,.095,.123,.134,0,2],[7.32,-.345,.387,.5,.221,0,2],[7.32,.344,.391,.493,.221,0,2]],He=e=>e===2?1.98:1.63,Ue=Math.max(...Ve.map(([e,,,,,,t])=>e+He(t)));function We(){let e=new p,t=new u,n=new x,r=new x,i=[0,1,2].map(Pe),a=Ve.map(([n,r,a,o,s,c,l])=>{let[u,d]=Be[c],f={pixels:{value:1},arch:{value:t},age:{value:0},hue:{value:new x(...u)},core:{value:new x(...d)}},p=new B(i[l],new H({vertexShader:Me,fragmentShader:Ne,uniforms:f,side:2,forceSinglePass:!0,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));return p.frustumCulled=!1,p.renderOrder=-2,e.add(p),{mesh:p,uniforms:f,start:n,x:r,y:a,tall:o,radius:s,life:He(l)}});function o(i,o,s,c){let l=s.aspect,u=De(l,.52,1.43);s.updateMatrixWorld(),o.localToWorld(ye(0,n)).project(s),o.localToWorld(ye(19,r)).project(s),t.set(l,1+n.y,r.x*l,n.y-r.y).multiplyScalar(c/2);let d=s.position.length()+48;e.position.set(0,0,-d).applyQuaternion(s.quaternion).add(s.position),o.worldToLocal(e.position),e.quaternion.copy(o.quaternion).invert().multiply(s.quaternion),e.scale.setScalar(2*d*Math.tan(s.fov*Math.PI/360));for(let{mesh:e,uniforms:t,start:n,x:r,y:o,tall:s,radius:d,life:f}of a){let a=(i-n)/f;e.visible=a>=0&&a<1,e.visible&&(e.position.set(r*Math.min(2.25,l)*Ee(.78,1,u),.5-Ee(s,o,u),0),e.scale.setScalar(d*Math.min(1,l*1.06)),t.pixels.value=c,t.age.value=a)}}return{sky:e,update:o}}function Ge(e){let t=W(e?116:55),n=new E,r=[],i=[];for(let n=0;n<(e?380:105);n++){let n=Ae*t(),a=.36+.64*t();e?r.push(6.1*a*ke(n),.44+t()**2*1.74,5*a*Oe(n)):r.push(a*ke(n),a*Oe(n)+.29,t()-.34),i.push(t())}n.setAttribute(`position`,new m(r,3)),n.setAttribute(`seed`,new m(i,1));let a={age:{value:0},pixels:{value:1}},o=new U(n,new H({uniforms:a,defines:e?{SNOW:1}:{},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float pixels,age;
      attribute float seed;
      varying vec4 glow;
      void main() {
        float t = age * (1. + seed*.33);
        vec3 p = position * (1.-exp(-t*3.6));
        float fade = 1.-smoothstep(.24,1.,t);
        #ifdef SNOW
          p.y = position.y*4.*t*(1.-t);
          float size = .18 + pow(seed,3.)*1.4;
          glow = vec4(.63,.84,1.,fade*.48);
        #else
          p.y -= 1.05*t*t;
          float size = .086+.135*seed;
          glow = vec4(1.,.49+.43*seed,.13+.38*seed,fade);
        #endif
        vec4 view = modelViewMatrix*vec4(p,1.);
        gl_PointSize = max(3.,size*pixels*projectionMatrix[1][1]/(-2.*view.z));
        gl_Position = projectionMatrix*view;
      }
    `,fragmentShader:`
      varying vec4 glow;
      void main(){
        float r = length(gl_PointCoord-.5);
        gl_FragColor = vec4(glow.rgb,glow.a*(exp(-62.*r*r)+.25*exp(-16.*r*r)));
      }
    `}));o.frustumCulled=!1;function s(e,t){o.visible=e>=0&&e<1,a.age.value=e,a.pixels.value=t}return{points:o,update:s}}function Ke(e,t){let{sky:n,update:r}=We(),i=Ge(!1),a=Ge(!0);a.points.position.copy(t);let o=new p;o.add(n,i.points,a.points);function s(t,s,c,l){t<0||s>=Ue?o.removeFromParent():(o.parent||e.add(o),i.update(t/.68,l),a.update(s/1.04,l),n.visible=s>=0,n.visible&&r(s,e,c,l))}return{frame:s,origin:i.points.position}}var{smoothstep:qe}=A,{sin:Je,cos:Ye,PI:Xe}=Math,Ze=2*Xe;function Qe(e,t){let n=new E,r=new m((e+1)*11*3,3).setUsage(o),i=new m((e+1)*11*2,2).setUsage(o),a=[];for(let t=0;t<e;t++)for(let e=0;e<10;e++){let n=t*11+e,r=n+10+1;a.push(n,r,n+1,r,r+1,n+1)}n.setIndex(a),n.setAttribute(`position`,r),n.setAttribute(`uv`,i);let s=new B(n,t);s.frustumCulled=!1;let c=Array.from({length:e+1},()=>new x),l=new x,u=new x,d=new x,f=new x;function p(t,n){if(s.visible=t>.001,!s.visible)return;c.forEach((t,r)=>n(t,r/e)),d.set(0,0,1);let a=0;for(let n=0;n<=e;n++){let o=c[n];n&&(a+=c[n-1].distanceTo(o)),l.subVectors(c[Math.min(n+1,e)],c[Math.max(n-1,0)]).normalize(),Math.abs(d.dot(l))>.999&&d.set(0,1,0),u.crossVectors(l,d).normalize(),d.crossVectors(u,l);for(let e=0;e<=10;e++){let s=n*11+e,c=Ze*e/10;f.copy(o).addScaledVector(u,t*Ye(c)).addScaledVector(d,t*Je(c)),r.setXYZ(s,f.x,f.y,f.z),i.setXY(s,e/10,a)}}r.needsUpdate=i.needsUpdate=!0}return{mesh:s,update:p}}function $e(){let e=new p,t=new P({color:0xffc154}),n=new ue;n.moveTo(-.048,.08),n.lineTo(-.041,-.21),n.quadraticCurveTo(-.04,-.35,.008,-.44),n.lineTo(.044,.08);let r=new O(n),i=[-1,1].map(n=>{let i=new p,a=new B(r,new P({color:n<0?9223135:0xf2fbff,side:2})),o=new B(new g(.095,.028,8,28),t);return o.position.y=.174,o.scale.y=1.31,i.position.z=.009*n,i.add(o,a),e.add(i),i}),o=new B(new a(.056,12,8),t);return e.add(o),{group:e,handles:i}}function et(){let e=new p,t=new H({side:2,vertexShader:`
      varying vec2 braid;
      void main(){
        braid = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 braid;
      void main(){
        float angle = braid.x * 6.283185;
        float twist = 2.*angle - 37.*braid.y;
        float weave = .5 + .5 * sin(twist);
        vec3 c = mix(vec3(.59,.156,.016),vec3(1.,.78,.32), .23+.77*weave);
        c += vec3(.54,.36,.30)*pow(weave,4.);
        gl_FragColor = vec4(c * (.79 + .29*cos(angle-.5)),1.);
      }
    `}),n=Qe(116,t),r=Qe(48,t),i=Qe(14,t),a=$e(),o=new B(new g(.2,.065,8,24),new P({color:0xffcc57}));e.add(n.mesh,r.mesh,i.mesh,o,a.group);let s=new x,c=new x,l=new x,u=new x,d=new x,f=new x;function m(e,t,p,m,h){let g=qe(p,0,.68),_=qe(m,0,.58),v=qe(m,.02,1.22),y=qe(p,.4,1.13),b=g*(1-_),x=t=>t.applyQuaternion(e.quaternion).add(e.position);n.update(.054*b,(e,t)=>{let n=-1.24+2.1*Ze*(1-t)*b;e.set(.738*Je(n),.56-.162*(1-t)*b,.05+.814*Ye(n)),x(e),t===1&&s.copy(e)});let S=qe(m,-.86,-.49)*(1-qe(m,.09,.31)),C=qe(m,-.18,.01);return a.group.visible=S>0,c.set(-1.49,.99,.23),l.copy(c),l.y-=.475,c.y+=.47*(1-h),x(l),x(c),a.group.position.copy(c),a.group.position.y-=.24,a.group.position.z+=.11,a.group.quaternion.copy(e.quaternion),a.group.scale.setScalar(1.24*S),a.handles.forEach((e,t)=>e.rotation.z=(t?1:-1)*(.55-.53*C)),d.copy(s).lerp(t,y),d.y-=8.4*v*v,d.x-=1.8*v,o.visible=y>0&&v<1,o.scale.setScalar(y*(1-v)),o.position.copy(d),m<0&&f.copy(l),u.copy(s).lerp(m<0?l:f,m<0?h:1),i.update(.066*h*(1-_),(e,t)=>{e.lerpVectors(s,u,t*(1-_)),e.y-=.65*_*t}),u.x-=2.2*qe(m,0,.41),u.y+=.65*_-14*v*v,r.update((.066+.046*Je(Xe*qe(p,1,8.6)))*y*(1-v),(e,t)=>{e.lerpVectors(u,d,t);let n=Je(Xe*t);e.y-=n*(.49+.32*Je(p*5)*(1-h)+2.2*v),e.x+=n*(.31*Je(p*4+t*4)*(1-h)+v*Je(t*8.2)),e.z+=n*.29*Je(t*6+p*5)}),l}return{group:e,update:m}}var{PI:tt,sin:K,cos:nt}=Math,{lerp:rt,smoothstep:it}=A;function at(){return new H({side:2,vertexShader:`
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
    `})}function ot(e){let t=new p,n=new x;function r(r,i,a){let o=new T(1,1,r,i),{position:s}=o.attributes,c=new m(new Float32Array(s.count),1);for(let e=0;e<=i;e++)for(let t=0;t<=r;t++){let o=e*(r+1)+t;c.setX(o,a(t/r,e/i)),s.setXYZ(o,n.x,n.y,n.z)}o.setAttribute(`shade`,c),o.computeVertexNormals(),t.add(new B(o,e))}r(100,36,(e,t)=>{let r=(e-.5)*2*tt,i=t*tt/2,a=K(4*r+2.4*i)**8,o=nt(i)*(.985+.028*K(7*r)-.04*a),s=-.27+.35*Math.max(0,nt(r));return n.set(.724*K(r)*o,rt(s,.693,K(i)),.775*nt(r)*o),.95-.12*a*nt(i)});for(let e of[-1,1]){r(88,24,(t,r)=>{let i=e*(t*4.23-2.33),a=-.024+.346*K(i)*e+.12*nt(i)+r*.294,o=.038*K(tt*r)-.021*Math.exp(-((r-.35)**2)*200),s=.19*Math.exp(-22*r)+.23*it(r,.86,1)+.26*it(Math.abs(t-.5),.388,.5),c=Math.sqrt(Math.max(.04,1-Math.max(0,a)**2/.51))*(1.022+o+.045*e-s);return n.set(.717*K(i)*c,a,.806*nt(i)*c),.78+.22*it(r,0,.18)-.093*Math.exp(-((r-.35)**2)*200)});let t=new k([[.48,.13,.62],[.63,.285,.95],[.76,.321,1],[.96,.296,.98],[1.062,.288,.98],[1.086,.258,.9],[1.02,.222,.72],[.86,.179,.47],[.78,.001,.32]].map(e=>new x(...e))),i=new x;r(54,42,(r,a)=>{t.getPoint(a,i);let o=2*tt*r,s=i.y*K(o),c=i.y*nt(o);return n.set(e*(i.x-.16*s-.31*c),-.086+s+.18*(i.x-.72),.104+c+.33*(i.x-.72)),i.z})}return t}function st(){let e=at(),t=ot(e),n=new T(1,1,100,32),r=n.attributes.position,i=n.attributes.normal,a=new m(new Float32Array(r.count),1);n.setAttribute(`shade`,a);for(let e of[r,i,a])e.setUsage(o);let s=new B(n,e);s.frustumCulled=!1;let c=new p;c.add(t,s);let l=[new x,new x];function u(e,i,o,s){t.visible=s<1,t.position.set(0,2.28+.82*K(tt*s)-1.24*s,.25-1.34*K(tt/2*s)),t.rotation.x=-tt*s,t.scale.setScalar(1-s**2);let c=it(o,0,.48);for(let t=0;t<=100;t++){let n=t<50?-1:1,o=l[n<0?0:1],s=Math.abs(t-50)/38,u=Math.min(1,s),d=Math.max(0,(s-1)*38/12),f=u**2,p=u*Math.abs(o.x)+.42*d,m=rt(1.28,o.y,u)-.118*K(tt*u)-.38*d,h=rt(-.84,o.z-.06,f)-.13*d;for(let o=0;o<=32;o++){let l=o*101+t,g=o/32,_=i*K(e-g*1.54-.44*d),v=K(13.5*s+3.6*g+.8*_*g),y=K((1-s)*16/(.4+g)+4*g),b=.071*v+.074*y,x=it(g,.92,.98)+it(d,.88,.98),S=.235+.184*u+.06*d+.246*_*f-.059*v,C=p+g*(.112*K(4.4*s)+.08*f-.204*d+.058*_*u),w=rt(m,S,g)-.082*K(g*tt)+.012*x,T=h-.24*K(g*2.5)-.32*g+.35*_*g+b*(g+.23)+.036*x;r.setXYZ(l,n*C*c,rt(.94,w,c),rt(-.43,T,c)),a.setX(l,.78+.143*u+b*.74+.08*x-.13*(1-g)*(1-d))}}r.needsUpdate=a.needsUpdate=!0,n.computeVertexNormals()}return{group:c,hands:l,update:u}}var ct=new n,lt=320,ut=17.8,dt=18;function ft(e){return ut+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function pt(e,t){let n=[],r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=lt;o++){let s=o/lt,c=t(s*2*Math.PI,a);if(n.push(c.x,c.y,c.z),r.push(s,a/e),a===e||o===lt)continue;let l=a*321+o,u=l+lt+1;i.push(l,l+1,u,u,l+1,u+1)}let a=new E;return a.setAttribute(`position`,new m(n,3)),a.setAttribute(`uv`,new m(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function mt(){return pt(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),i=e+n*.31+.05*Math.sin(e*5+n*8),a=Math.cos(i),o=Math.sin(i),s=Math.sin(Math.PI*n)**.65,c=Math.abs(ct.noise(8*a,8*o,2*n+5)),l=ct.noise(3.4*a,3.4*o,3*n),u=ct.noise(28*a,28*o,5*n),d=(1-n**1.58)**1.04,f=Math.max(0,(ft(e)-.13)*d+s*(l*2.9-c*2.6+u*.73-.38)),p=-.18-dt*n+s*(ct.noise(6*a,6*o,4*n)*1.24+u*.42);return new x(f*Math.cos(e)+r*1.28,p,f*Math.sin(e)-r*.67)})}function ht(){return pt(7,(e,t)=>{let n=ft(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,i=.19*ct.noise(11*Math.cos(e),11*Math.sin(e),2),a=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],o=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],s=Math.max(0,(t-2)/5);return new x(a*Math.cos(e),o+s*(r+i),a*Math.sin(e))})}var gt=`
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,_t=`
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
`,vt=_t+`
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
`,yt=_t+`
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
`;function bt(){let e=new p,t=W(204),n=Uint8Array.from({length:65536},()=>t()*256),r=new _(n,256,256,ae);r.minFilter=r.magFilter=d,r.wrapS=r.wrapT=I,r.needsUpdate=!0;let i={grainMap:{value:r}};e.add(new B(mt(),new H({vertexShader:gt,fragmentShader:vt,uniforms:i})),new B(ht(),new H({vertexShader:gt,fragmentShader:yt,uniforms:i})));let a=new y(new j(1,1,6),new P({color:9557750}),230),o=new M;for(let e=0;e<a.count;e++){let n=t()*Math.PI*2,r=ft(n)-.055,i=.19+t()**3*1.2,s=.022+i*.067;o.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),o.rotation.set(Math.PI+t()*.08,n,.07*t()),o.scale.set(s,i,s),o.updateMatrix(),a.setMatrixAt(e,o.matrix)}return e.add(a),e}var{lerp:q,smoothstep:J,clamp:xt}=A,St=2.25,Ct=5.8,wt=6.12,Tt=6.55,Et=9.67,Dt=10.55,Ot=11.030000000000001,kt=15.810000000000002,At=26.46,jt=26.8,Mt=29.25,Nt=Mt+Ue,Y=Nt+2.38,Pt=Y+1.75,Ft=Pt+4.7,It=Ft+.86,Lt=It+1.16,Rt=Lt+1.65,zt=2*Math.PI,Bt=-52.60399999999999;function Vt(e){let t=xt((e-St)/3.55,0,1),n=.12;return t<n?t*t/(2*n*.88):t>.88?1-(1-t)**2/(2*n*.88):(t-.5*n)/.88}function Ht(){let e=document.querySelector(`#cry`),t=Array.from({length:9},()=>{let e=document.createElement(`span`);return e.textContent=`A`,e});e.replaceChildren(...t);let n=new x;return(r,i,a)=>{if(e.hidden=r<Tt||r>=10.17,e.hidden)return;a.updateMatrixWorld(),n.set(0,1.36,1.43),i.body.localToWorld(n).project(a);let o=(n.x+1)*innerWidth/2,s=(1-n.y)*innerHeight/2,c=(r-Tt)/.142,l=Math.min(innerWidth-o-30,innerHeight*.51),u=Math.min(innerHeight*.46,s-24),d=xt(Math.hypot(l,u)/11.4,16,54);for(let e=0;e<t.length;e++){let n=t[e],i=c<e?-1:(c-e)%t.length,a=i/9,f=J(i,0,.5)*(1-J(i,7.5,9))*(1-J(r,Et,10.12));if(n.style.opacity=String(f),f<=0)continue;let p=l*(.1+.9*Math.sin(a*1.68)),m=u*a**1.86+Math.sin(12*a+r*5)*d*.16,h=.22*Math.cos(e*17+r*6)-.18,g=(.56+.63*Math.sin(a*2.9))*d/40;n.style.transform=`translate3d(${o+p}px,${s-m}px,0) translate(-50%,-50%) rotate(${h}rad) scale(${g})`}}}function Ut(e){let{body:t,root:n,shadow:r,sides:i}=e,a=r.material.uniforms.feet.value,o=new te,s=document.querySelector(`#curtain`),c=document.querySelector(`#boa-reply`),l=new x,u=st(),d=et(),f=Te(),p=document.querySelector(`#world`),m=Ht(),h=new ce,g=new x,_=new de,v=ft(Math.PI/2-n.rotation.y)-n.position.length(),y=.96,b=new x(6.6,0,8.8),S=new C(b,new x(2.34,0,6.77),new x(0,0,4.05),new x(0,0,y)),w=new x,T=new x,E=!0;function D(e,t,n,i=0){r.rotation.set(-Math.PI/2,t,0,`YXZ`),r.position.set(i+.35*Math.sin(t),.016,e+.35*Math.cos(t)),r.material.uniforms.strength.value=n,r.visible=n>0}function O(n,o=!1,s=0,c=1){let l=o?S.getLength():v-.59-y,u=l/(o?7:6),d=J(n,1.33,2.18),f=J(n,1.11,1.94),p=J(n,St,2.63)*(1-J(n,5.45,Ct)),m=o?p*.51:p,h=Vt(n),g=l*h,b=g/u,C=zt*b,O=o?0:J(n,5.569999999999999,5.99)*(1-J(n,5.99,wt)),k=Math.max(0,n-wt),A=J(k,.08,.86),j=J(k,0,.57),M=Math.sin(k*10),ee=k*(4.8-5.6*k),te=J(n,1.26,1.57)*(1-J(n,1.57,2.25)),N=o?Math.sin(zt*s)-Math.sin(zt*c):0,P=.84*d-.33*O+.12*m*Math.sin(C)**2+.066*N**2,F=y*J(n,1.22,2.1)+g+2.86*(1-Math.exp(-k*2.1));t.position.set(.063*m*Math.sin(C),P+ee,F),t.rotation.set(.31*te+.16*m+.24*O+A*(1.05+.063*M),-.105*m*Math.sin(C)+A*.13*Math.sin(k*3.9),.048*m*Math.cos(C)+A*.14*Math.sin(k*5.3),`YXZ`);let I=0;w.set(0,0,F),o&&(S.getPointAt(h,w),S.getTangentAt(h,T),I=q(-.35,Math.atan2(-T.x,-T.z)-Math.PI,c)*(1-s));let{x:L,z:R}=w;if(D(R,I,1-J(k,0,.16),L),r.material.uniforms.upright.value=d,f===0)E||=(a.forEach((e,t)=>e.set(t?.148:-.148,0,1.15)),e.pose(0,0,0),!0);else{if(E=!1,_.copy(t.quaternion).invert(),i.forEach((e,n)=>{let r=n*2-1,i=(b+.5*n+.2)%1,o=Math.max(0,(i-.4)/.6),s=i<.4?.2-i:-.2*Math.cos(Math.PI*o),c=Math.sin(Math.PI*o),l=a[n].set(q(.148,.31,f)*r,.004+.43*m*c+.22*Math.max(0,r*N),1.15-Math.min(y,F)+p*u*s-m*.18*c).clone().sub(new x(t.position.x,P,0)).applyQuaternion(_),d=l.clone().add(new x(0,.136,-.024).applyQuaternion(_)),h=d.clone().lerp(new x(.32*r,.25,0),.54);h.z+=.16+.23*O+.31*m*c;let g=Math.sin(k*8+r*1.5);h.lerp(new x(.65*r,-.22,-.19+.12*g),j),d.lerp(new x(1.01*r,-.63+.11*g,-.62+.18*g),j),l.lerp(d.clone().add(new x(.086*r,-.098,-.078)),j);let v=r*(Math.sin(C-.45)*m+.27*N),S=new x(.84*r,.62+.14*m,.06-.48*v-.39*O),w=new x(.84*r,.14+.4*m-.24*v,.21+.17*m-.77*v-.86*O);S.lerp(new x(1.12*r,1.26+.09*g,-.13),j),w.lerp(new x(1.56*r,1.61+.16*g,-.44-.12*M),j),e(f,h,d,l,S,w)}),o){let e=t.position.x;t.position.set(L+e*Math.cos(I),P,R-e*Math.sin(I)),t.rotation.y+=I}e.pose(f,J(k,.16,.4),.24*Math.sin(n*9))}}let k=13.032727272727268,A=3.12-k*.62,j=-56.3,M=new x,ee=new x,N=ye(j,new x),P=Ke(n,b),F=new x(0,16.8,2);function I(o){let s=o-Ot,c=o-kt,l=J(c,0,1.3),m=J(o,15.190000000000003,17.55)*(1-l),h=J(o,jt,Mt),g=xt((o-jt)/2.4499999999999993,0,1),y=J(o,25.630000000000003,26.28)*(1-J(o,26.54,27.16)),S=J(o,29.29,29.89),C=1-J(o,29.13,29.88),w=zt*1.47*s,T=1-.64*J(o,25.330000000000002,26.32)-.36*J(o,jt,27.36),E=-.125*Math.cos(w-.65)*T,O=c+.85*J(c,3.8,7.75),te=xt(O/8.6,0,1),F=J(te,0,1)+1.378615677065861*te*(1-te)**2,I=q(j,25,F),L=I-6;ee.set(-N.x*(1-J(te,0,.416)),(A-N.y)*(1-l),(v+3.6-N.z)*(1-J(te,0,.48))),ye(I,M).add(ee),M.y+=k*Math.min(0,c),M.z+=.38*Math.sin(s*1.84)*(1-l),M.x+=(.33*Math.sin(2.23*s)+1.1*Math.sin(Math.PI*m))*(1-l),M.y+=.21*Math.sin(s*2.8)*l*(1-h);let R=Math.sin(Math.PI*g);M.x=q(M.x,b.x,h)+1.37*R,M.z=q(M.z,b.z,h)+4.3*R;let ne=J(o,Y,Y+1.02),z=J(o,28.78,29.39)*(1-ne),re=J(o,28.45,Mt),B=.84-.34*z,ie=q(M.y+E,B,g**1.78);t.position.set(M.x,ie,M.z);let ae=J(c,1.6,4.5),oe=J(o,23.78,25.740000000000002),V=Math.PI*m-.92*l+2.12*ae-1.44*oe-.99*R+-.10999999999999999*h,se=-.058*Math.sin(s*2.23)*T-.235*Math.sin(Math.PI*m)+.35*l*(1-ae)-.23*ae*(1-oe)-.39*R+.135*z;if(t.rotation.set(-.036*T+.19*Math.sin(Math.PI*m)+.41*ae*(1-oe)+.87*R+.47*z,.105*Math.sin(s*2.23+.7)*(1-l),se,`YXZ`),_.copy(t.quaternion).invert(),t.rotation.y+=V,D(M.z,V,J(o,29,Mt),M.x),r.material.uniforms.brace.value=z,i.forEach((e,t)=>{let n=t*2-1,r=Math.sin(s*7.4+n*1.5),i=a[t].set(.31*n,.004,.19);i.lerp(t?new x(.78,.004,.79):new x(-.49,.004,-.51),z);let c=i.clone();c.y-=B,c.applyQuaternion(_),i.y+=Math.max(0,ie-B);let l=new x(.39*n,-.425+.066*r,-.06+.14*r-.34*R).lerp(c,re),d=l.clone().add(new x(0,.136,-.024).applyQuaternion(_)),f=d.clone().lerp(new x(.32*n,.25,0),.54);f.z+=.16;let p=t?new x(.75,.925,.935):new x(-.54,.167,.33);p.y-=B,f.lerp(p.applyQuaternion(_),z);let m=w+.082*n,h=.32+.47*Math.sin(m)*T,g=new x(n*(.56+.51*Math.cos(h)),1.135+.51*Math.sin(h),.116),v=h-.102-.153*Math.cos(m)*T,b=g.clone().add(new x(.465*n*Math.cos(v),.465*Math.sin(v),.096));t||(g.lerp(new x(-1.04,1.33,.13),y),b.lerp(new x(-1.43,1.038,.22),y)),g.lerp(new x(1.03*n,1.37,-.28),R),b.lerp(new x(1.32*n,1.71,-.67),R);let S=new x(-1.03,.125-B,1.34).applyQuaternion(_),C=new x(-1.08,.795-B,.95).applyQuaternion(_),E=J(o,28.6,29.29);g.lerp(t?new x(1.06,1.03,-.37):C,E),b.lerp(t?new x(1.36,.56,-.87):C.lerp(S,1/1.16),E),g.lerp(new x(.84*n,.62,.06),ne),b.lerp(new x(.84*n,.14,.21),ne),u.hands[t].lerpVectors(g,b,1.16),e(1,f,d,l,g,b)}),C>0?(u.group.parent||t.add(u.group),u.update(w,T,C,S)):u.group.removeFromParent(),e.pose(1,0,q(.19*Math.sin(s*7.4),.24*Math.sin(St*9),ne),C),c>=0&&o<Nt+1.04){f.group.parent||n.add(f.group);let e=f.update(O,L,ee,J(o,Mt,29.53),J(o,Nt,Nt+1.04),p.height);if(o<27.68){d.group.parent||n.add(d.group);let r=d.update(t,e,c,o-At,y);o<At&&P.origin.copy(r)}else d.group.removeFromParent()}else f.group.removeFromParent()}function L(e){let n=J(e,12.170000000000002,12.500000000000002),r=n*(1-J(e,15.380000000000003,kt));if(c.hidden=r<=0,c.hidden)return;o.updateMatrixWorld(),l.set(0,3.04,.32),t.localToWorld(l).project(o);let i=(1+l.x)*innerWidth/2,a=(1-l.y)*innerHeight/2,s=.8+.2*n+.12*Math.sin(Math.PI*n);c.style.opacity=String(r),c.style.transform=`translate3d(${i}px,${a}px,0) translate(-50%, -100%) scale(${s})`}function R(e,r,i){o.copy(r);let a=J(e,0,1.42),s=J(e,1.95,Ct),c=J(e,5.92,7.54),l=xt(e-wt,0,3.55),u=1.26+.63*J(e,1.36,2.25)+l*(4.8-5.6*l);g.set(0,u-.96*c,t.position.z+.33+.98*c),n.localToWorld(g).lerp(i,1-a);let d=o.position.sub(i);h.setFromVector3(d);let f=n.rotation.y+.53+s*.77-c*1.21-h.theta;h.theta+=Math.atan2(Math.sin(f),Math.cos(f))*a,h.phi=q(h.phi,1.43-.16*s+.93*c,a);let p=Math.max(8.65+2.35*s,(5.3+3.9*c)/r.aspect);if(h.radius*=(p/h.radius)**a,d.setFromSpherical(h).add(g),o.lookAt(g),c>0){let e=Math.min(innerWidth*.11,innerHeight*.105)*c;o.setViewOffset(innerWidth,innerHeight,e,0,innerWidth,innerHeight)}return o}function ne(e,r,i){o.copy(r);let a=r.aspect,s=J(e,Dt,12.39),c=e-kt,u=J(e,14.810000000000002,18.07)*(1-J(c,0,1.9)),d=J(c,0,3.5),f=J(c,1.1,4.6),p=J(e,23.75,25.6),m=J(e,26.650000000000002,29.04),_=J(e,Nt+.28,Nt+1.94),y=J(e,Pt,Ft),b=J(e,It,Lt),S=J(e,Lt,Rt),C=e-Ot-1,w=C<.34?Bt+k*Math.max(0,C+.34)**2/1.36:A+c*k+1.62;g.set(t.position.x*.71*s,w-.58*u,q(v+3.58,t.position.z+.33*(1-u),s));let T=Math.max(44.8,45/a),E=1-J(a,1.36,1.73);c>0&&(g.x=t.position.x*q(.71,.92,J(c,0,1.34)),g.y=M.y+1.62-.58*u-4.82*d,g.lerp(F,f),g.x+=E*(10.55*J(c,4.47,7.4)-7.2*J(c,1.37,3.78)),g.lerp(l.copy(t.position).add(new x(-2.63,1.16,-.9)),p),g.lerp(F,m),g.x+=E*3.1*Math.sin(Math.PI*m));let D=J(e,Y,Y+1.02);g.lerp(l.copy(t.position).setY(1.23+.65*D-.62*b).add(new x(-.2*(1-y),0,.51-.18*y)),_),n.localToWorld(g).lerp(i,S);let O=f*(1-p+m)*(1-_),j=n.rotation.y+.09*(1-s)+1.93*u-.095*p*(1-m)+_*(-.13+1.3*J(e,Y,Pt+1.4)-.81*y),ee=2.2-.68*s-.27*u+q(.075,.198,J(a,.45,1.12))*O+_*(-.07-.16*J(e,Y,Pt)+.18*y),te=2*q(Math.max(11,9.2/a),Math.max(8.65+2.68*u,8.1/a),s)*Math.tan(r.fov*Math.PI/360),N=Math.max(44.8,54/a),P=q(te,N,d);P=q(P,Math.max(6.7,12.15/a),p),P=q(P,q(N,T,J(m,.52,1)),m),P=q(P,Math.max(4.43+2.06*J(e,Y,Pt)-1.53*y,(5.15+1.65*J(e,Y,Pt)-1.1*y)/a),_),o.fov=q(r.fov,43,O);let I=P/(2*Math.tan(o.fov*Math.PI/360)),L=o.position.sub(i);h.setFromVector3(L);let R=h.theta-j;if(h.theta=j+Math.atan2(Math.sin(R),Math.cos(R))*S,h.phi=q(ee,h.phi,S),h.radius=I*(h.radius/I)**S,L.setFromSpherical(h).add(g),o.lookAt(g),s<1){let e=Math.min(innerWidth*.11,innerHeight*.105)*(1-s);o.setViewOffset(innerWidth,innerHeight,e,0,innerWidth,innerHeight)}else o.updateProjectionMatrix();return o}function z(t,n,r){let i=J(t,9.97,Dt)*(1-J(t,10.65,Ot));if(s.style.opacity=String(.7*i),t<Dt){O(t);let i=R(t,n,r);return m(t,e,i),i}t<Y+1.02?I(t):t<It?O(q(St,Ct,xt((t-Pt)/(Ft-Pt),0,1)),!0,J(t,Ft,It),J(t,Y+1.02,Pt)):E||O(q(St,1.11,Math.min(1,(t-It)/(Lt-It))));let a=t<Rt?ne(t,n,r):n;return P.frame(t-At,t-Mt,a,p.height),m(t,e,a),L(t),a}return{frame:z,end:Rt}}var Wt=5,Gt=.86,Kt=`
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
    float part = position.z / ${Wt}.;
    float next = part + 1. / ${Wt}.;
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
        head = clamp((age-.65)/(${Gt}-.65), 0., 1.);
        tail = max(0.,head-.34);
        width = .00165;
        gain = smoothstep(.65,.75,age)*(1.-smoothstep(${Gt},${Gt}+.03,age));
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
`,qt=`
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
`;function Jt(e,t,n=!1){let r=new l,i=[],a=[];for(let e=0;e<Wt;e++){i.push(0,-1,e,1,-1,e,1,1,e,0,1,e);let t=e*4;a.push(t,t+1,t+2,t,t+2,t+3)}r.setAttribute(`position`,new m(i,3)),r.setIndex(a);let o=t=>Array.from({length:11},(n,r)=>(t[r]??e[0]).anchor),s={slots:{value:o(e)},nextSlots:{value:o(t)},age:{value:0},height:{value:1}},c=new B(r,new H({uniforms:s,defines:n?{LAUNCH:1}:{},vertexShader:Kt,fragmentShader:qt,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,forceSinglePass:!0}));c.frustumCulled=!1,c.renderOrder=-2;let u=[],d=[],f=[];function p(e,t,n,r=0,i=0,a=0){u.push(e,n),d.push(r,i,a),f.push(...t)}function h(){r.instanceCount=u.length/2,r.setAttribute(`shell`,new b(new Float32Array(u),2)),r.setAttribute(`velocity`,new b(new Float32Array(d),3)),r.setAttribute(`tint`,new b(new Float32Array(f),3)),u.length=d.length=f.length=0}function g(e,r){let i=t.length>0&&e>.65&&e<.89;c.visible=e>=0&&(n?e<1.33:e<.35||i),s.age.value=e,s.height.value=r}return{mesh:c,add:p,finish:h,update:g}}var Yt=[1,.62,.13],Xt=[1,.92,.68],Zt=[.29,.88,1];function Qt(e,t,n=!1){let r=W(e.length*123),{mesh:i,add:a,finish:o,update:s}=Jt(e,t,n);e.forEach(({accent:t},i)=>{if(a(i,Xt,-1),n){for(let e=0;e<80;e++)a(i,e%3?Yt:Xt,r());return}let o=t.toArray(),s=t.z>.7?Yt:Zt,c=e.length===5?204:152;for(let e=0;e<c;e++){let t=2*(e+.5)/c-1,n=i+e*2.39996+.12*r(),l=Math.sqrt(1-t*t),u=(e%4?.61:.34)*(.85+.22*r());a(i,e%4?e%7?o:Xt:s,r(),l*Math.cos(n)*u,t*u,l*Math.sin(n)*u)}let l=r()*6;for(let e=0;e<81;e++){let t=e*2*Math.PI/81,n=.54+.072*Math.cos(t*9+l);a(i,e%3?s:Xt,.84+.14*r(),Math.cos(t)*n,Math.sin(t)*n)}}),t.forEach((e,t)=>a(0,Xt,2,t)),o();function c(){let n=i.geometry.getAttribute(`shell`);t.forEach(({anchor:r},a)=>{let o=1/0,s=0;e.forEach(({anchor:e},t)=>{let n=(e.x-r.x)**2+(e.y-r.y)**2;n<o&&(s=t,o=n)}),n.setX(i.geometry.instanceCount-t.length+a,s)}),n.needsUpdate=!0}return{mesh:i,link:c,update:s}}var $t=new URL(`portraits-BTsZI8w-.bin`,import.meta.url).href,en=`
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
`,tn=`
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
`;function nn(e){let t=new p,n=e.map(()=>({value:0})),r=e.map(()=>new p),i=e.map(()=>[]);t.add(...r);let a={value:1};async function o(){let t=new URL($t,document.baseURI);t.searchParams.set(`v`,`2`);let o=await fetch(t);if(o.status!==200)throw Error(`Unable to load portrait particles`);let c=await o.arrayBuffer(),l=0;e.forEach((e,t)=>{e.forEach(({anchor:e,accent:o},s)=>{let[u,d,f,p]=new Float32Array(c,l,4);l+=16;let m=new N(new Uint16Array(c,l,2*u),2,!0);l+=4*u;let h=new N(new Uint8Array(c,l,4*u),4,!0);l+=4*u;let g={anchor:{value:e},accent:{value:o},age:n[t],height:a,phase:{value:s*2.4},ratio:{value:d},rows:{value:f}};function _(e){let t=new E;if(t.boundingSphere=new v(new x,2),t.setAttribute(`position`,m),t.setAttribute(`pigment`,h),e===`DUST`){let e=[];for(let t=0;t<p;t++){let n=m.getX(t),r=m.getY(t);(h.getW(t)>.9||r>.785||n<.098||n>.902)&&e.push(t)}t.setIndex(e)}e===`BEAD`&&t.setDrawRange(0,p),e===`HALO`&&t.setIndex(Array.from({length:Math.floor(p/11)},(e,t)=>t*11));let n=new U(t,new H({uniforms:g,vertexShader:en,fragmentShader:tn,defines:{[e]:1},transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));return n.frustumCulled=!1,n}let y=_(`GRAIN`),b=_(`BEAD`),S=_(`HALO`);S.renderOrder=-3;let C=_(`DUST`);C.renderOrder=-2.1,y.add(b,S,C),i[t].push({anchor:e,figure:y,beadsLayer:b,dust:C}),r[t].add(y)})}),s()}function s(){i.forEach(e=>e.forEach(({anchor:e,figure:t,beadsLayer:n})=>{t.renderOrder=-1.9+e.z,n.renderOrder=t.renderOrder+.001}))}o().catch(e=>console.warn(e));function c(e,t,o){if(r[e].visible=t>0&&t<1,r[e].visible)for(let{figure:n,dust:r}of i[e])n.material.visible=r.visible=t>.165&&t<.76;n[e].value=t,a.value=o}return{group:t,update:c,sort:s}}function rn(){let e=W(2612),t=new m(22200,3);for(let n=0;n<t.count;n++)t.setXYZ(n,e(),e(),e());let n=new E;n.setAttribute(`position`,t);let r={aspect:{value:1},height:{value:1},origin:{value:0},wave:{value:0},age:{value:0}},i=new U(n,new H({uniforms:r,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:`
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
    `}));i.frustumCulled=!1,i.renderOrder=-4;function a(e,t,n,a,o){i.visible=t>.15&&t<.79,r.wave.value=e,r.age.value=t,r.origin.value=n,r.aspect.value=a,r.height.value=o}return{sparks:i,update:a}}var an=[[[.131,.607,.449],[.317,.332,.487],[.494,.252,.443],[.691,.327,.502],[.877,.606,.54]],[[.166,.44,.672],[.838,.743,.404],[.606,.208,.268],[.333,.216,.36],[.356,.673,.352],[.917,.227,.284],[.761,.345,.455],[.481,.283,.296],[.634,.634,.407]],[[.651,.759,.316],[.584,.47,.242],[.302,.383,.411],[.211,.159,.234],[.334,.733,.29],[.912,.204,.292],[.092,.317,.362],[.149,.692,.395],[.737,.27,.463],[.858,.704,.473],[.477,.243,.41]]],on=[[[.21,.332,.393],[.222,.752,.385],[.51,.232,.387],[.786,.744,.35],[.795,.314,.387]],[[.187,.265,.422],[.621,.396,.229],[.67,.142,.221],[.457,.185,.287],[.865,.331,.276],[.131,.627,.245],[.778,.679,.417],[.398,.457,.216],[.322,.767,.261]],[[.672,.768,.225],[.62,.508,.214],[.32,.363,.253],[.235,.14,.202],[.341,.715,.184],[.441,.151,.222],[.118,.313,.265],[.163,.61,.309],[.741,.229,.378],[.852,.625,.323],[.47,.416,.198]]],sn=[[[.239,.368,.215],[.226,.763,.252],[.504,.146,.237],[.772,.761,.26],[.767,.404,.248]],[[.248,.187,.268],[.205,.765,.205],[.838,.294,.177],[.601,.15,.169],[.187,.534,.182],[.855,.098,.14],[.796,.534,.213],[.441,.419,.168],[.787,.796,.186]],[[.803,.791,.155],[.808,.625,.141],[.435,.36,.177],[.346,.2,.121],[.227,.516,.156],[.176,.112,.168],[.148,.315,.169],[.182,.687,.181],[.663,.137,.217],[.839,.335,.18],[.656,.496,.163]]];function cn(e,t){let n=t<.78?sn:t<1.38?on:an,r=Math.min(1,t/(n===sn?.46:n===on?.98:1.7)),i=Math.min(t,2.25);e.forEach((e,t)=>e.forEach(({anchor:e},a)=>{let[o,s,c]=n[t][a];e.set((o-.5)*i,.5-s,c*r)}))}function ln(e){let t=new p,n=[1,.675,.265],r=[.29,.77,1],i=[.18,1,.76],a=[.33,.44,1],o=[[r,n,r,n,r],[r,n,r,a,n,i,n,a,r],[n,n,r,i,a,n,r,n,r,a,n]].map(e=>e.map(e=>({anchor:new x,accent:new x().fromArray(e)}))),s=nn(o),c=rn(),l=new x,u=Qt(o[0],[],!0),d=o.map((e,t)=>Qt(e,o[t+1]??[]));t.add(u.mesh,...d.map(e=>e.mesh),s.group,c.sparks),t.visible=!1;let f=0;function m(n,r,i,a){if(t.visible=!!n&&r>=n.launch&&r<n.land,!n||!t.visible)return;if(f!==a.aspect){f=a.aspect,cn(o,f),s.sort();for(let e of d)e.link()}let p=Math.hypot(a.position.x,a.position.z)+34;t.quaternion.copy(a.quaternion),t.position.set(0,0,-p).applyQuaternion(a.quaternion).add(a.position),t.scale.setScalar(2*p*Math.tan(A.degToRad(a.fov/2)));let m=(r-n.launch)/(n.apex-n.launch);u.update(m,i);let h=(r-n.apex)/(n.land-n.apex)*(1+2*Gt),g=A.clamp(Math.floor(h/Gt),0,2);a.updateMatrixWorld(),e.getWorldPosition(l).project(a),c.update(g,h-g*Gt,l.y/2,f,i),d.forEach((e,t)=>{let n=h-t*Gt;e.update(n,i),s.update(t,n,i)})}return{group:t,update:m}}var X=34,un=[{rays:108,radius:1},{rays:48,radius:.76},{rays:36,radius:.45}],dn=3,fn=1+un.reduce((e,t)=>e+t.rays*dn,0),pn=[[[1,.43,.035],[1,.78,.16],[.04,.65,1]],[[.02,.67,1],[.05,1,.85],[1,.64,.11]],[[1,.32,.015],[1,.55,.04],[1,.9,.33]],[[.055,.38,1],[.09,.87,1],[1,.66,.09]],[[1,.66,.06],[1,.86,.34],[.02,.97,.56]],[[.04,.82,.94],[.36,.79,1],[1,.85,.4]],[[1,.78,.28],[1,.43,.03],[.12,.55,1]],[[.015,.96,.38],[.02,.82,.76],[1,.76,.15]]],mn=class extends se{journey;constructor(e){super(),this.journey=e}getPoint(e,t=new x){let{spiral:n,viewer:r}=this.journey,{x:i,y:a,z:o}=n.getPoint(e,t),s=Math.cos(r),c=Math.sin(r);return t.set(i*s-o*c,a,.56*(i*c+o*s))}},hn=`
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
    float stepSize = 1. / ${dn}.;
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
`,gn=`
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
`;function _n(){let e=W(241225),t=new E,n=new m(X*fn*3,3),r=new m(X*fn*3,3),i=new m(X*fn*3,3),a=new m(X*fn*3,3);t.setAttribute(`position`,n),t.setAttribute(`fuse`,r),t.setAttribute(`ray`,i),t.setAttribute(`tint`,a);for(let t=0;t<X;t++){let n=pn[t%pn.length],o=e()*Math.PI*2,s=2.12+.25*e(),c=t*fn;for(let[t,{rays:l,radius:u}]of un.entries()){let[d,f,p]=n[t];for(let n=0;n<l;n++){let m=e(),h=2*(n+.5)/l-1,g=o+t+n*2.39996+.09*e(),_=s*(.9+.12*e())*u,v=Math.sqrt(1-h*h)*_,y=m>.88?.36:0;for(let e=0;e<dn;e++,c++)i.setXYZ(c,v*Math.cos(g),h*_,v*Math.sin(g)),a.setXYZ(c,d+y,f+y,p+y),r.setXYZ(c,0,m,e/dn)}}a.setXYZ(c,1,.9,.56),r.setZ(c,-1)}let o={progress:{value:0},height:{value:1}},s=new U(t,new H({uniforms:o,vertexShader:hn,fragmentShader:gn,transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));s.frustumCulled=!1,s.visible=!1;let c=new Float32Array(X),l=new x,u;function d(e){let{spiral:t}=e,i=new mn(e),a=(i.getLength()-2.3)/X;for(let e=0;e<X;e++){let o=i.getUtoTmapping(0,(e+.5)*a);t.getPoint(o,l),c[e]=o/t.halfTurn;for(let t=e*fn;t<(e+1)*fn;t++)n.setXYZ(t,l.x,l.y,l.z),r.setX(t,c[e])}n.needsUpdate=r.needsUpdate=!0}function f(e,n,r){if(s.visible=!1,!e||n<e.spiralStart||n>=e.launch)return;e!==u&&(u=e,d(e));let i=e.spiralProgress(n)/e.spiral.halfTurn+Math.max(0,n-e.touch)/(e.launch-e.touch),a=0;for(;a<X&&c[a]<=i-1;)a++;let l=a;for(;l<X&&c[l]<=i;)l++;a!==l&&(t.setDrawRange(a*fn,(l-a)*fn),o.progress.value=i,o.height.value=r,s.visible=!0)}return{bursts:s,update:f}}function vn(e,t,n,r,a){let o=document.querySelector(`#whale-invite`),s=document.querySelector(`#boa-invite`),{whale:c,spine:l}=n,u=[[1.55,0,0,1.53,0],[2.45,0,0,.94,0],[.28,0,0,1.27,0],[-.85,0,0,.93,3],[-1.9,0,0,.56,6],[-2.8,0,0,.48,8],[-3.45,0,0,.64,9],...[-1,1].flatMap(e=>[[-.3,-.6,e*1.82,.78,0],[-1.06,-1,e*2.45,.72,0],[-3.64,0,e*.8,.6,9],[-4.06,.12,e*1.35,.45,9]])].map(([e,t,n,r,i])=>({local:new x(e,t,n),center:new x,joint:i,radius:r,pixels:0})),d=new x,f=new x,p=new ne,m=new i,h=0;function g(n,i,a=!1){if(!s.hidden&&Math.abs(n-d.x)<=h*1.05+6&&Math.abs(i-d.y)<=h*1.46+6&&(!a||h<24||(m.set(2*n/e.clientWidth-1,1-2*i/e.clientHeight),p.setFromCamera(m,t),p.intersectObject(r.body,!0).length)))return`boa`;if(u.some(({center:e,pixels:t})=>e.z>=-1&&e.z<=1&&Math.hypot(e.x-n,e.y-i)<=t+6))return`whale`}let _,v=!1,y=-1e3,b=-1e3;e.addEventListener(`pointerdown`,e=>{if(_=void 0,v||!e.isPrimary||e.button!==0)return;let t=e.target===o?`whale`:e.target===s?`boa`:g(e.clientX,e.clientY,!0);t&&(_={x:e.clientX,y:e.clientY,id:e.pointerId,character:t})}),e.addEventListener(`pointermove`,t=>{_&&Math.hypot(t.clientX-_.x,t.clientY-_.y)>7&&(_=void 0),t.pointerType===`mouse`&&(y=t.clientX,b=t.clientY,v||e.classList.toggle(`inviting`,!!g(y,b)))}),e.addEventListener(`pointerleave`,()=>{y=b=-1e3}),e.addEventListener(`pointercancel`,()=>{_=void 0}),e.addEventListener(`pointerup`,e=>{_?.id===e.pointerId&&Math.hypot(e.clientX-_.x,e.clientY-_.y)<=7&&a(_.character),_=void 0}),o.addEventListener(`click`,e=>{!v&&e.detail===0&&a(`whale`)}),s.addEventListener(`click`,e=>{!v&&e.detail===0&&a(`boa`)});function S(n){if(v=n,n){o.hidden=s.hidden=!0,_=void 0,e.classList.remove(`inviting`);return}let i=e.clientWidth,a=e.clientHeight;for(let e of u){let{center:n,local:r,joint:o,radius:s}=e;n.copy(r).applyMatrix4(l[o]).applyMatrix4(c.matrixWorld).applyMatrix4(t.matrixWorldInverse),e.pixels=s*a*t.projectionMatrix.elements[5]/(-2*n.z),n.applyMatrix4(t.projectionMatrix),n.x=(n.x+1)*i/2,n.y=(1-n.y)*a/2}d.set(0,1.31,.34).applyMatrix4(r.root.matrixWorld),f.subVectors(t.position,d);let p=Math.hypot(f.x,f.z),m=f.dot(r.root.position)<-.82*p*r.root.position.length()||t.position.y<-.15||p>6&&f.y>.42*p;d.applyMatrix4(t.matrixWorldInverse),h=a*t.projectionMatrix.elements[5]/(-2*d.z),d.applyMatrix4(t.projectionMatrix),d.x=(d.x+1)*i/2,d.y=(1-d.y)*a/2,s.hidden=m||d.z<-1||d.z>1||d.x<-h||d.x>i+h||d.y<-h||d.y>a+h,e.classList.toggle(`inviting`,!!g(y,b));let{center:x,pixels:S}=u[0];o.hidden=x.z<-1||x.z>1||x.x<-S||x.x>i+S||x.y<-S||x.y>a+S;function C(e,t,n,r){if(e.hidden)return;let o=e.offsetWidth,s=e.offsetHeight,c=A.clamp(t.x-o/2,10,i-o-10),l=t.y-n-s,u=r&&c<r.right+5&&c+o>r.left-5&&l<r.bottom+10&&l+s>r.top-10,d=l<8||!!u,f=A.clamp(d?t.y+n:l,8,a-s-8);return e.classList.toggle(`below`,d),e.style.setProperty(`--tail`,A.clamp(t.x-c,18,o-18)+`px`),e.style.transform=`translate3d(`+c+`px,`+f+`px,0)`,{left:c,right:c+o,top:f,bottom:f+s}}let w=C(o,x,S+20);C(s,d,h*1.4+11,w)}return S}var yn=Math.PI*2,bn=10,xn=.28,Sn=.38,Cn=13.4,wn=10.6,Tn=yn/2.45,En=new x(1.6,-2.2,0);function Dn(){let e=[],t=[],n=[];function r(r,i,a,o){let s=e.length/3;for(let c=0;c<=r;c++){let l=.5-.5*Math.cos(Math.PI*c/r);for(let u=0;u<i;u++){let d=yn*u/i;if(e.push(...o(l,Math.cos(d),Math.sin(d))),t.push(a,l),c===r)continue;let f=s+c*i+u,p=s+c*i+(u+1)%i;n.push(f,f+i,p,p,f+i,p+i)}}}r(88,64,0,(e,t,n)=>{let r=3.25-6.48*e,i=Math.max(0,(1.45-r)/4.68),a=r>1.45?Math.sqrt(Math.max(0,1-((r-1.45)/1.8)**2)):.087+.913*Math.cos(i*Math.PI/2)**2;return[r,1.37*a*t,1.46*a*n]});for(let e of[-1,1])r(32,24,1,(t,n,r)=>{let i=Math.sqrt(1-t*t),a=e*r*(.35+.38*t)*i,o=n*.155*i;return[.5-1.52*t-.35*t*t+a,-.17-.7*t-.38*t*t+o,e*(1.05+1.66*t+.68*a+.55*o)]}),r(36,22,2,(t,n,r)=>{let i=-2.88-1.42*t**1.78,a=-3.52-.78*t-.26*Math.sin(Math.PI*t);return[(i+a+e*r*(i-a))*.5,.18*t*t+.135*n*(1-t**2),e*t*1.65]});r(24,16,3,(e,t,n)=>[-1.17-.9*e+.12*Math.sin(e*Math.PI)-.55*(1-e)**.65*n,.37+.67*e,.15*t*(1-e)]);let i=new E;return i.setAttribute(`position`,new m(e,3)),i.setAttribute(`section`,new m(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var On=`
  attribute vec2 section;
  uniform mat4 spine[${bn}];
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
      float s = clamp((${xn} - pos.x) / ${Sn}, 0., 9.);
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
`,kn=`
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
`;function An(e){return yn*e/16-.86+.021*Math.sin(Tn*e)}function jn(e){return yn/16+.021*Tn*Math.cos(Tn*e)}function Mn(e,t,n){let r=Tn*e,i=An(e)+n,a=14.1-3.85*Math.cos(i+.26)+1.28*Math.sin(2*i+.05);return t.set(Cn*Math.sin(i),a+.19*Math.sin(r),wn*Math.cos(i)),i}function Nn(){let e=new y(new a(1,16,12),new H({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),4);e.frustumCulled=!1;let t=new x,n=new R,r=[.165,.088,.22,.12];function i(i,a){e.count=0;for(let o=0;o<r.length;o++){let s=(i+1.45-o*.36)%4.9;if(s>2.6)continue;let c=Mn(i-s,t,a);t.x+=Math.cos(c)*(1.15+.55*s)+.25*Math.sin(s*2+o),t.z-=Math.sin(c)*(1.15+.55*s),t.y+=1.27+s*(1.55+.16*o);let l=r[o]*Math.min(1,s*4,(2.6-s)*1.5);n.makeScale(l,l,l).setPosition(t),e.setMatrixAt(e.count++,n)}e.instanceMatrix.needsUpdate=!0}return{bubbles:e,update:i}}function Pn(){let e=Array.from({length:bn},()=>new R),t={spine:{value:e},beat:{value:0},blink:{value:0},hug:{value:0},cradle:{value:En}},n=new B(Dn(),new H({uniforms:t,vertexShader:On,fragmentShader:kn})),r=Nn(),i=new h,a=new x,o=new x;function s(s,c=0,l=1,u=0){let d=Tn*s,f=Mn(s,n.position,c),p=Cn*Math.cos(f),m=-10.6*Math.sin(f),h=3.85*Math.sin(f+.26)+2.56*Math.cos(2*f+.05),g=Math.atan2(h,Math.hypot(p,m))+.085*Math.cos(d),_=.14+.115*Math.sin(f*2+.45)+.08*Math.sin(d);n.rotation.set(_,Math.atan2(-m,p),g,`YZX`),t.beat.value=d,t.hug.value=u;let v=(s+1.7)%5.35-2.675;t.blink.value=Math.exp(-v*v*128),r.update(s,c);for(let t=1;t<bn;t++){let n=t/9,r=n*(.25+.59*n)*Math.sin(d-2.55*n);i.set(.29*n,-.32*n,r*l,`YZX`),a.set(xn-(t-.5)*Sn,0,0),o.copy(a).applyMatrix4(e[t-1]),e[t].makeRotationFromEuler(i),e[t].setPosition(o.sub(a.applyMatrix4(e[t])))}}return s(0),{whale:n,bubbles:r.bubbles,spine:e,update:s}}var{lerp:Z,smoothstep:Q,clamp:Fn}=A,In=Math.PI*2,Ln=2.22,Rn=3.7,zn=10.5,Bn=21,Vn=.27,Hn=3.25*Math.cos(Vn)+.42,Un=3.25*Math.sin(Vn),Wn=1.31,Gn=e=>Math.atan2(Math.sin(e),Math.cos(e)),Kn=e=>Q(e,0,1),qn=3,Jn=qn*In,Yn=10.8,Xn=.085,Zn=1-.75*Xn,Qn=.5*Jn/(Yn*Zn);function $n(e){return e<Xn?(.5*e+.25*e*e/Xn)/Zn:e>.915?1-(1-e)**2/(2*Xn*Zn):(e-.25*Xn)/Zn}var er=class extends se{side;top;halfTurn=.5/qn;constructor(e,t){super(),this.side=e,this.top=t}getPoint(e,t=new x){let n=this.side+Jn*e,r=Z(Hn,zn,(1-e)**1.08);return t.set(r*Math.sin(n),Z(Rn,this.top,e),r*Math.cos(n))}},tr=class{viewer;startY;tilt;roll;azimuth;speed;side;carrySide;home;contactY;diveEnd;spiralStart;spiral;touch;launch;apex;apexY;lap;land;end;lapAngle;phase;camera=new te;view=new ce;focus=new x;constructor(e,t,n,r){this.viewer=n;let{position:i,rotation:a}=e.whale;this.startY=i.y,this.tilt=a.z,this.roll=a.x,this.home=t.position.y,this.contactY=t.getWorldPosition(new x).y-Un,this.azimuth=Math.atan2(i.x/Cn,i.z/wn),this.speed=jn(r),this.diveEnd=2.2+(i.y-9)*.085;let o=this.azimuth+this.diveEnd*(this.speed+2*Qn)/3+.9*Qn,s=Gn(o-n),c=0;s<-2.3?c=-2.3-s:Math.abs(s)<1.45?c=1.45-s:s>2.3&&(c=In-2.3-s),this.side=o+c;let l=Gn(this.side-n);this.carrySide=this.side-l+Math.sign(l)*(Math.PI-.12),this.spiralStart=this.diveEnd+.9+c/Qn,this.spiral=new er(this.side,this.contactY),this.touch=this.spiralStart+Yn,this.launch=this.touch+1.25,this.apex=this.launch+2.1,this.apexY=this.contactY+Un+Bn,this.lap=this.apex+2,this.land=this.apex+15,this.end=this.land+1.75,this.lapAngle=Math.atan2(Math.sin(this.side)/Cn,Math.cos(this.side)/wn),this.phase=this.lapAngle+In-An(r+this.end)}spiralProgress(e){return $n(Fn((e-this.spiralStart)/Yn,0,1))}pose(e,t,n,r){let{whale:i,bubbles:a}=n,o=i.position,s=Fn((e-this.lap)/(this.end-this.lap),0,1),c=(this.end-this.lap)/16,l=s*s*(3-c+(c-2)*s),u=e>=this.end?this.phase:this.lapAngle+In*l-An(t),d=1-.67*Q(e,0,.55)+.67*Q(e,this.spiralStart,this.spiralStart+1.4),f=Q(e,this.touch,this.launch-.15),p=f*(1-Q(e,this.apex-.12,this.apex+.32));n.update(t,u,d,p),a.visible=e>=this.end;let m=Fn((e-this.launch)/(this.apex-this.launch),0,1),h=Q(e,this.apex,this.land),g=Z(1.3*f,Bn,Kn(m)),_=Z(.44,.68,Q(m,.04,.88)),v=En.x*Math.cos(_)-En.y*Math.sin(_),y=this.contactY+Un-En.x*Math.sin(_)-En.y*Math.cos(_);r.position.y=this.home+g*(1-h),r.rotation.y=this.viewer*Q(e,this.touch-2.2,this.touch)*(1-h)+In*h;let b=Math.exp(-(((e-this.touch-.15)/.23)**2));r.scale.setScalar(1+.15*b-.16*p),e>=this.land&&(r.position.y=this.home,r.rotation.y=0,r.scale.setScalar(1));let x=Math.sin(t*2.58);if(e<this.spiralStart){let t=Math.min(1,e/this.diveEnd),n=Z(this.speed,Qn,t*(2-t)),r=this.azimuth+this.diveEnd*t*(this.speed+(Qn-this.speed)*t*(1-t/3))+Math.max(0,e-this.diveEnd)*Qn,a=Math.sin(r),s=Math.cos(r),c=Z(Cn,zn,Kn(t)),l=Z(wn,zn,Kn(t)),u=6*t*(1-t)/this.diveEnd,d=c*s*n+(zn-Cn)*a*u,f=-l*a*n+(zn-wn)*s*u,p=Q(e,this.diveEnd,this.spiralStart);o.set(c*a,Z(this.startY,Ln,Kn(t))+1.48*p,l*s);let m=Math.atan2((Ln-this.startY)*u,Math.hypot(d,f)),h=Z(this.tilt,m,Q(t,0,.22))+.16*p;i.rotation.set(Z(this.roll,.13,Kn(t))+.13*Math.sin(Math.PI*t),Math.atan2(-f,d),h,`YZX`)}else if(e<this.apex){let t=this.spiralProgress(e),n=this.side+Jn*t+(this.carrySide-this.side)*f,r=Q(t,0,.06),a=Q(t,.932,1),s=n+Z(.052*r,Math.PI/2,a),c=Z(.16+.085*x*r,Vn,a),l=Z(.13,.26+.075*x,r);if(e<this.touch)this.spiral.getPoint(t,o);else{let e=Z(Hn,v,f);o.set(e*Math.sin(n),Z(this.contactY,y,f)+g,e*Math.cos(n))}i.rotation.set(l*(1-a),s,Z(c,_,f),`YZX`)}else if(e<this.lap){let t=(e-this.apex)/(this.lap-this.apex),n=Math.sin(Math.PI*t);o.set(Z(v*Math.sin(this.carrySide),Wn*Cn*Math.sin(this.lapAngle),Kn(t)),Z(y,this.contactY-5,Kn(t))+Bn+3.3*n,Z(v*Math.cos(this.carrySide),Wn*wn*Math.cos(this.lapAngle),Kn(t)));let r=Z(this.carrySide,this.side,Q(t,0,.48))-Math.PI/2,a=Math.atan2(wn*Math.sin(this.lapAngle),Cn*Math.cos(this.lapAngle)),s=Math.sign(this.side-this.carrySide)*(Math.PI*(1-Q(t,0,.42))+.23*n);i.rotation.set(s,r+Gn(a-r)*Q(t,.48,1),Z(Math.PI-_,-.53,Q(t,0,.8)),`YZX`)}else{let e=Q(s,.64,1);o.x*=Z(Wn,1,e),o.z*=Z(Wn,1,e),o.y=Z(o.y,this.contactY+Bn-5,(1-s)**1.65),i.rotation.z=Z(-.53,i.rotation.z,Q(s,0,.9)),i.rotation.x*=Q(s,0,.16)}}frame(e,t,n){let r=Q(e,0,Z(.45,this.spiralStart,Q(t.position.distanceTo(n),5,60)))*(1-Q(e,this.land,this.end)),i=Q(e,this.touch-.8,this.apex+.42),a=Q(e,this.apex,this.land),o=i*(1-a),s=Q(e,this.touch-2.6,this.launch-.35)*(1-Q(e,this.launch+.15,this.apex)),c=54+25*Q(e,this.apex-.55,this.lap),l=Q(e,this.apex,this.apex+4)*(1-Q(e,this.land,this.end)),u=Z(Math.max(62+14*i+24*l,c/t.aspect),Math.max(36,28/t.aspect),s);this.camera.copy(t);let d=this.camera.position.sub(n),f=this.view.setFromVector3(d);f.radius=Z(f.radius,u,r),f.phi=Z(f.phi,1.47,r),d.setFromSpherical(f);let p=Q(e,this.launch,this.apex),m=Q(e,this.launch,this.apex)*(1-Q(e,this.land,this.end)),h=1-Q(t.aspect,.77,.97),g=this.apexY-Bn*a+u*(.03+.012*a+h*.048*a),_=Z(Z(13.25+26.6*o,g,m),24.6+Bn*p,s);return this.focus.set(0,_,0).lerp(n,1-r),d.add(this.focus),this.camera.lookAt(this.focus),this.camera}};function nr(e,t){let n=ut+2,r=new z(-n,n,n,-n,0,30);r.position.y=28,r.rotation.x=-Math.PI/2;let i=new w;i.background=new V(0);let a=new D({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof B)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:r}=e.material;t.material=r?new D({map:n,alphaTest:r,side:2}):a,i.add(t)});let o=new S(512,512),s=new Uint8Array(1048576),c=e.getRenderTarget();return e.setRenderTarget(o),e.render(i,r),e.readRenderTargetPixels(o,0,0,512,512,s),e.setRenderTarget(c),o.dispose(),i.children.forEach(e=>{e instanceof y&&e.dispose(),e instanceof B&&e.material!==a&&e.material.dispose()}),a.dispose(),(e,t)=>{let i=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(i<0||i>=512||a<0||a>=512)return-1/0;let o=s[4*(a*512+i)];return o?r.position.y-r.far*(1-o/255):-1/0}}var rr=112,ir=`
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
      const float span = ${rr}.;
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
`,ar=`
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
`;function or(e,t){let n=nr(e,t),r=W(2412),i=2100,a=3600,s=new E,c=new m(a*3,3).setUsage(o),l=new m(a,1).setUsage(o),u=new m(a*2,2);s.setAttribute(`position`,c),s.setAttribute(`settled`,l),s.setAttribute(`traits`,u);let d={seconds:{value:0},height:{value:1},islandSize:{value:ut}},f=new U(s,new H({uniforms:d,vertexShader:ir,fragmentShader:ar,transparent:!0,depthWrite:!1}));f.frustumCulled=!1;let p=Array.from({length:i},(e,t)=>{let n=r()<.065?.43+r()*.46:.09+.24*r()**1.75,i=r()*2*Math.PI;return u.setXY(t,n,i),{radius:t<280?ut+3:78,speed:(.66+.74*r())*(1-.32*n),phase:i,sway:.38+.46*r()}});function h(e,t){let i=p[e].radius*Math.sqrt(r()),a=r()*2*Math.PI,o=Math.cos(a)*i,s=Math.sin(a)*i,u=Math.max(-53,n(o,s)+.08);c.setXYZ(e,o,t?u+r()*(60-u):60,s),l.setX(e,0)}for(let e=0;e<i;e++)h(e,!0);for(let e=i;e<a;e++)c.setXYZ(e,rr*r(),rr*r(),rr*r()),l.setX(e,-1),u.setXY(e,.1+.32*r()**2,r()*Math.PI*2);function g(e,t){if(d.height.value=t,e<=0)return;d.seconds.value+=e;let r=d.seconds.value,a=.2*Math.sin(r*.24);for(let t=0;t<i;t++){let{speed:i,phase:o,sway:s}=p[t],u=l.getX(t);if(u>0){let n=u+e/(2.6+s);n>=1?h(t,!1):l.setX(t,n);continue}let d=Math.sin(r*s*.81+o*3),f=c.getX(t)+e*(a+.36*Math.cos(r*s+o)),m=c.getZ(t)+e*.29*d,g=c.getY(t),_=g-e*i*(1+.13*d),v=n(f,m)+.045;_<-53?h(t,!1):_<=v&&g>=-2?(c.setXYZ(t,f,Math.min(g,v),m),l.setX(t,.001)):c.setXYZ(t,f,_,m)}c.addUpdateRange(0,i*3),l.addUpdateRange(0,i),c.needsUpdate=l.needsUpdate=!0}return{points:f,update:g}}function sr(){let e=new m(1440,3),t=new m(1440,3),n=new m(1440,3),r=new E;r.setAttribute(`position`,e),r.setAttribute(`velocity`,t),r.setAttribute(`life`,n);let i={seconds:{value:0},height:{value:1}},a=new U(r,new H({uniforms:i,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));a.frustumCulled=!1,a.visible=!1;let o=W(2212),s=new x,c=new x,l=new x,u=new x,d=new x,f=0,p=-1;function h(r,i,a,s,c,l){for(let u=0;u<s;u++){d.lerpVectors(i,a,o()),e.setXYZ(f,d.x,d.y,d.z);let s=o()*Math.PI*2,u=o()*2-1,p=c*(.2+.8*o()),m=Math.sqrt(1-u*u)*p;t.setXYZ(f,m*Math.cos(s),p*u,m*Math.sin(s)),n.setXYZ(f,r,.38+1.34*o()**3,l?1:o()*.32),f=(f+1)%480}}function g(r,o,d,f,m){if(a.visible=!!r,!r){p=-1;return}f.getWorldPosition(c);let{whale:g,spine:_}=d;s.set(-3.4,0,0).applyMatrix4(_[_.length-1]).applyQuaternion(g.quaternion).add(g.position),p<0&&(n.array.fill(-10),l.copy(s),u.copy(c),p=0);let{touch:v,launch:y,land:b,end:x}=r,S=o>=r.spiralStart&&o<v?22:88,C=Math.floor(o*S)-Math.floor(p*S);o<x-1.3&&h(o,l,s,C,.48,o>v&&o<r.lap),o>y&&o<b&&h(o,u,c,C,.85,!0);for(let e of[v,b])p<e&&o>=e&&h(o,c,c,92,e===v?4.6:2.75,!0);l.copy(s),u.copy(c),p=o,i.seconds.value=o,i.height.value=m,e.needsUpdate=t.needsUpdate=n.needsUpdate=!0}return{sparks:a,update:g}}var cr=Math.PI*2,lr=0xfff8e8,ur=3157290,dr=3748655;function fr(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.translate(512,0),n.scale(640,640);let r=(e,t)=>{n.fillStyle=t,n.fill(new Path2D(e))};function i(e,t,r,i,a,o=0){n.beginPath(),n.ellipse(e,t,r,i,o,0,cr),n.fillStyle=a,n.fill()}for(let t of[-1,1]){if(n.save(),n.scale(t,1),n.shadowColor=`#403630a6`,n.shadowBlur=13,e===`annoyed`){n.shadowColor=`#8c1d43ad`,n.shadowBlur=24,i(.267,.616,.193,.092,`#ad5266`,-.17),n.shadowBlur=0;let e=`M.103 .656 Q.236 .486 .411 .592 Q.304 .711 .103 .656`;r(e,`#fff0e4`),n.save(),n.clip(new Path2D(e)),i(.245,.602,.092,.093,`#281520`),i(.245,.618,.079,.072,`#713c40`),i(.239,.594,.068,.073,`#1a101b`),i(.214,.594,.015,.016,`#fff`),i(.274,.621,.007,.008,`#fff4d9`),n.restore(),r(`M.084 .664 Q.189 .477 .38 .535 L.444 .503 L.415 .552 L.46 .534 L.411 .607 Q.242 .504 .084 .664`,`#371423`),n.shadowColor=`#27121bbc`,n.shadowBlur=9,r(`M.024 .529 Q.202 .469 .415 .433 Q.373 .475 .269 .503 Q.132 .533 .082 .599 Z`,`#211923`)}else if(e===`startled`)i(.25,.606,.142,.151,`#302724`),n.shadowBlur=0,i(.25,.611,.132,.139,`#fffcf4`),i(.233,.62,.065,.081,`#231c19`),i(.211,.58,.017,.021,`#fff`),r(`M.074 .426 Q.17 .25 .374 .421 Q.194 .356 .102 .458 Z`,`#2e221e`);else{let e=new Path2D(`M.131 .578 Q.254 .554 .374 .58 C.379 .731 .14 .73 .131 .578`);n.fillStyle=`#e9e5d9`,n.fill(e),n.shadowBlur=0,n.save(),n.clip(e),i(.249,.604,.081,.096,`#332e2a`),i(.249,.607,.078,.09,`#60594f`),i(.249,.582,.072,.086,`#110f0e`),n.restore(),n.shadowBlur=11,r(`M.08 .601 L.099 .541 Q.363 .523 .395 .567 Q.406 .591 .379 .616 Q.359 .577 .08 .601`,`#171410`),r(`M.073 .599 L.079 .521 Q.209 .471 .323 .453 Q.314 .482 .146 .568 Z`,`#211e1b`)}n.shadowBlur=5,i(.17,.981,.041,.014,`#39221c`,-.31),i(.172,.984,.033,.01,`#1a1010`,-.31),n.restore()}if(e===`annoyed`){n.shadowColor=`#37222b88`,n.shadowBlur=9,r(`M-.036 .395 L.035 .383 L.024 .511 L.073 .545 L0 .532 L-.062 .553 L-.024 .508 Z`,`#2c2226`);let e=n.createLinearGradient(0,1.036,0,1.405);e.addColorStop(0,`#ff93a5`),e.addColorStop(.34,`#c21a4c`),e.addColorStop(.73,`#f73166`),e.addColorStop(1,`#ff899e`),n.shadowColor=`#ee335ec0`,n.shadowBlur=23,r(`M-.289 1.182 C-.284 1.127 -.067 1.014 0 1.06 C.086 1.012 .306 1.104 .292 1.16 C.271 1.319 .173 1.394 .012 1.39 C-.186 1.393 -.24 1.312 -.289 1.182`,e),n.shadowBlur=0;let i=`M-.278 1.17 Q-.238 1.187 -.176 1.15 Q.011 1.099 .211 1.144 Q.261 1.164 .273 1.144 C.245 1.317 .071 1.193 -.181 1.261 Q-.253 1.262 -.278 1.17`;r(i,`#741227`),n.clip(new Path2D(i));let a=n.createLinearGradient(0,1.12,0,1.25);a.addColorStop(0,`#e69991`),a.addColorStop(.54,`#fff8e9`),a.addColorStop(1,`#f5d2c5`);for(let e=-3;e<3;e++)n.fillStyle=a,n.beginPath(),n.roundRect(.076*e,1.098,.075,.148-.005*(e+.5),.017),n.fill();return new ie(t)}return e===`startled`?(n.shadowColor=`#723d2b91`,n.shadowBlur=12,i(0,1.24,.162,.151,`#502220`),i(0,1.244,.153,.14,`#230e12`),i(0,1.321,.102,.049,`#db7367`),new ie(t)):(n.shadowColor=`#483e39a0`,n.shadowBlur=10,r(`M-.025 .528 Q-.042 .377 .031 .37 Q.009 .418 .016 .526 Z`,`#403833`),n.shadowColor=`#723d2b8a`,n.shadowBlur=12,r(`M-.15 1.235 Q-.043 1.178 .147 1.247 C.19 1.272 -.163 1.265 -.15 1.235`,`#48291e`),i(-.03,1.232,.109,.017,`#210f0f`),i(-.007,1.322,.057,.012,`#987260bb`,.08),new ie(t))}var pr=`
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
`,mr=`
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
`;function hr(){let e=[],t=[],n=[],r=[],i=new V,a=new V(0xffdcaf);function s(a,o,s,c){let l=e.length/3;for(let u=0;u<a;u++){let d=c(cr*u/a);if(e.push(d.x,d.y,d.z),t.push(i.r,i.g,i.b,1),r.push(s),o)continue;let f=l+u,p=l+(u+1)%a;n.push(f-a,p-a,f,f,p-a,p)}}function c(e){let t=new k(e.map(([e,t,n])=>new x(t,e,n)),!1,`catmullrom`),n=new k(e.map(([,,,e,t=0])=>new x(t,0,e)),!1,`catmullrom`),r=(e.length-1)*7;for(let e=0;e<=r;e++){let{x:a,y:o,z:c}=t.getPoint(e/r),{x:l,z:u}=n.getPoint(e/r);s(128,!e,1,e=>{let t=a*Math.sin(e),n=Math.cos(e),r=new x(t,o,c+(u-c)*(.5+.5*n)+l*Math.max(n,0)**2);if(i.setHex(lr).convertLinearToSRGB(),o>1&&n>0){let e=(e,n,r,i)=>Math.exp(-(((Math.abs(t)-e)/r)**2+((o-n)/i)**2)),n=e(.25,1.99,.15,.087),a=e(.199,2.065+Math.abs(t)*.26,.169,.053),s=e(.17,1.619,.048,.026);r.z+=.021*a-.022*n-.026*s-.014*e(0,1.36,.15,.04),r.z+=.138*Math.exp(-((t/.475)**4+((o-1.49)/.24)**2)),i.multiplyScalar(1-.35*n-.3*s)}return r})}}c([[-.008,.002,.02,.03],[-.003,.4,-.358,.42],[.082,.553,-.52,.585],[.32,.67,-.64,.72],[.65,.694,-.72,.82],[.82,.685,-.762,.868],[.909,.691,-.774,.89,.019],[.964,.699,-.776,.908,.034],[1.01,.71,-.777,.93,.109],[1.079,.727,-.775,.957,.182],[1.17,.745,-.758,.995,.231],[1.28,.759,-.738,1.042,.246],[1.44,.762,-.692,1.096,.205],[1.605,.749,-.64,1.123,.132],[1.79,.693,-.59,1.1,.024],[1.99,.648,-.49,1.028],[2.16,.601,-.424,.952],[2.32,.525,-.32,.847],[2.47,.375,-.16,.672],[2.565,.2,.006,.47],[2.6,.002,.235,.24]]);function l(t,n,r=!1,a=0,o=0){let c=new k(t.map(([e,t,n])=>new x(e,t,n)),!1,`catmullrom`),l=c.points.map(e=>e.clone()),u=new k(t.map(([,,,e])=>new x(0,e,0)),!1,`catmullrom`),d=new x,f=new x,p=new x,m=new x,h=t.length*4,g=r?30:20,v=e.length/3,y=[];function b(e){e||f.set(0,0,1),c.getPoint(e/h,m),c.getTangent(e/h,p),Math.abs(f.dot(p))>.9999&&f.set(0,1,0),d.crossVectors(f,p).normalize(),f.crossVectors(p,d).normalize()}for(let e=0;e<=h;e++){b(e);let t=Math.max(1e-4,u.getPoint(e/h).y);s(g,!e,a,e=>{let a=r?Math.exp(-40*Math.sin(e-o)**2)*.22:0;i.setHex(n).convertLinearToSRGB().multiplyScalar(1-a*2);let s=-Math.sin(e)*t,c=Math.cos(e)*t*(1-a);return y.push(s,c),m.clone().addScaledVector(d,s).addScaledVector(f,c)})}let S=new x;return(e,t,n=1)=>{c.points.forEach((n,r)=>n.lerpVectors(l[r],t[r],e));let r=0,i=v;for(let e=0;e<=h;e++){b(e);for(let e=0;e<g;e++)S.copy(m).addScaledVector(d,n*y[r++]).addScaledVector(f,n*y[r++]),_.setXYZ(i++,S.x,S.y,S.z)}}}for(let e of[-1,1])for(let t=0;t<=42;t++){let n=t/42,r=Math.sin(Math.PI*n)**.68;s(48,!t,-1,t=>{let o=Math.cos(t),s=-e*Math.sin(t)*r,c=Math.max(0,o)**3*r,l=Math.min(1,Math.max(0,(o*r-.564-.15*s)*9));return i.setHex(ur).lerp(a,l).convertLinearToSRGB(),i.multiplyScalar(1-.31*c),new x(e*(.465+n*.46-.069*s*e),2.16+.211*n+.135*s+.061*r,.179-.07*n+.104*o*r-.119*c)})}let u=T(),d=[-1,1].map(e=>{let t=l([[.33*e,.187,.07,.01],[.337*e,.248,.29,.25],[.304*e,.399,.585,.269],[.221*e,.631,.83,.213],[.18*e,.724,.969,.02]],lr,!1,2),n=l([[.147*e,.078,1.12,.02],[.15*e,.144,1.116,.125],[.166*e,.355,1.071,.14],[.196*e,.66,1.01,.182],[.202*e,.758,.998,.172],[.205*e,.837,.994,.103],[.205*e,.862,.993,.001]],lr),r=l([[.148*e,.002,1.15,.01],[.148*e,.014,1.15,.12],[.148*e,.06,1.143,.128],[.15*e,.135,1.12,.119],[.152*e,.162,1.115,.025]],dr,!0),i=.708-.05*e,a=l([[.431*e,1.23,-.086,.04],[.558*e,1.138,.179,.223],[.6*e,.925,.524,.208],[.562*e,.755,.789,.181],[.455*e,.704,1.042,.165],[.3*e,i,1.154,.155],[.166*e,i,1.192,.132],[.114*e,i,1.206,.024]],lr),o=1.236-.049*e,s=l([[.222*e,i,1.17,.035],[.154*e,i,o-.021,.127],[.09*e,i,o,.135],[.022*e,i,o+.017,.106],[-.016*e,i,o+.02,.002]],dr,!0,-2,e<0?.94:.18),c=new x(.315*e,.26,0),u=new x(.56*e,1.135,.11),d=(e,t,n)=>e.clone().lerp(t,n);return(i,o,l,f,p,m)=>{let h=Math.min(1,i*13);o.lerp(new x(.21*e,.71,.97),1-i),t(h,[c,d(c,o,.25),d(c,o,.59),d(c,o,.88),d(c,o,1.19)],1-.17*i),n(h,[d(l,f,.48),l,d(l,o,.38),d(l,o,.8),o,d(l,o,1.15),d(l,o,1.21)]),r(h,[f,d(f,l,.09),d(f,l,.42),l,d(f,l,1.16)]);let g=e=>d(p,m,e),_=d(p,d(u,m,.5),.17);a(i,[new x(.42*e,1.2,0),u,d(u,p,.64),_,g(.37),g(.77),m,g(1.1)]),s(i,[g(.89),m,g(1.17),g(1.31),g(1.38)])}}),f=l([[.521,.226,.037,.021],[.642,.12,.132,.029],[.682,.038,.255,.03],[.627,.025,.392,.024],[.578,.04,.588,.016]],lr),h=l([[.618,.047,.462,.005],[.594,.056,.57,.056],[.549,.067,.661,.073],[.484,.071,.745,.007]],ur),g=T(),_=g.getAttribute(`position`);_.setUsage(o);let v=g.getAttribute(`normal`);v.setUsage(o);let y=v.clone(),b=new H({uniforms:{face:{value:fr(`seated`)},gasp:{value:fr(`startled`)},scowl:{value:fr(`annoyed`)},flying:{value:0},surprise:{value:0},upright:{value:0}},vertexShader:pr,fragmentShader:mr}),S=new p,C=new B(g,b);C.frustumCulled=!1,S.add(new B(u,b),C);function w(e,t,n,r=0){b.uniforms.upright.value=e,b.uniforms.surprise.value=t,b.uniforms.flying.value=r,e===0?(_.copyArray(g.getAttribute(`rest`).array),v.copyArray(y.array),v.needsUpdate=!0):(f(e,[new x(.37,.26,-.36),new x(.42,.24,-.63),new x(.38,.2,-.81),new x(.27+n*.5,.15,-.98),new x(.16+n,.09,-1.15)]),h(e,[new x(.23+n*.7,.13,-1.05),new x(.16+n,.09,-1.15),new x(.11+n,.05,-1.22),new x(.04+n,0,-1.32)]),g.computeVertexNormals()),_.needsUpdate=!0}return{body:S,sides:d,pose:w};function T(){let i=new E;i.setAttribute(`position`,new m(e,3)),i.setAttribute(`rest`,new m(e,3)),i.setAttribute(`pigment`,new m(t,4)),i.setAttribute(`region`,new m(r,1)),i.setIndex(n),i.computeVertexNormals();let a=i.getAttribute(`normal`),o=i.getAttribute(`pigment`),s=new x,c=new x,l=[[0,1.78,.225,.65],[0,1.493,.844,.473],[0,.637,0,.65],[.562,.755,.789,.181],[.355,.702,1.14,.15],[.109,.708,1.23,.123],[.2,.695,1.01,.172],[.185,.492,1.049,.15],[.304,.399,.585,.25]];for(let t=0;t<o.count;t++){let n=e[t*3],r=e[t*3+1],i=e[t*3+2];if(s.fromBufferAttribute(a,t),Math.abs(n)>.4&&r>.74&&r<1.44&&i>-.21&&i<.86){c.set(n,-.1,.67*(i-.12)).normalize();let e=Math.min(1,(r-.74)/.29,(1.44-r)/.16,(i+.21)/.3,(.86-i)/.36,(Math.abs(n)-.4)/.12);s.lerp(c,e*e*(3-2*e)).normalize(),a.setXYZ(t,s.x,s.y,s.z)}let u=1;for(let[e,t,a,o]of l){let c=(n<0?-e:e)-n,l=t-r,d=a-i,f=Math.max(o*o,c*c+l*l+d*d),p=Math.max(0,s.x*c+s.y*l+s.z*d+.15*o);u*=1-.5*p*o*o/(f*Math.sqrt(f))}o.setW(t,u)}return e.length=n.length=t.length=r.length=0,i}}function gr(){let e=new B(new T(3.2,3.2),new H({transparent:!0,depthWrite:!1,uniforms:{upright:{value:0},strength:{value:1},brace:{value:0},feet:{value:[new x(-.148,0,1.15),new x(.148,0,1.15)]}},vertexShader:`
      varying vec2 ground;
      void main() {
        ground = vec2(position.x, .35 - position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying vec2 ground;
      uniform float upright, strength, brace;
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
        shadow += brace * (.86 * (1. - smoothstep(.073,.25,length(ground-vec2(-1.03,1.34))))
                         + .57 * (1. - smoothstep(.14,.41,length(ground-vec2(-.54,.33)))));
        gl_FragColor = vec4(.045,.064,.13, strength * min(.94, shadow));
      }
    `}));return e.rotation.x=-Math.PI/2,e.position.set(0,.016,.35),e}function _r(){let e=new p,t=gr(),n=hr();e.name=`Boà`,e.add(n.body,t);let r=-.255;return e.position.set(1.704*Math.sin(r),0,1.704*Math.cos(r)),e.rotation.y=r,{root:e,shadow:t,...n}}function vr(e){let t=new p,n=new y(new a(1,16,12),new oe({shininess:55,specular:0xffe9b8}),e.length),r=new y(new le(.2,.25,.24,8),new P({color:0xe6b253}),e.length),i=new M;return e.forEach(({position:e,radius:t,color:a},o)=>{i.position.copy(e),i.scale.setScalar(t),i.updateMatrix(),n.setMatrixAt(o,i.matrix),n.setColorAt(o,new V(a)),i.position.y+=t,i.updateMatrix(),r.setMatrixAt(o,i.matrix)}),t.add(n,r),t}function yr(e){let t=new p,n=[],r=[];t.position.y=22.15;let i=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],a=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new x(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let o=a[e],s=a[(e+1)%10];n.push(0,0,t*.36,o.x,o.y,0,s.x,s.y,0);let c=new V(i[e*3%5]);r.push(1,.98,.77,c.r,c.g,c.b,c.r,c.g,c.b)}e.add(new x(0,0,t*.4),8.2,!0)}for(let t=0;t<a.length;t+=2)e.add(a[t],1.32);let o=new E;o.setAttribute(`position`,new m(n,3)),o.setAttribute(`color`,new m(r,3));let s=new B(o,new P({side:2,vertexColors:!0}));return t.add(s,e.create()),t}var br=Math.PI*2;function xr(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var Sr=class{positions=[];settings=[];random=W(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){this.time.value=e,this.height.value=t}garland(e){let t=new p,n=xr(e),i=[],a=[],o=[],s=[0];for(let e=1;e<n.length;e++)s.push(s[e-1]+n[e].distanceTo(n[e-1]));let c=s[s.length-1],l=Math.round(c/.32)*4,u=1,d=0,h=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=l;e++){let t=e/l*c;for(;s[u]<t;)u++;let r=s[u]-s[u-1],f=n[u-1].clone().lerp(n[u],(t-s[u-1])/r),p=Math.atan2(f.x,f.z);d+=Math.atan2(Math.sin(p-h),Math.cos(p-h))/br,h=p,a.push(f.x,f.y,f.z);let m=e%4==0;m&&i.push(f),o.push(d,+!!m)}let g=new y(new r(.057),new oe({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),i.length),_=new R;i.forEach((e,t)=>g.setMatrixAt(t,_.makeTranslation(e)));let v=new f(new E().setFromPoints(n),new re({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),b=new E;b.setAttribute(`position`,new m(a,3)),b.setAttribute(`settings`,new m(o,2));let x=new H({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `});return t.add(v,g,new U(b,x)),t}create(){let e=new E;e.setAttribute(`position`,new m(this.positions,3)),e.setAttribute(`settings`,new m(this.settings,3));let t=new H({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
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
      `});return new U(e,t)}};function Cr(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=W(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new ie(e);return s.colorSpace=ee,s.anisotropy=4,s}var wr=Math.PI*2,Tr=new x(0,1,0);function Er(){return new H({vertexShader:`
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
    `})}function Dr(e){let t=W(9487),n=new p,r=[],i=[],a=[];function o(e,t,n,o){let s=r.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=o(u,wr*l/t);if(r.push(d.x,d.y,d.z),i.push(l/t,u*n),c===e||l===t)continue;let f=s+c*(t+1)+l,p=f+t+1;a.push(f,p,f+1,f+1,p,p+1)}}o(76,72,e,(t,n)=>{let r=t**1.8*e-.07,i=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),a=(.92-.86*t**1.8+i)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new x(a*Math.cos(n),r,a*Math.sin(n))});let s=document.createElement(`canvas`);s.width=s.height=512;let c=s.getContext(`2d`);c.translate(256,256),c.scale(32,32);let l=c.createRadialGradient(0,0,.6,0,0,2.6);l.addColorStop(0,`#101526cd`),l.addColorStop(1,`#10152600`),c.fillStyle=l,c.fillRect(-3,-3,6,6),c.lineCap=`round`,c.filter=`blur(5px)`,c.strokeStyle=`#18233466`;function u(e,t){let n=new k(e),r=new x;o(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),Tr).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let i=n.getPoints(20);i.slice(1).forEach((e,n)=>{c.beginPath(),c.moveTo(i[n].x,i[n].z),c.lineTo(e.x,e.z),c.lineWidth=t*2.45*(1-n/20),c.stroke()})}for(let e=0;e<9;e++){let n=wr*(e+t()*.42)/9,r=4.32+t()*2.35,i=(t()-.5)*.66,a=e===2?-.2:e===3?.235:0,o=(e,t,r=0)=>{let i=n+r+a*Math.max(0,Math.min(1,3.5-e));return new x(Math.cos(i)*e,t,Math.sin(i)*e)},s=o(r*.49,.07+.16*t(),i);if(u([o(.31,1.42),o(.97,.68),o(1.79,.21,i*.38),s,o(r*.77,.045,i*.63),o(r,-.12,i+.11)],.7+.34*t()),e%3!=0){let t=i+(e%2?-.25:.25);u([s,o(r*.62,.09,t),o(r*.82,.034,t+.05),o(r*.91,-.1,t)],.31)}}let d=new E;d.setAttribute(`position`,new m(r,3)),d.setAttribute(`uv`,new m(i,2)),d.setIndex(a),d.computeVertexNormals();let f=new B(new T(16,16),new P({map:new ie(s),transparent:!0,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.y=.012,n.add(new B(d,Er()),f),n}var Or=Math.PI*2,kr=3.05,Ar=class{positions=[];colors=[];uvs=[];indices=[];random=W(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new E;return e.setAttribute(`position`,new m(this.positions,3)),e.setAttribute(`uv`,new m(this.uvs,2)),e.setAttribute(`color`,new m(this.colors,3)),e.setIndex(this.indices),new B(e,new P({map:Cr(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function jr(e,t){let n=[new x(-.18,21.1,0)];for(let r=1;r<=62;r++){let i=Math.sqrt(1+3*r/62)-1,a=Or*(7.5*i-.25),o=.83*i+.17*i*i,s=.22+7.23*o**.89,c=new x(s*Math.sin(a),21.1-19.23*o,s*Math.cos(a)),l=t.reduce((e,t)=>t.distanceToSquared(c)<e.distanceToSquared(c)?t:e);c.lerp(l,.12);let u=c.clone().sub(l);e.add(l,Math.atan2(u.z,u.x),Math.hypot(u.x,u.z)+.11,u.y+.09,-.28,.23,r%3,.94),n.push(c)}return n}function Mr(){let e=new p,t=W(251225),n=W(771),r=new Ar,i=new Sr,a=[],o=[],s=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],c=new p;c.position.y=kr;let l=_r();e.add(Dr(24.05),l.root,c);function u(e,c,l){let u=.58+.09*l,d=.14+l*(.13+.09*t()),f=(t()-.5)*.24,p=t()*2.65;function m(t){let n=e+f*(1-t);return new x(Math.cos(n)*l*t,c+d*(1-t)-.33*u*Math.sin(t*Math.PI),Math.sin(n)*l*t)}let h=Math.ceil(3+l*.74);for(let n=0;n<h;n++){let a=.09+.78*n/h,o=m(a),s=(.25+.75*a)*(.68+t()*.55);for(let n of[-1,1]){let c=e+n*(.54+t()*.75-.26*a),d=Math.min(u*(1.35+t()*.85),(1.17-a)*l+.28),f=Math.min(3,Math.floor(p+t()*1.35)),m=d*(t()*.42-.46);if(r.add(o,c,d,m,.23,t()-.5,f,s),t()<.24&&a>.23){let e=o.clone().add(new x(Math.cos(c)*d*.83,m*.8+.06,Math.sin(c)*d*.83));i.add(e,.82+t()*.78)}}n%2==0&&r.add(o,e,u*1.42,u*.25,-.45,t()*.6-.3,Math.floor(p),s)}let g=m(1);a.push(m(.86));let _=m(Math.max(.03,1-1.46*u/l));r.add(_,e,_.distanceTo(g)+.25,g.y-_.y+.23,-.48,t()*.42-.21,Math.ceil(p),.93);for(let t of[-1,1]){let i=m(.88+n()*.08),a=u*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(i.add(g.clone().setY(g.y+.18),1.26+t()*.84),t()<.54&&l>1.05){let e=(.14+t()*.13)*Math.min(1,l/2.5+.3),n=m(.87+.12*t());n.y-=e*1.15,o.push({position:n,radius:e,color:s[Math.floor(t()*s.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)u(o+Or*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new x(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let d=jr(r,a),f=new Sr,m=yr(f);return c.add(r.mesh(),vr(o),m,i.create(),i.garland(d)),{tree:e,lights:i,star:m,starLights:f,boa:l}}var Nr=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,$=document.querySelector(`#world`),Pr=document.querySelector(`#stage`),Fr=document.querySelector(`#hint`),Ir=document.querySelector(`#focus`),Lr=document.querySelector(`#reset`),Rr=document.querySelector(`#fullscreen`),zr=document.querySelector(`.controls`),Br=matchMedia(`(prefers-reduced-motion: reduce)`);function Vr(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function Hr(n){let r=new t({canvas:$,context:n,antialias:!0});r.setClearColor(398127);let a=new w,o=!0,l=new s().load(Nr,()=>{a.background=l,u(),o=!0});l.colorSpace=ee;function u(){if(!l.image)return;let e=innerWidth/innerHeight/(l.image.width/l.image.height);l.repeat.set(Math.min(e,1),Math.min(1/e,1)),l.offset.set((1-l.repeat.x)/2,(1-l.repeat.y)/2)}let d=new te(32,1,.2,600),{tree:f,lights:p,star:m,starLights:h,boa:g}=Mr(),_=Ut(g),v=new c(0xc3edff,2.85);v.position.set(-10,13,6);let y=new c(0xffca77,2.25);y.position.set(6,5,8),a.add(bt(),f,v,y,new fe(0xebf6ff,4482958,1.4)),m.visible=!1;let b=or(r,a);m.visible=!0;let S=Pn(),C=sr(),T=_n(),E=ln(m);a.add(b.points,S.whale,S.bubbles,C.sparks,T.bursts);let D=new e(d,Pr);D.zoomToCursor=!0,D.screenSpacePanning=!0;let O=1.35*ut;D.cursor.set(0,3.6,0),D.maxTargetRadius=O,D.enableDamping=!Br.matches,D.dampingFactor=.085,D.minPolarAngle=.05,D.maxPolarAngle=Math.PI-.05,D.zoomSpeed=1.04,D.rotateSpeed=.65;let k=Math.PI/2-.14,j=new x,M=new ce,N=0,P=0,F=!1,I=!1,L=new ce,R=new x,z=new x,re=new x(0,4.95,0),ie=new x(0,11.5+kr/2,0);function ae(e){d.position.setFromSpherical(e).add(D.target),D.update()}function oe(){u(),o=!0;let e=N,t=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),r.setSize(innerWidth,innerHeight,!1),d.aspect=t,d.updateProjectionMatrix(),N=Math.max(88,4*ut/t),P=Math.max(53,32/t),D.minDistance=2.5,D.maxDistance=2*N,e===0?(D.target.copy(re),ae(new ce(N,k,0))):(I=!1,M.setFromVector3(j.subVectors(d.position,D.target)),M.radius*=N/e,ae(M))}oe(),window.addEventListener(`resize`,oe);function V(){I=!1;let e=d.position.clone(),t=D.target.clone();D.enableDamping=!1,D.update(),D.target.copy(t),d.position.copy(e),D.update(),D.enableDamping=!Br.matches}function se(e){if(!D.enabled)return;Fr.style.opacity=`0`,V();let t=e?D.getAzimuthalAngle():0;z.copy(e?ie:re),L.set(e?P:N,e?1.49:k,t),R.setFromSpherical(L),I=!0}D.addEventListener(`start`,()=>{I=!1,Fr.style.opacity=`0`});let H=new ne,U=[];a.traverse(e=>{e instanceof B&&e!==S.bubbles&&U.push(e)}),a.add(E.group),Pr.addEventListener(`dblclick`,e=>{if(!D.enabled||e.button!==0)return;V();let t=new i(2*e.clientX/$.clientWidth-1,1-2*e.clientY/$.clientHeight);H.setFromCamera(t,d);let n=H.intersectObjects(U,!1)[0];if(n)z.copy(n.point);else{let e=z.copy(D.target).project(d).z;z.set(t.x,t.y,e).unproject(d)}z.sub(D.cursor).clampLength(0,O).add(D.cursor),L.setFromVector3(j.subVectors(d.position,D.target)),n&&(L.radius=A.clamp(n.distance,D.minDistance,D.maxDistance)),R.setFromSpherical(L),I=!0}),Pr.addEventListener(`contextmenu`,e=>e.preventDefault()),Pr.addEventListener(`wheel`,e=>{D.enabled||e.preventDefault()},{passive:!1}),Ir.addEventListener(`click`,()=>se(!F)),Lr.addEventListener(`click`,()=>se(!1)),document.fullscreenEnabled&&(Rr.hidden=!1,Rr.addEventListener(`click`,async()=>{if(D.enabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Rr.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{Vr(Rr,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),$.addEventListener(`keydown`,e=>{if(D.enabled){if(e.key===`Home`)return se(!1);switch(M.setFromVector3(j.subVectors(d.position,D.target)),e.key){case`ArrowLeft`:M.theta-=.1;break;case`ArrowRight`:M.theta+=.1;break;case`ArrowUp`:M.phi-=.08;break;case`ArrowDown`:M.phi+=.08;break;case`+`:case`=`:M.radius*=.9;break;case`-`:M.radius/=.9;break;default:return}e.preventDefault(),I=!1,Fr.style.opacity=`0`,ae(M)}});let le=0,ue=0,de=0,W=0,G;function pe(e){D.enabled=!e,zr.hidden=e,Fr.hidden=e,$.classList.toggle(`playing`,e);for(let t of[Ir,Lr,Rr])t.disabled=e}let me=vn(Pr,d,S,g,e=>{G||(V(),G=e===`boa`?_:new tr(S,m,D.getAzimuthalAngle(),ue),G===_&&(S.whale.visible=S.bubbles.visible=!1),pe(!0),W=0,o=!0,me(!0))});D.addEventListener(`change`,()=>{o=!0}),Br.addEventListener(`change`,()=>{D.enableDamping=!Br.matches,o=!0}),r.setAnimationLoop(e=>{let t=Math.min(e-le,G&&W>0?200:80);if(!I&&!o&&(G?t<15:Br.matches||t<32))return;if(le=e,o=!1,I){M.setFromVector3(j.subVectors(d.position,D.target));let e=Br.matches?1:1-Math.exp(-t/175),n=L.theta-M.theta;M.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,M.phi=A.lerp(M.phi,L.phi,e),M.radius=A.lerp(M.radius,L.radius,e),D.target.lerp(z,e),j.setFromSpherical(M).distanceTo(R)<.03&&D.target.distanceTo(z)<.01&&(I=!1,M.copy(L),D.target.copy(z)),ae(M)}else D.enabled&&D.update();let n=D.getDistance()<(N+P)/2;F!==n&&(F=n,Vr(Ir,F?`Thu nhỏ`:`Ngắm cây thông`),Ir.setAttribute(`aria-pressed`,String(F)));let i=Br.matches?0:e*.001;p.update(i,$.height),h.update(i,$.height),b.update(Br.matches?0:t*.001,$.height),G&&(W+=t*.001),G!==_&&(!Br.matches||G)&&(ue+=t*.001);let s=G instanceof tr?G:void 0;s?(s.pose(W,ue,S,m),W>=s.end&&(de=s.phase,G=s=void 0)):G||S.update(ue,de),C.update(s,W,S,m,$.height),T.update(s,W,$.height);let c=G?G.frame(W,d,D.target):d;E.update(s,W,$.height,c),G===_&&c===d&&(S.whale.visible=S.bubbles.visible=!0,W>=_.end&&(G=void 0)),!G&&!D.enabled&&pe(!1),r.render(a,c),me(!!G)})}var Ur=$.getContext(`webgl2`,{antialias:!0});Ur?Hr(Ur):(Fr.hidden=!0,zr.hidden=!0,document.querySelector(`#error`).hidden=!1);