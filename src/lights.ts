import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial, Vector3,
} from 'three';
import { randomSource } from './random';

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
          gl_PointSize = max(3., settings.x * height * projectionMatrix[1][1] / (-2. * view.z));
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
          float flicker = star ? .78 + .12 * bulb.x : .38 + .53 * bulb.x;
          float core = 1. - smoothstep(.014, .047, d);
          float glow = exp(-15. * d) + .063 * exp(-4.8 * d);
          float ray = exp(-min(abs(uv.x), abs(uv.y)) * 138.) * exp(-8. * d);
          vec3 amber = mix(vec3(1.,.33,.045), vec3(1.,.77,.32), .5 + .5 * sin(bulb.z * 5.));
          vec3 light = amber * glow * (star ? .84 : .87) + vec3(1.,.94,.68) * core * 2.2;
          light += ray * bulb.y * vec3(1.,.82,.45) * (star ? 1. : 2.4 * pow(bulb.x, 3.));
          gl_FragColor = vec4(light * flicker * (1. - smoothstep(.36,.5,d)), 1.);
        }
      `,
    });
    return new Points(geometry, material);
  }
}
