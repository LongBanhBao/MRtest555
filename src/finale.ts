import {
  DoubleSide, Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedBufferGeometry,
  Mesh, ShaderMaterial, Vector3,
} from 'three';
import type { Journey } from './journey';
import { randomSource } from './random';

// Each wave burns for 40% of the fall and its offspring ignite 3/4 of
// the way through. The last embers reach zero brightness exactly at landing.
const split = .75;
const lifetime = 1 / (1 + 2 * split);
const segments = 5;
const drag = 5.8;

const vertexShader = `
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
        const float split = ${split};
        impulse = (location(velocity) - center + gravity * split * split)
          / (1. - exp(-${drag} * split));
      }
      return center + impulse * (1. - exp(-${drag} * t)) - gravity * t * t;
    #endif
  }

  void main() {
    float part = position.z / ${segments}.;
    float next = part + 1. / ${segments}.;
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
function batch(launch = false) {
  const geometry = new InstancedBufferGeometry();
  const corners: number[] = [], indices: number[] = [];
  for (let s = 0; s < segments; s++) {
    corners.push(0, -1, s, 1, -1, s, 1, 1, s, 0, 1, s);
    const i = s * 4;
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  geometry.setAttribute('position', new Float32BufferAttribute(corners, 3));
  geometry.setIndex(indices);
  const uniforms = { span: { value: 0 }, narrow: { value: 0 }, age: { value: 0 }, height: { value: 1 } };
  const mesh = new Mesh(geometry, new ShaderMaterial({
    uniforms, defines: launch ? { LAUNCH: 1 } : {}, vertexShader, fragmentShader,
    transparent: true, depthWrite: false, premultipliedAlpha: true, side: DoubleSide, forceSinglePass: true,
  }));
  mesh.frustumCulled = false;
  const origins: number[] = [], velocities: number[] = [], colors: number[] = [], seeds: number[] = [];
  function add(from: Vector3, v: Vector3, color: Tint, seed: number) {
    origins.push(from.x, from.y, from.z);
    velocities.push(v.x, v.y, v.z);
    colors.push(...color);
    seeds.push(seed);
  }
  function finish() {
    geometry.instanceCount = seeds.length;
    geometry.setAttribute('origin', new InstancedBufferAttribute(new Float32Array(origins), 3));
    geometry.setAttribute('velocity', new InstancedBufferAttribute(new Float32Array(velocities), 3));
    geometry.setAttribute('tint', new InstancedBufferAttribute(new Float32Array(colors), 3));
    geometry.setAttribute('seed', new InstancedBufferAttribute(new Float32Array(seeds), 1));
    origins.length = velocities.length = colors.length = seeds.length = 0;
  }
  return { mesh, uniforms, add, finish };
}

const gold = [1, .59, .08], ice = [.36, .9, 1], jade = [.025, 1, .53];
const amber = [1, .32, .025], blue = [.05, .43, 1], white = [1, .92, .64];
const colors = [gold, blue, amber, jade, ice, gold];

export function createFinale() {
  const random = randomSource(31225);
  const group = new Group();
  const launches = batch(true);
  const waves = [batch(), batch(), batch()];
  const all = [launches, ...waves];
  const zero = new Vector3();
  const v = new Vector3();

  // One side of the fan, mirrored around the falling star. Entries give
  // fractions of the visible half-width and heights relative to the apex.
  // Shell i lights the pair 2i, 2i+1 in the next row.
  const layout = [
    [[.265, 4], [.45, -13], [.73, 0]],
    [[.16, 1], [.366, -6], [.318, -18], [.544, -23], [.602, -3], [.8, -11]],
    [
      [.106, -4], [.24, -9], [.345, -16], [.447, -10],
      [.185, -24], [.331, -30], [.489, -34], [.63, -28],
      [.582, -16], [.705, -7], [.735, -23], [.85, -15],
    ],
  ];

  function shell(wave: number, index: number, center: Vector3, size: number, hue: number) {
    const { add } = waves[wave];
    const color = colors[hue];
    const accent = color === gold || color === amber ? ice : gold;
    const rays = [334, 206, 136][wave];
    const phase = random() * Math.PI * 2;
    add(center, zero, white, -1);
    for (let i = 0; i < rays; i++) {
      const y = 2 * (i + .5) / rays - 1;
      const angle = phase + 2.39996 * i + .12 * random();
      const r = Math.sqrt(1 - y * y);
      const inner = i % 4 === 0;
      const length = size * (.89 + .15 * random()) * (inner ? .51 : 1);
      v.set(r * Math.cos(angle), y, r * Math.sin(angle)).multiplyScalar(length);
      const tint = inner ? accent : i % 9 === 0 ? white : color;
      add(center, v, tint, random());
    }
    // Alternate spherical peonies with a tilted ring of bright comets.
    if (wave === 1 && index % 2 === 0) {
      for (let i = 0; i < 64; i++) {
        const angle = i * Math.PI / 32;
        v.set(Math.cos(angle), .42 * Math.sin(angle), .91 * Math.sin(angle));
        const tilt = Math.sign(center.x) * .48;
        const x = v.x * Math.cos(tilt) - v.y * Math.sin(tilt);
        v.y = v.x * Math.sin(tilt) + v.y * Math.cos(tilt);
        v.x = x;
        add(center, v.multiplyScalar(size * 1.29), i % 4 ? gold : white, .86);
      }
    }
    if (wave + 1 === waves.length) return;
    for (const child of [2 * index, 2 * index + 1]) {
      const [x, y] = layout[wave + 1][child];
      const target = new Vector3(Math.sign(center.x) * x, y, center.z + 4 * random() - 2);
      add(center, target, white, 2);
      const next = (hue + (child % 2 ? 1 : 3)) % colors.length;
      shell(wave + 1, child, target, size * .71, next);
    }
  }

  for (const side of [-1, 1]) {
    for (const [i, [x, y]] of layout[0].entries()) {
      const center = new Vector3(x * side, y, [-28, -25, -31][i]);
      launches.add(center, zero, white, -1);
      for (let j = 0; j < 60; j++) launches.add(center, zero, j % 3 ? gold : white, random());
      shell(0, i, center, [10.3, 9.4, 10.5][i], i + (side > 0 ? 3 : 0));
    }
  }

  for (const { mesh, finish } of all) {
    finish();
    group.add(mesh);
  }
  group.visible = false;

  function update(journey: Journey | undefined, t: number, height: number, aspect: number) {
    group.visible = !!journey && t >= journey.launch && t < journey.land;
    if (!journey || !group.visible) return;
    const { launch, apex, land, viewer, apexY } = journey;
    group.rotation.y = viewer;
    group.position.y = apexY;
    const narrow = Math.min(1, Math.max(0, (1.5 - aspect) * 1.25));
    const span = Math.min(62, (Math.max(76 * aspect, 79) + 26 * aspect) * .287) * (1 - .08 * narrow);
    const flight = (t - launch) / (apex - launch);
    const elapsed = (t - apex) / ((land - apex) * lifetime);
    for (const [i, { mesh, uniforms }] of all.entries()) {
      const age = i === 0 ? flight : elapsed - (i - 1) * split;
      mesh.visible = age >= 0 && age < (i === 0 ? 1.45 : 1);
      uniforms.age.value = age;
      uniforms.height.value = height;
      uniforms.span.value = span;
      uniforms.narrow.value = narrow;
    }
  }
  return { group, update };
}
