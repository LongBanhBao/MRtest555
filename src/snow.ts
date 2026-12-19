import {
  BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Float32BufferAttribute,
  InstancedMesh, Mesh, MeshDepthMaterial, OrthographicCamera, Points, Scene,
  ShaderMaterial, WebGLRenderTarget, type WebGLRenderer,
} from 'three';
import { islandRadius } from './island';
import { randomSource } from './random';

// Capture the highest solid surface once, including the cutouts between
// needles. The empty sky has value zero, distinct from the snowy ground.
function captureSurface(renderer: WebGLRenderer, scene: Scene) {
  const half = islandRadius + 2;
  const size = 512;
  const camera = new OrthographicCamera(-half, half, half, -half, 0, 30);
  camera.position.y = 28;
  camera.rotation.x = -Math.PI / 2;
  const solids = new Scene();
  solids.background = new Color(0);
  const depth = new MeshDepthMaterial({ side: DoubleSide });
  scene.updateMatrixWorld();
  scene.traverseVisible(object => {
    if (!(object instanceof Mesh) || object.material.transparent) return;
    const mesh = object.clone(false);
    mesh.matrixAutoUpdate = false;
    mesh.matrix.copy(object.matrixWorld);
    const { map, alphaTest } = object.material;
    mesh.material = alphaTest ? new MeshDepthMaterial({ map, alphaTest, side: DoubleSide }) : depth;
    solids.add(mesh);
  });
  const target = new WebGLRenderTarget(size, size);
  const pixels = new Uint8Array(size * size * 4);
  const previousTarget = renderer.getRenderTarget();
  renderer.setRenderTarget(target);
  renderer.render(solids, camera);
  renderer.readRenderTargetPixels(target, 0, 0, size, size, pixels);
  renderer.setRenderTarget(previousTarget);
  target.dispose();
  solids.children.forEach(mesh => {
    if (mesh instanceof InstancedMesh) mesh.dispose();
    if (mesh instanceof Mesh && mesh.material !== depth) mesh.material.dispose();
  });
  depth.dispose();

  return (x: number, z: number) => {
    const col = Math.floor((half + x) * size / (2 * half));
    const row = Math.floor((half - z) * size / (2 * half));
    if (col < 0 || col >= size || row < 0 || row >= size) return -Infinity;
    const value = pixels[4 * (row * size + col)];
    return value ? camera.position.y - camera.far * (1 - value / 255) : -Infinity;
  };
}

const airSpan = 112;
const vertexShader = `
  uniform float seconds;
  uniform float height;
  uniform float islandSize;
  attribute vec2 traits;
  attribute float settled;
  varying vec4 flake;
  varying vec3 light;
  varying vec2 tilt;

  void main() {
    float seed = traits.y;
    vec3 p = position;
    float fade;
    if (settled < 0.) {
      // Tile open-air flakes in world space around a point ahead of the
      // viewer. Fade before wrapping so panning never drags the snow along.
      vec3 back = vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z);
      vec3 centre = cameraPosition - 52. * back;
      float wind = seconds * .47 + seed;
      p += vec3(.72 * sin(wind), -seconds * (.96 + .32 * cos(seed * 3.)), .6 * cos(wind));
      const float span = ${airSpan}.;
      vec3 local = mod(p - centre + .5 * span, span) - .5 * span;
      p = centre + local;
      fade = 1. - smoothstep(.375 * span, .5 * span, length(local));
      // Only the collision-aware flakes should land on the island.
      fade *= smoothstep(islandSize + 2., islandSize + 9., length(p.xz));
    } else {
      fade = smoothstep(-53., -35., p.y) * (1. - smoothstep(42., 60., p.y));
    }
    vec4 view = modelViewMatrix * vec4(p, 1.);
    float depth = -view.z;
    float flutter = sin(seconds * .86 + seed);
    float turn = seed + seconds * (.11 + .3 * sin(seed * 5.)) + flutter * .34;
    float gleam = pow(.5 + .5 * sin(seed * 17. + seconds * (1.1 + .52 * sin(seed))), 8.);
    float rest = smoothstep(.0, .13, settled);
    float landing = smoothstep(.0, .08, settled) * (1. - smoothstep(.08, .4, settled));
    fade *= smoothstep(7., 28., depth) * (1. - smoothstep(.14, 1., settled));
    float pixels = height * projectionMatrix[1][1] / (2. * max(depth, 1.));
    float size = clamp(traits.x * pixels, 1.8, height * .029);
    size = mix(size, clamp(pixels * (.23 + .22 * landing), 3., 12.), rest);
    float crystal = smoothstep(7., 14., size) * (1. - rest);
    float glow = .55 + .12 * sin(seed * 31.) + .33 * gleam + .45 * landing;
    // Let the projected crystal tilt in the breeze as the camera orbits.
    float yaw = seed * 3. + .32 * seconds + flutter;
    vec3 normal = normalMatrix * normalize(vec3(cos(yaw), .74 + .5 * flutter, sin(yaw)));
    tilt = normalize(normal.xy + .00001) * sqrt(.68 * (1. - abs(normal.z)));
    flake = vec4(turn, crystal, 1. / size, .5 + .5 * sin(seed * 7.));
    light = vec3(fade * glow, gleam * (1. - .58 * crystal) + landing, rest);
    gl_PointSize = size * 2.8;
    gl_Position = projectionMatrix * view;
  }
`;

