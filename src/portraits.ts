import {
  BufferGeometry, Group, Points, ShaderMaterial, Uint16BufferAttribute, Uint8BufferAttribute, Vector3,
} from 'three';
import cloudUrl from './portraits.bin?url';

// The only inputs are coordinates and individual emitter colours. Scatter
// into a shell, settle into the silhouette, then break apart under gravity.
const vertexShader = `
  attribute vec4 pigment;
  uniform vec3 anchor, accent;
  uniform float age, height, ratio, rows, phase;
  varying vec3 light;
  varying vec4 shape;

  float hash(float v) {
    return fract(52.982 * fract(v * .06711 + v * v * .005837));
  }

  void main() {
    vec2 uv = position.xy;
    float seed = float(gl_VertexID) + 1.;
    float a = fract(seed * .618034 + phase);
    float b = hash(mod(seed, 919.) + phase);
    float c = fract(seed * .75487766);
    float fine = pigment.w;
    float clock = age * 5.5;
    float angle = 6.283185 * a;
    float t = clamp((age - .026 * c) / .172, 0., 1.);
    float gather = smoothstep(.19, 1., t);
    float depart = smoothstep(.626 + .106*b + .08*(1.-uv.y), .99, age);
    float lift = sin(3.1 * clock + phase) * .009;
    float shell = (.29 + .32 * b) * (1. - exp(-7. * t));
    float turn = angle + .51 * t;
    vec3 spark = vec3(cos(turn), sin(turn), (c - .5) * 1.75) * shell;
    vec3 target = vec3((uv.x - .5)*ratio, .5 - uv.y + lift, (c - .5) * .003);
    float flutter = sin(5. * clock + 11. * uv.x + b * 2.);
    float hem = smoothstep(.48, 1., uv.y);
    target.x += hem * .018 * flutter;
    target.y += hem * .014 * sin(4. * clock + uv.x * 18.);
    // Loose sparks peel away from the hem throughout the hold.
    float drift = fract(clock*.63 + a*71.);
    float dust = step(.91,b) * smoothstep(.54,.79,uv.y) * (1.-fine);
    target.xy += dust * drift * vec2(.088*flutter + .115*(c-.5), -.2*drift);
    vec3 p = mix(spark, target, gather);
    p += vec3((b-.5)*.91 + .14*flutter, .14*c - (.81 + b)*depart, .6*c - .3)*depart;
    p.z += .055 * (1.-length(uv-.5));
    vec3 world = vec3(anchor.xy, 0.) + p * anchor.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(world,1.);

    float shimmer = .5 + .5 * sin(clock * (5. + 3.*a) + c*97.);
    float fill = smoothstep(.75, 1., gather) * (1. - smoothstep(0., .12, depart));
    float flash = pow(shimmer, 9.) * (1.-fine) * smoothstep(.75,1.,b);
    float twinkle = mix(.65 + shimmer*.42, .98, fine) + flash;
    float fade = smoothstep(.003, .065, age) * (1.-smoothstep(.77 + .16*a, 1., age));
    fade *= mix(.19, 1., max(gather,depart));
    fade *= 1. - fill * dust * smoothstep(.62,1.,drift);
    // Dense, small beads around the eyes preserve contrast on narrow screens.
    float spacing = height * anchor.z / rows;
    float size = spacing * mix(1.65, 1.14, fine) * (1. - .44 * dust * fill);
    float flare = step(.976, a) * (1.-fine) * pow(shimmer, 6.);
    size *= 1. + flare*3.2 + .15*shimmer;
    gl_PointSize = max(1.6, size * mix(.69, 1., fill));
    vec3 color = pigment.rgb;
    float luma = dot(color, vec3(.27,.62,.11));
    color = max(vec3(0.), (color-.5)*1.18+.45);
    color = mix(color, color*accent*1.07, (.11 + .61*hem)*(1.-fine));
    color += accent * (.054 + .054*hem) * (1.-fine);
    color += vec3(.052,.055,.074) * (1.-luma);
    vec3 fire = mix(accent, vec3(1.,.87,.56), c*c);
    color = mix(color, fire, dust);
    light = mix(fire*1.32, color, fill) * twinkle;
    light += fire * (flash * .46 + flare);
    shape = vec4(fade, fine * fill, flare, mix(.74, 1., fill));
    #ifdef HALO
      // Pool a small subset of the embers into a soft aureole. Keep it
      // behind the sharp cores so the radiance never washes out the eyes.
      gl_PointSize = max(2., height * anchor.z * .19);
      light = mix(accent,vec3(1.,.87,.6),.26*c);
      shape.x *= .296 * (1.-.82*fine);
    #endif
  }
`;

