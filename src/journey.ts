import { Curve, MathUtils, PerspectiveCamera, Spherical, Vector3, type Group } from 'three';
import { cradle, orbitAngle, orbitSpeed, orbitX, orbitZ, type createWhale } from './whale';

type Swimmer = ReturnType<typeof createWhale>;
const { lerp, smoothstep, clamp } = MathUtils;
const tau = Math.PI * 2;
const ground = 2.22;
const base = 3.7;
const baseRadius = 10.5;
const launchHeight = 21;
const contactPitch = .27;
const touchRadius = 3.25 * Math.cos(contactPitch) + .42;
const touchHeight = 3.25 * Math.sin(contactPitch);
const wide = 1.31;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (t: number) => smoothstep(t, 0, 1);

// Enter the three turns at the speed of the low pass, then brake at the star.
const revolutions = 3;
const turns = revolutions * tau, climbTime = 10.8, ramp = .085;
const area = 1 - .75 * ramp;
const entrySpeed = .5 * turns / (climbTime * area);
function climb(t: number): number {
  if (t < ramp) return (.5 * t + .25 * t * t / ramp) / area;
  if (t > 1 - ramp) return 1 - (1 - t) ** 2 / (2 * ramp * area);
  return (t - .25 * ramp) / area;
}

// The swimmer and the fireworks use the same tapered helix. Its parameter
// measures angle, whereas Curve's arc lengths measure distance travelled.
class Spiral extends Curve<Vector3> {
  readonly halfTurn = .5 / revolutions;

  constructor(private side: number, private top: number) {
    super();
  }

  getPoint(v: number, point = new Vector3()) {
    const angle = this.side + turns * v;
    const radius = lerp(touchRadius, baseRadius, (1 - v) ** 1.08);
    return point.set(radius * Math.sin(angle), lerp(base, this.top, v), radius * Math.cos(angle));
  }
}

export class Journey {
  readonly startY: number;
  readonly tilt: number;
  readonly roll: number;
  readonly azimuth: number;
  readonly speed: number;
  readonly side: number;
  readonly carrySide: number;
  readonly home: number;
  readonly contactY: number;
  readonly diveEnd: number;
  readonly spiralStart: number;
  readonly spiral: Spiral;
  readonly touch: number;
  readonly launch: number;
  readonly apex: number;
  readonly apexY: number;
  readonly lap: number;
  readonly land: number;
  readonly end: number;
  readonly lapAngle: number;
  readonly phase: number;
  private readonly camera = new PerspectiveCamera();
  private readonly view = new Spherical();
  private readonly focus = new Vector3();

  constructor(swimmer: Swimmer, star: Group, readonly viewer: number, time: number) {
    const { position, rotation } = swimmer.whale;
    this.startY = position.y;
    this.tilt = rotation.z;
    this.roll = rotation.x;
    this.home = star.position.y;
    this.contactY = star.getWorldPosition(new Vector3()).y - touchHeight;
    this.azimuth = Math.atan2(position.x / orbitX, position.z / orbitZ);
    this.speed = orbitSpeed(time);
    this.diveEnd = 2.2 + (position.y - 9) * .085;
    // Keep swimming forward. Extend the glide just enough to end the third
    // turn in profile, so the snout is visible as it reaches the star.
    const next = this.azimuth + this.diveEnd * (this.speed + 2 * entrySpeed) / 3 + .9 * entrySpeed;
    const relative = wrap(next - viewer);
    let glide = 0;
    if (relative < -2.3) glide = -2.3 - relative;
    else if (Math.abs(relative) < 1.45) glide = 1.45 - relative;
    else if (relative > 2.3) glide = tau - 2.3 - relative;
    this.side = next + glide;
    const profile = wrap(this.side - viewer);
    this.carrySide = this.side - profile + Math.sign(profile) * (Math.PI - .12);
    this.spiralStart = this.diveEnd + .9 + glide / entrySpeed;
    this.spiral = new Spiral(this.side, this.contactY);
    this.touch = this.spiralStart + climbTime;
    this.launch = this.touch + 1.25;
    this.apex = this.launch + 2.1;
    this.apexY = this.contactY + touchHeight + launchHeight;
    this.lap = this.apex + 2;
    this.land = this.apex + 15;
    this.end = this.land + 1.75;
    this.lapAngle = Math.atan2(Math.sin(this.side) / orbitX, Math.cos(this.side) / orbitZ);
    this.phase = this.lapAngle + tau - orbitAngle(time + this.end);
  }

