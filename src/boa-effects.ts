import {
  AdditiveBlending, BufferGeometry, DoubleSide, Float32BufferAttribute, Group,
  InstancedBufferAttribute, InstancedBufferGeometry, MathUtils, Mesh,
  Points, ShaderMaterial, Vector3, Vector4, type PerspectiveCamera,
} from 'three';
import { halfSpan, towPath } from './greeting';
import { randomSource } from './random';

const { lerp, smoothstep } = MathUtils;
const { sin, cos } = Math;
const tau = Math.PI*2;
const segments = 8;

// A curved strip per ember. The hot heads coast outward, leaving long
// gold trails which break up and rain down as the larger shells cool.
const vertexShader = `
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
    float start = position.z / ${segments}.;
    float end = start + 1./${segments}.;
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
`;
const fragmentShader = `
  uniform vec4 arch;
  varying vec3 light;
  varying vec4 line;
  varying vec3 flame;
  void main(){
    float along = clamp(line.x / max(line.z,.001),0.,1.);
    float u = line.w + along/${segments}.;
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
`;

function shellGeometry(kind: number) {
  const random = randomSource(9934 + kind);
  const geometry = new InstancedBufferGeometry();
  const quad: number[] = [], indices: number[] = [];
  for (let i = 0; i < segments; i++) {
    quad.push(0,-1,i, 1,-1,i, 1,1,i, 0,1,i);
    const k = i*4;
    indices.push(k,k+1,k+2,k,k+2,k+3);
  }
  geometry.setIndex(indices);
  geometry.setAttribute('position',new Float32BufferAttribute(quad,3));
  const v = [0,0,0], seeds = [-1,0,0];
  // Two nested peonies, a ring of stars or a cascading golden willow.
  const count = 336;
  for (let i = 0; i < count; i++) {
    const core = i >= 234;
    const z = 2 * random() - 1;
    const a = 2.39996*i + .11*random();
    let radius = Math.sqrt(1-z*z)*(.88+.15*random());
    if (kind === 1 && !core) radius = .99 + .063*Math.sin(9*a) + .03*random();
    if (kind === 2 && !core) radius = .98 - .5*random()**1.9;
    if (core) radius *= .51;
    v.push(radius*Math.cos(a), radius*Math.sin(a), z*.49);
    seeds.push(random(), random(), core ? 1 : random()**6);
  }
  geometry.instanceCount = count+1;
  geometry.setAttribute('velocity',new InstancedBufferAttribute(new Float32Array(v),3));
  geometry.setAttribute('fuse',new InstancedBufferAttribute(new Float32Array(seeds),3));
  return geometry;
}

const amber = [1,.54,.063], ruby = [1,.048,.014], jade = [.012,1,.56];
const blue = [.054,.39,1], ice = [.27,.89,1], pearl = [1,.93,.64];
const colors = [[amber,pearl],[ruby,amber],[jade,amber],[blue,ice],[ice,amber],[amber,ruby]];
// Time, horizontal offset, height on wide/tall screens, radius, palette, shell.
// Move the salvos above and below the words when there's less space at the sides.
const score = [
  [0,-.354,.294,.227,.192,0,2], [0,.352,.291,.224,.191,1,0],
  [.18,-.197,.46,.512,.132,3,1], [.26,.207,.44,.488,.145,2,1],
  [.61,.012,.096,.126,.128,0,0],
  [1.22,-.403,.53,.626,.124,2,0], [1.42,.389,.526,.61,.137,3,0],
  [1.77,-.235,.118,.181,.128,1,1], [1.93,.244,.124,.203,.138,4,1],
  [2.44,.355,.363,.524,.216,5,2], [2.64,-.347,.321,.51,.215,0,2],
  [3.14,-.115,.38,.258,.089,1,0], [3.28,.107,.36,.257,.101,2,0],
  [3.7,-.41,.19,.163,.147,4,1], [3.9,.378,.177,.175,.164,1,0],
  [4.28,-.25,.512,.622,.173,1,0], [4.46,.226,.486,.59,.17,3,1],
  [4.92,0,.071,.145,.16,0,2],
  [5.37,-.379,.393,.442,.189,2,1], [5.58,.39,.389,.46,.176,4,0],
  [5.91,-.208,.139,.209,.118,5,2], [6.06,.199,.137,.189,.121,0,2],
  [6.56,-.233,.457,.586,.164,4,0], [6.56,.237,.443,.576,.175,2,0],
  [6.84,.379,.244,.265,.219,1,0], [6.84,-.366,.246,.26,.216,1,0],
  [7.06,-.09,.091,.12,.131,0,2], [7.06,.095,.095,.123,.134,0,2],
  [7.32,-.345,.387,.5,.221,0,2], [7.32,.344,.391,.493,.221,0,2],
];

const shellLife = (kind: number) => kind === 2 ? 1.98 : 1.63;
export const fireworksDuration = Math.max(...score.map(([start,,,,,,kind]) => start + shellLife(kind)));

