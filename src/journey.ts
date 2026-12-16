import { MathUtils, PerspectiveCamera, Spherical, Vector3, type Group } from 'three';
import { orbitAngle, orbitX, orbitZ, type createWhale } from './whale';

type Swimmer = ReturnType<typeof createWhale>;
const { lerp, smoothstep, clamp } = MathUtils;
const tau = Math.PI * 2;
const ground = 2.22;
const base = 3.7;
const baseRadius = 10.5;
const launchHeight = 17;
const contactPitch = .27;
const touchRadius = 3.25 * Math.cos(contactPitch) + .42;
const wide = 1.31;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (t: number) => smoothstep(t, 0, 1);

// Ease into and out of the helix while keeping most of the climb at a
// steady angular speed. Its endpoints are exactly zero and one.
function climb(t: number): number {
  const ramp = .085;
  if (t < ramp) return t * t / (2 * ramp * (1 - ramp));
  if (t > 1 - ramp) return 1 - climb(1 - t);
  return (t - ramp / 2) / (1 - ramp);
}

export class Journey {
  readonly start: Vector3;
  readonly heading: number;
  readonly tilt: number;
  readonly roll: number;
  readonly azimuth: number;
  readonly approach: number;
  readonly side: number;
  readonly direction: number;
  readonly home: number;
  readonly contactY: number;
  readonly diveEnd: number;
  readonly spiralStart: number;
  readonly touch: number;
  readonly launch: number;
  readonly apex: number;
  readonly lap: number;
  readonly land: number;
  readonly end: number;
  readonly lapAngle: number;
  readonly phase: number;
  private readonly camera = new PerspectiveCamera();
  private readonly view = new Spherical();

  constructor(swimmer: Swimmer, star: Group, readonly viewer: number, time: number) {
    const { position, rotation } = swimmer.whale;
    this.start = position.clone();
    this.heading = rotation.y;
    this.tilt = rotation.z;
    this.roll = rotation.x;
    this.home = star.position.y;
    this.contactY = star.getWorldPosition(new Vector3()).y - 3.25 * Math.sin(contactPitch);
    this.azimuth = Math.atan2(position.x, position.z);
    // Approach the nearer flank to keep the nose and star visible together.
    const relative = wrap(this.azimuth - viewer);
    const flank = Math.sign(relative || 1) * clamp(Math.abs(relative), 1.19, 1.89);
    this.approach = flank - relative;
    this.side = this.azimuth + this.approach;
    this.direction = this.approach < 0 ? -1 : 1;
    this.diveEnd = 1.95 + (position.y - 9) * .052;
    this.spiralStart = this.diveEnd + .98 + .93 * Math.abs(this.approach);
    this.touch = this.spiralStart + 10.8;
    this.launch = this.touch + .4;
    this.apex = this.launch + 1.8;
    this.lap = this.apex + 2;
    this.land = this.apex + 8.25;
    this.end = this.lap + 8;
    this.lapAngle = Math.atan2(Math.sin(this.side) / orbitX, Math.cos(this.side) / orbitZ);
    this.phase = this.lapAngle + tau - orbitAngle(time + this.end);
  }

