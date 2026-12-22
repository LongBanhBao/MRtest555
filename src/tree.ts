import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, Group,
  Mesh, MeshBasicMaterial, Vector3,
} from 'three';
import { createBoa } from './boa';
import { baubles, topper, type Ornament } from './decorations';
import { FairyLights } from './lights';
import { createNeedles, variants } from './needles';
import { randomSource } from './random';
import { createTrunk } from './trunk';

const tau = Math.PI * 2;
export const crownLift = 3.05;

class Foliage {
  private positions: number[] = [];
  private colors: number[] = [];
  private uvs: number[] = [];
  private indices: number[] = [];
  private random = randomSource(221);

  // Fold each lateral shoot along a curved spine. Bias the undersides toward
  // the cool shadow colour while leaving outer tips in the moonlight.
  add(base: Vector3, angle: number, length: number, rise: number, slope: number,
      roll: number, snow: number, exposure: number) {
    const first = this.positions.length / 3;
    const c = Math.cos(angle), s = Math.sin(angle);
    const variant = snow + (this.random() < .5 ? 4 : 0);
    const moonlight = .78 - c * .19 + s * .06;
    const coverage = .52 + this.random() * .76;
    for (let row = 0; row < 4; row++) {
      const t = row / 3;
      const y = base.y + t * rise + slope * length * t * (1 - t);
      for (let col = 0; col < 3; col++) {
        const w = (col - 1) * length * .41;
        const edge = Math.abs(w);
        this.positions.push(
          base.x + c * t * length - s * w,
          y + roll * w - edge * .53,
          base.z + s * t * length + c * w,
        );
        const luminance = exposure * (.19 + t * 1.05) * (col === 1 ? 1 : .65) * moonlight * coverage;
        this.colors.push(luminance * .79, luminance * .9, luminance * 1.09);
        this.uvs.push((variant + .012 + col * .488) / variants, .01 + .98 * t);
        if (row < 3 && col < 2) {
          const v = first + row * 3 + col;
          this.indices.push(v, v + 1, v + 3, v + 1, v + 4, v + 3);
        }
      }
    }
  }

  mesh() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('uv', new Float32BufferAttribute(this.uvs, 2));
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 3));
    geometry.setIndex(this.indices);
    return new Mesh(geometry, new MeshBasicMaterial({
      map: createNeedles(),
      alphaTest: .4,
      alphaToCoverage: true,
      side: DoubleSide,
      vertexColors: true,
    }));
  }
}

// Grow a short outer shoot from the nearest bough at each tie point.
// The wider lower loops need more supports and more room to drape.
function garlandHooks(leaves: Foliage, boughs: Vector3[]) {
  const hooks = [new Vector3(-.18, 21.1, 0)];
  const spans = 62;
  for (let i = 1; i <= spans; i++) {
    const t = Math.sqrt(1 + 3 * i / spans) - 1;
    const angle = tau * (7.5 * t - .25);
    const drop = .83 * t + .17 * t * t;
    const radius = .22 + 7.23 * drop ** .89;
    const hook = new Vector3(radius * Math.sin(angle), 21.1 - 19.23 * drop, radius * Math.cos(angle));
    const base = boughs.reduce((a, b) => b.distanceToSquared(hook) < a.distanceToSquared(hook) ? b : a);
    // Let the existing branches break up the symmetry of the spiral.
    hook.lerp(base, .12);
    const delta = hook.clone().sub(base);
    leaves.add(base, Math.atan2(delta.z, delta.x), Math.hypot(delta.x, delta.z) + .11,
      delta.y + .09, -.28, .23, i % 3, .94);
    hooks.push(hook);
  }
  return hooks;
}

