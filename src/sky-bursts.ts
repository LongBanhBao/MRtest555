import {
  DataTexture, DoubleSide, LinearFilter, RedFormat, Float32BufferAttribute, Group, InstancedBufferAttribute,
  InstancedBufferGeometry, Mesh, PlaneGeometry, Points, ShaderMaterial, Vector2, Vector3, Vector4,
} from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { randomSource } from './random';

export type Bloom = 'chrysanthemum' | 'star' | 'willow' | 'peony' | 'fan' | 'comet';
const tau = Math.PI*2;
const segments = 9;

// Shared star paths. The hot filament and its loose, cooling grains sample
// the same trajectory at different times. Velocity includes depth.
function makePattern(kind: Bloom) {
  const random = randomSource(122425);
  const rays: number[] = [], motion: number[] = [], finish: number[] = [];
  const jitter = () => random()-.5;
  function ray(a: number, radius: number, z: number, delay: number, gravity: number,
               drag: number, tint: number, thickness: number, tail: number, tip = -1) {
    rays.push(Math.cos(a)*radius, Math.sin(a)*radius, z);
    motion.push(delay,gravity,drag,tail);
    finish.push(tint,thickness,random(),tip);
  }
  // Spread the stars over a sphere, leaving a little variation between petals.
  function sphere(count: number, radius: number, tint: number, delay: number, tail: number) {
    for (let i=0; i<count; i++) {
      const z = 2*(i+.5)/count-1, a = i*2.39996+.1*jitter();
      const r = radius*Math.sqrt(1-z*z)*(.96+.12*jitter());
      ray(a,r,z*radius*.53,delay+.025*random(),.48+.27*random(),4.27+random(),
        tint, .77+.48*random(),tail);
    }
  }

  if (kind === 'chrysanthemum') {
    sphere(203,1,0,0,.65);
    sphere(98,.73,2,.028,.84);
    sphere(61,.46,1,.082,.44);
    // Fine pearls ignite on the rim after the petals open.
    for (let i=0; i<157; i++) {
      ray(tau*i/157,1.04+.035*jitter(),.08*jitter(),.14,.41,6,0,1.18,.04);
    }
  } else if (kind === 'star') {
    // Concentric rings around a five-pointed constellation. The stars
    // coast to the outline and shed their tails while still in formation.
    for (let i=0; i<148; i++) {
      const a = tau*(i+.12*jitter())/148;
      ray(a,1+.037*jitter(),.03*jitter(),0,.32,4.8,0,1.18,.47);
      if (i%2 === 0) ray(a,.856,0,.023,.32,5.6,1,1.02,.05);
      if (i%4 === 0) ray(a,1.11+.11*jitter(),.15*jitter(),.043,.32,5.2,1,.95,.42);
    }
    for (let i=0; i<10; i++) {
      const angle = Math.PI/2 + tau*i/10;
      const near = i%2 ? .31 : .747, far = i%2 ? .747 : .31;
      for (let j=0; j<16; j++) {
        const u = j/16;
        const x = near*(1-u)*Math.cos(angle)+far*u*Math.cos(angle+tau/10);
        const y = near*(1-u)*Math.sin(angle)+far*u*Math.sin(angle+tau/10);
        ray(Math.atan2(y,x),Math.hypot(x,y),0,.055,.32,6.3,2,1.51,.045);
      }
      // Each point of the star opens into a final cluster as it falls.
      if (i%2===0) {
        for (let j=0; j<29; j++) {
          ray(j*2.3999,.156+.11*jitter(),.035*jitter(),.65+.016*i,
            .079,4.65,j%4 ? 2 : 1,.73,.77,angle);
        }
      }
    }
  } else if (kind === 'willow') {
    // Gold brocade streamers gather into branches, then separate under gravity.
    for (let i=0; i<46; i++) {
      const a = tau*(i+.37*jitter())/46;
      const radius = .89+.19*random();
      const depth = .45*jitter();
      for (let j=0; j<6; j++) {
        ray(a+.061*jitter(),radius+.15*jitter(),depth+.13*jitter(),.027*random(),
          .77+.34*random(),3.94+.42*random(),j ? 0 : 2,j ? .83 : 1.5,1);
      }
    }
    sphere(107,.77,0,.04,.98);
    sphere(110,.53,1,.088,.54);
  } else if (kind === 'peony') {
    sphere(124,1,0,0,.53);
    sphere(50,.52,1,.087,.66);
  } else if (kind === 'fan') {
    for (let i=-6; i<=6; i++) {
      const a = i*.166;
      for (let j=0; j<3; j++) {
        ray(Math.PI/2+a+.02*jitter(),1.64+.14*jitter(),jitter()*.11,
          .094*Math.abs(a),.81,2.16,j===0 ? 1 : 0,j ? .82 : 1.48,.93);
      }
    }
  } else {
    ray(0,0,0,0,0,0,0,1.36,.67);
  }

  const filaments = new InstancedBufferGeometry(), grains = new InstancedBufferGeometry();
  const quad: number[] = [], indices: number[] = [];
  for (let i=0; i<segments; i++) {
    quad.push(0,-1,i, 1,-1,i, 1,1,i, 0,1,i);
    const k = i*4;
    indices.push(k,k+1,k+2,k,k+2,k+3);
  }
  filaments.setIndex(indices);
  filaments.setAttribute('position',new Float32BufferAttribute(quad,3));
  const count = { comet:88, fan:22, chrysanthemum:8, willow:18, star:4, peony:5 }[kind];
  // A negative emission time reserves the first point for the live halo.
  const drops: number[] = [-1,0,0];
  for (let i=0; i<count; i++) drops.push((i+random())/count, random(), random());
  grains.setAttribute('position',new Float32BufferAttribute(drops,3));
  for (const [name,data,size] of [
    ['ray',rays,3],['motion',motion,4],['finish',finish,4],
  ] as const) {
    const attr = new InstancedBufferAttribute(new Float32Array(data),size);
    filaments.setAttribute(name,attr);
    grains.setAttribute(name,attr);
  }
  filaments.instanceCount = grains.instanceCount = rays.length/3;
  return { filaments, grains };
}

