import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial, Vector3,
  type Group,
} from 'three';
import type { Journey } from './journey';
import type { createWhale } from './whale';
import { randomSource } from './random';

// One reusable batch for the wake, falling starlight and contact sparkles.
export function createStardust() {
  const count = 480;
  const positions = new Float32BufferAttribute(count * 3, 3);
  const velocity = new Float32BufferAttribute(count * 3, 3);
  const life = new Float32BufferAttribute(count * 3, 3);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', positions);
  geometry.setAttribute('velocity', velocity);
  geometry.setAttribute('life', life);
  const uniforms = { seconds: { value: 0 }, height: { value: 1 } };
  const sparks = new Points(geometry, new ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `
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
    `,
    fragmentShader: `
      varying vec3 tint;
      void main() {
        vec2 p = abs(gl_PointCoord - .5);
        float r = length(p);
        float dust = exp(-13. * r) + .18 * exp(-7. * r);
        float star = exp(-min(p.x, p.y) * 62. - 7. * r);
        gl_FragColor = vec4(tint * (1.7 * dust + star) * (1. - smoothstep(.38, .5, r)), 1.);
      }
    `,
  }));
  sparks.frustumCulled = false;
  sparks.visible = false;
  const random = randomSource(2212);
  const tail = new Vector3(), tip = new Vector3(), lastTail = new Vector3(), lastTip = new Vector3();
  const point = new Vector3();
  let next = 0, previous = -1;

  function emit(t: number, from: Vector3, to: Vector3, amount: number, spread: number, gold: boolean) {
    for (let i = 0; i < amount; i++) {
      point.lerpVectors(from, to, random());
      positions.setXYZ(next, point.x, point.y, point.z);
      const a = random() * Math.PI * 2, y = random() * 2 - 1;
      const speed = spread * (.2 + .8 * random());
      const r = Math.sqrt(1 - y * y) * speed;
      velocity.setXYZ(next, r * Math.cos(a), speed * y, r * Math.sin(a));
      life.setXYZ(next, t, .38 + 1.34 * random() ** 3, gold ? 1 : random() * .32);
      next = (next + 1) % count;
    }
  }

  function update(journey: Journey | undefined, t: number, swimmer: ReturnType<typeof createWhale>, star: Group, height: number) {
    sparks.visible = !!journey;
    if (!journey) {
      previous = -1;
      return;
    }
    star.getWorldPosition(tip);
    const { whale, spine } = swimmer;
    tail.set(-3.4, 0, 0).applyMatrix4(spine[spine.length - 1]).applyQuaternion(whale.quaternion).add(whale.position);
    if (previous < 0) {
      life.array.fill(-10);
      lastTail.copy(tail);
      lastTip.copy(tip);
      previous = 0;
    }
    const { touch, launch, land, end } = journey;
    const rate = t >= journey.spiralStart && t < touch ? 22 : 88;
    const n = Math.floor(t * rate) - Math.floor(previous * rate);
    if (t < end - 1.3) emit(t, lastTail, tail, n, .48, t > touch && t < journey.lap);
    if (t > launch && t < land) emit(t, lastTip, tip, n, .85, true);
    for (const at of [touch, land]) {
      if (previous < at && t >= at) emit(t, tip, tip, 92, at === touch ? 4.6 : 2.75, true);
    }
    lastTail.copy(tail);
    lastTip.copy(tip);
    previous = t;
    uniforms.seconds.value = t;
    uniforms.height.value = height;
    positions.needsUpdate = velocity.needsUpdate = life.needsUpdate = true;
  }
  return { sparks, update };
}