  pose(t: number, time: number, swimmer: Swimmer, star: Group) {
    const { whale, bubbles } = swimmer;
    const p = whale.position;
    const u = clamp((t - this.lap) / (this.end - this.lap), 0, 1);
    // Accelerate out of the turn, then match the normal orbit's 16s period.
    const turn = u * u * (2.5 - 1.5 * u);
    const lapPhase = t >= this.end ? this.phase
      : this.lapAngle + tau * turn - orbitAngle(time);
    const stroke = 1 - .67 * smoothstep(t, 0, .55) + .67 * smoothstep(t, this.spiralStart, this.spiralStart + 1.4);
    swimmer.update(time, lapPhase, stroke);
    bubbles.visible = t >= this.end;
    const lift = clamp((t - this.launch) / (this.apex - this.launch), 0, 1);
    const fall = smoothstep(t, this.apex, this.land);
    const rise = launchHeight * lift * lift * (2.45 - 1.45 * lift);
    star.position.y = this.home + rise * (1 - fall);
    star.rotation.y = this.viewer * smoothstep(t, this.touch - 2.2, this.touch) * (1 - fall) + tau * fall;
    const flash = Math.exp(-(((t - this.touch - .15) / .23) ** 2));
    star.scale.setScalar(1 + .18 * flash);
    if (t >= this.land) {
      star.position.y = this.home;
      star.rotation.y = 0;
      star.scale.setScalar(1);
    }

    const tangent = this.direction > 0 ? 0 : Math.PI;
    const startR = Math.hypot(this.start.x, this.start.z);
    const turnIn = Math.atan2(startR - baseRadius, this.approach * startR);
    const beat = Math.sin(time * 2.58);
    if (t < this.diveEnd) {
      const v = t / this.diveEnd;
      const down = smoothstep(v, 0, .31);
      const level = smoothstep(v, .5, 1);
      const yaw = this.heading + wrap(this.azimuth + turnIn - this.heading) * smoothstep(v, .23, .93);
      const pitch = lerp(lerp(this.tilt, -1.38, down), 0, level);
      p.copy(this.start);
      p.y = lerp(this.start.y, ground, ease(v));
      whale.rotation.set(this.roll * (1 - down), yaw, pitch, 'YZX');
    } else if (t < this.spiralStart) {
      const v = ease((t - this.diveEnd) / (this.spiralStart - this.diveEnd));
      const angle = this.azimuth + this.approach * v;
      const radius = lerp(startR, baseRadius, v);
      p.set(radius * Math.sin(angle), lerp(ground, base, v), radius * Math.cos(angle));
      whale.rotation.set(.13 * v, angle + lerp(turnIn, tangent, v), .16 * v, 'YZX');
    } else if (t < this.apex) {
      const v = climb(clamp((t - this.spiralStart) / (this.touch - this.spiralStart), 0, 1));
      const angle = this.side + this.direction * 3 * tau * v;
      const radius = lerp(touchRadius, baseRadius, (1 - v) ** 1.08);
      const enter = smoothstep(v, 0, .06);
      const reach = smoothstep(v, .932, 1);
      const yaw = angle + lerp(tangent + this.direction * .052 * enter, Math.PI / 2, reach);
      const pitch = lerp(.16 + .085 * beat * enter, contactPitch, reach);
      const bank = lerp(.13, this.direction * .26 + .075 * beat, enter);
      p.set(radius * Math.sin(angle), lerp(base, this.contactY, v) + rise, radius * Math.cos(angle));
      whale.rotation.set(bank * (1 - reach), yaw, lerp(pitch, 1.47, smoothstep(lift, 0, .48)), 'YZX');
    } else if (t < this.lap) {
      const v = (t - this.apex) / (this.lap - this.apex);
      const arc = Math.sin(Math.PI * v);
      p.set(
        lerp(touchRadius * Math.sin(this.side), wide * orbitX * Math.sin(this.lapAngle), ease(v)),
        this.contactY + launchHeight + 3.3 * arc - 5 * ease(v),
        lerp(touchRadius * Math.cos(this.side), wide * orbitZ * Math.cos(this.lapAngle), ease(v)),
      );
      // Pitch over the crest, turn outwards, then bank into the return lap.
      const yaw = this.side - Math.PI / 2;
      const exit = Math.atan2(orbitZ * Math.sin(this.lapAngle), orbitX * Math.cos(this.lapAngle));
      whale.rotation.set(Math.PI * (1 - smoothstep(v, 0, .42)) + .23 * arc,
        yaw + wrap(exit - yaw) * smoothstep(v, .48, 1), lerp(Math.PI - 1.47, -.53, smoothstep(v, 0, .8)), 'YZX');
    } else {
      const join = smoothstep(u, .64, 1);
      p.x *= lerp(wide, 1, join);
      p.z *= lerp(wide, 1, join);
      p.y = lerp(p.y, this.contactY + launchHeight - 5, (1 - u) ** 1.65);
      whale.rotation.z = lerp(-.53, whale.rotation.z, smoothstep(u, 0, .9));
      whale.rotation.x *= smoothstep(u, 0, .16);
    }
  }

  // Render the sequence through a second camera. Preserve the visitor's
  // original zoom and viewing angle when returning to the island.
  frame(t: number, original: PerspectiveCamera, target: Vector3) {
    const blend = smoothstep(t, .08, this.spiralStart) * (1 - smoothstep(t, this.end - 2.4, this.end));
    const up = smoothstep(t, this.touch - .8, this.apex + .42);
    const down = smoothstep(t, this.lap - .2, this.end - 1);
    const high = up * (1 - down);
    const width = 54 + 25 * smoothstep(t, this.apex - .55, this.lap);
    const distance = Math.max(62 + 10 * up, width / original.aspect);
    this.camera.copy(original);
    const offset = this.camera.position.sub(target);
    const view = this.view.setFromVector3(offset);
    view.radius = lerp(view.radius, distance, blend);
    view.phi = lerp(view.phi, 1.47, blend);
    offset.setFromSpherical(view);
    const y = lerp(target.y, 13.25 + 15.5 * high, blend);
    offset.y += y;
    this.camera.lookAt(0, y, 0);
    return this.camera;
  }
}
