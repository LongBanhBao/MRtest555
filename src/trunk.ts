import {
  BufferGeometry, CanvasTexture, CatmullRomCurve3, Float32BufferAttribute, Group,
  Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three';
import { randomSource } from './random';

const tau = Math.PI * 2;
const up = new Vector3(0, 1, 0);

function barkMaterial() {
  return new ShaderMaterial({
    vertexShader: `
      varying vec2 bark;
      varying vec3 p;
      varying vec3 n;
      void main() {
        p = position;
        n = normal;
        bark = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec2 bark;
      varying vec3 p;
      varying vec3 n;
      float hash(vec2 v) {
        vec3 a = fract(vec3(v.xyx) * .1031);
        a += dot(a, a.yzx + 33.33);
        return fract((a.x + a.y) * a.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f*f*(3.-2.*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
                   mix(hash(i+vec2(0,1)), hash(i+1.), f.x), f.y);
      }
      void main() {
        vec3 N = normalize(n);
        float light = max(0., dot(N, normalize(vec3(-.6, .9, .65))));
        vec2 uv = bark * vec2(32., 1.7);
        uv.x += .9 * noise(uv*.43) + .3 * noise(uv*1.3);
        float ridges = noise(uv) * .55 + noise(uv*2.6)*.3 + noise(uv*6.)*.15;
        float shade = smoothstep(.16, .82, ridges) * .62 + light * .38;
        vec3 wood = mix(vec3(.085,.037,.021), vec3(.44,.235,.105), shade);
        wood *= .7 + .3 * smoothstep(-.08, .24, p.y);
        vec2 q = (p.xz + p.y*vec2(.41, .87)) * 5.;
        float flake = .55*noise(q) + .29*noise(q*3.8) + .16*noise(q*13.);
        float wind = max(dot(N, vec3(-.65, 0., .76)), 0.);
        float drift = .22 * wind + .13 * exp(-max(p.y,0.) * 1.9);
        float patches = .54 * noise(p.xy * vec2(2.4, 3.1) + p.z) + .13 * ridges;
        float dust = smoothstep(.75, 1.13, p.y) * (1. - smoothstep(2.6, 3.6, p.y));
        float snow = smoothstep(.85, .99, max(N.y,0.)*.58 + drift + flake*.64 + dust*patches);
        vec3 frost = mix(vec3(.55,.68,.83), vec3(.96,.99,1.), light * .6 + .42*flake);
        gl_FragColor = vec4(mix(wood, frost, snow), 1.);
      }
    `,
  });
}

export function createTrunk(height: number) {
  const random = randomSource(9487);
  const group = new Group();
  const positions: number[] = [], uvs: number[] = [], indices: number[] = [];

  // Connect oval cross-sections, keeping bark grain aligned with each root.
  function surface(rows: number, sides: number, length: number, sample: (t: number, angle: number) => Vector3) {
    const start = positions.length / 3;
    for (let i = 0; i <= rows; i++) {
      for (let j = 0; j <= sides; j++) {
        const t = i / rows;
        const point = sample(t, tau * j / sides);
        positions.push(point.x, point.y, point.z);
        uvs.push(j / sides, t * length);
        if (i === rows || j === sides) continue;
        const a = start + i * (sides + 1) + j;
        const b = a + sides + 1;
        indices.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }

  surface(76, 72, height, (t, a) => {
    const y = t ** 1.8 * height - .07;
    const flare = Math.exp(-1.55 * y) * (.48 + .135 * Math.cos(a * 8));
    const radius = (.92 - .86*t**1.8 + flare) * (1 + .035*Math.cos(11*a + y*.7) + .023*Math.sin(19*a - y*.4));
    return new Vector3(radius * Math.cos(a), y, radius * Math.sin(a));
  });

  const mask = document.createElement('canvas');
  mask.width = mask.height = 512;
  const ctx = mask.getContext('2d')!;
  ctx.translate(256, 256);
  ctx.scale(32, 32);
  const base = ctx.createRadialGradient(0, 0, .6, 0, 0, 2.6);
  base.addColorStop(0, '#101526cd');
  base.addColorStop(1, '#10152600');
  ctx.fillStyle = base;
  ctx.fillRect(-3, -3, 6, 6);
  ctx.lineCap = 'round';
  ctx.filter = 'blur(5px)';
  ctx.strokeStyle = '#18233466';

  function root(nodes: Vector3[], size: number) {
    const path = new CatmullRomCurve3(nodes);
    const side = new Vector3();
    surface(34, 18, path.getLength(), (t, a) => {
      const center = path.getPoint(t);
      side.crossVectors(path.getTangent(t), up).normalize();
      const r = size * (1 - t) ** 1.08 * (1 + .075 * Math.sin(5*a + t*9));
      center.addScaledVector(side, Math.cos(a) * r);
      center.y += Math.sin(a) * r * .88 - .075 * t;
      return center;
    });
    const points = path.getPoints(20);
    points.slice(1).forEach((p, i) => {
      ctx.beginPath();
      ctx.moveTo(points[i].x, points[i].z);
      ctx.lineTo(p.x, p.z);
      ctx.lineWidth = size * 2.45 * (1 - i/20);
      ctx.stroke();
    });
  }

  for (let i = 0; i < 9; i++) {
    const a = tau * (i + random() * .42) / 9;
    const length = 4.32 + random() * 2.35;
    const bend = (random() - .5) * .66;
    // Let the front pair curve around Boà's seat, keeping the tips in place.
    const clearance = i === 2 ? -.2 : i === 3 ? .235 : 0;
    const at = (r: number, y: number, turn = 0) => {
      const angle = a + turn + clearance * Math.max(0, Math.min(1, 3.5 - r));
      return new Vector3(Math.cos(angle)*r, y, Math.sin(angle)*r);
    };
    const knee = at(length * .49, .07 + .16 * random(), bend);
    root([
      at(.31, 1.42), at(.97, .68), at(1.79, .21, bend*.38), knee,
      at(length*.77, .045, bend*.63), at(length, -.12, bend + .11),
    ], .70 + .34 * random());
    if (i % 3 !== 0) {
      const fork = bend + (i % 2 ? -.25 : .25);
      root([knee, at(length*.62, .09, fork), at(length*.82, .034, fork+.05), at(length*.91, -.1, fork)], .31);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const shadow = new Mesh(new PlaneGeometry(16, 16), new MeshBasicMaterial({
    map: new CanvasTexture(mask), transparent: true, depthWrite: false,
  }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = .012;
  group.add(new Mesh(geometry, barkMaterial()), shadow);
  return group;
}
