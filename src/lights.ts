import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Group, IcosahedronGeometry,
  InstancedMesh, LineBasicMaterial, LineSegments, Matrix4, MeshPhongMaterial, Points,
  ShaderMaterial, Vector3,
} from 'three';
import { randomSource } from './random';

const tau = Math.PI * 2;

// Follow two turns of the crown, choosing an outer twig at each tie point.
function hangingCable(hooks: Vector3[], strand: number) {
  const anchors: Vector3[] = [];
  const spans = 22;
  for (let i = 0; i <= spans; i++) {
    const t = i / spans;
    const angle = tau * (strand / 3 + 2 * t);
    const radius = .18 + 7.48 * t ** .89;
    const y = 21.1 - 19.58 * t;
    if (i === 0) {
      anchors.push(new Vector3(.18 * Math.sin(angle), y, .18 * Math.cos(angle)));
      continue;
    }
    let best = Infinity;
    let anchor = hooks[0];
    for (const tip of hooks) {
      const delta = Math.atan2(tip.x, tip.z) - angle;
      const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
      const radial = Math.hypot(tip.x, tip.z) - radius;
      const score = (turn * 3.7) ** 2 + (tip.y - y) ** 2 + 2 * radial ** 2;
      if (score < best) {
        best = score;
        anchor = tip;
      }
    }
    anchors.push(anchor);
  }

  const path = [anchors[0]];
  for (let i = 1; i < anchors.length; i++) {
    const a = anchors[i - 1], b = anchors[i];
    const width = Math.hypot(a.x - b.x, a.z - b.z);
    const sag = Math.min(.76, width * .18);
    const r1 = Math.hypot(a.x, a.z), r2 = Math.hypot(b.x, b.z);
    // Bow around the needles and let gravity pull the free span down.
    for (let step = 1; step <= 18; step++) {
      const t = step / 18;
      const bend = 4 * t * (1 - t);
      const p = a.clone().lerp(b, t);
      const r = r1 + (r2 - r1) * t + Math.min(.32, width * .13) * bend;
      const factor = r / Math.hypot(p.x, p.z);
      path.push(p.set(p.x * factor, p.y - bend * sag, p.z * factor));
    }
  }
  return path;
}

export class FairyLights {
  private readonly positions: number[] = [];
  private readonly settings: number[] = [];
  private readonly random = randomSource(5272);
  private readonly time = { value: 0 };
  private readonly height = { value: 1 };

  add(point: Vector3, size: number, star = false) {
    this.positions.push(point.x, point.y, point.z);
    this.settings.push(size, this.random() * 6.28, star ? 2 : this.random() ** 4);
  }

  update(seconds: number, height: number) {
    this.time.value = seconds;
    this.height.value = height;
  }