const fragmentShader = `
  varying vec4 flake;
  varying vec3 light;
  varying vec2 tilt;
  float twig(vec2 p, vec2 start, vec2 end) {
    vec2 branch = end - start;
    float t = clamp(dot(p - start, branch) / dot(branch, branch), 0., 1.);
    return length(p - start - t * branch);
  }
  void main() {
    vec2 uv = (gl_PointCoord - .5) * vec2(2.8, -2.8);
    float r = length(uv);
    if (r > 1.4) discard;
    float snow = exp(-10. * r * r);
    // Fold into twelve sectors to draw a rotating, six-armed crystal.
    // At a distance the fine branches dissolve into a soft fleck.
    if (flake.y > .0) {
      vec2 plane = uv + tilt * dot(tilt, uv);
      float angle = mod(atan(plane.y, plane.x + .00001) + flake.x, 1.047198) - .523599;
      vec2 p = vec2(cos(angle), abs(sin(angle))) * length(plane);
      float joint = mix(.21, .325, flake.w);
      float d = twig(p, vec2(0.), vec2(.48, 0.));
      d = min(d, twig(p, vec2(joint, 0.), vec2(.39, .11 + .05 * flake.w)));
      d = min(d, twig(p, vec2(.135, 0.), vec2(joint, .062 + .058 * flake.w)));
      d = min(d, abs(p.x - .095));
      float arms = 1. - smoothstep(.003, .029 + .94 * flake.z, d);
      snow = mix(snow, .9 * arms + .49 * exp(-17. * r * r), flake.y);
    }
    float ray = exp(-min(abs(uv.x), abs(uv.y)) * 22. - 2.5 * r);
    float halo = (.21 + .25 * light.y) * exp(-2.65 * r * r) + light.y * ray;
    vec3 color = mix(vec3(.40, .72, 1.), vec3(1.), min(1., snow + .36 * light.y + light.z));
    gl_FragColor = vec4(color, min(1., (snow + halo) * light.x) * (1. - smoothstep(.96, 1.4, r)));
  }
`;

export function createSnow(renderer: WebGLRenderer, scene: Scene) {
  const surface = captureSurface(renderer, scene);
  const random = randomSource(2412);
  const count = 2100;
  const total = count + 1500;
  const geometry = new BufferGeometry();
  const positions = new Float32BufferAttribute(total * 3, 3).setUsage(DynamicDrawUsage);
  const settled = new Float32BufferAttribute(total, 1).setUsage(DynamicDrawUsage);
  const traits = new Float32BufferAttribute(total * 2, 2);
  geometry.setAttribute('position', positions);
  geometry.setAttribute('settled', settled);
  geometry.setAttribute('traits', traits);
  const uniforms = { seconds: { value: 0 }, height: { value: 1 }, islandSize: { value: islandRadius } };
  const points = new Points(geometry, new ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false,
  }));
  points.frustumCulled = false;

  // A few more particles near the island make individual landings visible.
  const flakes = Array.from({ length: count }, (_, i) => {
    const size = random() < .065 ? .43 + random() * .46 : .09 + .24 * random() ** 1.75;
    const phase = random() * 2 * Math.PI;
    traits.setXY(i, size, phase);
    return {
      radius: i < 280 ? islandRadius + 3 : 78,
      speed: (.66 + .74 * random()) * (1 - .32 * size),
      phase, sway: .38 + .46 * random(),
    };
  });

  function spawn(i: number, initial: boolean) {
    const radius = flakes[i].radius * Math.sqrt(random());
    const angle = random() * 2 * Math.PI;
    const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius;
    const bottom = Math.max(-53, surface(x, z) + .08);
    positions.setXYZ(i, x, initial ? bottom + random() * (60 - bottom) : 60, z);
    settled.setX(i, 0);
  }
  for (let i = 0; i < count; i++) spawn(i, true);
  // A negative rest time identifies the extra flakes animated entirely on the GPU.
  for (let i = count; i < total; i++) {
    positions.setXYZ(i, airSpan * random(), airSpan * random(), airSpan * random());
    settled.setX(i, -1);
    traits.setXY(i, .1 + .32 * random() ** 2, random() * Math.PI * 2);
  }

  function update(delta: number, height: number) {
    uniforms.height.value = height;
    if (delta <= 0) return;
    uniforms.seconds.value += delta;
    const time = uniforms.seconds.value;
    const breeze = .2 * Math.sin(time * .24);
    for (let i = 0; i < count; i++) {
      const { speed, phase, sway } = flakes[i];
      const rest = settled.getX(i);
      if (rest > 0) {
        const age = rest + delta / (2.6 + sway);
        if (age >= 1) spawn(i, false);
        else settled.setX(i, age);
        continue;
      }

      const drift = Math.sin(time * sway * .81 + phase * 3);
      const x = positions.getX(i) + delta * (breeze + .36 * Math.cos(time * sway + phase));
      const z = positions.getZ(i) + delta * .29 * drift;
      const previous = positions.getY(i);
      const y = previous - delta * speed * (1 + .13 * drift);
      const hit = surface(x, z) + .045;
      if (y < -53) {
        spawn(i, false);
      } else if (y <= hit && previous >= -2) {
        // Stop at first contact, without jumping up when drifting sideways
        // into a higher branch. A flake outside the rim keeps falling.
        positions.setXYZ(i, x, Math.min(previous, hit), z);
        settled.setX(i, .001);
      } else {
        positions.setXYZ(i, x, y, z);
      }
    }
    positions.addUpdateRange(0, count * 3);
    settled.addUpdateRange(0, count);
    positions.needsUpdate = settled.needsUpdate = true;
  }
  return { points, update };
}
