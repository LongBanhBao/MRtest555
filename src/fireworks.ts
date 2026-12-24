import {
  BufferGeometry, Curve, Float32BufferAttribute, Points, ShaderMaterial, Vector3,
} from 'three';
import type { Journey } from './journey';
import { randomSource } from './random';

const count = 34;
const layers = [
  { rays: 108, radius: 1 },
  { rays: 48, radius: .76 },
  { rays: 36, radius: .45 },
];
const segments = 3;
const stride = 1 + layers.reduce((sum, layer) => sum + layer.rays * segments, 0);
// Crown, intermediate sparks and a contrasting heart.
const palette = [
  [[1, .43, .035], [1, .78, .16], [.04, .65, 1]],
  [[.02, .67, 1], [.05, 1, .85], [1, .64, .11]],
  [[1, .32, .015], [1, .55, .04], [1, .9, .33]],
  [[.055, .38, 1], [.09, .87, 1], [1, .66, .09]],
  [[1, .66, .06], [1, .86, .34], [.02, .97, .56]],
  [[.04, .82, .94], [.36, .79, 1], [1, .85, .4]],
  [[1, .78, .28], [1, .43, .03], [.12, .55, 1]],
  [[.015, .96, .38], [.02, .82, .76], [1, .76, .15]],
];

// Use the show's viewing angle to space bursts. A shortened depth axis
// gives more room at the sides where successive bursts line up on screen.
class SpacingCurve extends Curve<Vector3> {
  constructor(private journey: Journey) { super(); }

  getPoint(t: number, point = new Vector3()) {
    const { spiral, viewer } = this.journey;
    const { x, y, z } = spiral.getPoint(t, point);
    const c = Math.cos(viewer), s = Math.sin(viewer);
    return point.set(x * c - z * s, y, .56 * (x * s + z * c));
  }
}

const vertexShader = `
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
    float stepSize = 1. / ${segments}.;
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
`;

const fragmentShader = `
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
    const size = 2.12 + .25 * random();
    let k = i * stride;
    for (const [layer, { rays, radius }] of layers.entries()) {
      const [r, g, b] = colors[layer];
      for (let j = 0; j < rays; j++) {
        const seed = random();
        const y = 2 * (j + .5) / rays - 1;
        const a = angle + layer + j * 2.39996 + .09 * random();
        const length = size * (.9 + .12 * random()) * radius;
        const radial = Math.sqrt(1 - y * y) * length;
        const white = seed > .88 ? .36 : 0;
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
    uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false, premultipliedAlpha: true,
  }));
  bursts.frustumCulled = false;
  bursts.visible = false;
  const starts = new Float32Array(count);
  const center = new Vector3();
  let current: Journey | undefined;

  function place(journey: Journey) {
    const { spiral } = journey;
    const path = new SpacingCurve(journey);
    // Leave the final approach clear as the camera closes in on the star.
    const spacing = (path.getLength() - 2.3) / count;
    for (let i = 0; i < count; i++) {
      const v = path.getUtoTmapping(0, (i + .5) * spacing);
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
    return end;
  }

  return { bursts, update };
}