  spiralProgress(t: number) {
    return climb(clamp((t - this.spiralStart) / climbTime, 0, 1));
  }

  pose(t: number, time: number, swimmer: Swimmer, star: Group) {
    const { whale, bubbles } = swimmer;
    const p = whale.position;
    const u = clamp((t - this.lap) / (this.end - this.lap), 0, 1);
    // Accelerate out of the turn, then match the normal orbit's 16s period.
    const terminal = (this.end - this.lap) / 16;
    const turn = u * u * (3 - terminal + (terminal - 2) * u);
    const lapPhase = t >= this.end ? this.phase
      : this.lapAngle + tau * turn - orbitAngle(time);
    const stroke = 1 - .67 * smoothstep(t, 0, .55) + .67 * smoothstep(t, this.spiralStart, this.spiralStart + 1.4);
    const gather = smoothstep(t, this.touch, this.launch - .15);
    const release = smoothstep(t, this.apex - .12, this.apex + .32);
    const hug = gather * (1 - release);
    swimmer.update(time, lapPhase, stroke, hug);
    bubbles.visible = t >= this.end;
    const lift = clamp((t - this.launch) / (this.apex - this.launch), 0, 1);
    const fall = smoothstep(t, this.apex, this.land);
    // Lift the star clear of the tree in the flippers, then ease to rest
    // at the same instant the aerial shells reach their burst positions.
    const rise = lerp(1.3 * gather, launchHeight, ease(lift));
    // Pivot around the star as the whale looks up, keeping the flippers
    // in place even while the body changes pitch.
    const carryPitch = lerp(.44, .68, smoothstep(lift, .04, .88));
    const carryRadius = cradle.x * Math.cos(carryPitch) - cradle.y * Math.sin(carryPitch);
    const carryY = this.contactY + touchHeight - cradle.x * Math.sin(carryPitch) - cradle.y * Math.cos(carryPitch);
    star.position.y = this.home + rise * (1 - fall);
    star.rotation.y = this.viewer * smoothstep(t, this.touch - 2.2, this.touch) * (1 - fall) + tau * fall;
    const flash = Math.exp(-(((t - this.touch - .15) / .23) ** 2));
    star.scale.setScalar(1 + .15 * flash - .16 * hug);
    if (t >= this.land) {
      star.position.y = this.home;
      star.rotation.y = 0;
      star.scale.setScalar(1);
    }

    const beat = Math.sin(time * 2.58);
    if (t < this.spiralStart) {
      // Blend the orbit ellipse into a circle while accelerating along it.
      // Derive the body angles from the tangent, including the changing radii.
      const v = Math.min(1, t / this.diveEnd);
      const speed = lerp(this.speed, entrySpeed, v * (2 - v));
      const angle = this.azimuth + this.diveEnd * v * (this.speed + (entrySpeed - this.speed) * v * (1 - v / 3))
        + Math.max(0, t - this.diveEnd) * entrySpeed;
      const s = Math.sin(angle), c = Math.cos(angle);
      const x = lerp(orbitX, baseRadius, ease(v)), z = lerp(orbitZ, baseRadius, ease(v));
      const rate = 6 * v * (1 - v) / this.diveEnd;
      const dx = x * c * speed + (baseRadius - orbitX) * s * rate;
      const dz = -z * s * speed + (baseRadius - orbitZ) * c * rate;
      const skim = smoothstep(t, this.diveEnd, this.spiralStart);
      p.set(x * s, lerp(this.startY, ground, ease(v)) + (base - ground) * skim, z * c);
      const slope = Math.atan2((ground - this.startY) * rate, Math.hypot(dx, dz));
      const pitch = lerp(this.tilt, slope, smoothstep(v, 0, .22)) + .16 * skim;
      whale.rotation.set(lerp(this.roll, .13, ease(v)) + .13 * Math.sin(Math.PI * v), Math.atan2(-dz, dx), pitch, 'YZX');
    } else if (t < this.apex) {
      const v = this.spiralProgress(t);
      const angle = this.side + turns * v + (this.carrySide - this.side) * gather;
      const enter = smoothstep(v, 0, .06);
      const reach = smoothstep(v, .932, 1);
      const yaw = angle + lerp(.052 * enter, Math.PI / 2, reach);
      const pitch = lerp(.16 + .085 * beat * enter, contactPitch, reach);
      const bank = lerp(.13, .26 + .075 * beat, enter);
      if (t < this.touch) {
        this.spiral.getPoint(v, p);
      } else {
        const radius = lerp(touchRadius, carryRadius, gather);
        p.set(radius * Math.sin(angle), lerp(this.contactY, carryY, gather) + rise, radius * Math.cos(angle));
      }
      whale.rotation.set(bank * (1 - reach), yaw, lerp(pitch, carryPitch, gather), 'YZX');
    } else if (t < this.lap) {
      const v = (t - this.apex) / (this.lap - this.apex);
      const arc = Math.sin(Math.PI * v);
      p.set(
        lerp(carryRadius * Math.sin(this.carrySide), wide * orbitX * Math.sin(this.lapAngle), ease(v)),
        lerp(carryY, this.contactY - 5, ease(v)) + launchHeight + 3.3 * arc,
        lerp(carryRadius * Math.cos(this.carrySide), wide * orbitZ * Math.cos(this.lapAngle), ease(v)),
      );
      // Mirror the bank on opposite flanks to avoid rolling the long way
      // around when the fins open and the whale turns away from the star.
      const yaw = lerp(this.carrySide, this.side, smoothstep(v, 0, .48)) - Math.PI / 2;
      const exit = Math.atan2(orbitZ * Math.sin(this.lapAngle), orbitX * Math.cos(this.lapAngle));
      const bank = Math.sign(this.side - this.carrySide) * (Math.PI * (1 - smoothstep(v, 0, .42)) + .23 * arc);
      whale.rotation.set(bank,
        yaw + wrap(exit - yaw) * smoothstep(v, .48, 1), lerp(Math.PI - carryPitch, -.53, smoothstep(v, 0, .8)), 'YZX');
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
    const settle = lerp(.45, this.spiralStart, smoothstep(original.position.distanceTo(target), 5, 60));
    const blend = smoothstep(t, 0, settle) * (1 - smoothstep(t, this.land, this.end));
    const up = smoothstep(t, this.touch - .8, this.apex + .42);
    const down = smoothstep(t, this.apex, this.land);
    const high = up * (1 - down);
    const close = smoothstep(t, this.touch - 2.6, this.launch - .35) * (1 - smoothstep(t, this.launch + .15, this.apex));
    const width = 54 + 25 * smoothstep(t, this.apex - .55, this.lap);
    const extraRoom = smoothstep(t, this.apex, this.apex + 4) * (1 - smoothstep(t, this.land, this.end));
    const distance = lerp(Math.max(62 + 14 * up + 24 * extraRoom, width / original.aspect), Math.max(36, 28 / original.aspect), close);
    this.camera.copy(original);
    const offset = this.camera.position.sub(target);
    const view = this.view.setFromVector3(offset);
    view.radius = lerp(view.radius, distance, blend);
    view.phi = lerp(view.phi, 1.47, blend);
    offset.setFromSpherical(view);
    const flight = smoothstep(t, this.launch, this.apex);
    const finale = smoothstep(t, this.launch, this.apex) * (1 - smoothstep(t, this.land, this.end));
    const phone = 1 - smoothstep(original.aspect, .77, .97);
    const aim = this.apexY - launchHeight*down + distance * (.03 + .012*down + phone*.048*down);
    const highView = lerp(13.25 + (launchHeight + 5.6) * high, aim, finale);
    const y = lerp(highView, 24.6 + launchHeight * flight, close);
    this.focus.set(0, y, 0).lerp(target, 1 - blend);
    offset.add(this.focus);
    this.camera.lookAt(this.focus);
    return this.camera;
  }
}
