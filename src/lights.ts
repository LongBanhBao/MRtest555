import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Group, IcosahedronGeometry,
  InstancedMesh, Line, LineBasicMaterial, Matrix4, MeshPhongMaterial, Points,
  ShaderMaterial, Vector3,
} from 'three';
import { randomSource } from './random';

const tau = Math.PI * 2;
const wavePeriod = 3.6, wavesPerTurn = 2.38;

function hangingCable(anchors: Vector3[]) {
  const path = [anchors[0]];
  for (let i = 1; i < anchors.length; i++) {
    const a = anchors[i - 1], b = anchors[i];
    const width = Math.hypot(a.x - b.x, a.z - b.z);
    const sag = Math.min(.56, width * .125);
    const r1 = Math.hypot(a.x, a.z), r2 = Math.hypot(b.x, b.z);
    // Bow around the needles and let gravity pull the free span down.
    for (let step = 1; step <= 18; step++) {
      const t = step / 18;
      const bend = 4 * t * (1 - t);
      const p = a.clone().lerp(b, t);
      const r = r1 + (r2 - r1) * t + Math.min(.23, width * .078) * bend;
      const factor = r / Math.hypot(p.x, p.z);
      path.push(p.set(p.x * factor, p.y - bend * sag, p.z * factor));
    }
  }
  return path;
}

export class FairyLights {
  readonly wave = new Group();
  private readonly route: Vector3[] = [];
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
    // Follow one moving crest along the actual cable for positional audio.
    if (this.route.length) {
      const index = Math.floor(seconds / wavePeriod * 100) % this.route.length;
      this.wave.position.copy(this.route[index]);
    }
  }

  garland(hooks: Vector3[]) {
    const group = new Group();
    const path = hangingCable(hooks);
    const glass: Vector3[] = [];
    const positions: number[] = [], settings: number[] = [];
    const distances = [0];
    for (let i = 1; i < path.length; i++) {
      distances.push(distances[i - 1] + path[i].distanceTo(path[i - 1]));
    }

    // Space the glass bulbs by distance, but animate by angle so a wave
    // takes the same time to circle the tip as it does the bottom tier.
    const length = distances[distances.length - 1];
    const steps = 4;
    const samples = Math.round(length / .32) * steps;
    let end = 1, turns = 0;
    let angle = Math.atan2(path[0].x, path[0].z);
    for (let i = 0; i <= samples; i++) {
      const distance = i / samples * length;
      while (distances[end] < distance) end++;
      const span = distances[end] - distances[end - 1];
      const point = path[end - 1].clone().lerp(path[end], (distance - distances[end - 1]) / span);
      const next = Math.atan2(point.x, point.z);
      turns += Math.atan2(Math.sin(next - angle), Math.cos(next - angle)) / tau;
      angle = next;
      positions.push(point.x, point.y, point.z);
      const isBulb = i % steps === 0;
      if (isBulb) glass.push(point);
      settings.push(turns, isBulb ? 1 : 0);
      while (this.route.length <= 100 * wavesPerTurn * turns) this.route.push(point);
    }

    // Unlit bulbs still catch reflections from the snow and moon.
    const bulbs = new InstancedMesh(
      new IcosahedronGeometry(.057),
      new MeshPhongMaterial({ color: 0x96846b, specular: 0xffedcd, shininess: 24, flatShading: false }),
      glass.length,
    );
    group.add(this.wave);
    const transform = new Matrix4();
    glass.forEach((p, i) => bulbs.setMatrixAt(i, transform.makeTranslation(p)));
    const cord = new Line(new BufferGeometry().setFromPoints(path),
      new LineBasicMaterial({ color: 0xb39968, transparent: true, opacity: .52, depthWrite: false }));
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
    geometry.setAttribute('settings', new Float32BufferAttribute(settings, 2));
    const material = new ShaderMaterial({
      uniforms: { seconds: this.time, height: this.height },
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      vertexShader: `
        attribute vec2 settings;
        uniform float seconds;
        uniform float height;
        varying vec3 tint;
        varying vec3 intensity;

        vec3 palette(float phase) {
          vec3 gold = vec3(1., .52, .105);
          vec3 rose = vec3(1., .085, .21);
          vec3 ice = vec3(.125, .64, 1.);
          vec3 mint = vec3(.085, .92, .6);
          vec3 color = mix(gold, rose, smoothstep(.08, .25, phase));
          color = mix(color, ice, smoothstep(.30, .52, phase));
          color = mix(color, mint, smoothstep(.56, .71, phase));
          return mix(color, gold, smoothstep(.74, .94, phase));
        }

        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.);
          float turns = settings.x;
          float bulb = settings.y;
          // Stagger the crests between tiers. Each tail fades completely
          // before the next wave reaches the same bulb.
          float age = fract(seconds / ${wavePeriod} - ${wavesPerTurn} * turns + .14) - .14;
          float trail = smoothstep(-.14, .0, age) * (1. - smoothstep(.12, .84, age));
          float crest = age * (12. + 4. * length(position.xz));
          float peak = exp(-crest * crest);
          tint = palette(fract(.035 + .313 * turns - seconds / 32.));
          tint = mix(tint, vec3(1., .91, .69), .17 * peak);

          // Dim grazing angles where projected bulbs bunch up at the rim.
          vec3 tangent = normalMatrix * normalize(vec3(position.z, 0., -position.x));
          float projected = length(cross(tangent, normalize(view.xyz)));
          float brightness = mix(.31, 1., smoothstep(.07, .73, projected));
          intensity = vec3(bulb, peak, trail * brightness);
          float size = mix(.68, 1.44 + .75 * peak, bulb);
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
          vec3 beam = tint * (.19 * halo + .12 * exp(-46. * d));
          if (intensity.x > .5) {
            float core = 1. - smoothstep(.015, .064, d);
            float rays = exp(-min(uv.x, uv.y) * 118. - 8. * d);
            beam = tint * (1.23 + .36 * peak) * halo + mix(tint, vec3(1.), .52) * core * 1.78;
            beam += (.05 + .67 * peak) * rays * (tint + .45);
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
          float scale = settings.z > 1. ? 1. : .9;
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
          float flicker = star ? .78 + .12 * bulb.x : .3 + .43 * bulb.x;
          float core = 1. - smoothstep(.014, .047, d);
          float glow = exp(-15. * d) + .063 * exp(-4.8 * d);
          float ray = exp(-min(abs(uv.x), abs(uv.y)) * 138.) * exp(-8. * d);
          vec3 tint = star ? vec3(1.,.61,.14) : mix(vec3(1.,.55,.17), vec3(1.,.91,.68), .5 + .5 * sin(bulb.z * 5.));
          vec3 light = tint * (glow * (star ? .84 : .46) + core * 2.2);
          light += ray * bulb.y * vec3(1.,.82,.45) * (star ? 1. : 2.4 * pow(bulb.x, 3.));
          gl_FragColor = vec4(light * flicker * (1. - smoothstep(.36,.5,d)), 1.);
        }
      `,
    });
    return new Points(geometry, material);
  }
}
