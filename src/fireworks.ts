import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial, Vector3,
} from 'three';
import type { Journey } from './journey';
import { randomSource } from './random';

const count = 50;
const outer = 80, inner = 32;
const segments = 3;
const stride = (outer + inner) * segments + 1;
// Contrasting outer crown and smaller, brighter heart.
const palette = [
  [[1, .57, .08], [.15, .68, 1]],
  [[.08, .81, 1], [1, .79, .24]],
  [[1, .78, .25], [.08, .98, .59]],
  [[.05, .96, .52], [.58, .88, 1]],
  [[1, .45, .04], [1, .93, .55]],
  [[.16, .55, 1], [1, .69, .12]],
];

const vertexShader = `
  attribute vec3 ray;
  attribute vec3 tint;
  attribute vec3 fuse;
  uniform float progress;
  uniform float height;
  varying vec3 light;
  varying vec2 streak;
  varying vec2 sprite;
  varying vec3 trail;

  vec3 offset(float t) {
    // Air resistance slows the expanding shell as sparks fall.
    return ray * (1. - exp(-6.5 * t)) - vec3(0., (1.12 + .58 * fuse.y) * t * t, 0.);
  }

  void main() {
    float age = max(0., progress - fuse.x);
    float seed = fuse.y;
    float flash = float(fuse.z < 0.);
    float part = max(fuse.z, 0.);
    float twinkle = .77 + .23 * sin(39. * age + seed * 53.);
    float fade = 1. - smoothstep(.39 + .2 * seed, .84 + .16 * seed, age);
    // Sample different times along each spark's arc. Shorten the tail
    // gradually so the crown breaks into individual falling embers.
    float start = age * mix(.045 + .045 * seed, 1., smoothstep(.36, .91, age));
    float stepSize = 1. / ${segments}.;
    vec3 tail = offset(mix(start, age, pow(part, 1.5)));
    vec3 head = offset(mix(start, age, pow(part + stepSize, 1.5)));
    vec4 view = modelViewMatrix * vec4(position + .5 * (head + tail), 1.);
    float pixels = height * projectionMatrix[1][1] / (-2. * view.z);
    streak = (mat3(modelViewMatrix) * (head - tail)).xy * pixels;
    float radius = mix(clamp(pixels * (.024 + .019 * seed), .85, 2.3), pixels * .38, flash);
    float gain = clamp(pixels / 23., .38, 1.);
    // Let the central flash lead until the rays spread apart behind the whale.
    gain *= .22 + .78 * smoothstep(.015, .15, age);
    light = tint * mix(fade * twinkle * gain, 1.8 * exp(-13. * age), flash);
    trail = vec3(part, stepSize, flash);
    gl_PointSize = max(abs(streak.x), abs(streak.y)) + 6. * radius;
    sprite = vec2(gl_PointSize, radius);
    gl_Position = projectionMatrix * view;
  }
`;

const fragmentShader = `
  varying vec3 light;
  varying vec2 streak;
  varying vec2 sprite;
  varying vec3 trail;
  void main() {
    vec2 p = (gl_PointCoord - .5) * vec2(1., -1.) * sprite.x + .5 * streak;
    float along = clamp(dot(p, streak) / max(.0001, dot(streak, streak)), 0., 1.);
    float d = length(p - along * streak) / sprite.y;
    float tip = length(p - streak) / sprite.y;
    float taper = trail.x + trail.y * along;
    float line = exp(-2.1 * d * d) * (.12 + .74 * taper) * min(1., length(streak));
    float gleam = mix(.16, 1.55, step(.99, trail.x + trail.y)) + trail.z;
    float spark = gleam * (exp(-1.8 * tip * tip) + .22 * exp(-1.6 * tip));
    float halo = exp(-1.7 * d) * (.09 * taper + .46 * trail.z);
    gl_FragColor = vec4(light * (spark + line + halo), 1.);
  }
`;

export function createFireworks() {
  const random = randomSource(241225);
  const geometry = new BufferGeometry();
  const positions = new Float32BufferAttribute(count * stride * 3, 3);
  const fuse = new Float32BufferAttribute(count * stride * 3, 3);
  const ray = new Float32BufferAttribute(count * stride * 3, 3);
  const tint = new Float32BufferAttribute(count * stride * 3, 3);
  geometry.setAttribute('position', positions);
  geometry.setAttribute('fuse', fuse);
  geometry.setAttribute('ray', ray);
  geometry.setAttribute('tint', tint);

  for (let i = 0; i < count; i++) {
    const colors = palette[i % palette.length];
    const angle = random() * Math.PI * 2;
    const size = 1.5 + .28 * random();
    let k = i * stride;
    for (const [layer, rays] of [outer, inner].entries()) {
      const [r, g, b] = colors[layer];
      for (let j = 0; j < rays; j++) {
        const seed = random();
        const y = 2 * (j + .5) / rays - 1;
        const a = angle + layer + j * 2.39996 + .09 * random();
        const length = size * (.88 + .14 * random()) * (layer === 0 ? 1 : .49);
        const radial = Math.sqrt(1 - y * y) * length;
        const white = seed > .88 ? .38 : 0;
        for (let part = 0; part < segments; part++, k++) {
          ray.setXYZ(k, radial * Math.cos(a), y * length, radial * Math.sin(a));
          tint.setXYZ(k, r + white, g + white, b + white);
          fuse.setXYZ(k, 0, seed, part / segments);
        }
      }
    }
    tint.setXYZ(k, 1, .9, .56);
    fuse.setZ(k, -1);
  }

  const uniforms = { progress: { value: 0 }, height: { value: 1 } };
  const bursts = new Points(geometry, new ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: AdditiveBlending,
  }));
  bursts.frustumCulled = false;
  bursts.visible = false;
  const starts = new Float32Array(count);
  const center = new Vector3();
  let current: Journey | undefined;

  function place({ spiral }: Journey) {
    const spacing = spiral.getLength() / count;
    for (let i = 0; i < count; i++) {
      const v = spiral.getUtoTmapping(0, (i + .5) * spacing);
      spiral.getPoint(v, center);
      starts[i] = v / spiral.halfTurn;
      for (let k = i * stride; k < (i + 1) * stride; k++) {
        positions.setXYZ(k, center.x, center.y, center.z);
        fuse.setX(k, starts[i]);
      }
    }
    positions.needsUpdate = fuse.needsUpdate = true;
  }

  function update(journey: Journey | undefined, t: number, height: number) {
    bursts.visible = false;
    if (!journey || t < journey.spiralStart || t >= journey.launch) return;
    if (journey !== current) {
      current = journey;
      place(journey);
    }
    // One unit of progress is half a turn. Continue the fade as the whale
    // stops to hold the star. Selecting by progress also handles skipped frames.
    const progress = journey.spiralProgress(t) / journey.spiral.halfTurn
      + Math.max(0, t - journey.touch) / (journey.launch - journey.touch);
    let first = 0;
    while (first < count && starts[first] <= progress - 1) first++;
    let end = first;
    while (end < count && starts[end] <= progress) end++;
    if (first === end) return;
    geometry.setDrawRange(first * stride, (end - first) * stride);
    uniforms.progress.value = progress;
    uniforms.height.value = height;
    bursts.visible = true;
  }

  return { bursts, update };
}
