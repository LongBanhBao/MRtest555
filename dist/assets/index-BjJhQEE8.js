import{n as e,r as t,t as n}from"./three-renderer-CMcG7mIw.js";import{$ as r,B as i,Bn as a,D as o,E as s,En as c,G as l,H as u,Hn as d,I as f,K as p,O as m,R as h,Rn as g,S as _,Sn as v,Tn as y,V as b,_ as x,_n as S,_t as C,a as w,an as T,bn as E,c as D,dt as ee,f as O,ft as k,gn as A,gt as j,hn as M,ht as N,i as P,in as te,it as F,j as I,nt as L,ot as R,pn as ne,pt as re,q as z,rt as B,s as V,sn as ie,tt as ae,u as oe,v as se,vn as ce,xn as le,y as ue,z as de,zn as H}from"./three-core-BSFn3AgU.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var fe=[[[-3,54,1],[1,38,-25,38,-27,58,6],[-30,88,12,101,21,87,3],[17,66,14,20,1,5,5],[-16,-15,-39,-7,-36,7,7],[-34,15,-25,15,-24,9,9]],[[21,87,3],[27,81,31,52,36,37,13],[40,24,43,10,46,2,6]],[[46,2,4],[52,23,68,77,79,89,3],[87,94,80,58,80,38,14],[79,14,80,-1,89,1,6],[94,2,98,10,102,16,3]]],pe=[[[0,16,3],[12,17,32,28,29,39,5],[26,51,6,44,6,21,12],[6,-6,24,-4,39,16,3]]],me=[[[0,16,3],[6,24,9,34,10,42,4],[12,54,0,50,5,41,5],[9,36,17,39,24,40,6],[22,34,16,29,16,16,11],[16,-6,28,0,36,16,3]]],U=[[[0,16,3],[7,24,7,39,13,43,5],[11,38,9,27,10,16,11],[10,-6,24,-4,33,19,3]],[[36,43,5],[33,40,36,11,35,-5,12],[33,-51,-14,-54,-13,-32,5],[-12,-13,41,-12,56,16,3]]],W=[[[48,54,1],[56,31,84,80,64,90,5],[44,100,7,75,8,33,15],[8,-4,41,-14,64,16,4]],[[56,73,1],[34,109,-4,97,-8,74,4],[-11,57,8,52,22,68,1]]],he=[[[0,16,3],[24,37,43,92,26,89,4],[14,88,12,59,12,39,11],[12,18,12,9,10,1,9]],[[11,11,3],[21,52,43,51,39,30,10],[36,12,34,-17,55,16,3]]],ge=[[[0,16,3],[7,24,9,37,12,43,5],[11,36,10,27,10,19,11],[9,-7,18,-4,28,16,3]],[[11,57,2],[10,60,12,64,13,65,10],[15,65,16,69,15,70,1]]],_e=[[[0,16,3],[9,28,14,37,17,45,4],[20,54,13,52,14,44,5],[15,35,31,28,28,14,12],[24,-4,4,-4,3,7,4],[2,16,12,14,12,7,7]],[[19,2,3],[26,4,35,9,39,16,3]]],ve=[[0,fe],[102,pe],[141,me],[177,me],[213,U],[293,W],[357,he],[412,me],[448,ge],[476,_e],[515,[[[0,16,3],[12,33,18,59,19,68,3],[17,54,14,33,15,17,12],[16,-7,28,0,36,16,3]],[[-3,44,1],[4,47,16,47,23,47,5],[33,47,41,50,46,52,.4]]]],[551,[[[0,16,3],[7,27,6,43,12,43,6],[13,38,11,14,11,2,11]],[[12,10,3],[21,52,38,52,36,28,10],[35,17,35,9,35,1,10]],[[36,10,3],[45,51,63,54,61,30,10],[58,8,57,-14,78,16,3]]]],[629,[[[0,16,3],[10,37,24,51,33,38,3],[26,51,7,39,7,18,12],[7,-7,25,-2,33,20,3]],[[37,44,3],[35,39,34,27,34,16,11],[35,-5,42,-3,52,16,3]]]],[681,_e],[0,[[[-8,-26,.4],[33,-1,105,-11,146,-20,4],[190,-30,187,-16,179,-15,.7]],[[312,-25,.6],[363,-3,435,-18,464,-21,4],[502,-26,558,-21,576,-15,.5]],[[720,16,3],[740,47,754,15,725,-5,4],[686,-33,623,-2,560,-33,.5]]]]];function ye(){let e=[];for(let[t,n]of ve)for(let[r,...i]of n){let n=[],[a,o,s]=r,c=(e,r,i)=>n.push({x:t+e+.33*r,y:r,width:i});c(a,o,s);for(let[e,t,n,r,l,u,d]of i){let i=Math.hypot(e-a,t-o)+Math.hypot(n-e,r-t)+Math.hypot(l-n,u-r),f=Math.max(6,Math.ceil(i/2.4));for(let i=1;i<=f;i++){let p=i/f,m=1-p;c(m**3*a+3*m*m*p*e+3*m*p*p*n+p**3*l,m**3*o+3*m*m*p*t+3*m*p*p*r+p**3*u,s+(d-s)*p*p*(3-2*p))}a=l,o=u,s=d}e.push(n)}return e}function G(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}var{smoothstep:be}=r,{sin:xe,cos:Se,exp:Ce}=Math,we=31.6,Te=3.6;function Ee(e,t){let n=Math.max(0,-19-e),i=r.clamp(e,-19,19),a=2*Te/19,o=Math.max(0,e-19);return t.set(i-8*(1-Ce(-n/8))+o,we-Te*(i/19)**2-n+4.347368421052631*(1-Ce(-n/7))+o*(.074*o-a),2+14*be(n,0,29)+2.7*be(o,0,6))}var De=80,Oe=`
  float penHead(float u) {
    return clock*.39-.56-(1.-u)*.89;
  }
`,ke=`
  uniform vec4 curve[81];
  uniform float clock, dissolve, party, spread;
  ${Oe}
  vec3 onCord(vec3 p) {
    float knot = clamp(p.x,0.,1.) * ${De}.;
    int k = min(int(knot),79);
    vec4 frame = mix(curve[k],curve[k+1],knot-float(k));
    return frame.xyz + vec3(-sin(frame.w)*p.y,cos(frame.w)*p.y,p.z)*spread;
  }
`;function Ae(){let e=G(2412),t=[],n=[],r=[],i=[],a=[],o=38/788;function s(t,n,r,o){i.push(t/38,n,r),a.push(e(),e(),o)}for(let i of ye())for(let a=0;a<i.length;a++){let c=i[a],l=i[Math.max(0,a-1)],u=i[Math.min(i.length-1,a+1)],d=Math.hypot(u.x-l.x,u.y-l.y),f=(l.y-u.y)/d,p=(u.x-l.x)/d,m=c.width*.5*o,h=(c.x+40)*o,g=(c.y-22)*o,_=t.length/3;for(let e=0;e<=10;e++){let i=Math.PI*(e/10-.5),o=xe(i),s=Se(i);if(t.push((h+f*m*o)/38,g+p*m*o,s*m*.62),n.push(f*o,p*o,s),a&&e){let t=_+e;r.push(t-10-2,t-10-1,t,t-10-2,t,t-1)}}s(h,g,-.06,0);for(let t=0;t<4;t++){let t=2*e()-1;s(h+f*m*t,g+p*m*t,m*.63+.03,1)}e()<.037&&s(h,g,m*.65+.07,2),e()<.29&&s(h+(e()-.5)*1.8,g+(e()-.5)*2.6,.12,3)}let c=new w,l=new w;return c.setIndex(r),c.setAttribute(`position`,new I(t,3)),c.setAttribute(`nib`,new I(n,3)),l.setAttribute(`position`,new I(i,3)),l.setAttribute(`seed`,new I(a,3)),{ink:c,dust:l}}function je(){let e=new f;e.name=`Merry Christmas`;let t=Array.from({length:81},()=>new a),n={clock:{value:0},party:{value:0},dissolve:{value:0},pixels:{value:1},spread:{value:1},curve:{value:t}},{ink:r,dust:i}=Ae(),o=new L(r,new A({uniforms:n,side:2,vertexShader:ke+`
      attribute vec3 nib;
      varying vec3 n, v;
      void main(){
        n = nib;
        v = position;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(onCord(position),1.);
      }
    `,fragmentShader:`
      varying vec3 n, v;
      uniform float clock, party, dissolve;
      ${Oe}
      void main(){
        float burn = smoothstep(.0,.55,dissolve-.38*(1.-v.x));
        float grain = fract(sin(dot(floor(v.xy*vec2(840.,22.)),vec2(53.1,18.9)))*2371.7);
        float head = penHead(v.x);
        if (burn > grain || head<.0) discard;
        vec3 N = normalize(n);
        float highlight = max(0.,dot(N,normalize(vec3(-.32,.61,.85))));
        float beam = fract(.41*clock-.86*v.x-.021*v.y);
        float sweep = exp(-pow(abs(beam-.5)*18.,2.));
        float wink = pow(.5+.5*cos(clock*5.-v.x*28.),4.);
        vec3 c = mix(vec3(.62,.185,.013),vec3(1.,.69,.22),smoothstep(.05,.89,N.z));
        c += vec3(.44,.4,.72)*pow(highlight,3.);
        c += vec3(.16,.19,.22)*smoothstep(.1,.74,N.z);
        c += vec3(.41,.58,.44)*(1.-smoothstep(.02,.24,N.z));
        c += vec3(.42,.42,.56)*(sweep+.44*party*wink+burn+1.-smoothstep(.0,.09,head));
        gl_FragColor = vec4(c,1.);
      }
    `})),s=new j(i,new A({uniforms:n,transparent:!0,depthWrite:!1,blending:2,vertexShader:ke+`
      uniform float pixels;
      attribute vec3 seed;
      varying vec3 glow;
      varying float kind;
      void main(){
        float u = position.x;
        float time = clock*(1.9+seed.z*.3+seed.y*1.87)+seed.x*64.;
        float t = smoothstep(.0,.59,dissolve-.29*(1.-u)-seed.y*.11);
        vec3 p = onCord(position) + t*vec3((seed.y-.54)*7.+sin(time)*.67,seed.x*6.3-1.,5.4*seed.y);
        vec4 view = modelViewMatrix*vec4(p,1.);
        float flash = pow(.5+.5*sin(time),12.);
        float bright = .65+.35*party;
        float size = .14+.34*flash;
        kind = seed.z;
        vec3 c = vec3(1.,.72,.28);
        if (kind<.5) {
          c = vec3(.054,.024,.004)*bright;
          size = 2.58;
        } else if (kind<1.5) {
          c *= (.14+1.28*flash)*bright + .63*t;
          size = .105+.27*flash+.27*t;
        } else if (kind<2.5) {
          c = vec3(1.,.89,.65)*flash*(1.52+party);
          size = 2.66+.78*flash;
        } else {
          c = mix(vec3(.58,.89,1.),c,seed.x)*(.085+.91*flash);
          size = .21+.48*flash;
        }
        glow = c*smoothstep(.0,.17,penHead(u))*(1.-smoothstep(.26,1.,t))*(1.-smoothstep(.83,1.,dissolve));
        gl_PointSize = clamp(size*pixels*projectionMatrix[1][1]/(-2.*view.z),1.5,160.);
        gl_Position = projectionMatrix*view;
      }
    `,fragmentShader:`
      varying vec3 glow;
      varying float kind;
      void main(){
        vec2 p = abs(gl_PointCoord-.5);
        float d = length(p);
        float lamp = exp(-32.*d*d);
        if (kind>1.5 && kind<2.5) {
          lamp = exp(-17.*d) + exp(-6.6*d-94.*min(p.x,p.y)) + .16*exp(-27.*d*d);
        }
        gl_FragColor = vec4(glow*lamp*(1.-smoothstep(.39,.5,d)),1.);
      }
    `}));o.frustumCulled=s.frustumCulled=!1,e.add(o,s);let c=new H,l=new H,u=new H;function d(r,i,a,o,s,d){n.clock.value=r,n.party.value=o,n.dissolve.value=s,n.pixels.value=d;let f=.61+.39*be(r,1,6.5);n.spread.value=f;let p=1-be(i,7,19);for(let e=0;e<=De;e++){let n=i-38*(1-e/De)*f;Ee(n,c),Ee(n+.03,l).sub(c);let a=Math.atan2(l.y,l.x);c.y+=p*.29*xe(.35*n-r*3.81),t[e].set(c.x,c.y,c.z,a)}e.position.copy(a);let m=t[De];return u.set(m.x,m.y+.24*f,m.z).add(a)}return{group:e,update:d}}var Me=Math.PI*2,Ne=9;function Pe(e){let t=G(122425),n=[],r=[],a=[],o=()=>t()-.5;function s(e,i,o,s,c,l,u,d,f,p=-1){n.push(Math.cos(e)*i,Math.sin(e)*i,o),r.push(s,c,l,f),a.push(u,d,t(),p)}function c(e,n,r,i,a){for(let c=0;c<e;c++){let l=2*(c+.5)/e-1;s(c*2.39996+.1*o(),n*Math.sqrt(1-l*l)*(.96+.12*o()),l*n*.53,i+.025*t(),.48+.27*t(),4.27+t(),r,.77+.48*t(),a)}}if(e===`chrysanthemum`){c(203,1,0,0,.65),c(98,.73,2,.028,.84),c(61,.46,1,.082,.44);for(let e=0;e<157;e++)s(Me*e/157,1.04+.035*o(),.08*o(),.14,.41,6,0,1.18,.04)}else if(e===`star`){for(let e=0;e<148;e++){let t=Me*(e+.12*o())/148;s(t,1+.037*o(),.03*o(),0,.32,4.8,0,1.18,.47),e%2==0&&s(t,.856,0,.023,.32,5.6,1,1.02,.05),e%4==0&&s(t,1.11+.11*o(),.15*o(),.043,.32,5.2,1,.95,.42)}for(let e=0;e<10;e++){let t=Math.PI/2+Me*e/10,n=e%2?.31:.747,r=e%2?.747:.31;for(let e=0;e<16;e++){let i=e/16,a=n*(1-i)*Math.cos(t)+r*i*Math.cos(t+Me/10),o=n*(1-i)*Math.sin(t)+r*i*Math.sin(t+Me/10);s(Math.atan2(o,a),Math.hypot(a,o),0,.055,.32,6.3,2,1.51,.045)}if(e%2==0)for(let n=0;n<29;n++)s(n*2.3999,.156+.11*o(),.035*o(),.65+.016*e,.079,4.65,n%4?2:1,.73,.77,t)}}else if(e===`willow`){for(let e=0;e<46;e++){let n=Me*(e+.37*o())/46,r=.89+.19*t(),i=.45*o();for(let e=0;e<6;e++)s(n+.061*o(),r+.15*o(),i+.13*o(),.027*t(),.77+.34*t(),3.94+.42*t(),e?0:2,e?.83:1.5,1)}c(107,.77,0,.04,.98),c(110,.53,1,.088,.54)}else if(e===`peony`)c(124,1,0,0,.53),c(50,.52,1,.087,.66);else if(e===`fan`)for(let e=-6;e<=6;e++){let t=e*.166;for(let e=0;e<3;e++)s(Math.PI/2+t+.02*o(),1.64+.14*o(),o()*.11,.094*Math.abs(t),.81,2.16,+(e===0),e?.82:1.48,.93)}else s(0,0,0,0,0,0,0,1.36,.67);let l=new b,u=new b,d=[],f=[];for(let e=0;e<Ne;e++){d.push(0,-1,e,1,-1,e,1,1,e,0,1,e);let t=e*4;f.push(t,t+1,t+2,t,t+2,t+3)}l.setIndex(f),l.setAttribute(`position`,new I(d,3));let p={comet:88,fan:22,chrysanthemum:8,willow:18,star:4,peony:5}[e],m=[-1,0,0];for(let e=0;e<p;e++)m.push((e+t())/p,t(),t());u.setAttribute(`position`,new I(m,3));for(let[e,t,o]of[[`ray`,n,3],[`motion`,r,4],[`finish`,a,4]]){let n=new i(new Float32Array(t),o);l.setAttribute(e,n),u.setAttribute(e,n)}return l.instanceCount=u.instanceCount=n.length/3,{filaments:l,grains:u}}var Fe=`
  uniform vec3 hue, core, ascent;
  uniform vec2 spin;
  uniform float age, pixels, phase;
  attribute vec3 ray;
  attribute vec4 motion, finish;
  const vec3 gold = vec3(1.,.59,.108);
  const vec3 ivory = vec3(1.,.96,.76);
  float seed, t;
  bool comet;
  void ignite(){
    seed = fract(finish.z+phase);
    t = max(0.,(age-motion.x)/(1.-motion.x));
    comet = motion.z==0.;
  }
  vec3 path(float time) {
    if(comet) return ascent*(time*(1.56-.56*time))+vec3(0.,.26*time*(1.-time),0.);
    vec3 q = ray*(1.-exp(-motion.z*time));
    q.xy = mat2(spin.x,spin.y,-spin.y,spin.x)*q.xy;
    if (finish.w>=0.) {
      // Reconstruct the parent's position at the instant of separation.
      float parent = (motion.x + time*(1.-motion.x) - .055)/.945;
      q.xy += .747*(1.-exp(-6.3*parent))*vec2(cos(finish.w),sin(finish.w));
      q.y -= .32*parent*parent;
    }
    q.y -= motion.y*time*time;
    q.x += time*time*(seed-.5)*.087;
    return q;
  }
  vec3 pigment() {
    return finish.x>1.5 ? gold : mix(hue,core,finish.x);
  }
  float intensity() {
    float fade = comet ? 1. : 1.-smoothstep(.56+.2*seed,.84+.155*seed,t);
    return fade*smoothstep(0.,comet?.043:.119,t);
  }
  float scaleAt(float z) {
    return length(modelViewMatrix[0].xyz)*pixels*projectionMatrix[1][1]/(-2.*z);
  }
`,Ie=`
  uniform vec4 arch;
  void emitLight(vec3 c) {
    float x = abs(gl_FragCoord.x-arch.x)/arch.z;
    float y = (arch.y-gl_FragCoord.y)/arch.w;
    c *= 1.-.97*(1.-smoothstep(.93,1.13,x))*(1.-smoothstep(.5,1.08,abs(y-x*x)));
    gl_FragColor = vec4(c,min(.88,.6*max(c.r,max(c.g,c.b))));
  }
`,Le=Fe+`
  varying vec3 color;
  varying vec4 strip;
  varying vec4 light;
  void main(){
    ignite();
    float pulse = .5+.5*sin(t*(28.+seed*41.)+seed*97.);
    float energy = intensity();
    if (energy<.001) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    float retain = motion.w;
    float tail = t*mix(.035+.15*seed,.95,smoothstep(.42,.96,t));
    if (motion.z<3.) tail = t*smoothstep(.53,1.,t);
    if (retain<.5) tail = max(tail,t*(1.-retain));
    if (comet) tail = t*.15;
    float s = position.z/${Ne}.;
    float e = s+1./${Ne}.;
    vec3 a = path(mix(tail,t,s));
    vec3 b = path(mix(tail,t,e));
    vec3 p = (modelViewMatrix*vec4(a,1.)).xyz;
    vec3 q = (modelViewMatrix*vec4(b,1.)).xyz;
    vec2 axis = q.xy-p.xy;
    float len = length(axis);
    axis = len<.00001 ? vec2(1.,0.) : axis/len;
    float px = 1./scaleAt(p.z);
    float radius = max(.8*px,.0086*finish.y) * (comet?1.75:1.);
    float w = length(modelViewMatrix[0].xyz)*radius;
    float x = mix(-3.*w,len+3.*w,position.x);
    float y = position.y*3.*w;
    vec2 point = p.xy+x*axis+y*vec2(-axis.y,axis.x);
    gl_Position = projectionMatrix*vec4(point,mix(p.z,q.z,position.x),1.);
    strip = vec4(x/w,y/w,len/w,s);
    light = vec4(e>.999 ? 1. : 0.,pulse,seed*173.+8.*t,retain);
    vec3 tint = mix(pigment(),ivory,smoothstep(.84,.99,seed)*.7);
    color = tint*energy*(1.12+.34*pulse);
  }