const fragmentShader = `
  varying vec3 light;
  varying vec4 shape;
  void main() {
    vec2 p = abs(gl_PointCoord-.5) * 2.;
    float d2 = dot(p,p);
    #ifdef HALO
      gl_FragColor = vec4(light * shape.x * exp(-4.*d2), 0.);
      return;
    #endif
    float core = mix(exp(-2.94*d2), 1.-smoothstep(.32,1.,d2), shape.y);
    float ray = shape.z * exp(-10.*min(p.x,p.y) - 1.5*max(p.x,p.y));
    float alpha = min(1., core * 1.32 + ray) * shape.x;
    vec3 color = light * (alpha + .73 * ray * shape.x);
    gl_FragColor = vec4(color, alpha * shape.w);
  }
`;

export interface Portrait {
  anchor: Vector3;
  accent: Vector3;
}

// Records are stored in C1–5, B1–9, A1–11 order. Each contains a header,
// normalized XY positions, then RGBA (the fourth byte selects fine points).
export function loadPortraits(waves: Portrait[][]) {
  const group = new Group();
  const clouds = waves.map(() => new Group());
  group.add(...clouds);
  const clocks = waves.map(() => ({ value: 0 }));
  const height = { value: 1 };
  async function load() {
    const url = new URL(cloudUrl, document.baseURI);
    url.searchParams.set('v', '1');
    const response = await fetch(url);
    if (response.status !== 200) throw new Error('Unable to load portrait particles');
    const data = await response.arrayBuffer();
    let offset = 0;
    waves.forEach((portraits, wave) => {
      portraits.forEach(({ anchor, accent }, i) => {
        const [count, ratio, rows] = new Float32Array(data, offset, 3);
        offset += 12;
        const xy = new Uint16Array(data, offset, count * 2);
        const positions = new Uint16BufferAttribute(count * 3, 3, true);
        for (let k = 0; k < count; k++) {
          positions.array[3*k] = xy[2*k];
          positions.array[3*k+1] = xy[2*k+1];
        }
        offset += 4 * count;
        const geometry = new BufferGeometry();
        geometry.setAttribute('position', positions);
        geometry.setAttribute('pigment', new Uint8BufferAttribute(new Uint8Array(data,offset,4*count),4,true));
        offset += 4 * count;
        const uniforms = {
          anchor: { value: anchor }, accent: { value: accent }, age: clocks[wave], height,
          phase: { value: i*2.4 }, ratio: { value: ratio }, rows: { value: rows },
        };
        const points = new Points(geometry, new ShaderMaterial({
          uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false, premultipliedAlpha: true,
        }));
        points.frustumCulled = false;
        points.renderOrder = -1;
        const halos = new BufferGeometry();
        halos.setAttribute('position', positions);
        halos.setAttribute('pigment', geometry.getAttribute('pigment'));
        halos.setIndex(Array.from({length: Math.floor(count / 43)}, (_, k) => k * 43));
        const glow = new Points(halos, new ShaderMaterial({
          uniforms, vertexShader, fragmentShader, defines: { HALO: 1 },
          transparent: true, depthWrite: false, premultipliedAlpha: true,
        }));
        glow.frustumCulled = false;
        glow.renderOrder = -3;
        points.add(glow);
        clouds[wave].add(points);
      });
    });
  }
  // Loading is independent of scene setup. A failed request cannot blank the island.
  void load().catch(error => console.warn(error));
  function update(wave: number, age: number, pixels: number) {
    clouds[wave].visible = age > 0 && age < 1;
    clocks[wave].value = age;
    height.value = pixels;
  }
  return { group, update };
}
