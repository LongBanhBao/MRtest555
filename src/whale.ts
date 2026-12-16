import {
  BufferGeometry, Euler, Float32BufferAttribute, InstancedMesh, Matrix4, Mesh,
  ShaderMaterial, SphereGeometry, Vector3,
} from 'three';

const tau = Math.PI * 2;
const jointCount = 10;
const shoulder = .28;
const spineStep = .38;
export const orbitX = 13.4, orbitZ = 10.6;
const strokeRate = tau / 2.45;
// Star centre in the whale's local frame during the embrace.
export const cradle = new Vector3(1.6, -2.2, 0);

// Local +X points towards the nose. Each surface is a series of closed
// cross sections, sharing normals all the way around the seam.
function whaleGeometry() {
  const positions: number[] = [], sections: number[] = [], indices: number[] = [];
  function loft(rows: number, sides: number, part: number,
    sample: (t: number, c: number, s: number) => number[]) {
    const first = positions.length / 3;
    for (let i = 0; i <= rows; i++) {
      const t = .5 - .5 * Math.cos(Math.PI * i / rows);
      for (let j = 0; j < sides; j++) {
        const a = tau * j / sides;
        positions.push(...sample(t, Math.cos(a), Math.sin(a)));
        sections.push(part, t);
        if (i === rows) continue;
        const v = first + i * sides + j;
        const next = first + i * sides + (j + 1) % sides;
        indices.push(v, v + sides, next, next, v + sides, next + sides);
      }
    }
  }

  // Round forehead and a long, tapering tail stock.
  loft(88, 64, 0, (t, c, s) => {
    const x = 3.25 - 6.48 * t;
    const back = Math.max(0, (1.45 - x) / 4.68);
    const radius = x > 1.45
      ? Math.sqrt(Math.max(0, 1 - ((x - 1.45) / 1.8) ** 2))
      : .087 + .913 * Math.cos(back * Math.PI / 2) ** 2;
    return [x, 1.37 * radius * c, 1.46 * radius * s];
  });

  for (const side of [-1, 1]) {
    // Rounded paddles sweep backwards, with their roots inside the chest.
    loft(32, 24, 1, (t, c, s) => {
      const arch = Math.sqrt(1 - t * t);
      const chord = side * s * (.35 + .38 * t) * arch;
      const thickness = c * .155 * arch;
      return [
        .5 - 1.52 * t - .35 * t * t + chord,
        -.17 - .7 * t - .38 * t * t + thickness,
        side * (1.05 + 1.66 * t + .68 * chord + .55 * thickness),
      ];
    });
    // The two flukes share a root and leave a V at the trailing edge.
    loft(36, 22, 2, (t, c, s) => {
      const leading = -2.88 - 1.42 * t ** 1.78;
      const trailing = -3.52 - .78 * t - .26 * Math.sin(Math.PI * t);
      return [
        (leading + trailing + side * s * (leading - trailing)) * .5,
        .18 * t * t + .135 * c * (1 - t ** 2),
        side * t * 1.65,
      ];
    });
  }

  loft(24, 16, 3, (t, c, s) => [
    -1.17 - .9 * t + .12 * Math.sin(t * Math.PI) - .55 * (1 - t) ** .65 * s,
    .37 + .67 * t,
    .15 * c * (1 - t),
  ]);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('section', new Float32BufferAttribute(sections, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const vertexShader = `
  attribute vec2 section;
  uniform mat4 spine[${jointCount}];
  uniform float beat;
  uniform float hug;
  uniform vec3 cradle;
  varying vec2 part;
  varying vec3 skin;
  varying vec3 n;
  varying vec3 viewDir;
  varying float starlight;

  mat2 rotate2d(float a) {
    return mat2(cos(a), sin(a), -sin(a), cos(a));
  }

  void main() {
    skin = position;
    part = section;
    vec3 pos = position;
    vec3 norm = normal;
    if (section.x == 1.) {
      // Sweep each fin forward at the shoulder before curling the tip in.
      float side = sign(pos.z);
      float a = side * (.25 * sin(beat + 1.45 - .82 * section.y) - .06 * side * cos(beat));
      vec3 pivot = vec3(.5, -.17, side * 1.05);
      mat2 sweep = rotate2d(-side * 1.08 * smoothstep(0., .82, hug));
      float fold = smoothstep(.22, 1., hug);
      mat2 paddle = rotate2d(mix(a, side * (.14 + 1.2 * section.y), fold));
      pos -= pivot;
      pos.xz = sweep * pos.xz;
      pos.yz = paddle * pos.yz;
      pos += pivot;
      norm.xz = sweep * norm.xz;
      norm.yz = paddle * norm.yz;
    } else {
      float s = clamp((${shoulder} - pos.x) / ${spineStep}, 0., ${jointCount - 1}.);
      int j = min(int(s), ${jointCount - 2});
      mat4 pose = spine[j] + (spine[j+1] - spine[j]) * (s - float(j));
      pos = (pose * vec4(pos, 1.)).xyz;
      norm = mat3(pose) * norm;
    }
    vec3 toStar = cradle - pos;
    starlight = hug * (.28 + max(0., dot(norm, normalize(toStar)))) / (1. + dot(toStar, toStar));
    vec4 world = modelMatrix * vec4(pos, 1.);
    n = mat3(modelMatrix) * norm;
    viewDir = cameraPosition - world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = `
  varying vec2 part;
  varying vec3 skin;
  varying vec3 n;
  varying vec3 viewDir;
  varying float starlight;
  uniform float blink;

  float disc(vec2 p, vec2 radius) {
    float d = length(p / radius);
    float aa = max(.01, fwidth(d) * .57);
    return 1. - smoothstep(1. - aa, 1. + aa, d);
  }

  vec3 face(vec3 color) {
    // Angular coordinates keep the eyes and smile wrapped around the snout.
    float u = 1.46 * atan(abs(skin.z) * 1.8, (skin.x - 1.45) * 1.46);
    vec2 p = vec2(u, skin.y);
    vec2 eye = p - vec2(1.045, .079);
    vec2 cheek = p - vec2(1.3, -.207);
    color = mix(color, vec3(1., .49, .66), .85 * exp(-dot(cheek * vec2(4., 13.), cheek * vec2(4., 13.))));
    color = mix(color, vec3(1., .73, .75), .48 * disc(cheek, vec2(.15, .042)));

    vec3 ink = vec3(.036, .064, .165);
    float brow = disc(vec2(eye.x, eye.y - .39 + 1.02 * eye.x * eye.x), vec2(.144, .023));
    color = mix(color, ink, .8 * brow);
    vec2 q = vec2(eye.x, (eye.y + blink * (.03 + eye.x * eye.x * 1.85)) / (1. - .9 * blink));
    vec3 iris = mix(ink, vec3(.09, .55, .86), .82 * smoothstep(.015, .22, -q.y));
    iris = mix(iris, vec3(.015, .034, .088), disc(q - vec2(0., .04), vec2(.162, .178)));
    float spark = disc(q - vec2(.055, .087), vec2(.063)) + disc(q + vec2(.077, .043), vec2(.029));
    iris = mix(iris, vec3(1.), min(1., spark) * (1. - blink));
    color = mix(color, iris, disc(q, vec2(.199, .242)));

    float curve = u * u / .19;
    float edge = max(p.y + .173 - .084 * curve, -.338 + .249 * curve - p.y);
    float aa = max(.004, fwidth(edge) * .55);
    vec3 mouth = mix(ink, vec3(1., .43, .56), disc(p - vec2(0., -.36), vec2(.33, .101)));
    return mix(color, mouth, 1. - smoothstep(.012 - aa, .012 + aa, edge));
  }

  void main() {
    vec3 N = normalize(n);
    vec3 V = normalize(viewDir);
    vec3 L = normalize(vec3(-.46, .89, .38));
    float rim = pow(1. - clamp(dot(N, V), 0., 1.), 2.4);
    float moon = max(dot(N, L), 0.);
    vec3 blue = mix(vec3(.085, .27, .68), vec3(.16, .68, .99), smoothstep(-.35, .86, N.y));
    blue = mix(blue, vec3(.39, .87, 1.), .51 * moon);
    vec3 color = blue;
    if (part.x < .5) {
      float x = skin.x;
      float lip = -.06 - .37 * smoothstep(-3., 1.1, x) + .275 * smoothstep(1.92, 3.25, x);
      float aa = max(.008, fwidth(skin.y) * .63);
      float bib = 1. - smoothstep(lip - aa, lip + aa, skin.y);
      vec3 pearl = mix(vec3(.55, .73, .97), vec3(.99, 1., 1.), .62 + .36 * N.y + .22 * moon);
      float pleat = sin(6.8 * skin.z * (1. + .11 * x));
      pearl -= vec3(.085, .045, .018) * exp(-27. * pleat * pleat) * smoothstep(-1., 1., x);
      color = mix(color, pearl, bib);

      vec2 p = vec2(x, atan(skin.y, abs(skin.z)));
      float spots = disc(p - vec2(1.49, .67), vec2(.16, .083));
      spots += disc(p - vec2(1.22, .85), vec2(.086, .057));
      spots += disc(p - vec2(.86, .52), vec2(.091, .049));
      spots += disc(p - vec2(.38, .69), vec2(.145, .073));
      spots += disc(p - vec2(-.18, .45), vec2(.106, .067));
      spots += disc(p - vec2(-.72, .55), vec2(.073, .054));
      color = mix(color, vec3(.72, .98, 1.), .78 * spots);
    } else {
      color = mix(blue, vec3(.23, .84, 1.), .13 + .42 * part.y);
      color *= .77 + .23 * smoothstep(0., .74, part.y);
    }
    color += vec3(.22, .38, .48) * rim + vec3(.25, .27, .23) * pow(max(dot(N, normalize(V+L)), 0.), 39.);
    if (part.x < .5 && skin.x > 1.46 && abs(skin.y) < .7) color = face(color);
    gl_FragColor = vec4(color + starlight * vec3(.38, .19, .04), 1.);
  }
`;

export function orbitAngle(time: number) {
  return tau * time / 16 - .86 + .021 * Math.sin(strokeRate * time);
}

export function orbitSpeed(time: number) {
  return tau / 16 + .021 * strokeRate * Math.cos(strokeRate * time);
}

function orbit(time: number, point: Vector3, phase: number) {
  const beat = strokeRate * time;
  const a = orbitAngle(time) + phase;
  const y = 14.1 - 3.85 * Math.cos(a + .26) + 1.28 * Math.sin(2 * a + .05);
  point.set(orbitX * Math.sin(a), y + .19 * Math.sin(beat), orbitZ * Math.cos(a));
  return a;
}

// A small breath of bubbles rises from where the whale surfaced.
function createBubbles() {
  const bubbles = new InstancedMesh(new SphereGeometry(1, 16, 12), new ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `
      varying vec3 n;
      void main() {
        n = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec3 n;
      void main() {
        vec3 N = normalize(n);
        float rim = pow(1. - max(N.z, 0.), 1.2);
        float glint = pow(max(0., dot(N, normalize(vec3(-.48,.52,.7)))), 38.);
        vec3 tint = mix(vec3(.72,.61,1.), vec3(.29,.92,1.), .5 + .5 * N.y);
        gl_FragColor = vec4(tint + glint, .06 + .8 * rim + glint);
      }
    `,
  }), 4);
  bubbles.frustumCulled = false;
  const center = new Vector3(), matrix = new Matrix4();
  const sizes = [.165, .088, .22, .12];
  function update(time: number, phase: number) {
    bubbles.count = 0;
    for (let i = 0; i < sizes.length; i++) {
      const age = (time + 1.45 - i * .36) % 4.9;
      if (age > 2.6) continue;
      const a = orbit(time - age, center, phase);
      center.x += Math.cos(a) * (1.15 + .55 * age) + .25 * Math.sin(age * 2 + i);
      center.z -= Math.sin(a) * (1.15 + .55 * age);
      center.y += 1.27 + age * (1.55 + .16 * i);
      const size = sizes[i] * Math.min(1, age * 4, (2.6 - age) * 1.5);
      matrix.makeScale(size, size, size).setPosition(center);
      bubbles.setMatrixAt(bubbles.count++, matrix);
    }
    bubbles.instanceMatrix.needsUpdate = true;
  }
  return { bubbles, update };
}

export function createWhale() {
  const spine = Array.from({ length: jointCount }, () => new Matrix4());
  const uniforms = {
    spine: { value: spine }, beat: { value: 0 }, blink: { value: 0 },
    hug: { value: 0 }, cradle: { value: cradle },
  };
  const whale = new Mesh(whaleGeometry(), new ShaderMaterial({ uniforms, vertexShader, fragmentShader }));
  const breath = createBubbles();
  const rotation = new Euler();
  const pivot = new Vector3();
  const shift = new Vector3();

  function update(time: number, phase = 0, power = 1, hug = 0) {
    const beat = strokeRate * time;
    const a = orbit(time, whale.position, phase);
    const dx = orbitX * Math.cos(a), dz = -orbitZ * Math.sin(a);
    const dy = 3.85 * Math.sin(a + .26) + 2.56 * Math.cos(2 * a + .05);
    const pitch = Math.atan2(dy, Math.hypot(dx, dz)) + .085 * Math.cos(beat);
    const bank = .14 + .115 * Math.sin(a * 2 + .45) + .08 * Math.sin(beat);
    whale.rotation.set(bank, Math.atan2(-dz, dx), pitch, 'YZX');
    uniforms.beat.value = beat;
    uniforms.hug.value = hug;
    const lid = (time + 1.7) % 5.35 - 2.675;
    uniforms.blink.value = Math.exp(-lid * lid * 128);
    breath.update(time, phase);

    // Carry the stroke along the spine. Each joint shares the previous
    // joint's endpoint so the tail bends without stretching the body.
    for (let i = 1; i < jointCount; i++) {
      const t = i / (jointCount - 1);
      const angle = t * (.25 + .59 * t) * Math.sin(beat - 2.55 * t);
      rotation.set(.29 * t, -.32 * t, angle * power, 'YZX');
      pivot.set(shoulder - (i - .5) * spineStep, 0, 0);
      shift.copy(pivot).applyMatrix4(spine[i - 1]);
      spine[i].makeRotationFromEuler(rotation);
      spine[i].setPosition(shift.sub(pivot.applyMatrix4(spine[i])));
    }
  }
  update(0);
  return { whale, bubbles: breath.bubbles, spine, update };
}