`,Re=Ie+`
  varying vec3 color;
  varying vec4 strip;
  varying vec4 light;
  void main(){
    float along = clamp(strip.x/max(strip.z,.001),0.,1.);
    float u = strip.w+along/${Ne}.;
    float d = length(strip.xy-vec2(along*strip.z,0.));
    vec2 q = abs(strip.xy-vec2(strip.z,0.));
    float r = length(q);
    float beads = pow(.5+.5*sin(u*64.+light.z),7.);
    float taper = (.074+.74*u*u+.35*beads)*min(1.,strip.z)*smoothstep(.05,.45,light.w);
    float trail = taper*(exp(-2.53*d*d)+.19*exp(-1.27*d));
    float tip = light.x*(1.18+1.45*light.y)*(exp(-1.47*r*r)+.33*exp(-1.23*r));
    float glint = light.x*pow(light.y,6.)*exp(-4.*min(q.x,q.y)-.52*r);
    vec3 hot = vec3(.48,.39,.25)*light.x*light.y*exp(-2.5*r*r);
    emitLight((color*(trail+tip+glint)+hot*length(color))*(1.-smoothstep(1.7,2.99,d)));
  }
`,ze=Fe+`
  varying vec3 glow;
  void main(){
    ignite();
    float n = fract(position.y+41.7*seed);
    if (position.x < 0.) {
      vec4 head = modelViewMatrix*vec4(path(t),1.);
      float blink = .5+.5*cos(34.*t+35.*n);
      float radius = comet ? .25 : .106*finish.y;
      gl_PointSize = clamp(radius*scaleAt(head.z),6.,86.);
      gl_Position = projectionMatrix*head;
      glow = pigment()*intensity()*(.117+.13*blink)*(comet?3.2:1.);
      return;
    }
    float born = (.04+fract(position.x+seed)*.91)*(comet?1.:.85);
    float dt = t-born;
    float life = .09+.28*n+.17*motion.w;
    if(dt<0.||dt>life) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    float angle = 6.283*fract(position.z+seed*8.2);
    float w = dt/life;
    vec3 p = path(born+.16*dt);
    p.xy += (.005+.061*w*n)*vec2(cos(angle),sin(angle));
    p.y -= .65*dt*dt;
    vec4 view = modelViewMatrix*vec4(p,1.);
    float flicker = pow(.5+.5*sin(74.*n+dt*(56.+67.*n)),5.);
    float fade = smoothstep(0.,.042,w)*(1.-smoothstep(.29,1.,w))*(1.-smoothstep(.79,1.,t));
    vec3 tint = mix(pigment(),gold,.23+.44*motion.w);
    glow = mix(tint,ivory,.58*flicker)*fade*(.28+1.86*flicker)*(.24+.76*motion.w);
    gl_PointSize = clamp((.023+.025*flicker)*scaleAt(view.z),2.5,16.);
    gl_Position = projectionMatrix*view;
  }
`,Be=Ie+`
  varying vec3 glow;
  void main(){
    float r = length(gl_PointCoord-.5);
    emitLight(glow*(1.5*exp(-56.*r*r)+.19*exp(-13.*r*r)));
  }
`;function Ve(){let e=new n,t=new Uint8Array(16384);for(let n=0;n<t.length;n++){let r=n%128/128,i=Math.floor(n/128)/128,a=.55;for(let t=4;t<=64;t*=2)a+=e.noise(t*r,t*i,12.1)*.94/Math.sqrt(t);t[n]=Math.min(255,Math.max(0,255*a))}let r=new _(t,128,128,T);return r.magFilter=r.minFilter=z,r.needsUpdate=!0,r}var He=`
  uniform float age;
  varying vec2 local;
  void main(){
    local = position.xy;
    float r = .56+.52*smoothstep(.0,.4,age);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position*r+vec3(.05*age,.09*age,0.),1.);
  }
`,Ue=Ie+`
  uniform float age, phase;
  uniform vec3 hue,core;
  uniform sampler2D smoke;
  varying vec2 local;
  void main(){
    float d = dot(local,local);
    if(d>1.9) discard;
    vec2 p = local*.28+.5;
    if(phase>.5) p.x = 1.-p.x;
    float cloud = texture2D(smoke,p+vec2(.05*phase,.028*age)).r;
    float heat = exp(-7.*age);
    float haze = (.073+.84*cloud*cloud)*(1.-smoothstep(.22,.91,age));
    vec3 tint = mix(core,hue,.4+.6*smoothstep(.01,.31,d));
    vec3 mist = tint*(haze+.51*heat)*exp(-2.7*d);
    vec2 q = abs(local);
    float flare = 2.9*exp(-129.*d)+.89*exp(-22.*min(q.x,q.y)-6.7*length(q));
    vec3 flash = vec3(1.,.85,.48)*flare*exp(-18.*age);
    emitLight((mist+flash)*(1.-smoothstep(1.29,1.9,d)));
  }