  spirals(hooks: Vector3[]) {
    const group = new Group();
    const wires: Vector3[] = [];
    const glass: Vector3[] = [];
    const positions: number[] = [], settings: number[] = [];
    for (let strand = 0; strand < 3; strand++) {
      const path = hangingCable(hooks, strand);
      const distances = [0];
      for (let i = 1; i < path.length; i++) {
        wires.push(path[i - 1], path[i]);
        distances.push(distances[i - 1] + path[i].distanceTo(path[i - 1]));
      }

      // Sample by cable length so the current travels at the same speed
      // through a short upper loop and a wide lower one.
      const length = distances[distances.length - 1];
      const bulbs = Math.round(length / .36);
      const steps = 5;
      let end = 1;
      for (let i = 0; i <= bulbs * steps; i++) {
        const progress = i / (bulbs * steps);
        const distance = progress * length;
        while (distances[end] < distance) end++;
        const span = distances[end] - distances[end - 1];
        const point = path[end - 1].clone().lerp(path[end], (distance - distances[end - 1]) / span);
        positions.push(point.x, point.y, point.z);
        const isBulb = i % steps === 0;
        if (isBulb) glass.push(point);
        settings.push(progress, strand / 3, isBulb ? 1 : 0);
      }
    }

    // Unlit bulbs still catch reflections from the snow and moon.
    const bulbs = new InstancedMesh(
      new IcosahedronGeometry(.057),
      new MeshPhongMaterial({ color: 0x96846b, specular: 0xffedcd, shininess: 24, flatShading: false }),
      glass.length,
    );
    const transform = new Matrix4();
    glass.forEach((p, i) => bulbs.setMatrixAt(i, transform.makeTranslation(p)));
    const cord = new LineSegments(new BufferGeometry().setFromPoints(wires),
      new LineBasicMaterial({ color: 0xc9ad75, transparent: true, opacity: .58, depthWrite: false }));
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
    geometry.setAttribute('settings', new Float32BufferAttribute(settings, 3));
    const material = new ShaderMaterial({
      uniforms: { seconds: this.time, height: this.height },
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      vertexShader: `
        attribute vec3 settings;
        uniform float seconds;
        uniform float height;
        varying vec3 tint;
        varying vec3 intensity;

        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.);
          float cycle = mod(seconds, 9.) / 9.;
          float strand = settings.y;
          float bulb = settings.z;
          float hue = .885 - strand + cycle + .045 * (1. - settings.x);
          vec3 spectrum = abs(fract(hue + vec3(0., 2./3., 1./3.)) * 6. - 3.) - 1.;
          tint = mix(vec3(.025), vec3(1.), smoothstep(-.12, 1., spectrum));

          // Only the light moves. Each bulb flares at the leading edge,
          // trails off and goes dark before the next pulse arrives.
          float age = fract(3. * (cycle - settings.x) + strand * 1.25 + .08) - .08;
          float trail = smoothstep(-.036, .0, age) * (1. - smoothstep(.07, .69, age));
          float peak = exp(-age * age * 1450.);
          intensity = vec3(bulb, peak, trail);
          float size = mix(.74, 1.58 + 1.1 * peak, bulb);
          view.xyz -= normalize(view.xyz) * .065;
          gl_PointSize = max(2., size * height * projectionMatrix[1][1] / (-2. * view.z));
          gl_Position = projectionMatrix * view;
        }
      `,
      fragmentShader: `
        varying vec3 tint;
        varying vec3 intensity;
        void main() {
          vec2 uv = abs(gl_PointCoord - .5);
          float d = length(uv);
          if (d > .5) discard;
          float peak = intensity.y;
          float halo = exp(-14. * d) + .045 * exp(-6. * d);
          vec3 beam = tint * (.32 * halo + .16 * exp(-46. * d));
          if (intensity.x > .5) {
            float core = 1. - smoothstep(.01, .065, d);
            float rays = exp(-min(uv.x, uv.y) * 118. - 8. * d);
            beam = tint * (1.42 + peak) * halo + mix(tint, vec3(1.), .65) * core * 1.9;
            beam += (.12 + 1.9 * peak) * rays * (tint + .68);
          }
          gl_FragColor = vec4(beam * intensity.z * (1. - smoothstep(.37,.5,d)), 1.);
        }
      `,
    });
    group.add(cord, bulbs, new Points(geometry, material));
    return group;
  }

  create() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('settings', new Float32BufferAttribute(this.settings, 3));
    const material = new ShaderMaterial({
      uniforms: { seconds: this.time, height: this.height },
      blending: AdditiveBlending,
      depthWrite: false,
      transparent: true,
      vertexShader: `
        attribute vec3 settings;
        uniform float seconds;
        uniform float height;
        varying vec3 bulb;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.);
          float phase = settings.y;
          float pulse = .5 + .5 * sin(seconds * (1.55 + .6 * sin(phase * 13.)) + phase);
          bulb = vec3(pulse, settings.z, phase);
          float scale = settings.z > 1. ? 1. : .76;
          gl_PointSize = max(3., settings.x * scale * height * projectionMatrix[1][1] / (-2. * view.z));
          gl_Position = projectionMatrix * view;
        }
      `,
      fragmentShader: `
        varying vec3 bulb;
        void main() {
          vec2 uv = gl_PointCoord - .5;
          float d = length(uv);
          if (d > .5) discard;
          bool star = bulb.y > 1.;
          float flicker = star ? .78 + .12 * bulb.x : .16 + .36 * bulb.x;
          float core = 1. - smoothstep(.014, .047, d);
          float glow = exp(-15. * d) + .063 * exp(-4.8 * d);
          float ray = exp(-min(abs(uv.x), abs(uv.y)) * 138.) * exp(-8. * d);
          vec3 tint = star ? vec3(1.,.61,.14) : mix(vec3(.55,.79,1.), vec3(1.,.85,.64), .5 + .5 * sin(bulb.z * 5.));
          vec3 light = tint * (glow * (star ? .84 : .46) + core * 2.2);
          light += ray * bulb.y * vec3(1.,.82,.45) * (star ? 1. : 2.4 * pow(bulb.x, 3.));
          gl_FragColor = vec4(light * flicker * (1. - smoothstep(.36,.5,d)), 1.);
        }
      `,
    });
    return new Points(geometry, material);
  }
}
