import {
  DoubleSide, Float32BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry,
  Mesh, ShaderMaterial,
} from 'three';
import type { Portrait } from './portraits';
import { randomSource } from './random';

const segments = 5;
// The next wave starts while the current sparks are still falling.
export const split = .86;
const vertexShader = `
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
    float part = position.z / ${segments}.;
    float next = part + 1. / ${segments}.;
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
        head = clamp((age-.65)/(${split}-.65), 0., 1.);
        tail = max(0.,head-.34);
        width = .00165;
        gain = smoothstep(.65,.75,age)*(1.-smoothstep(${split},${split}+.03,age));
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
`;

const fragmentShader = `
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
`;

// A small strip per spark avoids shading a screen-sized square for a
// long diagonal trail. All rays in a wave share one draw call.
type Tint = number[];
function batch(wave: Portrait[], nextWave: Portrait[], launch = false) {
  const geometry = new InstancedBufferGeometry();
  const corners: number[] = [], indices: number[] = [];
  for (let s = 0; s < segments; s++) {
    corners.push(0, -1, s, 1, -1, s, 1, 1, s, 0, 1, s);
    const i = s * 4;
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  geometry.setAttribute('position', new Float32BufferAttribute(corners, 3));
  geometry.setIndex(indices);
  const anchors = (group: Portrait[]) => Array.from({ length: 11 }, (_,i) => (group[i] ?? wave[0]).anchor);
  const uniforms = {
    slots: { value: anchors(wave) }, nextSlots: { value: anchors(nextWave) },
    age: { value: 0 }, height: { value: 1 },
  };
  const mesh = new Mesh(geometry, new ShaderMaterial({
    uniforms, defines: launch ? { LAUNCH: 1 } : {}, vertexShader, fragmentShader,
    transparent: true, depthWrite: false, premultipliedAlpha: true, side: DoubleSide, forceSinglePass: true,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = -2;
  const shells: number[] = [], velocities: number[] = [], colors: number[] = [];
  function add(index: number, color: Tint, seed: number, x = 0, y = 0, z = 0) {
    shells.push(index,seed);
    velocities.push(x,y,z);
    colors.push(...color);
  }
  function finish() {
    geometry.instanceCount = shells.length/2;
    geometry.setAttribute('shell', new InstancedBufferAttribute(new Float32Array(shells), 2));
    geometry.setAttribute('velocity', new InstancedBufferAttribute(new Float32Array(velocities), 3));
    geometry.setAttribute('tint', new InstancedBufferAttribute(new Float32Array(colors), 3));
    shells.length = velocities.length = colors.length = 0;
  }
  function update(age: number, height: number) {
    // Skip the entire strip pass during the portrait hold.
    const linking = nextWave.length > 0 && age > .65 && age < split + .03;
    mesh.visible = age >= 0 && (launch ? age < 1.33 : age < .35 || linking);
    uniforms.age.value = age;
    uniforms.height.value = height;
  }
  return { mesh, add, finish, update };
}

const gold = [1,.62,.13], white = [1,.92,.68], ice = [.29,.88,1];

export function comets(wave: Portrait[], next: Portrait[], launch = false) {
  const random = randomSource(wave.length * 123);
  const { mesh, add, finish, update } = batch(wave, next, launch);
  wave.forEach(({ accent }, i) => {
    add(i, white, -1);
    if (launch) {
      for (let k = 0; k < 80; k++) add(i, k%3 ? gold : white, random());
      return;
    }
    const tint = accent.toArray();
    const secondary = accent.z > .7 ? gold : ice;
    const rays = wave.length === 5 ? 204 : 152;
    for (let j = 0; j < rays; j++) {
      const y = 2 * (j+.5)/rays - 1;
      const a = i + j*2.39996 + .12*random();
      const r = Math.sqrt(1-y*y);
      const length = (j%4 ? .61 : .34) * (.85 + .22*random());
      add(i, j%4 ? (j%7 ? tint : white) : secondary, random(),
        r*Math.cos(a)*length, y*length, r*Math.sin(a)*length);
    }
    // A necklace of bright pinpoints around the outward-moving petals.
    const twist = random()*6;
    for (let j = 0; j < 81; j++) {
      const a = j*2*Math.PI/81;
      const radius = .54+.072*Math.cos(a*9 + twist);
      add(i, j%3 ? secondary : white, .84+.14*random(), Math.cos(a)*radius, Math.sin(a)*radius);
    }
  });
  // Rebuild the links only on a layout change, using the nearest parent.
  next.forEach((_,child) => add(0,white,2,child));
  finish();
  function link() {
    const shell = mesh.geometry.getAttribute('shell');
    next.forEach(({anchor},child) => {
      let best = Infinity, parent = 0;
      wave.forEach(({anchor:p},i) => {
        const d = (p.x-anchor.x)**2 + (p.y-anchor.y)**2;
        if (d < best) { parent = i; best = d; }
      });
      shell.setX(mesh.geometry.instanceCount - next.length + child, parent);
    });
    shell.needsUpdate = true;
  }
  return { mesh, link, update };
}