const paths = `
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
`;

// The title is projected from its actual 3D curve, including in portrait
// mode. Gently dim the sky behind the writing without a hard cut-out.
const background = `
  uniform vec4 arch;
  void emitLight(vec3 c) {
    float x = abs(gl_FragCoord.x-arch.x)/arch.z;
    float y = (arch.y-gl_FragCoord.y)/arch.w;
    c *= 1.-.97*(1.-smoothstep(.93,1.13,x))*(1.-smoothstep(.5,1.08,abs(y-x*x)));
    gl_FragColor = vec4(c,min(.88,.6*max(c.r,max(c.g,c.b))));
  }
`;

const filamentVertex = paths + `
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
    float s = position.z/${segments}.;
    float e = s+1./${segments}.;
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
`;

const filamentFragment = background + `
  varying vec3 color;
  varying vec4 strip;
  varying vec4 light;
  void main(){
    float along = clamp(strip.x/max(strip.z,.001),0.,1.);
    float u = strip.w+along/${segments}.;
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
`;

// Each particle leaves its parent at a distinct moment and continues to fall
// and twinkle independently. This also gives the launch trails a smoky tail.
const grainVertex = paths + `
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
`;
const grainFragment = background + `
  varying vec3 glow;
  void main(){
    float r = length(gl_PointCoord-.5);
    emitLight(glow*(1.5*exp(-56.*r*r)+.19*exp(-13.*r*r)));
  }
`;

// Light scattered through a small moving cloud makes the opening flash and
// the afterglow share the colour of the shell. One noise map for all bursts.
function smokeTexture() {
  const size = 128, noise = new ImprovedNoise();
  const data = new Uint8Array(size*size);
  for (let i=0; i<data.length; i++) {
    const x = i%size / size, y = Math.floor(i/size) / size;
    let v = .55;
    for (let f=4; f<=64; f*=2) v += noise.noise(f*x,f*y,12.1) * .94/Math.sqrt(f);
    data[i] = Math.min(255,Math.max(0,255*v));
  }
  const texture = new DataTexture(data,size,size,RedFormat);
  texture.magFilter = texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const hazeVertex = `
  uniform float age;
  varying vec2 local;
  void main(){
    local = position.xy;
    float r = .56+.52*smoothstep(.0,.4,age);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position*r+vec3(.05*age,.09*age,0.),1.);
  }
`;
const hazeFragment = background + `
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
`;

export function createBursts(arch: Vector4) {
  const patterns = new Map<Bloom, ReturnType<typeof makePattern>>();
  const plane = new PlaneGeometry(2.8,2.8);
  const smoke = smokeTexture();
  const random = randomSource(2412);
  return (kind: Bloom, hue: Vector3, core: Vector3) => {
    let pattern = patterns.get(kind);
    if (!pattern) {
      pattern = makePattern(kind);
      patterns.set(kind,pattern);
    }
    const rotation = kind==='star' || kind==='fan' ? 0 : random()*tau;
    const uniforms = {
      arch:{value:arch}, pixels:{value:1}, age:{value:0}, phase:{value:random()},
      hue:{value:hue}, core:{value:core}, ascent:{value:new Vector3()}, smoke:{value:smoke},
      spin:{value:new Vector2(Math.cos(rotation), Math.sin(rotation))},
    };
    const options = { uniforms, transparent:true, depthWrite:false, premultipliedAlpha:true };
    const body = new Group();
    function add(mesh: Mesh | Points, order: number) {
      mesh.renderOrder = order;
      mesh.frustumCulled = false;
      body.add(mesh);
    }
    if (kind !== 'comet') {
      add(new Mesh(plane, new ShaderMaterial({
        ...options, vertexShader:hazeVertex, fragmentShader:hazeFragment,
      })), -5);
    }
    add(new Mesh(pattern.filaments,new ShaderMaterial({
      ...options, side:DoubleSide, forceSinglePass:true,
      vertexShader:filamentVertex, fragmentShader:filamentFragment,
    })), -4);
    add(new Points(pattern.grains,new ShaderMaterial({
      ...options, vertexShader:grainVertex, fragmentShader:grainFragment,
    })), -3);
    return {body,uniforms};
  };
}
