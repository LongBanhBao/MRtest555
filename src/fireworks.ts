import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial, Vector3,
} from 'three';
import type { Journey } from './journey';
import { randomSource } from './random';

const count = 50;
const rays = 34;
const stride = rays + 1; // plus a short central flash
const palette = [
  [1, .63, .09], [.08, .84, 1], [1, .86, .34],
  [.08, 1, .59], [1, .49, .055], [.26, .63, 1],
];

const vertexShader = `
  attribute vec3 ray;
  attribute vec3 tint;
  attribute vec2 fuse;
  uniform float progress;
  uniform float height;
  varying vec3 light;
  varying vec2 streak;
  varying vec2 sprite;
  varying float flash;

  vec3 offset(float t) {
    // Air resistance slows the expanding shell as sparks fall.
    return ray * (1. - exp(-6.5 * t)) - vec3(0., .92 * t * t, 0.);
  }

  void main() {
    float age = max(0., progress - fuse.x);
    float seed = fuse.y;
    flash = float(seed < 0.);
    float twinkle = .87 + .13 * sin(32. * age + seed * 53.);
    float fade = 1. - smoothstep(.46 + .23 * seed, .93 + .07 * seed, age);
    float glow = mix(twinkle * fade, 2.2 * exp(-18. * age), flash);
    light = tint * glow;
    vec3 head = offset(age);
    vec3 tail = offset(age * mix(.07, 1., smoothstep(.42, .94, age)));
    vec4 view = modelViewMatrix * vec4(position + .5 * (head + tail), 1.);
    float pixels = height * projectionMatrix[1][1] / (-2. * view.z);
    streak = (mat3(modelViewMatrix) * (head - tail)).xy * pixels;
    float radius = mix(clamp(pixels * (.039 + .035 * seed), 1.1, 3.), pixels * .32, flash);
    gl_PointSize = max(abs(streak.x), abs(streak.y)) + 6. * radius;
    sprite = vec2(gl_PointSize, radius);
    gl_Position = projectionMatrix * view;
  }
`;

const fragmentShader = `
  varying vec3 light;
  varying vec2 streak;
  varying vec2 sprite;
  varying float flash;
  void main() {
    vec2 p = (gl_PointCoord - .5) * vec2(1., -1.) * sprite.x + .5 * streak;
    float along = clamp(dot(p, streak) / max(.0001, dot(streak, streak)), 0., 1.);
    float d = length(p - along * streak) / sprite.y;
    float tip = length(p - streak) / sprite.y;
    float line = exp(-2.8 * d * d) * along * 1.14;
    float spark = 1.7 * exp(-2.8 * tip * tip) + .42 * exp(-1.5 * tip);
    float halo = exp(-1.8 * d) * (.16 + .35 * flash);
    gl_FragColor = vec4(light * (spark + line + halo), 1.);
  }
`;

export function createFireworks() {
  const random = randomSource(241225);
  const geometry = new BufferGeometry();
  const positions = new Float32BufferAttribute(count * stride * 3, 3);
  const fuse = new Float32BufferAttribute(count * stride * 2, 2);
  const ray = new Float32BufferAttribute(count * stride * 3, 3);
  const tint = new Float32BufferAttribute(count * stride * 3, 3);
  geometry.setAttribute('position', positions);
  geometry.setAttribute('fuse', fuse);
  geometry.setAttribute('ray', ray);
  geometry.setAttribute('tint', tint);

  for (let i = 0; i < count; i++) {
    const [r, g, b] = palette[i % palette.length];
    const angle = random() * Math.PI * 2;
    const size = 1.5 + .28 * random();
    // Fibonacci directions spread the outer sparks evenly in 3D. Shorter
    // white-hot flecks break up the centre of each coloured burst.
    for (let j = 0; j <= rays; j++) {
      const k = i * stride + j;
      const y = 2 * (j + .5) / rays - 1;
      const a = angle + j * 2.39996 + .16 * random();
      const length = j === rays ? 0 : size * (.8 + .2 * random()) * (j % 4 ? 1 : .56);
      const radial = Math.sqrt(Math.max(0, 1 - y * y)) * length;
      ray.setXYZ(k, radial * Math.cos(a), y * length, radial * Math.sin(a));
      const white = j % 4 && j !== rays ? 0 : .62;
      tint.setXYZ(k, r + white, g + white, b + white);
      fuse.setY(k, j === rays ? -1 : random());
    }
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
