import {
  AdditiveBlending, BufferGeometry, ExtrudeGeometry, Float32BufferAttribute, Group,
  MathUtils, Mesh, Path, Points, ShaderMaterial, Shape, Vector3,
} from 'three';
import { randomSource } from './random';

const { smoothstep, lerp } = MathUtils;
const { sin, cos, exp } = Math;
export const halfSpan = 19;
const baseline = 31.6, arch = 3.6;
// A continuous tow path, vertical at the foot of the climb, becoming a
// shallow arch over the star. The last six units carry Boà clear of the S.
export function towPath(s: number, point: Vector3) {
  const d = Math.max(0, -halfSpan - s);
  const x = MathUtils.clamp(s, -halfSpan, halfSpan);
  const slope = 2 * arch / halfSpan;
  const ahead = Math.max(0, s - halfSpan);
  return point.set(
    x - 8 * (1 - exp(-d / 8)) + ahead,
    baseline - arch * (x / halfSpan) ** 2 - d + (1 - slope) * 7 * (1 - exp(-d / 7))
      + ahead * (.074 * ahead - slope),
    2 + 14 * smoothstep(d, 0, 29) + 2.7 * smoothstep(ahead, 0, 6),
  );
}

// Custom small capitals in a 100-unit em. Each row is a line, quadratic
// or cubic segment. R and A have a second, inset contour.
type Outline = number[][];
const letters: Record<string, Outline[]> = {
  M: [[[0,0],[0,5],[9,9],[9,91],[0,95],[0,100],[31,100],[53,39],[74,100],[105,100],[105,95],
    [96,91],[96,9],[105,5],[105,0],[66,0],[66,5],[75,9],[75,76],[48,0],[44,0],[18,74],
    [18,9],[28,5],[28,0]]],
  E: [[[0,0],[0,5],[9,9],[9,91],[0,95],[0,100],[72,100],[73,75],[68,75],[61,92],[31,92],
    [31,57],[53,57],[58,68],[63,68],[63,37],[58,37],[53,49],[31,49],[31,8],[62,8],
    [72,28],[77,28],[74,0]]],
  R: [[[0,0],[0,5],[9,9],[9,91],[0,95],[0,100],[42,100],[71,100,76,90,76,74],
    [76,59,57,52],[72,42,70,14,88,4],[87,0],[65,0],[53,3,51,43,39,46],[31,46],
    [31,9],[41,5],[41,0]], [[31,54],[38,54],[58,54,58,92,38,92],[31,92]]],
  Y: [[[22,0],[22,5],[34,9],[34,44],[7,92],[0,95],[0,100],[42,100],[42,95],[32,92],
    [51,55],[70,91],[60,95],[60,100],[89,100],[89,95],[81,91],[56,45],[56,9],[68,5],[68,0]]],
  C: [[[81,75],[76,75],[66,102,25,106,25,51],[25,-3,63,-5,77,26],[82,26],[79,4],
    [50,-8,1,-4,1,50],[1,94,39,113,80,96]]],
  H: [[[0,0],[0,5],[9,9],[9,91],[0,95],[0,100],[40,100],[40,95],[31,91],[31,58],
    [61,58],[61,91],[52,95],[52,100],[92,100],[92,95],[83,91],[83,9],[92,5],[92,0],
    [52,0],[52,5],[61,9],[61,49],[31,49],[31,9],[40,5],[40,0]]],
  I: [[[0,0],[0,5],[10,9],[10,91],[0,95],[0,100],[42,100],[42,95],[32,91],[32,9],[42,5],[42,0]]],
  S: [[[62,74],[57,74],[51,101,14,98,16,80],[17,65,68,59,68,29],
    [68,3,40,-10,3,4],[1,31],[6,31],[13,-2,54,1,51,22],[48,40,2,41,2,73],[2,99,32,109,61,97]]],
  T: [[[19,0],[19,5],[31,9],[31,92],[13,92],[5,73],[0,73],[1,100],[83,100],[84,73],
    [79,73],[71,92],[53,92],[53,9],[65,5],[65,0]]],
  A: [[[0,0],[0,5],[7,9],[41,100],[51,100],[86,9],[93,5],[93,0],[52,0],[52,5],[62,9],
    [54,32],[26,32],[18,9],[29,5],[29,0]], [[29,40],[51,40],[40,73]]],
};