function fireworks() {
  const sky = new Group();
  const arch = new Vector4(), top = new Vector3(), edge = new Vector3();
  const shapes = [0,1,2].map(shellGeometry);
  const shells = score.map(([start,x,y,tall,radius,color,kind]) => {
    const [hue,core] = colors[color];
    const uniforms = {
      pixels: {value:1}, arch: {value:arch}, age: {value:0},
      hue: {value:new Vector3(...hue)}, core: {value:new Vector3(...core)},
    };
    const mesh = new Mesh(shapes[kind],new ShaderMaterial({
      vertexShader,fragmentShader,uniforms,side:DoubleSide,forceSinglePass:true,
      transparent:true,premultipliedAlpha:true,depthWrite:false,
    }));
    mesh.frustumCulled = false;
    mesh.renderOrder = -2;
    sky.add(mesh);
    return {mesh,uniforms,start,x,y,tall,radius,life:shellLife(kind)};
  });

  function update(age: number, root: Group, shot: PerspectiveCamera, pixels: number) {
    const aspect = shot.aspect;
    const wide = smoothstep(aspect,.52,1.43);
    // The camera faces the centred arch during the display. Project its
    // crown and outer end into the same pixel coordinates as the shader.
    shot.updateMatrixWorld();
    root.localToWorld(towPath(0,top)).project(shot);
    root.localToWorld(towPath(halfSpan,edge)).project(shot);
    arch.set(aspect,1+top.y,edge.x*aspect,top.y-edge.y).multiplyScalar(pixels/2);
    // Project each shell onto a plane well behind the island. Offsets and
    // sizes share a unit of one frame height, including in portrait mode.
    const distance = shot.position.length() + 48;
    sky.position.set(0,0,-distance).applyQuaternion(shot.quaternion).add(shot.position);
    root.worldToLocal(sky.position);
    sky.quaternion.copy(root.quaternion).invert().multiply(shot.quaternion);
    sky.scale.setScalar(2*distance*Math.tan(shot.fov*Math.PI/360));
    for (const {mesh,uniforms,start,x,y,tall,radius,life} of shells) {
      const t = (age-start)/life;
      mesh.visible = t >= 0 && t < 1;
      if (!mesh.visible) continue;
      mesh.position.set(x*Math.min(2.25,aspect)*lerp(.78,1,wide), .5-lerp(tall,y,wide),0);
      mesh.scale.setScalar(radius*Math.min(1,aspect*1.06));
      uniforms.pixels.value = pixels;
      uniforms.age.value = t;
    }
  }
  return { sky, update };
}

// Loose powder kicked up by the landing and a smaller shower where the
// shears meet the rope. Both effects expand from a fixed point in space.
function spray(snow: boolean) {
  const random = randomSource(snow ? 116 : 55);
  const geo = new BufferGeometry();
  const v: number[] = [], seeds: number[] = [];
  for (let i = 0; i < (snow ? 380 : 105); i++) {
    const a = tau*random();
    const speed = .36+.64*random();
    if (snow) v.push(6.1*speed*cos(a), .44+random()**2*1.74, 5*speed*sin(a));
    else v.push(speed*cos(a),speed*sin(a)+.29,random()-.34);
    seeds.push(random());
  }
  geo.setAttribute('position',new Float32BufferAttribute(v,3));
  geo.setAttribute('seed',new Float32BufferAttribute(seeds,1));
  const uniforms = {age:{value:0},pixels:{value:1}};
  const points = new Points(geo,new ShaderMaterial({
    uniforms,defines:snow ? { SNOW:1 } : {}, transparent:true,depthWrite:false,
    blending:AdditiveBlending,
    vertexShader:`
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
    `,
    fragmentShader:`
      varying vec4 glow;
      void main(){
        float r = length(gl_PointCoord-.5);
        gl_FragColor = vec4(glow.rgb,glow.a*(exp(-62.*r*r)+.25*exp(-16.*r*r)));
      }
    `,
  }));
  points.frustumCulled = false;
  function update(time: number, pixels: number) {
    points.visible = time >= 0 && time < 1;
    uniforms.age.value = time;
    uniforms.pixels.value = pixels;
  }
  return {points,update};
}

export function createBoaEffects(root: Group, landing: Vector3) {
  const { sky, update } = fireworks();
  const spark = spray(false), powder = spray(true);
  powder.points.position.copy(landing);
  const group = new Group();
  group.add(sky, spark.points, powder.points);
  function frame(cut: number, impact: number, shot: PerspectiveCamera, pixels: number) {
    if (cut < 0 || impact >= fireworksDuration) {
      group.removeFromParent();
      return;
    }
    if (!group.parent) root.add(group);
    spark.update(cut/.68,pixels);
    powder.update(impact/1.04,pixels);
    sky.visible = impact >= 0;
    if (sky.visible) update(impact,root,shot,pixels);
  }
  return {frame, origin:spark.points.position};
}
