import {
  BufferGeometry, ConeGeometry, DataTexture, Float32BufferAttribute,
  Group, InstancedMesh, LinearFilter, Mesh, MeshBasicMaterial, Object3D,
  RedFormat, RepeatWrapping, ShaderMaterial, Vector3,
} from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { randomSource } from './random';

const noise = new ImprovedNoise();
const columns = 320;
export const islandRadius = 17.8;
const depth = 18;

export function rim(angle: number) {
  return islandRadius + 0.52 * Math.sin(3 * angle + 0.5) + 0.34 * Math.sin(7 * angle)
    + 0.22 * Math.cos(11 * angle) + 0.14 * Math.sin(23 * angle) + 0.06 * Math.cos(53 * angle);
}

// All surfaces share the same irregular rim and a duplicate seam for continuous UVs.
function rings(rows: number, sample: (angle: number, row: number) => Vector3) {
  const vertices: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= columns; j++) {
      const u = j / columns;
      const point = sample(u * 2 * Math.PI, i);
      vertices.push(point.x, point.y, point.z);
      uvs.push(u, i / rows);
      if (i === rows || j === columns) continue;
      const a = i * (columns + 1) + j;
      const b = a + columns + 1;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function glacier() {
  const rows = 92;
  return rings(rows, (angle, row) => {
    const t = row / rows;
    const h = t * t * (3 - 2 * t);
    const a = angle + t * 0.31 + 0.05 * Math.sin(angle * 5 + t * 8);
    const c = Math.cos(a), s = Math.sin(a);
    const band = Math.sin(Math.PI * t) ** 0.65;
    // Vertical fractures widen toward the middle and converge at one offset tip.
    const grooves = Math.abs(noise.noise(8 * c, 8 * s, 2 * t + 5));
    const strata = noise.noise(3.4 * c, 3.4 * s, 3 * t);
    const detail = noise.noise(28 * c, 28 * s, 5 * t);
    const shape = (1 - t ** 1.58) ** 1.04;
    const width = Math.max(0, (rim(angle) - 0.13) * shape +
      band * (strata * 2.9 - grooves * 2.6 + detail * 0.73 - 0.38));
    const y = -0.18 - depth * t + band * (
      noise.noise(6 * c, 6 * s, 4 * t) * 1.24 + detail * 0.42
    );
    return new Vector3(
      width * Math.cos(angle) + h * 1.28,
      y,
      width * Math.sin(angle) - h * 0.67,
    );
  });
}

function snowCap() {
  return rings(7, (angle, row) => {
    const edge = rim(angle);
    const ripple = Math.sin(angle * 37) * 0.04 + Math.sin(angle * 17) * 0.08;
    const drifts = 0.19 * noise.noise(11 * Math.cos(angle), 11 * Math.sin(angle), 2);
    // Keep all points inside the rounded lip at y = 0 for future buildings.
    const r = [0, edge - 0.62, edge - 0.23, edge, edge + 0.09, edge + 0.08, edge - 0.09, edge - 0.47][row];
    const y = [0, 0, 0, -0.055, -0.17, -0.31, -0.48, -0.61][row];
    const falloff = Math.max(0, (row - 2) / 5);
    return new Vector3(r * Math.cos(angle), y + falloff * (ripple + drifts), r * Math.sin(angle));
  });
}

const vertexShader = `
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vPosition = position;
    vNormal = normal;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const grain = `
  uniform sampler2D grainMap;
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;

  float noise2(vec2 p) {
    return texture2D(grainMap, p / 256.).r;
  }
  float fbm(vec2 p) {
    return noise2(p) * .52 + noise2(p * 2.07 + 5.) * .27
      + noise2(p * 4.31) * .14 + noise2(p * 9.12) * .07;
  }
`;

// Hand-tinted in display space to keep the blue light inside the glacier visible.
const iceShader = grain + `
  void main() {
    vec3 V = normalize(cameraPosition - vPosition);
    vec3 facet = normalize(cross(dFdx(vPosition), dFdy(vPosition)));
    vec3 N = normalize(mix(vNormal, facet, .38));
    vec2 p = vec2(vUv.x * 256., vUv.y * 19.);
    p.x += 8. * vUv.y + 5. * fbm(p * .12) + 1.2 * fbm(p * .75);
    p.y += fbm(p * .24);
    float ridges = fbm(p * vec2(1.6, .65));
    float fine = fbm(p * vec2(5., 1.5));
    float frost = fbm(vPosition.xy * 2. + vPosition.z * .7);
    float vein = abs(fbm(p * .36 + frost * .45) - .49);
    float crack = exp(-vein * 115.) * (.2 + .8 * fine);
    float streak = smoothstep(.52, .84, ridges * .78 + .22 * fine);
    float rim = pow(1. - max(dot(N, V), 0.), 2.6);
    float sun = max(dot(N, normalize(vec3(-.8, .28, .25))), 0.);
    float fill = max(dot(N, normalize(vec3(.82, .1, -.42))), 0.);
    float light = sun * .47 + fill * .32 + .72 * exp(-vUv.y * 6.);
    light += .12 * (frost - .5) + .2 * (ridges - .5) + .25 * rim;
    vec3 ice = mix(vec3(.008,.066,.205), vec3(.045,.395,.655), smoothstep(-.1,.54,light));
    ice = mix(ice, vec3(.32,.85,1.), smoothstep(.40,1.07,light));
    ice += vec3(.35,.68,.85) * (streak * .72 + crack * .43 + fine * .08) * (.36 + light);
    ice += vec3(.51,.8,.97) * (rim * .42 + .35 * pow(sun, 12.));
    ice += vec3(.15,.38,.5) * pow(vUv.y, 5.);
    gl_FragColor = vec4(ice, 1.);
  }
`;

const snowShader = grain + `
  void main() {
    vec2 p = vPosition.xz;
    float d = length(p);
    vec3 N = normalize(vNormal);
    float crystal = noise2(p * 98.);
    float drift = fbm(p * 1.45) + .14 * noise2(p * 16.);
    float light = clamp(.24 + .55 * N.y - .19 * N.x + .11 * drift, 0., 1.);
    vec3 snow = mix(vec3(.26,.57,.85), vec3(.94,.99,1.), light);
    float shade = smoothstep(3.2, 10.4, d + (drift - .5) * 1.6);
    float moon = smoothstep(4., 9., length(p - vec2(2.7, -1.8)) + drift);
    snow *= mix(vec3(.50,.63,.79), vec3(.84,.94,1.), shade);
    snow *= mix(vec3(.76,.85,.97), vec3(1.), moon);
    float glow = exp(-pow(abs(d-7.) * .58, 2.)) * (.24 + .76 * fbm(p * 1.1));
    snow += vec3(.14,.09,.12) * glow;
    snow += .065 * (drift - .55) + .032 * (crystal - .5);
    snow += .17 * smoothstep(.94, 1., crystal) * shade;
    gl_FragColor = vec4(snow, 1.);
  }
`;

export function createIsland() {
  const island = new Group();
  const random = randomSource(204);
  const pixels = Uint8Array.from({ length: 256 * 256 }, () => random() * 256);
  const grainMap = new DataTexture(pixels, 256, 256, RedFormat);
  grainMap.minFilter = grainMap.magFilter = LinearFilter;
  grainMap.wrapS = grainMap.wrapT = RepeatWrapping;
  grainMap.needsUpdate = true;
  const uniforms = { grainMap: { value: grainMap } };
  island.add(
    new Mesh(glacier(), new ShaderMaterial({ vertexShader, fragmentShader: iceShader, uniforms })),
    new Mesh(snowCap(), new ShaderMaterial({ vertexShader, fragmentShader: snowShader, uniforms })),
  );

  const icicles = new InstancedMesh(new ConeGeometry(1, 1, 6), new MeshBasicMaterial({ color: 0x91d6f6 }), 230);
  const transform = new Object3D();
  for (let i = 0; i < icicles.count; i++) {
    const a = random() * Math.PI * 2;
    const r = rim(a) - .055;
    const length = .19 + random() ** 3 * 1.2;
    const width = .022 + length * .067;
    transform.position.set(r * Math.cos(a), -.28 - length * .5, r * Math.sin(a));
    transform.rotation.set(Math.PI + random() * .08, a, .07 * random());
    transform.scale.set(width, length, width);
    transform.updateMatrix();
    icicles.setMatrixAt(i, transform.matrix);
  }
  island.add(icicles);
  return island;
}