function castLetter([contour, ...holes]: Outline[]) {
  function trace(path: Path, [start, ...segments]: Outline) {
    path.moveTo(start[0], start[1]);
    for (const [a,b,c,d,e,f] of segments) {
      if (f !== undefined) path.bezierCurveTo(a,b,c,d,e,f);
      else if (d !== undefined) path.quadraticCurveTo(a,b,c,d);
      else path.lineTo(a,b);
    }
    path.closePath();
  }
  const shape = new Shape();
  trace(shape, contour);
  for (const hole of holes) {
    const path = new Path();
    trace(path, hole);
    shape.holes.push(path);
  }
  const geo = new ExtrudeGeometry(shape, {
    depth: 9, bevelSize: 3.55, bevelThickness: 4, bevelSegments: 4, curveSegments: 12,
  });
  geo.computeBoundingBox();
  const bounds = geo.boundingBox!;
  const width = bounds.max.x - bounds.min.x;
  geo.translate(-(bounds.min.x + bounds.max.x)/2, -50, -4.5);
  return { geo, width };
}

const enamelVertex = `
  attribute float order;
  varying float id;
  varying vec3 v, n;
  void main() {
    id = order;
    v = position;
    n = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;
const enamelFragment = `
  uniform float clock, party, dissolve;
  varying float id;
  varying vec3 v, n;
  void main() {
    float h = v.y * .01 + .5;
    float u = id + v.x*.009;
    float wash = smoothstep(.0, .42, dissolve);
    float burn = smoothstep(.0, .52, dissolve - .41 * (1.-u/14.));
    float cell = fract(sin(dot(floor(v.xy*.46),vec2(12.77,64.31))) * 4257.2);
    if (burn > cell) discard;
    float sweep = fract(.38 * clock - .047 * u - .034 * h);
    float beam = exp(-pow(abs(sweep - .5) * 18., 2.));
    float wink = .5 + .5*cos(clock * 5.3 - u * 1.14);
    vec3 gold = mix(vec3(.82,.318,.044), vec3(1.,.962,.6), smoothstep(-.6,.74,n.y));
    gold += vec3(.9,.62,.43) * pow(abs(sin(h * 8. + n.x * 2. + .68)), 12.);
    vec3 front = id < 4.5 ? mix(vec3(.57,.006,.024),vec3(1.,.224,.115), h)
                          : mix(vec3(.0,.245,.2), vec3(.04,1.,.67), h);
    front += vec3(.27,.18,.122) * smoothstep(.0,.17,h) * (1.-smoothstep(.18,.37,h));
    front += vec3(.32,.265,.17) * exp(-abs(h-.74)*20.);
    float top = smoothstep(8.32,8.49,v.z);
    vec3 c = mix(gold * (.4 + .6*smoothstep(-4.,6.,v.z)), front, top);
    c += vec3(1.,.85,.55) * (beam * (.48 + .38 * party) + .32 * party * wink * wink);
    c = mix(c,vec3(1.3,1.,.63), .48 * wash + .52 * burn);
    gl_FragColor = vec4(c,1.);
  }