`;function We(e){let t=new Map,n=new N(2.8,2.8),r=Ve(),i=G(2412);return(a,o,s)=>{let c=t.get(a);c||(c=Pe(a),t.set(a,c));let l=a===`star`||a===`fan`?0:i()*Me,u={arch:{value:e},pixels:{value:1},age:{value:0},phase:{value:i()},hue:{value:o},core:{value:s},ascent:{value:new H},smoke:{value:r},spin:{value:new g(Math.cos(l),Math.sin(l))}},d={uniforms:u,transparent:!0,depthWrite:!1,premultipliedAlpha:!0},p=new f;function m(e,t){e.renderOrder=t,e.frustumCulled=!1,p.add(e)}return a!==`comet`&&m(new L(n,new A({...d,vertexShader:He,fragmentShader:Ue})),-5),m(new L(c.filaments,new A({...d,side:2,forceSinglePass:!0,vertexShader:Le,fragmentShader:Re})),-4),m(new j(c.grains,new A({...d,vertexShader:ze,fragmentShader:Be})),-3),{body:p,uniforms:u}}}var{smoothstep:Ge}=r,{sin:Ke,cos:qe}=Math,Je=Math.PI*2,Ye=1.43,Xe=2.86,Ze=new H(1,.036,.005),Qe=new H(.018,1,.46),$e=new H(.03,.36,1),et=new H(.35,.9,1),tt=new H(1,.5,.064),K=new H(1,.71,.23),nt=new H(1,.98,.8);function rt(e){let t=Ge(e,1,1.72),n=e<.78,r=1-Ge(e,.53,1.03),i=Math.min(1,e),a=.748-.048*r,o=n?.247:.333+.018*t,s=n?.197-.056*Ge(e,.46,.78):.351-.083*t,c=n?.231*Math.min(.58,i):(.175+.086*t)*i,l=n?s:.445-.177*Ge(e,1.26,1.72),u=n?.302:.161+.031*t,d=.533-.097*t-.01*r,f=i*(n?1:.7+.3*t),p=[];for(let e of[-1,1]){let n=e>0,m=n?.115:0;function h(t,n,r){return[e*t,n,r]}function g(e,t,n,r,o,s,c){if(c!==void 0){let e=Math.min(t,.51);p.push({kind:`comet`,start:t-e,life:e,tint:K,core:nt,position:h(c,a,.196*i),target:s})}p.push({kind:e,start:t,life:n,tint:r,core:o,position:s})}function _(e,n,o,s,c=1.09){g(`fan`,e,c,s,nt,h(n*(.95+.05*t),a,o*i*(.77+.23*t+.1*r)))}g(`chrysanthemum`,0,1.78,Ze,et,h(o,s,c)),_(0,.142,.238,K),_(.092,.272,.262,tt),_(.18,.41,.213,K),g(`peony`,.35+m,1.36,n?Qe:$e,K,h(u,d,.152*f),.105),g(`peony`,.78+m,1.17,K,nt,h(.238-.128*r,.104-.019*r,.115*i),.343);for(let e=0;e<3;e++)g(`peony`,.967+.117*e+m,1.06,e===1?Ze:K,nt,h(.427-.128*e,.507+.051*Ke(1.8*e)+.035*r,.098*i),.33-.099*e);_(1.12+m,.39,.207,et),_(1.38+m,.225,.232,K),_(1.69+m,.11,.24,tt),g(`star`,Ye+m,1.63,$e,et,h(o,l,c*.916),.144),g(`chrysanthemum`,1.94+m,1.23,Qe,K,h(u,d,.138*f),.382),g(`peony`,2.285+m,1.09,Ze,K,h(o+.054,d+.056,.131*f),.26),_(2.41,.153,.275,tt),_(2.49,.312,.225,K),g(`willow`,Xe,2.14,K,Ze,h(o-.015,s-.022,c*1.11),.18),g(`peony`,3.08,1.28,K,nt,h(.183-.096*r,.079+.007*r,.105*i),.267),g(`chrysanthemum`,3.23,1.51,Ze,K,h(u,d,.177*f),.35),g(`peony`,3.42,1.14,et,nt,h(.432-.05*r,.434+.064*r,.116*f)),_(3.32,.409,.218,K,1.44),_(3.4,.28,.293,K,1.47),_(3.48,.151,.257,nt,1.4);for(let e=0;e<4;e++)g(`peony`,3.78+.066*e,.984-.035*e,e%2?tt:K,nt,h(.136+e*.096,.499+.067*Ke(e*1.23)+.08*r,.067*f))}return p}function it(){let e=new f,t=new a,n=new H,r=new H,i=We(t),o=rt(1).map(({kind:t,start:n,life:r,tint:a,core:o})=>{let{body:s,uniforms:c}=i(t,a,o);return e.add(s),{start:n,life:r,body:s,uniforms:c}}),s=0;function c(e){let t=Math.min(2.45,e),n=rt(t);o.forEach(({body:e,uniforms:r},i)=>{let{kind:a,position:[o,s,c],target:l}=n[i];e.position.set(o*t,.5-s,0),e.scale.setScalar(c),a===`fan`&&(e.scale.x*=.67+.33*Ge(t,1,1.72)),l&&r.ascent.value.set((l[0]-o)*t/c,(s-l[1])/c,0)}),s=e}function l(i,a,l,u){l.aspect!==s&&c(l.aspect),l.updateMatrixWorld(),a.localToWorld(Ee(0,n)).project(l),a.localToWorld(Ee(19,r)).project(l),t.set(l.aspect,1+n.y,r.x*l.aspect,n.y-r.y).multiplyScalar(u/2);let d=l.position.length()+48;e.position.set(0,0,-d).applyQuaternion(l.quaternion).add(l.position),a.worldToLocal(e.position),e.quaternion.copy(a.quaternion).invert().multiply(l.quaternion),e.scale.setScalar(2*d*Math.tan(l.fov*Math.PI/360));for(let{start:e,life:t,body:n,uniforms:r}of o){let a=(i-e)/t;n.visible=a>=0&&a<1,n.visible&&(r.pixels.value=u,r.age.value=a)}}return{sky:e,update:l}}function at(e){let t=G(e?116:55),n=new w,r=[],i=[];for(let n=0;n<(e?380:105);n++){let n=Je*t(),a=.36+.64*t();e?r.push(6.1*a*qe(n),.44+t()**2*1.74,5*a*Ke(n)):r.push(a*qe(n),a*Ke(n)+.29,t()-.34),i.push(t())}n.setAttribute(`position`,new I(r,3)),n.setAttribute(`seed`,new I(i,1));let a={age:{value:0},pixels:{value:1}},o=new j(n,new A({uniforms:a,defines:e?{SNOW:1}:{},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));o.frustumCulled=!1;function s(e,t){o.visible=e>=0&&e<1,a.age.value=e,a.pixels.value=t}return{points:o,update:s}}function ot(e,t){let{sky:n,update:r}=it(),i=at(!1),a=at(!0);a.points.position.copy(t);let o=new f;o.add(n,i.points,a.points);function s(t,s,c,l){t<0||s>=5?o.removeFromParent():(o.parent||e.add(o),i.update(t/.68,l),a.update(s/1.04,l),n.visible=s>=0,n.visible&&r(s,e,c,l))}return{frame:s,origin:i.points.position}}var{smoothstep:st}=r,{sin:ct,cos:lt,PI:ut}=Math,dt=2*ut;function ft(e,t){let n=new w,r=new I((e+1)*11*3,3).setUsage(o),i=new I((e+1)*11*2,2).setUsage(o),a=[];for(let t=0;t<e;t++)for(let e=0;e<10;e++){let n=t*11+e,r=n+10+1;a.push(n,r,n+1,r,r+1,n+1)}n.setIndex(a),n.setAttribute(`position`,r),n.setAttribute(`uv`,i);let s=new L(n,t);s.frustumCulled=!1;let c=Array.from({length:e+1},()=>new H),l=new H,u=new H,d=new H,f=new H;function p(t,n){if(s.visible=t>.001,!s.visible)return;c.forEach((t,r)=>n(t,r/e)),d.set(0,0,1);let a=0;for(let n=0;n<=e;n++){let o=c[n];n&&(a+=c[n-1].distanceTo(o)),l.subVectors(c[Math.min(n+1,e)],c[Math.max(n-1,0)]).normalize(),Math.abs(d.dot(l))>.999&&d.set(0,1,0),u.crossVectors(l,d).normalize(),d.crossVectors(u,l);for(let e=0;e<=10;e++){let s=n*11+e,c=dt*e/10;f.copy(o).addScaledVector(u,t*lt(c)).addScaledVector(d,t*ct(c)),r.setXYZ(s,f.x,f.y,f.z),i.setXY(s,e/10,a)}}r.needsUpdate=i.needsUpdate=!0}return{mesh:s,update:p}}function pt(){let e=new f,t=new B({color:0xffc154}),n=new S;n.moveTo(-.048,.08),n.lineTo(-.041,-.21),n.quadraticCurveTo(-.04,-.35,.008,-.44),n.lineTo(.044,.08);let r=new ce(n),i=[-1,1].map(n=>{let i=new f,a=new L(r,new B({color:n<0?9223135:0xf2fbff,side:2})),o=new L(new c(.095,.028,8,28),t);return o.position.y=.174,o.scale.y=1.31,i.position.z=.009*n,i.add(o,a),e.add(i),i}),a=new L(new le(.056,12,8),t);return e.add(a),{group:e,handles:i}}function mt(){let e=new f,t=new A({side:2,vertexShader:`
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
    `}),n=ft(116,t),r=ft(48,t),i=ft(14,t),a=pt(),o=new L(new c(.2,.065,8,24),new B({color:0xffcc57}));e.add(n.mesh,r.mesh,i.mesh,o,a.group);let s=new H,l=new H,u=new H,d=new H,p=new H,m=new H;function h(e,t,c,f,h,g){let _=st(f,0,.68),v=st(h,0,.58),y=st(h,.02,1.22),b=st(f,.49,1.48),x=_*(1-v),S=t=>t.applyQuaternion(e.quaternion).add(e.position);n.update(.054*x,(e,t)=>{let n=-1.24+2.1*dt*(1-t)*x;e.set(.738*ct(n),.56-.162*(1-t)*x,.05+.814*lt(n)),S(e),t===1&&s.copy(e)});let C=st(h,-.86,-.49)*(1-st(h,.09,.31)),w=st(h,-.18,0);return a.group.visible=C>0,l.copy(t),l.y-=.24*C,l.z+=.09,u.copy(l),u.y-=.235,S(u),S(l),a.group.position.copy(l),a.group.quaternion.copy(e.quaternion),a.group.scale.setScalar(1.24*C),a.handles.forEach((e,t)=>e.rotation.z=(t?1:-1)*(.55-.53*w)),p.copy(s).lerp(c,b),p.y-=8.4*y*y,p.x-=1.8*y,o.visible=b>0&&y<1,o.scale.setScalar(b*(1-y)),o.position.copy(p),h<=0&&m.copy(u),d.copy(s).lerp(h<0?u:m,h<0?g:1),i.update(.066*g*(1-v),(e,t)=>{e.lerpVectors(s,d,t*(1-v)),e.y-=.65*v*t}),d.x-=2.2*st(h,0,.41),d.y+=.65*v-14*y*y,r.update((.066+.046*ct(ut*st(f,1,8.6)))*b*(1-y),(e,t)=>{e.lerpVectors(d,p,t);let n=ct(ut*t);e.y-=n*(.49+.32*ct(f*5)*(1-g)+2.2*y),e.x+=n*(.31*ct(f*4+t*4)*(1-g)+y*ct(t*8.2)),e.z+=n*.29*ct(t*6+f*5)}),u}return{group:e,update:h}}var{PI:ht,sin:q,cos:gt}=Math,{lerp:_t,smoothstep:vt}=r;function yt(){return new A({side:2,uniforms:{cape:{value:0}},vertexShader:`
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
      uniform float cape;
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
        float edge = min(abs(cloth.y),min(cloth.x,1.-cloth.x));
        float hem = 1.-smoothstep(.004,.009,abs(edge-.033));
        c = mix(c,vec3(.54,.72,.94)*(.88+.25*key),cape*(1.-smoothstep(.0,.066,edge)));
        c = mix(c,vec3(1.,.79,.39),hem*cape);
        gl_FragColor = vec4((c + .016 * loops) * occlusion, 1.);
      }
    `})}function bt(e){let t=new f,n=new H;function r(r,i,a){let o=new N(1,1,r,i),{position:s}=o.attributes,c=new I(new Float32Array(s.count),1);for(let e=0;e<=i;e++)for(let t=0;t<=r;t++){let o=e*(r+1)+t;c.setX(o,a(t/r,e/i)),s.setXYZ(o,n.x,n.y,n.z)}o.setAttribute(`shade`,c),o.computeVertexNormals(),t.add(new L(o,e))}r(100,36,(e,t)=>{let r=(e-.5)*2*ht,i=t*ht/2,a=q(4*r+2.4*i)**8,o=gt(i)*(.985+.028*q(7*r)-.04*a),s=-.27+.35*Math.max(0,gt(r));return n.set(.724*q(r)*o,_t(s,.693,q(i)),.775*gt(r)*o),.95-.12*a*gt(i)});for(let e of[-1,1]){r(88,24,(t,r)=>{let i=e*(t*4.23-2.33),a=-.024+.346*q(i)*e+.12*gt(i)+r*.294,o=.038*q(ht*r)-.021*Math.exp(-((r-.35)**2)*200),s=.19*Math.exp(-22*r)+.23*vt(r,.86,1)+.26*vt(Math.abs(t-.5),.388,.5),c=Math.sqrt(Math.max(.04,1-Math.max(0,a)**2/.51))*(1.022+o+.045*e-s);return n.set(.717*q(i)*c,a,.806*gt(i)*c),.78+.22*vt(r,0,.18)-.093*Math.exp(-((r-.35)**2)*200)});let t=new D([[.48,.13,.62],[.63,.285,.95],[.76,.321,1],[.96,.296,.98],[1.062,.288,.98],[1.086,.258,.9],[1.02,.222,.72],[.86,.179,.47],[.78,.001,.32]].map(e=>new H(...e))),i=new H;r(54,42,(r,a)=>{t.getPoint(a,i);let o=2*ht*r,s=i.y*q(o),c=i.y*gt(o);return n.set(e*(i.x-.16*s-.31*c),-.086+s+.18*(i.x-.72),.104+c+.33*(i.x-.72)),i.z})}return t}function xt(){let e=yt(),t=bt(e),n=new N(1,1,100,32),r=n.attributes.position,i=n.attributes.normal,a=new I(new Float32Array(r.count),1);n.setAttribute(`shade`,a);for(let e of[r,i,a])e.setUsage(o);let s=new L(n,e);s.frustumCulled=!1;let c=new f;c.add(t,s);let l=[new H,new H];function u(i,o,s,c,u,d){e.uniforms.cape.value=u,t.visible=c<1,t.position.set(0,2.28+.82*q(ht*c)-1.24*c,.25-1.34*q(ht/2*c)),t.rotation.x=-ht*c,t.scale.setScalar(1-c**2);let f=vt(s,0,.48),p=1-vt(d,0,.88);for(let e=0;e<=100;e++){let t=2*e/100-1,n=e<50?-1:1,s=l[n<0?0:1],c=Math.abs(e-50)/38,m=Math.min(1,c),h=Math.max(0,(c-1)*38/12),g=m**2,_=m*Math.abs(s.x)+.42*h,v=_t(1.28,s.y,m)-.118*q(ht*m)-.38*h,y=_t(-.84,s.z-.06,g)-.13*h;for(let s=0;s<=32;s++){let l=s*101+e,b=s/32,x=o*q(i-b*1.54-.44*h),S=q(13.5*c+3.6*b+.8*x*b),C=q((1-c)*16/(.4+b)+4*b),w=.071*S+.074*C,T=vt(b,.92,.98)+vt(h,.88,.98),E=.235+.184*m+.06*h+.246*x*g-.059*S,D=_+b*(.112*q(4.4*c)+.08*g-.204*h+.058*x*m),ee=_t(v,E,b)-.082*q(b*ht)+.012*T,O=y-.24*q(b*2.5)-.32*b+.35*x*b+w*(b+.23)+.036*T,k=n*D,A=ee,j=O,M=.78+.143*m+w*.74+.08*T-.13*(1-b)*(1-h);if(u>0){let e=5.7*d-6.4*b+t*1.39,n=q(8.8*t-2.5*b+.65*q(e)),r=(.19+.14*p)*q(e)+.077*q(e*1.8+t),i=1.99+.16*q(3.2*d-3*b)+.066*n;k=_t(k,.56*t+b*(i-.29*t),u),A=_t(A,1.24+b*(-1.17+1.24*t+r+.35*p)+.26*q(Math.PI*b)+.083*n*b,u),j=_t(j,-.29-.29*(1-t*t)-b*(1.64+r-.15*t)+n*(.055+.083*b),u),M=_t(M,.86+.074*n+.073*t+.06*T,u)}r.setXYZ(l,k*f,_t(.94,A,f),_t(-.43,j,f)),a.setX(l,M)}}r.needsUpdate=a.needsUpdate=!0,n.computeVertexNormals()}return{group:c,hands:l,update:u}}var St=new n,Ct=320,wt=17.8,Tt=18;function Et(e){return wt+.52*Math.sin(3*e+.5)+.34*Math.sin(7*e)+.22*Math.cos(11*e)+.14*Math.sin(23*e)+.06*Math.cos(53*e)}function Dt(e,t){let n=[],r=[],i=[];for(let a=0;a<=e;a++)for(let o=0;o<=Ct;o++){let s=o/Ct,c=t(s*2*Math.PI,a);if(n.push(c.x,c.y,c.z),r.push(s,a/e),a===e||o===Ct)continue;let l=a*321+o,u=l+Ct+1;i.push(l,l+1,u,u,l+1,u+1)}let a=new w;return a.setAttribute(`position`,new I(n,3)),a.setAttribute(`uv`,new I(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function Ot(){return Dt(92,(e,t)=>{let n=t/92,r=n*n*(3-2*n),i=e+n*.31+.05*Math.sin(e*5+n*8),a=Math.cos(i),o=Math.sin(i),s=Math.sin(Math.PI*n)**.65,c=Math.abs(St.noise(8*a,8*o,2*n+5)),l=St.noise(3.4*a,3.4*o,3*n),u=St.noise(28*a,28*o,5*n),d=(1-n**1.58)**1.04,f=Math.max(0,(Et(e)-.13)*d+s*(l*2.9-c*2.6+u*.73-.38)),p=-.18-Tt*n+s*(St.noise(6*a,6*o,4*n)*1.24+u*.42);return new H(f*Math.cos(e)+r*1.28,p,f*Math.sin(e)-r*.67)})}function kt(){return Dt(7,(e,t)=>{let n=Et(e),r=Math.sin(e*37)*.04+Math.sin(e*17)*.08,i=.19*St.noise(11*Math.cos(e),11*Math.sin(e),2),a=[0,n-.62,n-.23,n,n+.09,n+.08,n-.09,n-.47][t],o=[0,0,0,-.055,-.17,-.31,-.48,-.61][t],s=Math.max(0,(t-2)/5);return new H(a*Math.cos(e),o+s*(r+i),a*Math.sin(e))})}var At=`
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,jt=`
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
`,Mt=jt+`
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
`,Nt=jt+`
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
`;function Pt(){let e=new f,t=G(204),n=Uint8Array.from({length:65536},()=>t()*256),r=new _(n,256,256,T);r.minFilter=r.magFilter=z,r.wrapS=r.wrapT=ie,r.needsUpdate=!0;let i={grainMap:{value:r}};e.add(new L(Ot(),new A({vertexShader:At,fragmentShader:Mt,uniforms:i})),new L(kt(),new A({vertexShader:At,fragmentShader:Nt,uniforms:i})));let a=new u(new O(1,1,6),new B({color:9557750}),230),o=new ee;for(let e=0;e<a.count;e++){let n=t()*Math.PI*2,r=Et(n)-.055,i=.19+t()**3*1.2,s=.022+i*.067;o.position.set(r*Math.cos(n),-.28-i*.5,r*Math.sin(n)),o.rotation.set(Math.PI+t()*.08,n,.07*t()),o.scale.set(s,i,s),o.updateMatrix(),a.setMatrixAt(e,o.matrix)}return e.add(a),e}var{lerp:J,smoothstep:Y,clamp:Ft}=r,It=2.25,Lt=5.8,Rt=6.12,zt=6.55,Bt=9.67,Vt=10.55,Ht=11.030000000000001,Ut=15.810000000000002,Wt=23.020000000000003,Gt=25.240000000000002,Kt=Gt+5,X=Kt+2.89,qt=X+1.75,Jt=qt+4.7,Yt=Jt+.86,Xt=Yt+1.16,Zt=Xt+1.65,Qt=1.47,$t=12.170000000000002,Z={jump:Rt,fall:zt,exit:Bt,liftOff:Ht,strokeRate:Qt,replyAt:$t,tow:Ut,snip:Wt,touchdown:Gt,pan:Kt,rise:X,walk:qt,pivot:Jt,sit:Yt},en=2*Math.PI,tn=-52.60399999999999,nn=-56.3,rn=25,an=13.032727272727268,on=3.12-an*.62;function sn(e){let t=3.85;if(e>=Wt)return rn-t*Math.max(0,(Gt-e)/2.219999999999999)**2;let n=Ft((e-Ut)/7.210000000000001,0,1);return J(nn,rn-t,Y(n,0,1))+7.210000000000001*n*(1-n)*((1-n)*an-n*3.4684684684684703)}function cn(e){let t=Ft((e-It)/3.55,0,1),n=.12;return t<n?t*t/(2*n*.88):t>.88?1-(1-t)**2/(2*n*.88):(t-.5*n)/.88}function ln(){let e=document.querySelector(`#cry`),t=Array.from({length:9},()=>{let e=document.createElement(`span`);return e.textContent=`A`,e});e.replaceChildren(...t);let n=new H;return(r,i,a)=>{if(e.hidden=r<zt||r>=10.17,e.hidden)return;a.updateMatrixWorld(),n.set(0,1.36,1.43),i.body.localToWorld(n).project(a);let o=(n.x+1)*innerWidth/2,s=(1-n.y)*innerHeight/2,c=(r-zt)/.142,l=Math.min(innerWidth-o-30,innerHeight*.51),u=Math.min(innerHeight*.46,s-24),d=Ft(Math.hypot(l,u)/11.4,16,54);for(let e=0;e<t.length;e++){let n=t[e],i=c<e?-1:(c-e)%t.length,a=i/9,f=Y(i,0,.5)*(1-Y(i,7.5,9))*(1-Y(r,Bt,10.12));if(n.style.opacity=String(f),f<=0)continue;let p=l*(.1+.9*Math.sin(a*1.68)),m=u*a**1.86+Math.sin(12*a+r*5)*d*.16,h=.22*Math.cos(e*17+r*6)-.18,g=(.56+.63*Math.sin(a*2.9))*d/40;n.style.transform=`translate3d(${o+p}px,${s-m}px,0) translate(-50%,-50%) rotate(${h}rad) scale(${g})`}}}function un(e){let{body:t,root:n,shadow:r,sides:i}=e,a=r.material.uniforms.feet.value,o=new re,s=document.querySelector(`#curtain`),c=document.querySelector(`#boa-reply`),l=new H,u=xt(),d=mt(),f=je(),p=document.querySelector(`#world`),m=ln(),h=new v,g=new H,_=new C,y=Et(Math.PI/2-n.rotation.y)-n.position.length(),b=.96,S=new H(6.6,0,8.8),w=new x(S,new H(2.34,0,6.77),new H(0,0,4.05),new H(0,0,b)),T=new H,E=new H,D=!0,ee=0;function O(e,t,n,i=0){r.rotation.set(-Math.PI/2,t,0,`YXZ`),r.position.set(i+.35*Math.sin(t),.016,e+.35*Math.cos(t)),r.material.uniforms.strength.value=n,r.visible=n>0}function k(n,o=!1,s=0,c=1){let l=o?w.getLength():y-.59-b,u=l/(o?7:6),d=Y(n,1.33,2.18),f=Y(n,1.11,1.94),p=Y(n,It,2.63)*(1-Y(n,5.45,Lt)),m=o?p*.51:p,h=cn(n),g=l*h,v=g/u;ee=Math.floor(2*(v+.2));let x=en*v,S=o?0:Y(n,5.569999999999999,5.99)*(1-Y(n,5.99,Rt)),C=Math.max(0,n-Rt),k=Y(C,.08,.86),A=Y(C,0,.57),j=Math.sin(C*10),M=C*(4.8-5.6*C),N=Y(n,1.26,1.57)*(1-Y(n,1.57,2.25)),P=o?Math.sin(en*s)-Math.sin(en*c):0,te=.84*d-.33*S+.12*m*Math.sin(x)**2+.066*P**2,F=b*Y(n,1.22,2.1)+g+2.86*(1-Math.exp(-C*2.1));t.position.set(.063*m*Math.sin(x),te+M,F),t.rotation.set(.31*N+.16*m+.24*S+k*(1.05+.063*j),-.105*m*Math.sin(x)+k*.13*Math.sin(C*3.9),.048*m*Math.cos(x)+k*.14*Math.sin(C*5.3),`YXZ`);let I=0;T.set(0,0,F),o&&(w.getPointAt(h,T),w.getTangentAt(h,E),I=J(-.35,Math.atan2(-E.x,-E.z)-Math.PI,c)*(1-s));let{x:L,z:R}=T;if(O(R,I,1-Y(C,0,.16),L),r.material.uniforms.upright.value=d,f===0)D||=(a.forEach((e,t)=>e.set(t?.148:-.148,0,1.15)),e.pose(0,0,0),!0);else{if(D=!1,_.copy(t.quaternion).invert(),i.forEach((e,n)=>{let r=n*2-1,i=(v+.5*n+.2)%1,o=Math.max(0,(i-.4)/.6),s=i<.4?.2-i:-.2*Math.cos(Math.PI*o),c=Math.sin(Math.PI*o),l=a[n].set(J(.148,.31,f)*r,.004+.43*m*c+.22*Math.max(0,r*P),1.15-Math.min(b,F)+p*u*s-m*.18*c).clone().sub(new H(t.position.x,te,0)).applyQuaternion(_),d=l.clone().add(new H(0,.136,-.024).applyQuaternion(_)),h=d.clone().lerp(new H(.32*r,.25,0),.54);h.z+=.16+.23*S+.31*m*c;let g=Math.sin(C*8+r*1.5);h.lerp(new H(.65*r,-.22,-.19+.12*g),A),d.lerp(new H(1.01*r,-.63+.11*g,-.62+.18*g),A),l.lerp(d.clone().add(new H(.086*r,-.098,-.078)),A);let y=r*(Math.sin(x-.45)*m+.27*P),w=new H(.84*r,.62+.14*m,.06-.48*y-.39*S),T=new H(.84*r,.14+.4*m-.24*y,.21+.17*m-.77*y-.86*S);w.lerp(new H(1.12*r,1.26+.09*g,-.13),A),T.lerp(new H(1.56*r,1.61+.16*g,-.44-.12*j),A),e(f,h,d,l,w,T)}),o){let e=t.position.x;t.position.set(L+e*Math.cos(I),te,R-e*Math.sin(I)),t.rotation.y+=I}e.pose(f,Y(C,.16,.4),.24*Math.sin(n*9))}}let A=new H,j=new H,M=new H,N=!1,P=Ee(nn,new H),te=ot(n,S),F=new H(0,16.8,2);function I(o){let s=o-Ht,c=o-Ut,l=Y(c,0,1.3),m=Y(o,15.190000000000003,17.55)*(1-l),h=Ft((o-Wt)/2.219999999999999,0,1),g=Y(h,.075,1),v=Y(o,22.730000000000004,24.190000000000005),b=Math.sin(Math.PI*v),x=Y(o,22.230000000000004,22.840000000000003)*(1-Y(o,23.060000000000002,23.360000000000003)),C=Y(o,25.28,25.880000000000003),w=1-Y(o,X+.22,X+.99),T=Y(o,24.12,24.950000000000003),E=en*Qt*s,D=1-Y(o,22.080000000000002,23.200000000000003),ee=-.125*Math.cos(E-.65)*D,k=sn(o),N=k-(rn-19);j.set(-P.x*(1-Y(c,0,3.58)),(on-P.y)*(1-l),(y+3.6-P.z)*(1-Y(c,0,4.13))),Ee(k,A).add(j),A.y+=an*Math.min(0,c),A.z+=.38*Math.sin(s*1.84)*(1-l),A.x+=(.33*Math.sin(2.23*s)+1.1*Math.sin(Math.PI*m))*(1-l),A.y+=.21*Math.sin(s*2.8)*l*(1-g);let F=Math.sin(Math.PI*Y(h,.27,1));A.x=J(A.x,S.x,g),A.z=J(A.z,S.z,g)+2.8*F;let I=Y(o,X,X+1.02),L=Y(o,24.740000000000002,Gt)*(1-I),R=Y(o,24.44,Gt),ne=.84-.34*L;A.y=J(A.y+ee+1.5*b,ne,h**2.32),t.position.copy(A);let re=Y(c,1.6,4.5),z=Y(o,21.340000000000003,22.860000000000003),B=Math.PI*m-.92*l+2.12*re-1.44*z-.82*F+-.10999999999999999*g,V=-.058*Math.sin(s*2.23)*D-.235*Math.sin(Math.PI*m)+.35*l*(1-re)-.23*re*(1-z)-.39*F+.135*L+en*v;if(t.rotation.set(-.036*D+.19*Math.sin(Math.PI*m)+.41*re*(1-z)+.37*b+.87*F+.47*L,.105*Math.sin(s*2.23+.7)*(1-l),V,`YXZ`),_.copy(t.quaternion).invert(),t.rotation.y+=B,v>0&&v<1&&(M.set(Math.sin(en*v),Math.cos(en*v)-1,0).multiplyScalar(1.18),t.position.add(M.applyQuaternion(t.quaternion))),O(A.z,B,Y(o,24.990000000000002,Gt),A.x),r.material.uniforms.brace.value=L,i.forEach((e,t)=>{let n=t*2-1,r=Math.sin(s*7.4+n*1.5),i=a[t].set(.31*n,.004,.19);i.lerp(t?new H(.78,.004,.79):new H(-.49,.004,-.51),L);let c=i.clone();c.y-=ne,c.applyQuaternion(_),i.y+=Math.max(0,A.y-ne);let l=new H(.39*n,-.425+.066*r,-.06+.14*r-.34*F).lerp(c,R);l.lerp(new H(.42*n,.06,.45),b);let d=l.clone().add(new H(0,.136,-.024).applyQuaternion(_)),f=d.clone().lerp(new H(.32*n,.25,0),.54);f.z+=.16+.42*b;let p=t?new H(.75,.925,.935):new H(-.54,.167,.33);p.y-=ne,f.lerp(p.applyQuaternion(_),L);let m=E+.082*n,h=.32+.47*Math.sin(m)*D,g=new H(n*(.56+.51*Math.cos(h)),1.135+.51*Math.sin(h),.116),v=h-.102-.153*Math.cos(m)*D,y=g.clone().add(new H(.465*n*Math.cos(v),.465*Math.sin(v),.096));t||(g.lerp(new H(-1.04,1.33,.13),x),y.lerp(new H(-1.43,1.038,.22),x)),g.lerp(new H(.95*n,.62,-.21),b),y.lerp(new H(.87*n,.43,.38),b),g.lerp(new H(1.03*n,1.37,-.28),F),y.lerp(new H(1.32*n,1.71,-.67),F);let S=new H(-1.03,.125-ne,1.34).applyQuaternion(_),C=new H(-1.08,.795-ne,.95).applyQuaternion(_),w=Y(o,24.590000000000003,Gt);g.lerp(t?new H(1.06,1.03,-.37):C,w),y.lerp(t?new H(1.36,.56,-.87):C.lerp(S,1/1.16),w),g.lerp(new H(.84*n,.62,.06),I),y.lerp(new H(.84*n,.14,.21),I),u.hands[t].lerpVectors(g,y,1.16),e(1,f,d,l,g,y)}),w>0?(u.group.parent||t.add(u.group),u.update(E,D,w,C,T,o-Gt)):u.group.removeFromParent(),e.pose(1,0,J(.19*Math.sin(s*7.4),.24*Math.sin(It*9),I),1-C),c>=0&&o<Kt+1.04){f.group.parent||n.add(f.group);let e=f.update(c,N,j,Y(o,Gt,25.520000000000003),Y(o,Kt,Kt+1.04),p.height);if(o<24.240000000000002){d.group.parent||n.add(d.group);let r=d.update(t,u.hands[0],e,c,o-Wt,x);o<=Wt&&te.origin.copy(r)}else d.group.removeFromParent()}else f.group.removeFromParent()}function L(e){let n=Y(e,$t,12.500000000000002),r=n*(1-Y(e,15.380000000000003,Ut));if(c.hidden=r<=0,c.hidden)return;o.updateMatrixWorld(),l.set(0,3.04,.32),t.localToWorld(l).project(o);let i=(1+l.x)*innerWidth/2,a=(1-l.y)*innerHeight/2,s=.8+.2*n+.12*Math.sin(Math.PI*n);c.style.opacity=String(r),c.style.transform=`translate3d(${i}px,${a}px,0) translate(-50%, -100%) scale(${s})`}function R(e,r,i){o.copy(r);let a=Y(e,0,1.42),s=Y(e,1.95,Lt),c=Y(e,5.92,7.54),l=Ft(e-Rt,0,3.55),u=1.26+.63*Y(e,1.36,2.25)+l*(4.8-5.6*l);g.set(0,u-.96*c,t.position.z+.33+.98*c),n.localToWorld(g).lerp(i,1-a);let d=o.position.sub(i);h.setFromVector3(d);let f=n.rotation.y+.53+s*.77-c*1.21-h.theta;h.theta+=Math.atan2(Math.sin(f),Math.cos(f))*a,h.phi=J(h.phi,1.43-.16*s+.93*c,a);let p=Math.max(8.65+2.35*s,(5.3+3.9*c)/r.aspect);if(h.radius*=(p/h.radius)**a,d.setFromSpherical(h).add(g),o.lookAt(g),c>0){let e=Math.min(innerWidth*.11,innerHeight*.105)*c;o.setViewOffset(innerWidth,innerHeight,e,0,innerWidth,innerHeight)}return o}function ne(e,r,i){o.copy(r);let a=r.aspect,s=Y(e,Vt,12.39),c=e-Ut,u=Y(e,14.810000000000002,18.07)*(1-Y(c,0,1.9)),d=Y(c,0,3.5),f=Y(c,1.1,4.6),p=Y(e,20.940000000000005,23.040000000000003),m=Y(e,23.080000000000002,25.160000000000004),_=Y(e,Kt+.28,Kt+1.94),v=Y(e,qt,Jt),b=Y(e,Yt,Xt),x=Y(e,Xt,Zt),S=e-Ht-1,C=S<.34?tn+an*Math.max(0,S+.34)**2/1.36:on+c*an+1.62;g.set(t.position.x*.71*s,C-.58*u,J(y+3.58,t.position.z+.33*(1-u),s));let w=Math.max(44.8,45/a),T=1-Y(a,1.42,1.87);if(c>0){g.x=t.position.x*J(.71,.92,Y(c,0,1.34)),g.y=A.y+1.62-.58*u-4.82*d,g.lerp(F,f),g.x+=T*(12.8*Y(c,4.47,7.4)-9.45*Y(c,1.37,3.78));let n=1-Y(e,22.780000000000005,23.660000000000004);l.copy(A),l.x-=2.33*n,l.y+=1.21,l.z-=.54*n,g.lerp(l,p),g.lerp(F,m),g.x+=T*3.1*Math.sin(Math.PI*m)}let E=Y(e,X,X+1.02);g.lerp(l.copy(t.position).setY(1.23+.65*E-.62*b).add(new H(-.2*(1-v)+.59*(1-E),0,.51-.18*v)),_),n.localToWorld(g).lerp(i,x);let D=f*(1-p+m)*(1-_),ee=n.rotation.y+.09*(1-s)+1.93*u-.095*p*(1-m)+_*(-.13+1.3*Y(e,X,qt+1.4)-.81*v),O=2.2-.68*s-.27*u+J(.075,.198,Y(a,.45,1.12))*D+_*(-.07-.16*Y(e,X,qt)+.18*v),k=2*J(Math.max(11,9.2/a),Math.max(8.65+2.68*u,8.1/a),s)*Math.tan(r.fov*Math.PI/360),j=Math.max(44.8,54/a),M=J(k,j,d);M=J(M,Math.max(7.36,11.5/a),p),M=J(M,J(j,w,Y(m,.52,1)),m),M=J(M,Math.max(4.43+2.06*Y(e,X,qt)-1.53*v,(5.15+1.65*Y(e,X,qt)-1.1*v)/a),_),o.fov=J(r.fov,43,D);let N=M/(2*Math.tan(o.fov*Math.PI/360)),P=o.position.sub(i);h.setFromVector3(P);let te=h.theta-ee;if(h.theta=ee+Math.atan2(Math.sin(te),Math.cos(te))*x,h.phi=J(O,h.phi,x),h.radius=N*(h.radius/N)**x,P.setFromSpherical(h).add(g),o.lookAt(g),s<1){let e=Math.min(innerWidth*.11,innerHeight*.105)*(1-s);o.setViewOffset(innerWidth,innerHeight,e,0,innerWidth,innerHeight)}else o.updateProjectionMatrix();return o}function z(t,n,i){ee=0;let a=Y(t,9.97,Vt)*(1-Y(t,10.65,Ht));if(s.style.opacity=String(.7*a),t<Vt){k(t);let r=R(t,n,i);return m(t,e,r),r}t<Wt?N=!1:N||=(I(Wt),!0),t<X+1.02?I(t):t<Yt?(u.group.removeFromParent(),r.material.uniforms.brace.value=0,k(J(It,Lt,Ft((t-qt)/(Jt-qt),0,1)),!0,Y(t,Jt,Yt),Y(t,X+1.02,qt))):D||k(J(It,1.11,Math.min(1,(t-Yt)/(Xt-Yt))));let o=t<Zt?ne(t,n,i):n;return te.frame(t-Wt,t-Gt,o,p.height),m(t,e,o),L(t),o}return{frame:z,end:Zt,get footfalls(){return ee}}}var dn={step1:[.1,.394],step2:[.594,.389],step3:[1.083,.359],step4:[1.542,.43],shuffle:[2.072,.694],flap:[2.866,.677],flutter:[3.643,2.945],pull:[6.688,.929],snip:[7.717,.57],jump:[8.387,.425],turn:[8.912,.94],sweep:[9.952,2.225],land:[12.277,.95],powder:[13.327,.89],fizz:[14.317,.594],rocket:[15.011,1.327],burst:[16.438,1.756],thunder:[18.294,1.622],embers:[20.016,2.39],launch:[22.506,.854],display:[23.46,5.638],crackle:[29.198,4.056],ting:[33.354,.78],glint:[34.234,1.597],star:[35.931,4.194],shimmer:[40.225,4.812],call:[45.137,3.593],coo:[48.83,4.203],wind:[53.133,16.72],pine:[69.953,7.76],drop:[77.813,1.611]},fn=5,pn=.86,mn=`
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
    float part = position.z / ${fn}.;
    float next = part + 1. / ${fn}.;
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
        head = clamp((age-.65)/(${pn}-.65), 0., 1.);
        tail = max(0.,head-.34);
        width = .00165;
        gain = smoothstep(.65,.75,age)*(1.-smoothstep(${pn},${pn}+.03,age));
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
`,hn=`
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
`;function gn(e,t,n=!1){let r=new b,a=[],o=[];for(let e=0;e<fn;e++){a.push(0,-1,e,1,-1,e,1,1,e,0,1,e);let t=e*4;o.push(t,t+1,t+2,t,t+2,t+3)}r.setAttribute(`position`,new I(a,3)),r.setIndex(o);let s=t=>Array.from({length:11},(n,r)=>(t[r]??e[0]).anchor),c={slots:{value:s(e)},nextSlots:{value:s(t)},age:{value:0},height:{value:1}},l=new L(r,new A({uniforms:c,defines:n?{LAUNCH:1}:{},vertexShader:mn,fragmentShader:hn,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,forceSinglePass:!0}));l.frustumCulled=!1,l.renderOrder=-2;let u=[],d=[],f=[];function p(e,t,n,r=0,i=0,a=0){u.push(e,n),d.push(r,i,a),f.push(...t)}function m(){r.instanceCount=u.length/2,r.setAttribute(`shell`,new i(new Float32Array(u),2)),r.setAttribute(`velocity`,new i(new Float32Array(d),3)),r.setAttribute(`tint`,new i(new Float32Array(f),3)),u.length=d.length=f.length=0}function h(e,r){let i=t.length>0&&e>.65&&e<.89;l.visible=e>=0&&(n?e<1.33:e<.35||i),c.age.value=e,c.height.value=r}return{mesh:l,add:p,finish:m,update:h}}var _n=[1,.62,.13],vn=[1,.92,.68],yn=[.29,.88,1];function bn(e,t,n=!1){let r=G(e.length*123),{mesh:i,add:a,finish:o,update:s}=gn(e,t,n);e.forEach(({accent:t},i)=>{if(a(i,vn,-1),n){for(let e=0;e<80;e++)a(i,e%3?_n:vn,r());return}let o=t.toArray(),s=t.z>.7?_n:yn,c=e.length===5?204:152;for(let e=0;e<c;e++){let t=2*(e+.5)/c-1,n=i+e*2.39996+.12*r(),l=Math.sqrt(1-t*t),u=(e%4?.61:.34)*(.85+.22*r());a(i,e%4?e%7?o:vn:s,r(),l*Math.cos(n)*u,t*u,l*Math.sin(n)*u)}let l=r()*6;for(let e=0;e<81;e++){let t=e*2*Math.PI/81,n=.54+.072*Math.cos(t*9+l);a(i,e%3?s:vn,.84+.14*r(),Math.cos(t)*n,Math.sin(t)*n)}}),t.forEach((e,t)=>a(0,vn,2,t)),o();function c(){let n=i.geometry.getAttribute(`shell`);t.forEach(({anchor:r},a)=>{let o=1/0,s=0;e.forEach(({anchor:e},t)=>{let n=(e.x-r.x)**2+(e.y-r.y)**2;n<o&&(s=t,o=n)}),n.setX(i.geometry.instanceCount-t.length+a,s)}),n.needsUpdate=!0}return{mesh:i,link:c,update:s}}var xn=new URL(`portraits-BTsZI8w-.bin`,import.meta.url).href,Sn=`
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
`,Cn=`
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
`;function wn(e){let t=new f,n=e.map(()=>({value:0})),r=e.map(()=>new f),i=e.map(()=>[]);t.add(...r);let a={value:1};async function o(){let t=new URL(xn,document.baseURI);t.searchParams.set(`v`,`2`);let o=await fetch(t);if(o.status!==200)throw Error(`Unable to load portrait particles`);let c=await o.arrayBuffer(),l=0;e.forEach((e,t)=>{e.forEach(({anchor:e,accent:o},s)=>{let[u,d,f,p]=new Float32Array(c,l,4);l+=16;let m=new P(new Uint16Array(c,l,2*u),2,!0);l+=4*u;let h=new P(new Uint8Array(c,l,4*u),4,!0);l+=4*u;let g={anchor:{value:e},accent:{value:o},age:n[t],height:a,phase:{value:s*2.4},ratio:{value:d},rows:{value:f}};function _(e){let t=new w;if(t.boundingSphere=new E(new H,2),t.setAttribute(`position`,m),t.setAttribute(`pigment`,h),e===`DUST`){let e=[];for(let t=0;t<p;t++){let n=m.getX(t),r=m.getY(t);(h.getW(t)>.9||r>.785||n<.098||n>.902)&&e.push(t)}t.setIndex(e)}e===`BEAD`&&t.setDrawRange(0,p),e===`HALO`&&t.setIndex(Array.from({length:Math.floor(p/11)},(e,t)=>t*11));let n=new j(t,new A({uniforms:g,vertexShader:Sn,fragmentShader:Cn,defines:{[e]:1},transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));return n.frustumCulled=!1,n}let v=_(`GRAIN`),y=_(`BEAD`),b=_(`HALO`);b.renderOrder=-3;let x=_(`DUST`);x.renderOrder=-2.1,v.add(y,b,x),i[t].push({anchor:e,figure:v,beadsLayer:y,dust:x}),r[t].add(v)})}),s()}function s(){i.forEach(e=>e.forEach(({anchor:e,figure:t,beadsLayer:n})=>{t.renderOrder=-1.9+e.z,n.renderOrder=t.renderOrder+.001}))}o().catch(e=>console.warn(e));function c(e,t,o){if(r[e].visible=t>0&&t<1,r[e].visible)for(let{figure:n,dust:r}of i[e])n.material.visible=r.visible=t>.165&&t<.76;n[e].value=t,a.value=o}return{group:t,update:c,sort:s}}function Tn(){let e=G(2612),t=new I(22200,3);for(let n=0;n<t.count;n++)t.setXYZ(n,e(),e(),e());let n=new w;n.setAttribute(`position`,t);let r={aspect:{value:1},height:{value:1},origin:{value:0},wave:{value:0},age:{value:0}},i=new j(n,new A({uniforms:r,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:`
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
    `}));i.frustumCulled=!1,i.renderOrder=-4;function a(e,t,n,a,o){i.visible=t>.15&&t<.79,r.wave.value=e,r.age.value=t,r.origin.value=n,r.aspect.value=a,r.height.value=o}return{sparks:i,update:a}}var En=[[[.131,.607,.449],[.317,.332,.487],[.494,.252,.443],[.691,.327,.502],[.877,.606,.54]],[[.166,.44,.672],[.838,.743,.404],[.606,.208,.268],[.333,.216,.36],[.356,.673,.352],[.917,.227,.284],[.761,.345,.455],[.481,.283,.296],[.634,.634,.407]],[[.651,.759,.316],[.584,.47,.242],[.302,.383,.411],[.211,.159,.234],[.334,.733,.29],[.912,.204,.292],[.092,.317,.362],[.149,.692,.395],[.737,.27,.463],[.858,.704,.473],[.477,.243,.41]]],Dn=[[[.21,.332,.393],[.222,.752,.385],[.51,.232,.387],[.786,.744,.35],[.795,.314,.387]],[[.187,.265,.422],[.621,.396,.229],[.67,.142,.221],[.457,.185,.287],[.865,.331,.276],[.131,.627,.245],[.778,.679,.417],[.398,.457,.216],[.322,.767,.261]],[[.672,.768,.225],[.62,.508,.214],[.32,.363,.253],[.235,.14,.202],[.341,.715,.184],[.441,.151,.222],[.118,.313,.265],[.163,.61,.309],[.741,.229,.378],[.852,.625,.323],[.47,.416,.198]]],On=[[[.239,.368,.215],[.226,.763,.252],[.504,.146,.237],[.772,.761,.26],[.767,.404,.248]],[[.248,.187,.268],[.205,.765,.205],[.838,.294,.177],[.601,.15,.169],[.187,.534,.182],[.855,.098,.14],[.796,.534,.213],[.441,.419,.168],[.787,.796,.186]],[[.803,.791,.155],[.808,.625,.141],[.435,.36,.177],[.346,.2,.121],[.227,.516,.156],[.176,.112,.168],[.148,.315,.169],[.182,.687,.181],[.663,.137,.217],[.839,.335,.18],[.656,.496,.163]]];function kn(e,t){let n=t<.78?On:t<1.38?Dn:En,r=Math.min(1,t/(n===On?.46:n===Dn?.98:1.7)),i=Math.min(t,2.25);e.forEach((e,t)=>e.forEach(({anchor:e},a)=>{let[o,s,c]=n[t][a];e.set((o-.5)*i,.5-s,c*r)}))}function An(e){return(e.land-e.apex)/(1+2*pn)}function jn(e){let t=new f,n=[1,.675,.265],i=[.29,.77,1],a=[.18,1,.76],o=[.33,.44,1],s=[[i,n,i,n,i],[i,n,i,o,n,a,n,o,i],[n,n,i,a,o,n,i,n,i,o,n]].map(e=>e.map(e=>({anchor:new H,accent:new H().fromArray(e)}))),c=wn(s),l=Tn(),u=new H,d=bn(s[0],[],!0),p=s.map((e,t)=>bn(e,s[t+1]??[]));t.add(d.mesh,...p.map(e=>e.mesh),c.group,l.sparks),t.visible=!1;let m=0;function h(n,i,a,o){if(t.visible=!!n&&i>=n.launch&&i<n.land,!n||!t.visible)return;if(m!==o.aspect){m=o.aspect,kn(s,m),c.sort();for(let e of p)e.link()}let f=Math.hypot(o.position.x,o.position.z)+34;t.quaternion.copy(o.quaternion),t.position.set(0,0,-f).applyQuaternion(o.quaternion).add(o.position),t.scale.setScalar(2*f*Math.tan(r.degToRad(o.fov/2)));let h=(i-n.launch)/(n.apex-n.launch);d.update(h,a);let g=(i-n.apex)/An(n),_=r.clamp(Math.floor(g/pn),0,2);o.updateMatrixWorld(),e.getWorldPosition(u).project(o),l.update(_,g-_*pn,u.y/2,m,a),p.forEach((e,t)=>{let n=g-t*pn;e.update(n,a),c.update(t,n,a)})}return{group:t,update:h}}var Mn=[`step1`,`step2`,`step3`,`step4`];function Nn(e,t){let n=t>=Z.walk;return[t,Mn[e%4],n?.31:.36,`boa`,(n?1:1.24)+.09*Math.sin(e*4)]}function Pn(e,t,n,r){let i=e.spiralProgress(n),a=t%4==1;return[n,a?`thunder`:`burst`,(a?.27:.18)+.12*i,r,1.65+.36*Math.sin(2.4*t)-.35*i,e.touch+.08]}function Fn(){let{jump:e,fall:t,exit:n,liftOff:r,tow:i,snip:a,touchdown:o,pan:s,rise:c,pivot:l,sit:u}=Z,d=o+Ye,f=o+Xe,p=[[.12,`jump`,.19,`boa`,1.4],[1.24,`shuffle`,.36,`boa`],[1.94,`powder`,.26,`boa`,1.4],[e-.31,`step2`,.46,`boa`],[e,`jump`,.37,`boa`],[e+.03,`powder`,.28,`boa`],[t,`drop`,.29,`boa`,.58],[t,`wind`,.24,0,1.74,n],[n-1.85,`sweep`,.21,`boa`,.63,n+.49],[r-.38,`glint`,.41],[r-.22,`sweep`,.27,`boa`,1.26],[Z.replyAt,`jump`,.21,`boa`,1.66],[i,`pull`,.27,`boa`],[i+.43,`shimmer`,.3,-.53],[i+2.32,`sweep`,.16,`boa`,.78],[i+3.41,`glint`,.32,.36,.85],[a-1.04,`pull`,.32,`boa`,1.13],[a-.06,`snip`,.64,`boa`],[a+.03,`fizz`,.19,-.3,1.47],[a+.16,`turn`,.42,`boa`,.83],[a+.72,`sweep`,.52,`boa`,.73,o-.14],[o,`land`,.79],[o+.04,`powder`,.41,`boa`,.94],[o,`burst`,.43,-.58,.74],[o+.09,`thunder`,.38,.63,.88],[o+.16,`embers`,.23,0,1.32],[o+.45,`flutter`,.19,`boa`,1,c+.5],[d-.68,`launch`,.14,-.48,1.25],[d,`burst`,.34,-.6,1.2],[d+.115,`burst`,.31,.6,1.26],[d+.08,`ting`,.23,-.54],[d+.22,`glint`,.34,.56,1.24],[f-.68,`launch`,.22,.4,1.19],[f,`display`,.54,0,1.18,s],[f+.36,`thunder`,.39,-.71],[f+.56,`burst`,.33,.71],[f+.68,`embers`,.26,-.15,1.32,s],[s,`shimmer`,.14,0,1.4,s+1.08],[c+.18,`flap`,.32,`boa`,.91],[c+.96,`shuffle`,.26,`boa`,1.22],[l+.18,`step3`,.25,`boa`],[l+.62,`step1`,.25,`boa`],[u+.35,`shuffle`,.36,`boa`,.84]];for(let e=0;;e++){let t=r+(e+.5)/Z.strokeRate;if(t>=a-.55)break;p.push([t-.22,`flap`,(.16+.036*Math.cos(e))*(t<i?1.34:1),`boa`,1.03+.09*Math.sin(e*2.7)])}return p}function In(e){let{diveEnd:t,spiralStart:n,touch:r,launch:i,apex:a,land:o}=e,s=[[.04,`glint`,.33,`whale`],[.19,`call`,.29,`whale`,1.03],[t-1.07,`sweep`,.24,`whale`,.89],[n,`shimmer`,.21,`whale`,.82],[n+3.7,`embers`,.17,`whale`,.92],[n+7.5,`crackle`,.17,`whale`,1.25,r],[r,`star`,.32,`star`,.93],[r+.05,`shimmer`,.26,`star`],[i,`sweep`,.34,`whale`,.69],[i+.29,`rocket`,.1,-.63,.77,a],[i+.92,`launch`,.25,.63,.73],[a+1.2,`coo`,.17,`whale`],[o-3.5,`shimmer`,.26,`star`,.88,o],[o,`star`,.23,`star`,1.16],[o+.06,`ting`,.16,`star`]],c=An(e)*pn;for(let e=0;e<3;e++){let t=a+e*c,n=e===2?o:t+c;e&&s.push([t-.85,`launch`,.18,e===1?-.5:.5]),s.push([t,`display`,[.42,.36,.57][e],0,[.87,1.14,1][e],n],[t+.33,`shimmer`,.34,`star`,1.1,n],[t+.75,`glint`,.23,e===1?-.45:.45,.9],[t+2,`embers`,.18+e*.035,0,.87,n]);for(let n=0;n<=e;n++)s.push([t+.12+.23*n,n%2?`thunder`:`burst`,.39,n%2?-.66:.66,.76+.16*n])}return s}function Ln(e){return(e===`boa`?Fn():e?In(e):[]).sort((e,t)=>e[0]-t[0])}var Rn=`modulepreload`,zn=function(e,t){return new URL(e,t).href},Bn={},Vn={},Hn=function(e){return e.pathname.endsWith(`.css`)},Un=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Wn=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=zn(t,n);let r=s(t),i=Hn(r);return Un(Bn,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Vn[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Rn,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Vn[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Vn[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Gn={island:()=>Wn(()=>import(`./island-CUi2RYpN.js`),[],import.meta.url),cape:()=>Wn(()=>import(`./cape-CF65gYc0.js`),[],import.meta.url),flight:()=>Wn(()=>import(`./flight-xSYgD8MK.js`),[],import.meta.url),effects:()=>Wn(()=>import(`./effects-B2L6sE8N.js`),[],import.meta.url)},{clamp:Kn}=r;function qn(){Gn.effects().catch(()=>{})}function Jn({node:e,volume:t},n){let r=e.context.currentTime;t.gain.cancelScheduledValues(r),t.gain.setTargetAtTime(0,r,n/4),e.stop(r+n)}var Yn=class{anchors;ctx=new AudioContext({latencyHint:`interactive`});music=this.ctx.createGain();effects=this.ctx.createGain();master=this.ctx.createGain();loaded=new Map;pending=new Set;sources=new Set;point=new H;score;wind;pine;show=null;cues=[];cursor=0;count=0;nextCall=0;nextGlint=0;nextStar=0;idleSince=0;camera;clock=0;constructor(e){this.anchors=e;let t=this.ctx.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=8,t.ratio.value=8,t.attack.value=.004,t.release.value=.18,this.effects.connect(this.master),this.music.connect(this.master),this.master.gain.value=0,this.master.connect(t).connect(this.ctx.destination)}async load(e){if(!(this.loaded.has(e)||this.pending.has(e))){this.pending.add(e);try{let{default:t}=await Gn[e](),n=atob(t.slice(t.indexOf(`,`)+1)),r=new Uint8Array(n.length);for(let e=0;e<r.length;e++)r[e]=n.charCodeAt(e);this.loaded.set(e,await this.ctx.decodeAudioData(r.buffer))}catch(t){console.warn(`Không tải được âm thanh`,e,String(t))}finally{this.pending.delete(e)}}}volume(e,t,n){!e&&this.show!==null&&this.changeScene(null);let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(+!!e,r,.012),this.music.gain.setTargetAtTime(t,r,.025),this.effects.gain.setTargetAtTime(n,r,.025)}locate(e){let t=this.point.setFromMatrixPosition(this.anchors[e].matrixWorld).applyMatrix4(this.camera.matrixWorldInverse),n=Math.max(3,Math.abs(t.z)/this.camera.projectionMatrix.elements[0]);return Kn(.88*t.x/n,-.91,.91)}position(e,t=!1){if(!e.anchor)return;let n=this.locate(e.anchor),r=this.point.length(),i=this.show?1:Kn(95/(32+r),.29,2.28),a=e.level*i;t?(e.pan.pan.value=n,e.volume.gain.value=a):(e.pan.pan.setTargetAtTime(n,this.ctx.currentTime,.039),e.volume.gain.setTargetAtTime(a,this.ctx.currentTime,.064))}play([e,t,n,r=0,i=1,a],o=!1){let s=this.loaded.get(`effects`);if(!s)return;let[c,l]=dn[t],u=Math.max(0,this.clock-e),d=u<=.21?0:u*i;if(!o&&(d>=l||d>0&&l<1.9)||a!==void 0&&a<=this.clock)return;let f=this.ctx.createBufferSource(),p=this.ctx.createGain(),m=this.ctx.createStereoPanner();f.buffer=s,f.playbackRate.value=i,f.connect(m).connect(p);let h={node:f,volume:p,pan:m,level:n};if(typeof r==`number`?(m.pan.value=r,p.gain.value=n):(h.anchor=r,this.position(h,!0)),f.onended=()=>this.sources.delete(h),this.sources.add(h),o?(f.loop=!0,f.loopStart=c,f.loopEnd=c+l,f.start(0,c+d%l)):f.start(0,c+d,l-d),a!==void 0){let e=this.ctx.currentTime+a-this.clock,t=this.ctx.createGain();p.connect(t).connect(this.effects),t.gain.setValueAtTime(1,Math.max(this.ctx.currentTime,e-.16)),t.gain.linearRampToValueAtTime(0,e),f.stop(e)}else p.connect(this.effects);return h}changeScene(e){let t=e===null;this.score&&Jn(this.score,t?.05:.64),this.score=void 0;for(let e of this.sources)(t||e!==this.wind&&e!==this.pine)&&(Jn(e,t?.05:.2),this.sources.delete(e));this.show=e,e===null?this.wind=this.pine=void 0:(this.cues=Ln(e),this.cursor=this.count=0,this.idleSince=this.ctx.currentTime,this.nextCall=3,this.nextStar=9,this.nextGlint=.9,this.load(`effects`),this.load(e===`boa`?`cape`:e?`flight`:`island`))}musicFrame(e){let t=this.show,n=t===`boa`?`cape`:t?`flight`:`island`,r=this.loaded.get(n);if(!r)return;let i=t===`boa`?e-.52:t?e-t.spiralStart:e;if(i<0||t&&i>=r.duration)return;let a=this.ctx.currentTime-i;if(this.score&&Math.abs(a-this.score.epoch)>.28&&(Jn(this.score,.09),this.score=void 0),!this.score){let e=this.ctx.createBufferSource(),n=this.ctx.createGain();e.buffer=r,e.loop=!t,n.gain.value=0,e.connect(n).connect(this.music),e.start(0,i%r.duration),this.score={node:e,volume:n,epoch:a}}let o=t?.83:.54;t===`boa`?(e>Z.fall-.16&&e<Z.exit&&(o=.38),e>Z.replyAt-.08&&e<Z.replyAt+.32&&(o=.51),e>Z.snip-.26&&e<Z.snip+.31&&(o=.36),e>Z.touchdown-.27&&e<Z.touchdown&&(o=0),e>=Z.touchdown&&e<Z.pan&&(o=.62)):t&&e>t.touch-.22&&e<t.launch&&(o=.37),this.score.volume.gain.setTargetAtTime(o,this.ctx.currentTime,o===0?.023:.12)}ambience(e){if(this.wind??=this.play([e,`wind`,0],!0),this.pine??=this.play([e,`pine`,0,`tree`],!0),!this.wind||!this.pine)return;let t=this.show===`boa`&&e>Z.exit&&e<Z.liftOff;this.wind.volume.gain.setTargetAtTime(t?0:this.show?.043:.096,this.ctx.currentTime,.24),this.pine.level=this.show?0:.047,this.show||(e>=this.nextCall&&(this.play([e,Math.random()<.55?`call`:`coo`,.175,`whale`]),this.nextCall=e+18+Math.random()*13),e>=this.nextGlint&&(this.play([e,`shimmer`,.095,`wave`,.9+.28*Math.random()]),this.play([e,`ting`,.045,Math.random()*1.6-.8,.87+.39*Math.random()]),this.nextGlint=e+5+Math.random()*5),e>=this.nextStar&&(this.play([e,`star`,.05,`star`]),this.nextStar=e+20+Math.random()*14))}frame(e,t,n,r){if(this.ctx.state!==`running`)return;let i=e!==this.show;i&&this.changeScene(e),this.clock=e?t:this.ctx.currentTime-this.idleSince,this.camera=n,this.musicFrame(this.clock),this.ambience(this.clock);for(let e of this.sources)this.position(e);if(!e)return;let a=this.count;if(this.count=r,this.loaded.has(`effects`)){for(;this.cursor<this.cues.length&&this.cues[this.cursor][0]<=t;){let e=this.cues[this.cursor++];this.play(e,e[1]===`flutter`)}!i&&r>a&&(this.play(e===`boa`?Nn(r,t):Pn(e,r,t,this.locate(`whale`))),e!==`boa`&&r%3==0&&this.play([t,`fizz`,.13,`whale`]))}}};function Xn(e){let t=document.querySelector(`#sound`),n=document.querySelector(`#speaker`),r=document.querySelector(`#levels`),i=document.querySelector(`#mixer`),a=document.querySelector(`#music`),o=document.querySelector(`#effects`),s=document.querySelector(`#music-level`),c=document.querySelector(`#effects-level`),l=`winter-sound`,u,d=!0;try{let e=JSON.parse(localStorage.getItem(l)??`{}`);d=e.enabled!==!1,Number.isFinite(e.music)&&(a.valueAsNumber=e.music),Number.isFinite(e.effects)&&(o.valueAsNumber=e.effects)}catch{}function f(){let e=d&&u?.ctx.state===`running`;n.classList.toggle(`on`,e),n.title=e?`Tắt âm thanh`:`Bật âm thanh`,n.setAttribute(`aria-label`,n.title),s.value=a.value+`%`,c.value=o.value+`%`,u?.volume(d,a.valueAsNumber/100,o.valueAsNumber/100)}function p(){if(d&&!document.hidden&&u?.ctx.state!==`running`)try{u||(u=new Yn(e),u.ctx.onstatechange=f,f()),u.ctx.resume().catch(f)}catch{t.hidden=!0,d=!1}}function m(){f();try{localStorage.setItem(l,JSON.stringify({enabled:d,music:a.valueAsNumber,effects:o.valueAsNumber}))}catch{}}function h(e){i.hidden=!e,r.setAttribute(`aria-expanded`,String(e))}if(typeof AudioContext<`u`){t.hidden=!1,f(),d&&qn();let e=e=>{t.contains(e.target)||(i.hidden||h(!1),p())};document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`pointerup`,e,!0),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&!i.hidden?(h(!1),r.focus()):t.ctrlKey||t.metaKey||t.altKey||e(t)}),n.addEventListener(`click`,()=>{d=!(d&&u?.ctx.state===`running`),d&&p(),m()}),r.addEventListener(`click`,()=>h(!!i.hidden)),i.addEventListener(`input`,()=>{d&&p(),m()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?u?.ctx.suspend().catch(()=>{}):u&&p()})}return{lock(e){h(!1),t.classList.toggle(`performing`,e)},frame(e,t,n,r){d&&u?.frame(e,t,n,r)}}}var Zn=34,Qn=[{rays:108,radius:1},{rays:48,radius:.76},{rays:36,radius:.45}],$n=3,er=1+Qn.reduce((e,t)=>e+t.rays*$n,0),tr=[[[1,.43,.035],[1,.78,.16],[.04,.65,1]],[[.02,.67,1],[.05,1,.85],[1,.64,.11]],[[1,.32,.015],[1,.55,.04],[1,.9,.33]],[[.055,.38,1],[.09,.87,1],[1,.66,.09]],[[1,.66,.06],[1,.86,.34],[.02,.97,.56]],[[.04,.82,.94],[.36,.79,1],[1,.85,.4]],[[1,.78,.28],[1,.43,.03],[.12,.55,1]],[[.015,.96,.38],[.02,.82,.76],[1,.76,.15]]],nr=class extends se{journey;constructor(e){super(),this.journey=e}getPoint(e,t=new H){let{spiral:n,viewer:r}=this.journey,{x:i,y:a,z:o}=n.getPoint(e,t),s=Math.cos(r),c=Math.sin(r);return t.set(i*s-o*c,a,.56*(i*c+o*s))}},rr=`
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
    float stepSize = 1. / ${$n}.;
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
`,ir=`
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
`;function ar(){let e=G(241225),t=new w,n=new I(Zn*er*3,3),r=new I(Zn*er*3,3),i=new I(Zn*er*3,3),a=new I(Zn*er*3,3);t.setAttribute(`position`,n),t.setAttribute(`fuse`,r),t.setAttribute(`ray`,i),t.setAttribute(`tint`,a);for(let t=0;t<Zn;t++){let n=tr[t%tr.length],o=e()*Math.PI*2,s=2.12+.25*e(),c=t*er;for(let[t,{rays:l,radius:u}]of Qn.entries()){let[d,f,p]=n[t];for(let n=0;n<l;n++){let m=e(),h=2*(n+.5)/l-1,g=o+t+n*2.39996+.09*e(),_=s*(.9+.12*e())*u,v=Math.sqrt(1-h*h)*_,y=m>.88?.36:0;for(let e=0;e<$n;e++,c++)i.setXYZ(c,v*Math.cos(g),h*_,v*Math.sin(g)),a.setXYZ(c,d+y,f+y,p+y),r.setXYZ(c,0,m,e/$n)}}a.setXYZ(c,1,.9,.56),r.setZ(c,-1)}let o={progress:{value:0},height:{value:1}},s=new j(t,new A({uniforms:o,vertexShader:rr,fragmentShader:ir,transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));s.frustumCulled=!1,s.visible=!1;let c=new Float32Array(Zn),l=new H,u;function d(e){let{spiral:t}=e,i=new nr(e),a=(i.getLength()-2.3)/Zn;for(let e=0;e<Zn;e++){let o=i.getUtoTmapping(0,(e+.5)*a);t.getPoint(o,l),c[e]=o/t.halfTurn;for(let t=e*er;t<(e+1)*er;t++)n.setXYZ(t,l.x,l.y,l.z),r.setX(t,c[e])}n.needsUpdate=r.needsUpdate=!0}function f(e,n,r){if(s.visible=!1,!e||n<e.spiralStart||n>=e.launch)return;e!==u&&(u=e,d(e));let i=e.spiralProgress(n)/e.spiral.halfTurn+Math.max(0,n-e.touch)/(e.launch-e.touch),a=0;for(;a<Zn&&c[a]<=i-1;)a++;let l=a;for(;l<Zn&&c[l]<=i;)l++;if(a!==l)return t.setDrawRange(a*er,(l-a)*er),o.progress.value=i,o.height.value=r,s.visible=!0,l}return{bursts:s,update:f}}function or(e,t,n,i,a){let o=document.querySelector(`#whale-invite`),s=document.querySelector(`#boa-invite`),{whale:c,spine:l}=n,u=[[1.55,0,0,1.53,0],[2.45,0,0,.94,0],[.28,0,0,1.27,0],[-.85,0,0,.93,3],[-1.9,0,0,.56,6],[-2.8,0,0,.48,8],[-3.45,0,0,.64,9],...[-1,1].flatMap(e=>[[-.3,-.6,e*1.82,.78,0],[-1.06,-1,e*2.45,.72,0],[-3.64,0,e*.8,.6,9],[-4.06,.12,e*1.35,.45,9]])].map(([e,t,n,r,i])=>({local:new H(e,t,n),center:new H,joint:i,radius:r,pixels:0})),d=new H,f=new H,p=new te,m=new g,h=0;function _(n,r,a=!1){if(!s.hidden&&Math.abs(n-d.x)<=h*1.05+6&&Math.abs(r-d.y)<=h*1.46+6&&(!a||h<24||(m.set(2*n/e.clientWidth-1,1-2*r/e.clientHeight),p.setFromCamera(m,t),p.intersectObject(i.body,!0).length)))return`boa`;if(u.some(({center:e,pixels:t})=>e.z>=-1&&e.z<=1&&Math.hypot(e.x-n,e.y-r)<=t+6))return`whale`}let v,y=!1,b=-1e3,x=-1e3;e.addEventListener(`pointerdown`,e=>{if(v=void 0,y||!e.isPrimary||e.button!==0)return;let t=e.target===o?`whale`:e.target===s?`boa`:_(e.clientX,e.clientY,!0);t&&(v={x:e.clientX,y:e.clientY,id:e.pointerId,character:t})}),e.addEventListener(`pointermove`,t=>{v&&Math.hypot(t.clientX-v.x,t.clientY-v.y)>7&&(v=void 0),t.pointerType===`mouse`&&(b=t.clientX,x=t.clientY,y||e.classList.toggle(`inviting`,!!_(b,x)))}),e.addEventListener(`pointerleave`,()=>{b=x=-1e3}),e.addEventListener(`pointercancel`,()=>{v=void 0}),e.addEventListener(`pointerup`,e=>{v?.id===e.pointerId&&Math.hypot(e.clientX-v.x,e.clientY-v.y)<=7&&a(v.character),v=void 0}),o.addEventListener(`click`,e=>{!y&&e.detail===0&&a(`whale`)}),s.addEventListener(`click`,e=>{!y&&e.detail===0&&a(`boa`)});function S(n){if(y=n,n){o.hidden=s.hidden=!0,v=void 0,e.classList.remove(`inviting`);return}let a=e.clientWidth,p=e.clientHeight;for(let e of u){let{center:n,local:r,joint:i,radius:o}=e;n.copy(r).applyMatrix4(l[i]).applyMatrix4(c.matrixWorld).applyMatrix4(t.matrixWorldInverse),e.pixels=o*p*t.projectionMatrix.elements[5]/(-2*n.z),n.applyMatrix4(t.projectionMatrix),n.x=(n.x+1)*a/2,n.y=(1-n.y)*p/2}d.set(0,1.31,.34).applyMatrix4(i.root.matrixWorld),f.subVectors(t.position,d);let m=Math.hypot(f.x,f.z),g=f.dot(i.root.position)<-.82*m*i.root.position.length()||t.position.y<-.15||m>6&&f.y>.42*m;d.applyMatrix4(t.matrixWorldInverse),h=p*t.projectionMatrix.elements[5]/(-2*d.z),d.applyMatrix4(t.projectionMatrix),d.x=(d.x+1)*a/2,d.y=(1-d.y)*p/2,s.hidden=g||d.z<-1||d.z>1||d.x<-h||d.x>a+h||d.y<-h||d.y>p+h,e.classList.toggle(`inviting`,!!_(b,x));let{center:S,pixels:C}=u[0];o.hidden=S.z<-1||S.z>1||S.x<-C||S.x>a+C||S.y<-C||S.y>p+C;function w(e,t,n,i){if(e.hidden)return;let o=e.offsetWidth,s=e.offsetHeight,c=r.clamp(t.x-o/2,10,a-o-10),l=t.y-n-s,u=i&&c<i.right+5&&c+o>i.left-5&&l<i.bottom+10&&l+s>i.top-10,d=l<8||!!u,f=r.clamp(d?t.y+n:l,8,p-s-8);return e.classList.toggle(`below`,d),e.style.setProperty(`--tail`,r.clamp(t.x-c,18,o-18)+`px`),e.style.transform=`translate3d(`+c+`px,`+f+`px,0)`,{left:c,right:c+o,top:f,bottom:f+s}}let T=w(o,S,C+20);w(s,d,h*1.4+11,T)}return S}var sr=Math.PI*2,cr=10,lr=.28,ur=.38,dr=13.4,fr=10.6,pr=sr/2.45,mr=new H(1.6,-2.2,0);function hr(){let e=[],t=[],n=[];function r(r,i,a,o){let s=e.length/3;for(let c=0;c<=r;c++){let l=.5-.5*Math.cos(Math.PI*c/r);for(let u=0;u<i;u++){let d=sr*u/i;if(e.push(...o(l,Math.cos(d),Math.sin(d))),t.push(a,l),c===r)continue;let f=s+c*i+u,p=s+c*i+(u+1)%i;n.push(f,f+i,p,p,f+i,p+i)}}}r(88,64,0,(e,t,n)=>{let r=3.25-6.48*e,i=Math.max(0,(1.45-r)/4.68),a=r>1.45?Math.sqrt(Math.max(0,1-((r-1.45)/1.8)**2)):.087+.913*Math.cos(i*Math.PI/2)**2;return[r,1.37*a*t,1.46*a*n]});for(let e of[-1,1])r(32,24,1,(t,n,r)=>{let i=Math.sqrt(1-t*t),a=e*r*(.35+.38*t)*i,o=n*.155*i;return[.5-1.52*t-.35*t*t+a,-.17-.7*t-.38*t*t+o,e*(1.05+1.66*t+.68*a+.55*o)]}),r(36,22,2,(t,n,r)=>{let i=-2.88-1.42*t**1.78,a=-3.52-.78*t-.26*Math.sin(Math.PI*t);return[(i+a+e*r*(i-a))*.5,.18*t*t+.135*n*(1-t**2),e*t*1.65]});r(24,16,3,(e,t,n)=>[-1.17-.9*e+.12*Math.sin(e*Math.PI)-.55*(1-e)**.65*n,.37+.67*e,.15*t*(1-e)]);let i=new w;return i.setAttribute(`position`,new I(e,3)),i.setAttribute(`section`,new I(t,2)),i.setIndex(n),i.computeVertexNormals(),i}var gr=`
  attribute vec2 section;
  uniform mat4 spine[${cr}];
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
      float s = clamp((${lr} - pos.x) / ${ur}, 0., 9.);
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
`,_r=`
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
`;function vr(e){return sr*e/16-.86+.021*Math.sin(pr*e)}function yr(e){return sr/16+.021*pr*Math.cos(pr*e)}function br(e,t,n){let r=pr*e,i=vr(e)+n,a=14.1-3.85*Math.cos(i+.26)+1.28*Math.sin(2*i+.05);return t.set(dr*Math.sin(i),a+.19*Math.sin(r),fr*Math.cos(i)),i}function xr(){let e=new u(new le(1,16,12),new A({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),4);e.frustumCulled=!1;let t=new H,n=new ae,r=[.165,.088,.22,.12];function i(i,a){e.count=0;for(let o=0;o<r.length;o++){let s=(i+1.45-o*.36)%4.9;if(s>2.6)continue;let c=br(i-s,t,a);t.x+=Math.cos(c)*(1.15+.55*s)+.25*Math.sin(s*2+o),t.z-=Math.sin(c)*(1.15+.55*s),t.y+=1.27+s*(1.55+.16*o);let l=r[o]*Math.min(1,s*4,(2.6-s)*1.5);n.makeScale(l,l,l).setPosition(t),e.setMatrixAt(e.count++,n)}e.instanceMatrix.needsUpdate=!0}return{bubbles:e,update:i}}function Sr(){let e=Array.from({length:cr},()=>new ae),t={spine:{value:e},beat:{value:0},blink:{value:0},hug:{value:0},cradle:{value:mr}},n=new L(hr(),new A({uniforms:t,vertexShader:gr,fragmentShader:_r})),r=xr(),i=new m,a=new H,o=new H;function s(s,c=0,l=1,u=0){let d=pr*s,f=br(s,n.position,c),p=dr*Math.cos(f),m=-10.6*Math.sin(f),h=3.85*Math.sin(f+.26)+2.56*Math.cos(2*f+.05),g=Math.atan2(h,Math.hypot(p,m))+.085*Math.cos(d),_=.14+.115*Math.sin(f*2+.45)+.08*Math.sin(d);n.rotation.set(_,Math.atan2(-m,p),g,`YZX`),t.beat.value=d,t.hug.value=u;let v=(s+1.7)%5.35-2.675;t.blink.value=Math.exp(-v*v*128),r.update(s,c);for(let t=1;t<cr;t++){let n=t/9,r=n*(.25+.59*n)*Math.sin(d-2.55*n);i.set(.29*n,-.32*n,r*l,`YZX`),a.set(lr-(t-.5)*ur,0,0),o.copy(a).applyMatrix4(e[t-1]),e[t].makeRotationFromEuler(i),e[t].setPosition(o.sub(a.applyMatrix4(e[t])))}}return s(0),{whale:n,bubbles:r.bubbles,spine:e,update:s}}var{lerp:Q,smoothstep:$,clamp:Cr}=r,wr=Math.PI*2,Tr=2.22,Er=3.7,Dr=10.5,Or=21,kr=.27,Ar=3.25*Math.cos(kr)+.42,jr=3.25*Math.sin(kr),Mr=1.31,Nr=e=>Math.atan2(Math.sin(e),Math.cos(e)),Pr=e=>$(e,0,1),Fr=3,Ir=Fr*wr,Lr=10.8,Rr=.085,zr=1-.75*Rr,Br=.5*Ir/(Lr*zr);function Vr(e){return e<Rr?(.5*e+.25*e*e/Rr)/zr:e>.915?1-(1-e)**2/(2*Rr*zr):(e-.25*Rr)/zr}var Hr=class extends se{side;top;halfTurn=.5/Fr;constructor(e,t){super(),this.side=e,this.top=t}getPoint(e,t=new H){let n=this.side+Ir*e,r=Q(Ar,Dr,(1-e)**1.08);return t.set(r*Math.sin(n),Q(Er,this.top,e),r*Math.cos(n))}},Ur=class{viewer;startY;tilt;roll;azimuth;speed;side;carrySide;home;contactY;diveEnd;spiralStart;spiral;touch;launch;apex;apexY;lap;land;end;lapAngle;phase;camera=new re;view=new v;focus=new H;constructor(e,t,n,r){this.viewer=n;let{position:i,rotation:a}=e.whale;this.startY=i.y,this.tilt=a.z,this.roll=a.x,this.home=t.position.y,this.contactY=t.getWorldPosition(new H).y-jr,this.azimuth=Math.atan2(i.x/dr,i.z/fr),this.speed=yr(r),this.diveEnd=2.2+(i.y-9)*.085;let o=this.azimuth+this.diveEnd*(this.speed+2*Br)/3+.9*Br,s=Nr(o-n),c=0;s<-2.3?c=-2.3-s:Math.abs(s)<1.45?c=1.45-s:s>2.3&&(c=wr-2.3-s),this.side=o+c;let l=Nr(this.side-n);this.carrySide=this.side-l+Math.sign(l)*(Math.PI-.12),this.spiralStart=this.diveEnd+.9+c/Br,this.spiral=new Hr(this.side,this.contactY),this.touch=this.spiralStart+Lr,this.launch=this.touch+1.25,this.apex=this.launch+2.1,this.apexY=this.contactY+jr+Or,this.lap=this.apex+2,this.land=this.apex+15,this.end=this.land+1.75,this.lapAngle=Math.atan2(Math.sin(this.side)/dr,Math.cos(this.side)/fr),this.phase=this.lapAngle+wr-vr(r+this.end)}spiralProgress(e){return Vr(Cr((e-this.spiralStart)/Lr,0,1))}pose(e,t,n,r){let{whale:i,bubbles:a}=n,o=i.position,s=Cr((e-this.lap)/(this.end-this.lap),0,1),c=(this.end-this.lap)/16,l=s*s*(3-c+(c-2)*s),u=e>=this.end?this.phase:this.lapAngle+wr*l-vr(t),d=1-.67*$(e,0,.55)+.67*$(e,this.spiralStart,this.spiralStart+1.4),f=$(e,this.touch,this.launch-.15),p=f*(1-$(e,this.apex-.12,this.apex+.32));n.update(t,u,d,p),a.visible=e>=this.end;let m=Cr((e-this.launch)/(this.apex-this.launch),0,1),h=$(e,this.apex,this.land),g=Q(1.3*f,Or,Pr(m)),_=Q(.44,.68,$(m,.04,.88)),v=mr.x*Math.cos(_)-mr.y*Math.sin(_),y=this.contactY+jr-mr.x*Math.sin(_)-mr.y*Math.cos(_);r.position.y=this.home+g*(1-h),r.rotation.y=this.viewer*$(e,this.touch-2.2,this.touch)*(1-h)+wr*h;let b=Math.exp(-(((e-this.touch-.15)/.23)**2));r.scale.setScalar(1+.15*b-.16*p),e>=this.land&&(r.position.y=this.home,r.rotation.y=0,r.scale.setScalar(1));let x=Math.sin(t*2.58);if(e<this.spiralStart){let t=Math.min(1,e/this.diveEnd),n=Q(this.speed,Br,t*(2-t)),r=this.azimuth+this.diveEnd*t*(this.speed+(Br-this.speed)*t*(1-t/3))+Math.max(0,e-this.diveEnd)*Br,a=Math.sin(r),s=Math.cos(r),c=Q(dr,Dr,Pr(t)),l=Q(fr,Dr,Pr(t)),u=6*t*(1-t)/this.diveEnd,d=c*s*n+(Dr-dr)*a*u,f=-l*a*n+(Dr-fr)*s*u,p=$(e,this.diveEnd,this.spiralStart);o.set(c*a,Q(this.startY,Tr,Pr(t))+1.48*p,l*s);let m=Math.atan2((Tr-this.startY)*u,Math.hypot(d,f)),h=Q(this.tilt,m,$(t,0,.22))+.16*p;i.rotation.set(Q(this.roll,.13,Pr(t))+.13*Math.sin(Math.PI*t),Math.atan2(-f,d),h,`YZX`)}else if(e<this.apex){let t=this.spiralProgress(e),n=this.side+Ir*t+(this.carrySide-this.side)*f,r=$(t,0,.06),a=$(t,.932,1),s=n+Q(.052*r,Math.PI/2,a),c=Q(.16+.085*x*r,kr,a),l=Q(.13,.26+.075*x,r);if(e<this.touch)this.spiral.getPoint(t,o);else{let e=Q(Ar,v,f);o.set(e*Math.sin(n),Q(this.contactY,y,f)+g,e*Math.cos(n))}i.rotation.set(l*(1-a),s,Q(c,_,f),`YZX`)}else if(e<this.lap){let t=(e-this.apex)/(this.lap-this.apex),n=Math.sin(Math.PI*t);o.set(Q(v*Math.sin(this.carrySide),Mr*dr*Math.sin(this.lapAngle),Pr(t)),Q(y,this.contactY-5,Pr(t))+Or+3.3*n,Q(v*Math.cos(this.carrySide),Mr*fr*Math.cos(this.lapAngle),Pr(t)));let r=Q(this.carrySide,this.side,$(t,0,.48))-Math.PI/2,a=Math.atan2(fr*Math.sin(this.lapAngle),dr*Math.cos(this.lapAngle)),s=Math.sign(this.side-this.carrySide)*(Math.PI*(1-$(t,0,.42))+.23*n);i.rotation.set(s,r+Nr(a-r)*$(t,.48,1),Q(Math.PI-_,-.53,$(t,0,.8)),`YZX`)}else{let e=$(s,.64,1);o.x*=Q(Mr,1,e),o.z*=Q(Mr,1,e),o.y=Q(o.y,this.contactY+Or-5,(1-s)**1.65),i.rotation.z=Q(-.53,i.rotation.z,$(s,0,.9)),i.rotation.x*=$(s,0,.16)}}frame(e,t,n){let r=$(e,0,Q(.45,this.spiralStart,$(t.position.distanceTo(n),5,60)))*(1-$(e,this.land,this.end)),i=$(e,this.touch-.8,this.apex+.42),a=$(e,this.apex,this.land),o=i*(1-a),s=$(e,this.touch-2.6,this.launch-.35)*(1-$(e,this.launch+.15,this.apex)),c=54+25*$(e,this.apex-.55,this.lap),l=$(e,this.apex,this.apex+4)*(1-$(e,this.land,this.end)),u=Q(Math.max(62+14*i+24*l,c/t.aspect),Math.max(36,28/t.aspect),s);this.camera.copy(t);let d=this.camera.position.sub(n),f=this.view.setFromVector3(d);f.radius=Q(f.radius,u,r),f.phi=Q(f.phi,1.47,r),d.setFromSpherical(f);let p=$(e,this.launch,this.apex),m=$(e,this.launch,this.apex)*(1-$(e,this.land,this.end)),h=1-$(t.aspect,.77,.97),g=this.apexY-Or*a+u*(.03+.012*a+h*.048*a),_=Q(Q(13.25+26.6*o,g,m),24.6+Or*p,s);return this.focus.set(0,_,0).lerp(n,1-r),d.add(this.focus),this.camera.lookAt(this.focus),this.camera}};function Wr(e,t){let n=wt+2,r=new k(-n,n,n,-n,0,30);r.position.y=28,r.rotation.x=-Math.PI/2;let i=new M;i.background=new oe(0);let a=new F({side:2});t.updateMatrixWorld(),t.traverseVisible(e=>{if(!(e instanceof L)||e.material.transparent)return;let t=e.clone(!1);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld);let{map:n,alphaTest:r}=e.material;t.material=r?new F({map:n,alphaTest:r,side:2}):a,i.add(t)});let o=new d(512,512),s=new Uint8Array(1048576),c=e.getRenderTarget();return e.setRenderTarget(o),e.render(i,r),e.readRenderTargetPixels(o,0,0,512,512,s),e.setRenderTarget(c),o.dispose(),i.children.forEach(e=>{e instanceof u&&e.dispose(),e instanceof L&&e.material!==a&&e.material.dispose()}),a.dispose(),(e,t)=>{let i=Math.floor((n+e)*512/(2*n)),a=Math.floor((n-t)*512/(2*n));if(i<0||i>=512||a<0||a>=512)return-1/0;let o=s[4*(a*512+i)];return o?r.position.y-r.far*(1-o/255):-1/0}}var Gr=112,Kr=`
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
      const float span = ${Gr}.;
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
`,qr=`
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
`;function Jr(e,t){let n=Wr(e,t),r=G(2412),i=2100,a=3600,s=new w,c=new I(a*3,3).setUsage(o),l=new I(a,1).setUsage(o),u=new I(a*2,2);s.setAttribute(`position`,c),s.setAttribute(`settled`,l),s.setAttribute(`traits`,u);let d={seconds:{value:0},height:{value:1},islandSize:{value:wt}},f=new j(s,new A({uniforms:d,vertexShader:Kr,fragmentShader:qr,transparent:!0,depthWrite:!1}));f.frustumCulled=!1;let p=Array.from({length:i},(e,t)=>{let n=r()<.065?.43+r()*.46:.09+.24*r()**1.75,i=r()*2*Math.PI;return u.setXY(t,n,i),{radius:t<280?wt+3:78,speed:(.66+.74*r())*(1-.32*n),phase:i,sway:.38+.46*r()}});function m(e,t){let i=p[e].radius*Math.sqrt(r()),a=r()*2*Math.PI,o=Math.cos(a)*i,s=Math.sin(a)*i,u=Math.max(-53,n(o,s)+.08);c.setXYZ(e,o,t?u+r()*(60-u):60,s),l.setX(e,0)}for(let e=0;e<i;e++)m(e,!0);for(let e=i;e<a;e++)c.setXYZ(e,Gr*r(),Gr*r(),Gr*r()),l.setX(e,-1),u.setXY(e,.1+.32*r()**2,r()*Math.PI*2);function h(e,t){if(d.height.value=t,e<=0)return;d.seconds.value+=e;let r=d.seconds.value,a=.2*Math.sin(r*.24);for(let t=0;t<i;t++){let{speed:i,phase:o,sway:s}=p[t],u=l.getX(t);if(u>0){let n=u+e/(2.6+s);n>=1?m(t,!1):l.setX(t,n);continue}let d=Math.sin(r*s*.81+o*3),f=c.getX(t)+e*(a+.36*Math.cos(r*s+o)),h=c.getZ(t)+e*.29*d,g=c.getY(t),_=g-e*i*(1+.13*d),v=n(f,h)+.045;_<-53?m(t,!1):_<=v&&g>=-2?(c.setXYZ(t,f,Math.min(g,v),h),l.setX(t,.001)):c.setXYZ(t,f,_,h)}c.addUpdateRange(0,i*3),l.addUpdateRange(0,i),c.needsUpdate=l.needsUpdate=!0}return{points:f,update:h}}function Yr(){let e=new I(1440,3),t=new I(1440,3),n=new I(1440,3),r=new w;r.setAttribute(`position`,e),r.setAttribute(`velocity`,t),r.setAttribute(`life`,n);let i={seconds:{value:0},height:{value:1}},a=new j(r,new A({uniforms:i,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
    `}));a.frustumCulled=!1,a.visible=!1;let o=G(2212),s=new H,c=new H,l=new H,u=new H,d=new H,f=0,p=-1;function m(r,i,a,s,c,l){for(let u=0;u<s;u++){d.lerpVectors(i,a,o()),e.setXYZ(f,d.x,d.y,d.z);let s=o()*Math.PI*2,u=o()*2-1,p=c*(.2+.8*o()),m=Math.sqrt(1-u*u)*p;t.setXYZ(f,m*Math.cos(s),p*u,m*Math.sin(s)),n.setXYZ(f,r,.38+1.34*o()**3,l?1:o()*.32),f=(f+1)%480}}function h(r,o,d,f,h){if(a.visible=!!r,!r){p=-1;return}f.getWorldPosition(c);let{whale:g,spine:_}=d;s.set(-3.4,0,0).applyMatrix4(_[_.length-1]).applyQuaternion(g.quaternion).add(g.position),p<0&&(n.array.fill(-10),l.copy(s),u.copy(c),p=0);let{touch:v,launch:y,land:b,end:x}=r,S=o>=r.spiralStart&&o<v?22:88,C=Math.floor(o*S)-Math.floor(p*S);o<x-1.3&&m(o,l,s,C,.48,o>v&&o<r.lap),o>y&&o<b&&m(o,u,c,C,.85,!0);for(let e of[v,b])p<e&&o>=e&&m(o,c,c,92,e===v?4.6:2.75,!0);l.copy(s),u.copy(c),p=o,i.seconds.value=o,i.height.value=h,e.needsUpdate=t.needsUpdate=n.needsUpdate=!0}return{sparks:a,update:h}}var Xr=Math.PI*2,Zr=0xfff8e8,Qr=3157290,$r=3748655;function ei(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.translate(512,0),n.scale(640,640);let r=(e,t)=>{n.fillStyle=t,n.fill(new Path2D(e))};function i(e,t,r,i,a,o=0){n.beginPath(),n.ellipse(e,t,r,i,o,0,Xr),n.fillStyle=a,n.fill()}for(let t of[-1,1]){if(n.save(),n.scale(t,1),n.shadowColor=`#403630a6`,n.shadowBlur=13,e===`annoyed`){n.shadowColor=`#8c1d43ad`,n.shadowBlur=24,i(.267,.616,.193,.092,`#ad5266`,-.17),n.shadowBlur=0;let e=`M.103 .656 Q.236 .486 .411 .592 Q.304 .711 .103 .656`;r(e,`#fff0e4`),n.save(),n.clip(new Path2D(e)),i(.245,.602,.092,.093,`#281520`),i(.245,.618,.079,.072,`#713c40`),i(.239,.594,.068,.073,`#1a101b`),i(.214,.594,.015,.016,`#fff`),i(.274,.621,.007,.008,`#fff4d9`),n.restore(),r(`M.084 .664 Q.189 .477 .38 .535 L.444 .503 L.415 .552 L.46 .534 L.411 .607 Q.242 .504 .084 .664`,`#371423`),n.shadowColor=`#27121bbc`,n.shadowBlur=9,r(`M.024 .529 Q.202 .469 .415 .433 Q.373 .475 .269 .503 Q.132 .533 .082 .599 Z`,`#211923`)}else if(e===`startled`)i(.25,.606,.142,.151,`#302724`),n.shadowBlur=0,i(.25,.611,.132,.139,`#fffcf4`),i(.233,.62,.065,.081,`#231c19`),i(.211,.58,.017,.021,`#fff`),r(`M.074 .426 Q.17 .25 .374 .421 Q.194 .356 .102 .458 Z`,`#2e221e`);else{let e=new Path2D(`M.131 .578 Q.254 .554 .374 .58 C.379 .731 .14 .73 .131 .578`);n.fillStyle=`#e9e5d9`,n.fill(e),n.shadowBlur=0,n.save(),n.clip(e),i(.249,.604,.081,.096,`#332e2a`),i(.249,.607,.078,.09,`#60594f`),i(.249,.582,.072,.086,`#110f0e`),n.restore(),n.shadowBlur=11,r(`M.08 .601 L.099 .541 Q.363 .523 .395 .567 Q.406 .591 .379 .616 Q.359 .577 .08 .601`,`#171410`),r(`M.073 .599 L.079 .521 Q.209 .471 .323 .453 Q.314 .482 .146 .568 Z`,`#211e1b`)}n.shadowBlur=5,i(.17,.981,.041,.014,`#39221c`,-.31),i(.172,.984,.033,.01,`#1a1010`,-.31),n.restore()}if(e===`annoyed`){n.shadowColor=`#37222b88`,n.shadowBlur=9,r(`M-.036 .395 L.035 .383 L.024 .511 L.073 .545 L0 .532 L-.062 .553 L-.024 .508 Z`,`#2c2226`);let e=n.createLinearGradient(0,1.036,0,1.405);e.addColorStop(0,`#ff93a5`),e.addColorStop(.34,`#c21a4c`),e.addColorStop(.73,`#f73166`),e.addColorStop(1,`#ff899e`),n.shadowColor=`#ee335ec0`,n.shadowBlur=23,r(`M-.289 1.182 C-.284 1.127 -.067 1.014 0 1.06 C.086 1.012 .306 1.104 .292 1.16 C.271 1.319 .173 1.394 .012 1.39 C-.186 1.393 -.24 1.312 -.289 1.182`,e),n.shadowBlur=0;let i=`M-.278 1.17 Q-.238 1.187 -.176 1.15 Q.011 1.099 .211 1.144 Q.261 1.164 .273 1.144 C.245 1.317 .071 1.193 -.181 1.261 Q-.253 1.262 -.278 1.17`;r(i,`#741227`),n.clip(new Path2D(i));let a=n.createLinearGradient(0,1.12,0,1.25);a.addColorStop(0,`#e69991`),a.addColorStop(.54,`#fff8e9`),a.addColorStop(1,`#f5d2c5`);for(let e=-3;e<3;e++)n.fillStyle=a,n.beginPath(),n.roundRect(.076*e,1.098,.075,.148-.005*(e+.5),.017),n.fill();return new V(t)}return e===`startled`?(n.shadowColor=`#723d2b91`,n.shadowBlur=12,i(0,1.24,.162,.151,`#502220`),i(0,1.244,.153,.14,`#230e12`),i(0,1.321,.102,.049,`#db7367`),new V(t)):(n.shadowColor=`#483e39a0`,n.shadowBlur=10,r(`M-.025 .528 Q-.042 .377 .031 .37 Q.009 .418 .016 .526 Z`,`#403833`),n.shadowColor=`#723d2b8a`,n.shadowBlur=12,r(`M-.15 1.235 Q-.043 1.178 .147 1.247 C.19 1.272 -.163 1.265 -.15 1.235`,`#48291e`),i(-.03,1.232,.109,.017,`#210f0f`),i(-.007,1.322,.057,.012,`#987260bb`,.08),new V(t))}var ti=`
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
`,ni=`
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
`;function ri(){let e=[],t=[],n=[],r=[],i=new oe,a=new oe(0xffdcaf);function s(a,o,s,c){let l=e.length/3;for(let u=0;u<a;u++){let d=c(Xr*u/a);if(e.push(d.x,d.y,d.z),t.push(i.r,i.g,i.b,1),r.push(s),o)continue;let f=l+u,p=l+(u+1)%a;n.push(f-a,p-a,f,f,p-a,p)}}function c(e){let t=new D(e.map(([e,t,n])=>new H(t,e,n)),!1,`catmullrom`),n=new D(e.map(([,,,e,t=0])=>new H(t,0,e)),!1,`catmullrom`),r=(e.length-1)*7;for(let e=0;e<=r;e++){let{x:a,y:o,z:c}=t.getPoint(e/r),{x:l,z:u}=n.getPoint(e/r);s(128,!e,1,e=>{let t=a*Math.sin(e),n=Math.cos(e),r=new H(t,o,c+(u-c)*(.5+.5*n)+l*Math.max(n,0)**2);if(i.setHex(Zr).convertLinearToSRGB(),o>1&&n>0){let e=(e,n,r,i)=>Math.exp(-(((Math.abs(t)-e)/r)**2+((o-n)/i)**2)),n=e(.25,1.99,.15,.087),a=e(.199,2.065+Math.abs(t)*.26,.169,.053),s=e(.17,1.619,.048,.026);r.z+=.021*a-.022*n-.026*s-.014*e(0,1.36,.15,.04),r.z+=.138*Math.exp(-((t/.475)**4+((o-1.49)/.24)**2)),i.multiplyScalar(1-.35*n-.3*s)}return r})}}c([[-.008,.002,.02,.03],[-.003,.4,-.358,.42],[.082,.553,-.52,.585],[.32,.67,-.64,.72],[.65,.694,-.72,.82],[.82,.685,-.762,.868],[.909,.691,-.774,.89,.019],[.964,.699,-.776,.908,.034],[1.01,.71,-.777,.93,.109],[1.079,.727,-.775,.957,.182],[1.17,.745,-.758,.995,.231],[1.28,.759,-.738,1.042,.246],[1.44,.762,-.692,1.096,.205],[1.605,.749,-.64,1.123,.132],[1.79,.693,-.59,1.1,.024],[1.99,.648,-.49,1.028],[2.16,.601,-.424,.952],[2.32,.525,-.32,.847],[2.47,.375,-.16,.672],[2.565,.2,.006,.47],[2.6,.002,.235,.24]]);function l(t,n,r=!1,a=0,o=0){let c=new D(t.map(([e,t,n])=>new H(e,t,n)),!1,`catmullrom`),l=c.points.map(e=>e.clone()),u=new D(t.map(([,,,e])=>new H(0,e,0)),!1,`catmullrom`),d=new H,f=new H,p=new H,m=new H,h=t.length*4,_=r?30:20,v=e.length/3,y=[];function b(e){e||f.set(0,0,1),c.getPoint(e/h,m),c.getTangent(e/h,p),Math.abs(f.dot(p))>.9999&&f.set(0,1,0),d.crossVectors(f,p).normalize(),f.crossVectors(p,d).normalize()}for(let e=0;e<=h;e++){b(e);let t=Math.max(1e-4,u.getPoint(e/h).y);s(_,!e,a,e=>{let a=r?Math.exp(-40*Math.sin(e-o)**2)*.22:0;i.setHex(n).convertLinearToSRGB().multiplyScalar(1-a*2);let s=-Math.sin(e)*t,c=Math.cos(e)*t*(1-a);return y.push(s,c),m.clone().addScaledVector(d,s).addScaledVector(f,c)})}let x=new H;return(e,t,n=1)=>{c.points.forEach((n,r)=>n.lerpVectors(l[r],t[r],e));let r=0,i=v;for(let e=0;e<=h;e++){b(e);for(let e=0;e<_;e++)x.copy(m).addScaledVector(d,n*y[r++]).addScaledVector(f,n*y[r++]),g.setXYZ(i++,x.x,x.y,x.z)}}}for(let e of[-1,1])for(let t=0;t<=42;t++){let n=t/42,r=Math.sin(Math.PI*n)**.68;s(48,!t,-1,t=>{let o=Math.cos(t),s=-e*Math.sin(t)*r,c=Math.max(0,o)**3*r,l=Math.min(1,Math.max(0,(o*r-.564-.15*s)*9));return i.setHex(Qr).lerp(a,l).convertLinearToSRGB(),i.multiplyScalar(1-.31*c),new H(e*(.465+n*.46-.069*s*e),2.16+.211*n+.135*s+.061*r,.179-.07*n+.104*o*r-.119*c)})}let u=C(),d=[-1,1].map(e=>{let t=l([[.33*e,.187,.07,.01],[.337*e,.248,.29,.25],[.304*e,.399,.585,.269],[.221*e,.631,.83,.213],[.18*e,.724,.969,.02]],Zr,!1,2),n=l([[.147*e,.078,1.12,.02],[.15*e,.144,1.116,.125],[.166*e,.355,1.071,.14],[.196*e,.66,1.01,.182],[.202*e,.758,.998,.172],[.205*e,.837,.994,.103],[.205*e,.862,.993,.001]],Zr),r=l([[.148*e,.002,1.15,.01],[.148*e,.014,1.15,.12],[.148*e,.06,1.143,.128],[.15*e,.135,1.12,.119],[.152*e,.162,1.115,.025]],$r,!0),i=.708-.05*e,a=l([[.431*e,1.23,-.086,.04],[.558*e,1.138,.179,.223],[.6*e,.925,.524,.208],[.562*e,.755,.789,.181],[.455*e,.704,1.042,.165],[.3*e,i,1.154,.155],[.166*e,i,1.192,.132],[.114*e,i,1.206,.024]],Zr),o=1.236-.049*e,s=l([[.222*e,i,1.17,.035],[.154*e,i,o-.021,.127],[.09*e,i,o,.135],[.022*e,i,o+.017,.106],[-.016*e,i,o+.02,.002]],$r,!0,-2,e<0?.94:.18),c=new H(.315*e,.26,0),u=new H(.56*e,1.135,.11),d=(e,t,n)=>e.clone().lerp(t,n);return(i,o,l,f,p,m)=>{let h=Math.min(1,i*13);o.lerp(new H(.21*e,.71,.97),1-i),t(h,[c,d(c,o,.25),d(c,o,.59),d(c,o,.88),d(c,o,1.19)],1-.17*i),n(h,[d(l,f,.48),l,d(l,o,.38),d(l,o,.8),o,d(l,o,1.15),d(l,o,1.21)]),r(h,[f,d(f,l,.09),d(f,l,.42),l,d(f,l,1.16)]);let g=e=>d(p,m,e),_=d(p,d(u,m,.5),.17);a(i,[new H(.42*e,1.2,0),u,d(u,p,.64),_,g(.37),g(.77),m,g(1.1)]),s(i,[g(.89),m,g(1.17),g(1.31),g(1.38)])}}),p=l([[.521,.226,.037,.021],[.642,.12,.132,.029],[.682,.038,.255,.03],[.627,.025,.392,.024],[.578,.04,.588,.016]],Zr),m=l([[.618,.047,.462,.005],[.594,.056,.57,.056],[.549,.067,.661,.073],[.484,.071,.745,.007]],Qr),h=C(),g=h.getAttribute(`position`);g.setUsage(o);let _=h.getAttribute(`normal`);_.setUsage(o);let v=_.clone(),y=new A({uniforms:{face:{value:ei(`seated`)},gasp:{value:ei(`startled`)},scowl:{value:ei(`annoyed`)},flying:{value:0},surprise:{value:0},upright:{value:0}},vertexShader:ti,fragmentShader:ni}),b=new f,x=new L(h,y);x.frustumCulled=!1,b.add(new L(u,y),x);function S(e,t,n,r=0){y.uniforms.upright.value=e,y.uniforms.surprise.value=t,y.uniforms.flying.value=r,e===0?(g.copyArray(h.getAttribute(`rest`).array),_.copyArray(v.array),_.needsUpdate=!0):(p(e,[new H(.37,.26,-.36),new H(.42,.24,-.63),new H(.38,.2,-.81),new H(.27+n*.5,.15,-.98),new H(.16+n,.09,-1.15)]),m(e,[new H(.23+n*.7,.13,-1.05),new H(.16+n,.09,-1.15),new H(.11+n,.05,-1.22),new H(.04+n,0,-1.32)]),h.computeVertexNormals()),g.needsUpdate=!0}return{body:b,sides:d,pose:S};function C(){let i=new w;i.setAttribute(`position`,new I(e,3)),i.setAttribute(`rest`,new I(e,3)),i.setAttribute(`pigment`,new I(t,4)),i.setAttribute(`region`,new I(r,1)),i.setIndex(n),i.computeVertexNormals();let a=i.getAttribute(`normal`),o=i.getAttribute(`pigment`),s=new H,c=new H,l=[[0,1.78,.225,.65],[0,1.493,.844,.473],[0,.637,0,.65],[.562,.755,.789,.181],[.355,.702,1.14,.15],[.109,.708,1.23,.123],[.2,.695,1.01,.172],[.185,.492,1.049,.15],[.304,.399,.585,.25]];for(let t=0;t<o.count;t++){let n=e[t*3],r=e[t*3+1],i=e[t*3+2];if(s.fromBufferAttribute(a,t),Math.abs(n)>.4&&r>.74&&r<1.44&&i>-.21&&i<.86){c.set(n,-.1,.67*(i-.12)).normalize();let e=Math.min(1,(r-.74)/.29,(1.44-r)/.16,(i+.21)/.3,(.86-i)/.36,(Math.abs(n)-.4)/.12);s.lerp(c,e*e*(3-2*e)).normalize(),a.setXYZ(t,s.x,s.y,s.z)}let u=1;for(let[e,t,a,o]of l){let c=(n<0?-e:e)-n,l=t-r,d=a-i,f=Math.max(o*o,c*c+l*l+d*d),p=Math.max(0,s.x*c+s.y*l+s.z*d+.15*o);u*=1-.5*p*o*o/(f*Math.sqrt(f))}o.setW(t,u)}return e.length=n.length=t.length=r.length=0,i}}function ii(){let e=new L(new N(3.2,3.2),new A({transparent:!0,depthWrite:!1,uniforms:{upright:{value:0},strength:{value:1},brace:{value:0},feet:{value:[new H(-.148,0,1.15),new H(.148,0,1.15)]}},vertexShader:`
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
    `}));return e.rotation.x=-Math.PI/2,e.position.set(0,.016,.35),e}function ai(){let e=new f,t=ii(),n=ri();e.name=`Boà`,e.add(n.body,t);let r=-.255;return e.position.set(1.704*Math.sin(r),0,1.704*Math.cos(r)),e.rotation.y=r,{root:e,shadow:t,...n}}function oi(e){let t=new f,n=new u(new le(1,16,12),new R({shininess:55,specular:0xffe9b8}),e.length),r=new u(new ue(.2,.25,.24,8),new B({color:0xe6b253}),e.length),i=new ee;return e.forEach(({position:e,radius:t,color:a},o)=>{i.position.copy(e),i.scale.setScalar(t),i.updateMatrix(),n.setMatrixAt(o,i.matrix),n.setColorAt(o,new oe(a)),i.position.y+=t,i.updateMatrix(),r.setMatrixAt(o,i.matrix)}),t.add(n,r),t}function si(e){let t=new f,n=[],r=[];t.position.y=22.15;let i=[0xfffaba,0xffad24,0xffdf62,0xffc335,0xfff6a0],a=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2==0?1.25:.53;return new H(Math.sin(n)*r,Math.cos(n)*r,0)});for(let t of[-1,1]){for(let e=0;e<10;e++){let o=a[e],s=a[(e+1)%10];n.push(0,0,t*.36,o.x,o.y,0,s.x,s.y,0);let c=new oe(i[e*3%5]);r.push(1,.98,.77,c.r,c.g,c.b,c.r,c.g,c.b)}e.add(new H(0,0,t*.4),8.2,!0)}for(let t=0;t<a.length;t+=2)e.add(a[t],1.32);let o=new w;o.setAttribute(`position`,new I(n,3)),o.setAttribute(`color`,new I(r,3));let s=new L(o,new B({side:2,vertexColors:!0}));return t.add(s,e.create()),t}var ci=Math.PI*2,li=3.6,ui=2.38;function di(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(r.x-i.x,r.z-i.z),o=Math.min(.56,a*.125),s=Math.hypot(r.x,r.z),c=Math.hypot(i.x,i.z);for(let e=1;e<=18;e++){let n=e/18,l=4*n*(1-n),u=r.clone().lerp(i,n),d=(s+(c-s)*n+Math.min(.23,a*.078)*l)/Math.hypot(u.x,u.z);t.push(u.set(u.x*d,u.y-l*o,u.z*d))}}return t}var fi=class{wave=new f;route=[];positions=[];settings=[];random=G(5272);time={value:0};height={value:1};add(e,t,n=!1){this.positions.push(e.x,e.y,e.z),this.settings.push(t,this.random()*6.28,n?2:this.random()**4)}update(e,t){if(this.time.value=e,this.height.value=t,this.route.length){let t=Math.floor(e/li*100)%this.route.length;this.wave.position.copy(this.route[t])}}garland(e){let t=new f,n=di(e),r=[],i=[],a=[],o=[0];for(let e=1;e<n.length;e++)o.push(o[e-1]+n[e].distanceTo(n[e-1]));let s=o[o.length-1],c=Math.round(s/.32)*4,d=1,m=0,h=Math.atan2(n[0].x,n[0].z);for(let e=0;e<=c;e++){let t=e/c*s;for(;o[d]<t;)d++;let l=o[d]-o[d-1],u=n[d-1].clone().lerp(n[d],(t-o[d-1])/l),f=Math.atan2(u.x,u.z);m+=Math.atan2(Math.sin(f-h),Math.cos(f-h))/ci,h=f,i.push(u.x,u.y,u.z);let p=e%4==0;for(p&&r.push(u),a.push(m,+!!p);this.route.length<=100*ui*m;)this.route.push(u)}let g=new u(new de(.057),new R({color:9864299,specular:0xffedcd,shininess:24,flatShading:!1}),r.length);t.add(this.wave);let _=new ae;r.forEach((e,t)=>g.setMatrixAt(t,_.makeTranslation(e)));let v=new l(new w().setFromPoints(n),new p({color:0xb39968,transparent:!0,opacity:.52,depthWrite:!1})),y=new w;y.setAttribute(`position`,new I(i,3)),y.setAttribute(`settings`,new I(a,2));let b=new A({uniforms:{seconds:this.time,height:this.height},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
          float age = fract(seconds / ${li} - ${ui} * turns + .14) - .14;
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
      `});return t.add(v,g,new j(y,b)),t}create(){let e=new w;e.setAttribute(`position`,new I(this.positions,3)),e.setAttribute(`settings`,new I(this.settings,3));let t=new A({uniforms:{seconds:this.time,height:this.height},blending:2,depthWrite:!1,transparent:!0,vertexShader:`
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
      `});return new j(e,t)}};function pi(){let e=document.createElement(`canvas`);e.width=3072,e.height=512;let t=e.getContext(`2d`),n=G(1326),r=[`#06241f`,`#0e4437`,`#1d5e41`,`#288461`,`#166258`,`#448673`],i=[`#82aabf`,`#bdd8e6`,`#d1e8f2`,`#f1faff`];t.lineCap=`round`;function a(e,n,r,i,a,o){t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.stroke()}function o(e,o,s,c,l){let u=Math.hypot(s,c);a(e,o,s,c,7,`#193a2d`);let d=Math.atan2(c,s);for(let t=0;t<u;t++){let f=t/u,p=d+(n()-.5)*2.45,m=(13+n()*32)*(1-.42*f),h=n()<l*.44?i[0]:r[Math.floor(n()*r.length)];a(e+f*s,o+f*c,Math.cos(p)*m,Math.sin(p)*m,1.65+n()*2.7,h)}if(l!==0)for(let r=0;r<3;r++)for(let a=0;a<u*.5;a++){let a=n(),u=(3+n()*14)*l*(1.18-.68*a),d=e+s*a+(n()-.5)*27*l,f=o+c*a-r*3+(n()-.5)*11;t.fillStyle=i[r+ +(n()>.7)],t.beginPath(),t.arc(d,f,u,0,Math.PI*2),t.fill()}}for(let e=0;e<8;e++){let t=384*(e+.5),r=(n()-.5)*30,i=[0,.12,.52,.94][e%4];a(t,506,r,-430,9,`#304633`);for(let e=0;e<9;e++){let a=e/9;for(let e of[-1,1]){let s=(1-.69*a)*(86+n()*65),c=n()<i+.1?i*(.65+.57*n()):0;o(t+a*r,483-a*363+n()*14,e*s,-(76+n()*92)*(1-a*.42),c)}o(t+a*r,492-a*396,(n()-.5)*60,-63,i*.8)}}let s=new V(e);return s.colorSpace=ne,s.anisotropy=4,s}var mi=Math.PI*2,hi=new H(0,1,0);function gi(){return new A({vertexShader:`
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
    `})}function _i(e){let t=G(9487),n=new f,r=[],i=[],a=[];function o(e,t,n,o){let s=r.length/3;for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,d=o(u,mi*l/t);if(r.push(d.x,d.y,d.z),i.push(l/t,u*n),c===e||l===t)continue;let f=s+c*(t+1)+l,p=f+t+1;a.push(f,p,f+1,f+1,p,p+1)}}o(76,72,e,(t,n)=>{let r=t**1.8*e-.07,i=Math.exp(-1.55*r)*(.48+.135*Math.cos(n*8)),a=(.92-.86*t**1.8+i)*(1+.035*Math.cos(11*n+r*.7)+.023*Math.sin(19*n-r*.4));return new H(a*Math.cos(n),r,a*Math.sin(n))});let s=document.createElement(`canvas`);s.width=s.height=512;let c=s.getContext(`2d`);c.translate(256,256),c.scale(32,32);let l=c.createRadialGradient(0,0,.6,0,0,2.6);l.addColorStop(0,`#101526cd`),l.addColorStop(1,`#10152600`),c.fillStyle=l,c.fillRect(-3,-3,6,6),c.lineCap=`round`,c.filter=`blur(5px)`,c.strokeStyle=`#18233466`;function u(e,t){let n=new D(e),r=new H;o(34,18,n.getLength(),(e,i)=>{let a=n.getPoint(e);r.crossVectors(n.getTangent(e),hi).normalize();let o=t*(1-e)**1.08*(1+.075*Math.sin(5*i+e*9));return a.addScaledVector(r,Math.cos(i)*o),a.y+=Math.sin(i)*o*.88-.075*e,a});let i=n.getPoints(20);i.slice(1).forEach((e,n)=>{c.beginPath(),c.moveTo(i[n].x,i[n].z),c.lineTo(e.x,e.z),c.lineWidth=t*2.45*(1-n/20),c.stroke()})}for(let e=0;e<9;e++){let n=mi*(e+t()*.42)/9,r=4.32+t()*2.35,i=(t()-.5)*.66,a=e===2?-.2:e===3?.235:0,o=(e,t,r=0)=>{let i=n+r+a*Math.max(0,Math.min(1,3.5-e));return new H(Math.cos(i)*e,t,Math.sin(i)*e)},s=o(r*.49,.07+.16*t(),i);if(u([o(.31,1.42),o(.97,.68),o(1.79,.21,i*.38),s,o(r*.77,.045,i*.63),o(r,-.12,i+.11)],.7+.34*t()),e%3!=0){let t=i+(e%2?-.25:.25);u([s,o(r*.62,.09,t),o(r*.82,.034,t+.05),o(r*.91,-.1,t)],.31)}}let d=new w;d.setAttribute(`position`,new I(r,3)),d.setAttribute(`uv`,new I(i,2)),d.setIndex(a),d.computeVertexNormals();let p=new L(new N(16,16),new B({map:new V(s),transparent:!0,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.y=.012,n.add(new L(d,gi()),p),n}var vi=Math.PI*2,yi=3.05,bi=class{positions=[];colors=[];uvs=[];indices=[];random=G(221);add(e,t,n,r,i,a,o,s){let c=this.positions.length/3,l=Math.cos(t),u=Math.sin(t),d=o+(this.random()<.5?4:0),f=.78-l*.19+u*.06,p=.52+this.random()*.76;for(let t=0;t<4;t++){let o=t/3,m=e.y+o*r+i*n*o*(1-o);for(let r=0;r<3;r++){let i=(r-1)*n*.41,h=Math.abs(i);this.positions.push(e.x+l*o*n-u*i,m+a*i-h*.53,e.z+u*o*n+l*i);let g=s*(.19+o*1.05)*(r===1?1:.65)*f*p;if(this.colors.push(g*.79,g*.9,g*1.09),this.uvs.push((d+.012+r*.488)/8,.01+.98*o),t<3&&r<2){let e=c+t*3+r;this.indices.push(e,e+1,e+3,e+1,e+4,e+3)}}}}mesh(){let e=new w;return e.setAttribute(`position`,new I(this.positions,3)),e.setAttribute(`uv`,new I(this.uvs,2)),e.setAttribute(`color`,new I(this.colors,3)),e.setIndex(this.indices),new L(e,new B({map:pi(),alphaTest:.4,alphaToCoverage:!0,side:2,vertexColors:!0}))}};function xi(e,t){let n=[new H(-.18,21.1,0)];for(let r=1;r<=62;r++){let i=Math.sqrt(1+3*r/62)-1,a=vi*(7.5*i-.25),o=.83*i+.17*i*i,s=.22+7.23*o**.89,c=new H(s*Math.sin(a),21.1-19.23*o,s*Math.cos(a)),l=t.reduce((e,t)=>t.distanceToSquared(c)<e.distanceToSquared(c)?t:e);c.lerp(l,.12);let u=c.clone().sub(l);e.add(l,Math.atan2(u.z,u.x),Math.hypot(u.x,u.z)+.11,u.y+.09,-.28,.23,r%3,.94),n.push(c)}return n}function Si(){let e=new f,t=G(251225),n=G(771),r=new bi,i=new fi,a=[],o=[],s=[0xd80916,0xffbd43,0x9e0317,0xffdb92,0xf21620],c=new f;c.position.y=yi;let l=ai();e.add(_i(24.05),l.root,c);function u(e,c,l){let u=.58+.09*l,d=.14+l*(.13+.09*t()),f=(t()-.5)*.24,p=t()*2.65;function m(t){let n=e+f*(1-t);return new H(Math.cos(n)*l*t,c+d*(1-t)-.33*u*Math.sin(t*Math.PI),Math.sin(n)*l*t)}let h=Math.ceil(3+l*.74);for(let n=0;n<h;n++){let a=.09+.78*n/h,o=m(a),s=(.25+.75*a)*(.68+t()*.55);for(let n of[-1,1]){let c=e+n*(.54+t()*.75-.26*a),d=Math.min(u*(1.35+t()*.85),(1.17-a)*l+.28),f=Math.min(3,Math.floor(p+t()*1.35)),m=d*(t()*.42-.46);if(r.add(o,c,d,m,.23,t()-.5,f,s),t()<.24&&a>.23){let e=o.clone().add(new H(Math.cos(c)*d*.83,m*.8+.06,Math.sin(c)*d*.83));i.add(e,.82+t()*.78)}}n%2==0&&r.add(o,e,u*1.42,u*.25,-.45,t()*.6-.3,Math.floor(p),s)}let g=m(1);a.push(m(.86));let _=m(Math.max(.03,1-1.46*u/l));r.add(_,e,_.distanceTo(g)+.25,g.y-_.y+.23,-.48,t()*.42-.21,Math.ceil(p),.93);for(let t of[-1,1]){let i=m(.88+n()*.08),a=u*(.48+n()*.53);r.add(i,e+t*(.35+n()*.74),a,a*(n()-.6),-.44,t*.8,Math.floor(n()*3),1.07)}if(i.add(g.clone().setY(g.y+.18),1.26+t()*.84),t()<.54&&l>1.05){let e=(.14+t()*.13)*Math.min(1,l/2.5+.3),n=m(.87+.12*t());n.y-=e*1.15,o.push({position:n,radius:e,color:s[Math.floor(t()*s.length)]})}}for(let e=0;e<29;e++){let n=e/29,r=1.16+19.98*n,i=7.48*(1-n)**.89,a=Math.floor(6+i*2.35),o=e*2.4;for(let e=0;e<a;e++)u(o+vi*(e+t()*.42)/a,r+(t()-.5)*.57,i*(.84+t()*.2))}for(let e=0;e<12;e++)r.add(new H(0,20.05+.045*e,0),e*2.4,.59-.027*e,.66,-.28,.65,e%4,.94);let d=xi(r,a),p=new fi,m=si(p);return c.add(r.mesh(),oi(o),m,i.create(),i.garland(d)),{tree:e,lights:i,star:m,starLights:p,boa:l}}var Ci=new URL(`sky-_Ur06kDA.png`,import.meta.url).href,wi=document.querySelector(`#world`),Ti=document.querySelector(`#stage`),Ei=document.querySelector(`#hint`),Di=document.querySelector(`#focus`),Oi=document.querySelector(`#reset`),ki=document.querySelector(`#fullscreen`),Ai=document.querySelector(`.controls`),ji=matchMedia(`(prefers-reduced-motion: reduce)`);function Mi(e,t){e.title=t,e.setAttribute(`aria-label`,t)}function Ni(n){let i=new t({canvas:wi,context:n,antialias:!0});i.setClearColor(398127);let a=new M,o=!0,c=new y().load(Ci,()=>{a.background=c,l(),o=!0});c.colorSpace=ne;function l(){if(!c.image)return;let e=innerWidth/innerHeight/(c.image.width/c.image.height);c.repeat.set(Math.min(e,1),Math.min(1/e,1)),c.offset.set((1-c.repeat.x)/2,(1-c.repeat.y)/2)}let u=new re(32,1,.2,600),{tree:d,lights:f,star:p,starLights:m,boa:_}=Si(),b=un(_),x=new s(0xc3edff,2.85);x.position.set(-10,13,6);let S=new s(0xffca77,2.25);S.position.set(6,5,8),a.add(Pt(),d,x,S,new h(0xebf6ff,4482958,1.4)),p.visible=!1;let C=Jr(i,a);p.visible=!0;let w=Sr(),T=Xn({boa:_.body,whale:w.whale,star:p,wave:f.wave,tree:d}),E=Yr(),D=ar(),ee=jn(p);a.add(C.points,w.whale,w.bubbles,E.sparks,D.bursts);let O=new e(u,Ti);O.zoomToCursor=!0,O.screenSpacePanning=!0;let k=1.35*wt;O.cursor.set(0,3.6,0),O.maxTargetRadius=k,O.enableDamping=!ji.matches,O.dampingFactor=.085,O.minPolarAngle=.05,O.maxPolarAngle=Math.PI-.05,O.zoomSpeed=1.04,O.rotateSpeed=.65;let A=Math.PI/2-.14,j=new H,N=new v,P=0,F=0,I=!1,R=!1,z=new v,B=new H,V=new H,ie=new H(0,4.95,0),ae=new H(0,11.5+yi/2,0);function oe(e){u.position.setFromSpherical(e).add(O.target),O.update()}function se(){l(),o=!0;let e=P,t=innerWidth/innerHeight;i.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(32e5/(innerWidth*innerHeight)))),i.setSize(innerWidth,innerHeight,!1),u.aspect=t,u.updateProjectionMatrix(),P=Math.max(88,4*wt/t),F=Math.max(53,32/t),O.minDistance=2.5,O.maxDistance=2*P,e===0?(O.target.copy(ie),oe(new v(P,A,0))):(R=!1,N.setFromVector3(j.subVectors(u.position,O.target)),N.radius*=P/e,oe(N))}se(),window.addEventListener(`resize`,se);function ce(){R=!1;let e=u.position.clone(),t=O.target.clone();O.enableDamping=!1,O.update(),O.target.copy(t),u.position.copy(e),O.update(),O.enableDamping=!ji.matches}function le(e){if(!O.enabled)return;Ei.style.opacity=`0`,ce();let t=e?O.getAzimuthalAngle():0;V.copy(e?ae:ie),z.set(e?F:P,e?1.49:A,t),B.setFromSpherical(z),R=!0}O.addEventListener(`start`,()=>{R=!1,Ei.style.opacity=`0`});let ue=new te,de=[];a.traverse(e=>{e instanceof L&&e!==w.bubbles&&de.push(e)}),a.add(ee.group),Ti.addEventListener(`dblclick`,e=>{if(!O.enabled||e.button!==0)return;ce();let t=new g(2*e.clientX/wi.clientWidth-1,1-2*e.clientY/wi.clientHeight);ue.setFromCamera(t,u);let n=ue.intersectObjects(de,!1)[0];if(n)V.copy(n.point);else{let e=V.copy(O.target).project(u).z;V.set(t.x,t.y,e).unproject(u)}V.sub(O.cursor).clampLength(0,k).add(O.cursor),z.setFromVector3(j.subVectors(u.position,O.target)),n&&(z.radius=r.clamp(n.distance,O.minDistance,O.maxDistance)),B.setFromSpherical(z),R=!0}),Ti.addEventListener(`contextmenu`,e=>e.preventDefault()),Ti.addEventListener(`wheel`,e=>{O.enabled||e.preventDefault()},{passive:!1}),Di.addEventListener(`click`,()=>le(!I)),Oi.addEventListener(`click`,()=>le(!1)),document.fullscreenEnabled&&(ki.hidden=!1,ki.addEventListener(`click`,async()=>{if(O.enabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ki.hidden=!0}}),document.addEventListener(`fullscreenchange`,()=>{Mi(ki,document.fullscreenElement?`Thoát toàn màn hình`:`Toàn màn hình`)})),wi.addEventListener(`keydown`,e=>{if(O.enabled){if(e.key===`Home`)return le(!1);switch(N.setFromVector3(j.subVectors(u.position,O.target)),e.key){case`ArrowLeft`:N.theta-=.1;break;case`ArrowRight`:N.theta+=.1;break;case`ArrowUp`:N.phi-=.08;break;case`ArrowDown`:N.phi+=.08;break;case`+`:case`=`:N.radius*=.9;break;case`-`:N.radius/=.9;break;default:return}e.preventDefault(),R=!1,Ei.style.opacity=`0`,oe(N)}});let fe=0,pe=0,me=0,U=0,W;function he(e){O.enabled=!e,T.lock(e),Ai.hidden=e,Ei.hidden=e,wi.classList.toggle(`playing`,e);for(let t of[Di,Oi,ki])t.disabled=e}let ge=or(Ti,u,w,_,e=>{W||(ce(),W=e===`boa`?b:new Ur(w,p,O.getAzimuthalAngle(),pe),W===b&&(w.whale.visible=w.bubbles.visible=!1),he(!0),U=0,o=!0,ge(!0))});O.addEventListener(`change`,()=>{o=!0}),ji.addEventListener(`change`,()=>{O.enableDamping=!ji.matches,o=!0}),document.addEventListener(`visibilitychange`,()=>{fe=performance.now()}),i.setAnimationLoop(e=>{if(document.hidden)return;let t=r.clamp(e-fe,0,W&&U>0?200:80);if(!R&&!o&&(W?t<15:ji.matches||t<32)){!W&&ji.matches&&T.frame(void 0,0,u,0);return}if(fe=e,o=!1,R){N.setFromVector3(j.subVectors(u.position,O.target));let e=ji.matches?1:1-Math.exp(-t/175),n=z.theta-N.theta;N.theta+=Math.atan2(Math.sin(n),Math.cos(n))*e,N.phi=r.lerp(N.phi,z.phi,e),N.radius=r.lerp(N.radius,z.radius,e),O.target.lerp(V,e),j.setFromSpherical(N).distanceTo(B)<.03&&O.target.distanceTo(V)<.01&&(R=!1,N.copy(z),O.target.copy(V)),oe(N)}else O.enabled&&O.update();let n=O.getDistance()<(P+F)/2;I!==n&&(I=n,Mi(Di,I?`Thu nhỏ`:`Ngắm cây thông`),Di.setAttribute(`aria-pressed`,String(I)));let s=ji.matches?0:e*.001;f.update(s,wi.height),m.update(s,wi.height),C.update(ji.matches?0:t*.001,wi.height),W&&(U+=t*.001),W!==b&&(!ji.matches||W)&&(pe+=t*.001);let c=W instanceof Ur?W:void 0;c?(c.pose(U,pe,w,p),U>=c.end&&(me=c.phase,W=c=void 0)):W||w.update(pe,me),E.update(c,U,w,p,wi.height);let l=D.update(c,U,wi.height),d=W?W.frame(U,u,O.target):u;ee.update(c,U,wi.height,d),W===b&&d===u&&(w.whale.visible=w.bubbles.visible=!0,U>=b.end&&(W=void 0)),!W&&!O.enabled&&he(!1),i.render(a,d),W===b?T.frame(`boa`,U,d,b.footfalls):T.frame(c,U,d,l??0),ge(!!W)})}var Pi=wi.getContext(`webgl2`,{antialias:!0});Pi?Ni(Pi):(Ei.hidden=!0,Ai.hidden=!0,document.querySelector(`#error`).hidden=!1);