export function createTree() {
  const tree = new Group();
  const random = randomSource(251225);
  const tips = randomSource(771);
  const leaves = new Foliage();
  const lights = new FairyLights();
  const boughs: Vector3[] = [];
  const ornaments: Ornament[] = [];
  const palette = [0xd80916, 0xffbd43, 0x9e0317, 0xffdb92, 0xf21620];
  const crown = new Group();
  crown.position.y = crownLift;
  const boa = createBoa();
  tree.add(createTrunk(crownLift + 21), boa.root, crown);

  function branch(angle: number, height: number, reach: number) {
    const size = .58 + .09 * reach;
    const sag = .14 + reach * (.13 + .09 * random());
    const bow = (random() - .5) * .24;
    const white = random() * 2.65;
    function along(t: number) {
      const a = angle + bow * (1 - t);
      return new Vector3(
        Math.cos(a) * reach * t,
        height + sag * (1 - t) - .33 * size * Math.sin(t * Math.PI),
        Math.sin(a) * reach * t,
      );
    }

    const steps = Math.ceil(3 + reach * .74);
    for (let k = 0; k < steps; k++) {
      const t = .09 + .78 * k / steps;
      const base = along(t);
      const exposure = (.25 + .75 * t) * (.68 + random() * .55);
      for (const side of [-1, 1]) {
        const dir = angle + side * (.54 + random() * .75 - .26 * t);
        const len = Math.min(size * (1.35 + random() * .85), (1.17 - t) * reach + .28);
        const variant = Math.min(3, Math.floor(white + random() * 1.35));
        const rise = len * (random() * .42 - .46);
        leaves.add(base, dir, len, rise, .23, random() - .5, variant, exposure);
        if (random() < .24 && t > .23) {
          const light = base.clone().add(new Vector3(Math.cos(dir) * len * .83, rise * .8 + .06, Math.sin(dir) * len * .83));
          lights.add(light, .82 + random() * .78);
        }
      }
      if (k % 2 === 0) {
        leaves.add(base, angle, size * 1.42, size * .25, -.45, random() * .6 - .3, Math.floor(white), exposure);
      }
    }

    const tip = along(1);
    boughs.push(along(.86));
    const start = along(Math.max(.03, 1 - 1.46 * size / reach));
    leaves.add(start, angle, start.distanceTo(tip) + .25, tip.y - start.y + .23,
      -.48, random() * .42 - .21, Math.ceil(white), .93);
    for (const side of [-1, 1]) {
      const end = along(.88 + tips() * .08);
      const len = size * (.48 + tips() * .53);
      leaves.add(end, angle + side * (.35 + tips() * .74), len, len * (tips() - .6),
        -.44, side * .8, Math.floor(tips() * 3), 1.07);
    }
    lights.add(tip.clone().setY(tip.y + .18), 1.26 + random() * .84);
    if (random() < .54 && reach > 1.05) {
      const radius = (.14 + random() * .13) * Math.min(1, reach / 2.5 + .3);
      const position = along(.87 + .12 * random());
      position.y -= radius * 1.15;
      ornaments.push({ position, radius, color: palette[Math.floor(random() * palette.length)] });
    }
  }

  for (let layer = 0; layer < 29; layer++) {
    const t = layer / 29;
    const height = 1.16 + 19.98 * t;
    const spread = 7.48 * (1 - t) ** .89;
    const branches = Math.floor(6 + spread * 2.35);
    const offset = layer * 2.4;
    for (let j = 0; j < branches; j++) {
      const angle = offset + tau * (j + random() * .42) / branches;
      branch(angle, height + (random() - .5) * .57, spread * (.84 + random() * .2));
    }
  }
  for (let i = 0; i < 12; i++) {
    leaves.add(new Vector3(0, 20.05 + .045 * i, 0), i * 2.4, .59 - .027 * i,
      .66, -.28, .65, i % 4, .94);
  }

  const hooks = garlandHooks(leaves, boughs);
  const starLights = new FairyLights();
  const star = topper(starLights);
  crown.add(leaves.mesh(), baubles(ornaments), star, lights.create(), lights.garland(hooks));
  return { tree, lights, star, starLights, boa };
}