`;

// Pick points on the actual front triangles so that the sparkling dust
// retains each letter's silhouette as the solid face disintegrates.
function dust(geo: ExtrudeGeometry, index: number, random: () => number) {
  const points: number[] = [], seeds: number[] = [];
  const p = geo.attributes.position;
  const a = new Vector3(), b = new Vector3(), c = new Vector3(), v = new Vector3();
  for (let i = 0; i < p.count; i += 3) {
    if (p.getZ(i) < 8.49 || p.getZ(i+1) < 8.49 || p.getZ(i+2) < 8.49) continue;
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i+1).sub(a);
    c.fromBufferAttribute(p, i+2).sub(a);
    const count = Math.round(.033 * v.crossVectors(b,c).length());
    for (let j = 0; j < count; j++) {
      const u = Math.sqrt(random()), t = random();
      v.copy(a).addScaledVector(b, u * (1 - t)).addScaledVector(c, u * t);
      points.push(v.x, v.y, 9);
      seeds.push(index, random(), random());
    }
  }
  const cloud = new BufferGeometry();
  cloud.setAttribute('position', new Float32BufferAttribute(points, 3));
  cloud.setAttribute('seed', new Float32BufferAttribute(seeds, 3));
  return cloud;
}

export function createGreeting() {
  const group = new Group();
  const random = randomSource(2512);
  const uniforms = {
    clock: { value: 0 }, party: { value: 0 }, dissolve: { value: 0 }, pixels: { value: 1 },
  };
  const metal = new ShaderMaterial({ uniforms, vertexShader: enamelVertex, fragmentShader: enamelFragment });
  const light = new ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `
      attribute vec3 seed;
      uniform float clock, party, dissolve, pixels;
      varying vec3 glow;
      varying float big;
      void main() {
        float time = clock * (1.5 + seed.z) + seed.y * 63.;
        float t = smoothstep(.0, .64, dissolve - .34 * (1. - seed.x/14.) - seed.z * .14);
        vec3 p = position + t * vec3((seed.y-.5)*260. + sin(time)*22., seed.z*240. - 35., 200.*seed.y);
        vec4 view = modelViewMatrix * vec4(p, 1.);
        float sparkle = pow(.5 + .5 * sin(time * 2.), 9.);
        big = step(.959, seed.y) * sparkle * (1. - t);
        float power = (.24 + .76 * sparkle) * (.42 + .58 * party) + .38 * t;
        glow = mix(vec3(1.,.52,.14), vec3(1.,1.,.81),seed.z) * power *
          (1.-smoothstep(.36,1.,t)) * (1.-smoothstep(.83,1.,dissolve));
        float size = length(modelViewMatrix[0].xyz)*pixels*projectionMatrix[1][1]/(-2.*view.z);
        gl_PointSize = clamp((6. + 13.*t + 88.*big)*size, 1.25, 86.);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      varying vec3 glow;
      varying float big;
      void main() {
        vec2 q = abs(gl_PointCoord-.5);
        float r = length(q);
        float glint = exp(-15.*r) + big * (exp(-6.*r - 98.*min(q.x,q.y)) + .18*exp(-7.*r));
        gl_FragColor = vec4(glow * glint * (2.2 + 2.5*big) * (1.-smoothstep(.38,.5,r)),1.);
      }
    `,
  });
  const message = 'MERRYCHRISTMAS';
  group.name = 'Merry Christmas';
  let pen = 0;
  const glyphs = [...message].map((ch, i) => {
    const { geo, width } = castLetter(letters[ch]);
    geo.setAttribute('order', new Float32BufferAttribute(new Float32Array(geo.attributes.position.count).fill(i), 1));
    const mesh = new Mesh(geo, metal);
    const sparks = new Points(dust(geo, i, random), light);
    sparks.frustumCulled = false;
    mesh.add(sparks);
    group.add(mesh);
    const size = i === 0 || i === 5 ? 1.17 : 1;
    const centre = pen + width * size / 2;
    pen += width * size + (i === 4 ? 57 : 9);
    return { mesh, centre, size, width };
  });
  const unit = (2*halfSpan) / (pen - 9);
  const ring = new Vector3();
  const tangent = new Vector3();
  function update(time: number, lead: number, shift: Vector3, party: number, dissolve: number, pixels: number) {
    uniforms.clock.value = time;
    uniforms.party.value = party;
    uniforms.dissolve.value = dissolve;
    uniforms.pixels.value = pixels;
    const spread = .53 + .47 * smoothstep(time, 1, 6.5);
    const lag = 1 - smoothstep(time, 5.6, 8.6);
    for (const [i, { mesh, centre, size, width }] of glyphs.entries()) {
      const s = lead - (2 * halfSpan - centre * unit) * spread;
      const appear = smoothstep(time, .86 + (13-i)*.154, 1.27 + (13-i)*.154);
      mesh.visible = appear > 0;
      towPath(s, mesh.position);
      towPath(s+.05, tangent).sub(mesh.position);
      mesh.position.add(shift);
      mesh.position.y += lag * .32 * sin(.38*s - time*4.1);
      mesh.rotation.set(.18*lag*cos(s*.44 + time*3), .1*lag*sin(s*.42 - time*2),
        Math.atan2(tangent.y, tangent.x) + .075*lag*sin(.38*s - time*4.1));
      mesh.scale.setScalar(unit * size * spread * appear);
      if (i === 13) {
        ring.set(width/2, -15, 0).multiplyScalar(mesh.scale.x).applyQuaternion(mesh.quaternion).add(mesh.position);
      }
    }
    return ring;
  }
  return { group, update };
}
