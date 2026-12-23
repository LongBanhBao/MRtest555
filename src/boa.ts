import {
  BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DynamicDrawUsage, Float32BufferAttribute,
  Group, Mesh, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three';

const tau = Math.PI * 2;
const milk = 0xfff8e8;
const charcoal = 0x302d2a;
const hoof = 0x39332f;

// Paint the expression in front projection so it follows the sculpted
// eyelids and muzzle. The canvas covers x = [-.8, .8], y = [1, 2.6].
function expression(mood: 'seated' | 'startled' | 'annoyed') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  ctx.translate(512, 0);
  ctx.scale(640, 640);
  const paint = (path: string, fill: string | CanvasGradient) => {
    ctx.fillStyle = fill;
    ctx.fill(new Path2D(path));
  };
  function oval(x: number, y: number, rx: number, ry: number, color: string, angle = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, tau);
    ctx.fillStyle = color;
    ctx.fill();
  }

  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.shadowColor = '#403630a6';
    ctx.shadowBlur = 13;
    if (mood === 'annoyed') {
      // A sharp brow, dark plum eyelids and a small catchlight in each eye.
      ctx.shadowColor = '#8c1d43ad';
      ctx.shadowBlur = 24;
      oval(.267, .616, .193, .092, '#ad5266', -.17);
      ctx.shadowBlur = 0;
      const lid = 'M.103 .656 Q.236 .486 .411 .592 Q.304 .711 .103 .656';
      paint(lid, '#fff0e4');
      ctx.save();
      ctx.clip(new Path2D(lid));
      oval(.245, .602, .092, .093, '#281520');
      oval(.245, .618, .079, .072, '#713c40');
      oval(.239, .594, .068, .073, '#1a101b');
      oval(.214, .594, .015, .016, '#fff');
      oval(.274, .621, .007, .008, '#fff4d9');
      ctx.restore();
      paint('M.084 .664 Q.189 .477 .38 .535 L.444 .503 L.415 .552 L.46 .534 L.411 .607 Q.242 .504 .084 .664', '#371423');
      ctx.shadowColor = '#27121bbc';
      ctx.shadowBlur = 9;
      paint('M.024 .529 Q.202 .469 .415 .433 Q.373 .475 .269 .503 Q.132 .533 .082 .599 Z', '#211923');
    } else if (mood === 'startled') {
      oval(.25, .606, .142, .151, '#302724');
      ctx.shadowBlur = 0;
      oval(.25, .611, .132, .139, '#fffcf4');
      oval(.233, .62, .065, .081, '#231c19');
      oval(.211, .58, .017, .021, '#fff');
      paint('M.074 .426 Q.17 .25 .374 .421 Q.194 .356 .102 .458 Z', '#2e221e');
    } else {
      // Hooded eyes tucked under the tapered brow.
      const eye = new Path2D('M.131 .578 Q.254 .554 .374 .58 C.379 .731 .14 .73 .131 .578');
      ctx.fillStyle = '#e9e5d9';
      ctx.fill(eye);
      ctx.shadowBlur = 0;
      ctx.save();
      ctx.clip(eye);
      oval(.249, .604, .081, .096, '#332e2a');
      oval(.249, .607, .078, .09, '#60594f');
      oval(.249, .582, .072, .086, '#110f0e');
      ctx.restore();
      ctx.shadowBlur = 11;
      paint('M.08 .601 L.099 .541 Q.363 .523 .395 .567 Q.406 .591 .379 .616 Q.359 .577 .08 .601', '#171410');
      paint('M.073 .599 L.079 .521 Q.209 .471 .323 .453 Q.314 .482 .146 .568 Z', '#211e1b');
    }
    ctx.shadowBlur = 5;
    oval(.17, .981, .041, .014, '#39221c', -.31);
    oval(.172, .984, .033, .01, '#1a1010', -.31);
    ctx.restore();
  }
  if (mood === 'annoyed') {
    ctx.shadowColor = '#37222b88';
    ctx.shadowBlur = 9;
    paint('M-.036 .395 L.035 .383 L.024 .511 L.073 .545 L0 .532 L-.062 .553 L-.024 .508 Z', '#2c2226');
    const gloss = ctx.createLinearGradient(0, 1.036, 0, 1.405);
    gloss.addColorStop(0, '#ff93a5');
    gloss.addColorStop(.34, '#c21a4c');
    gloss.addColorStop(.73, '#f73166');
    gloss.addColorStop(1, '#ff899e');
    ctx.shadowColor = '#ee335ec0';
    ctx.shadowBlur = 23;
    paint('M-.289 1.182 C-.284 1.127 -.067 1.014 0 1.06 C.086 1.012 .306 1.104 .292 1.16 C.271 1.319 .173 1.394 .012 1.39 C-.186 1.393 -.24 1.312 -.289 1.182', gloss);
    ctx.shadowBlur = 0;
    const grin = 'M-.278 1.17 Q-.238 1.187 -.176 1.15 Q.011 1.099 .211 1.144 Q.261 1.164 .273 1.144 C.245 1.317 .071 1.193 -.181 1.261 Q-.253 1.262 -.278 1.17';
    paint(grin, '#741227');
    ctx.clip(new Path2D(grin));
    const enamel = ctx.createLinearGradient(0, 1.12, 0, 1.25);
    enamel.addColorStop(0, '#e69991');
    enamel.addColorStop(.54, '#fff8e9');
    enamel.addColorStop(1, '#f5d2c5');
    for (let i = -3; i < 3; i++) {
      ctx.fillStyle = enamel;
      ctx.beginPath();
      ctx.roundRect(.076 * i, 1.098, .075, .148 - .005 * (i + .5), .017);
      ctx.fill();
    }
    return new CanvasTexture(canvas);
  }
  if (mood === 'startled') {
    ctx.shadowColor = '#723d2b91';
    ctx.shadowBlur = 12;
    oval(0, 1.24, .162, .151, '#502220');
    oval(0, 1.244, .153, .14, '#230e12');
    oval(0, 1.321, .102, .049, '#db7367');
    return new CanvasTexture(canvas);
  }
  ctx.shadowColor = '#483e39a0';
  ctx.shadowBlur = 10;
  paint('M-.025 .528 Q-.042 .377 .031 .37 Q.009 .418 .016 .526 Z', '#403833');
  ctx.shadowColor = '#723d2b8a';
  ctx.shadowBlur = 12;
  paint('M-.15 1.235 Q-.043 1.178 .147 1.247 C.19 1.272 -.163 1.265 -.15 1.235', '#48291e');
  oval(-.03, 1.232, .109, .017, '#210f0f');
  oval(-.007, 1.322, .057, .012, '#987260bb', .08);
  return new CanvasTexture(canvas);
}

const vertexShader = `
  attribute vec4 pigment;
  attribute vec3 rest;
  uniform float upright;
  uniform float flying;
  attribute float region;
  varying vec3 coat, point, n, viewNormal;
  varying float part;
  void main() {
    part = region;
    point = rest;
    coat = pigment.rgb * mix(pigment.a, 1., upright * .83);
    n = normal;
    viewNormal = normalMatrix * normal;
    vec3 p = position;
    if (region < -1.5) {
      coat *= 1. + vec3(3.38, 3.74, 3.96) * flying;
    } else if (region < -.5) {
      // Tuck both ears into the towel rolls.
      p = mix(p, vec3(.43 * sign(p.x), 2.24, .25), smoothstep(.75, 1., flying));
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }
`;

const fragmentShader = `
  uniform sampler2D face;
  uniform sampler2D gasp;
  uniform sampler2D scowl;
  uniform float surprise;
  uniform float flying;
  uniform float upright;
  varying vec3 coat, point, n, viewNormal;
  varying float part;
  void main() {
    vec3 N = normalize(n);
    vec3 c = coat;
    float x = abs(point.x), y = point.y, z = point.z;
    float edge = .023 * sin(18. * x + y * 11.) + .019 * cos(21. * y + 4. * z)
      + .01 * sin(42. * z + 8. * y);
    vec3 ink = vec3(.174, .16, .15);
    if (part > 1.5) {
      float spot = length((point.yz - vec2(.294, .51)) * vec2(1., .85));
      c = mix(c, ink, 1. - smoothstep(.039, .052, spot + .32 * edge));
    } else if (part > .5) {
      // The dark cap parts in a white blaze above the eyes.
      float blaze = .99 * (y - 2.145) + .86 * x - .355 * z + .106 * point.x + edge;
      float saddle = -.87 * z + .142 * y + edge;
      float hip = length((point.yz - vec2(.092, .12)) * vec2(1.7, 1.));
      float pattern = mix(saddle - .044, blaze - .11, smoothstep(.85, 1.5, y));
      float flank = .218 - length((point.xy - vec2(sign(point.x) * .61, .61 + .12 * point.x)) * vec2(1.12, .72)) + edge;
      pattern = mix(pattern, max(pattern - .115, flank), flying);
      c = mix(c, ink, max(smoothstep(0., .017, pattern), 1. - smoothstep(.127, .14, hip + .37 * edge)));
      float muzzle = smoothstep(.78, 1.31, z) * (1. - smoothstep(1.53, 1.95, y));
      c = mix(c, vec3(1., .9, .82), muzzle * smoothstep(1.02, 1.26, y));
      if (z > .39 && y > 1.) {
        vec2 uv = (point.xy - vec2(-.8, 1.)) / 1.6;
        vec4 features = mix(texture2D(face, uv), texture2D(gasp, uv), surprise);
        if (flying > 0.) features = mix(features, texture2D(scowl, uv), smoothstep(.42, .62, flying));
        c = mix(c, features.rgb, features.a);
      }
    }
    vec3 key = normalize(vec3(-.55, .83, .74));
    float diffuse = clamp(.52 + dot(N, key) * .48, 0., 1.);
    vec3 shade = mix(vec3(.565,.61,.70), vec3(1.04,1.,.96), diffuse);
    float rim = pow(1. - clamp(normalize(viewNormal).z, 0., 1.), 3.);
    float gleam = pow(max(0., dot(N, normalize(vec3(-.36, .42, 1.)))), 18.);
    vec3 light = c * shade + vec3(.088,.14,.2) * rim + .038 * gleam;
    light += vec3(.16,.107,.052) * pow(max(0., dot(N, normalize(vec3(.84,.52,-.34)))), 4.);
    light *= 1. - .27 * (1. - smoothstep(0., .39, y)) * (1. - upright);
    gl_FragColor = vec4(light, 1.);
  }
`;

// The face and markings stay in rest coordinates as the limbs move.
function sculpture() {
  const positions: number[] = [], colors: number[] = [], indices: number[] = [], parts: number[] = [];
  const tint = new Color();
  const cream = new Color(0xffdcaf);
  function ring(sides: number, first: boolean, part: number, sample: (angle: number) => Vector3) {
    const start = positions.length / 3;
    for (let j = 0; j < sides; j++) {
      const p = sample(tau * j / sides);
      positions.push(p.x, p.y, p.z);
      colors.push(tint.r, tint.g, tint.b, 1);
      parts.push(part);
      if (first) continue;
      const a = start + j, b = start + (j + 1) % sides;
      indices.push(a - sides, b - sides, a, a, b - sides, b);
    }
  }

  // A continuous surface from the hips up to the crown. The extra depth
  // under the muzzle forms a short fold without pinching the shoulders.
  function profile(rows: number[][]) {
    const back = new CatmullRomCurve3(rows.map(([y, w, z]) => new Vector3(w, y, z)), false, 'catmullrom');
    const front = new CatmullRomCurve3(rows.map(([, , , z, chin = 0]) => new Vector3(chin, 0, z)), false, 'catmullrom');
    const steps = (rows.length - 1) * 7;
    for (let i = 0; i <= steps; i++) {
      const { x: w, y, z } = back.getPoint(i / steps);
      const { x: chin, z: chest } = front.getPoint(i / steps);
      ring(128, !i, 1, a => {
        const x = w * Math.sin(a), c = Math.cos(a);
        const p = new Vector3(x, y, z + (chest - z) * (.5 + .5 * c) + chin * Math.max(c, 0) ** 2);
        tint.setHex(milk).convertLinearToSRGB();
        if (y > 1 && c > 0) {
          const bump = (u: number, v: number, dx: number, dy: number) =>
            Math.exp(-(((Math.abs(x) - u) / dx) ** 2 + ((y - v) / dy) ** 2));
          const eye = bump(.25, 1.99, .15, .087);
          const brow = bump(.199, 2.065 + Math.abs(x) * .26, .169, .053);
          const nose = bump(.17, 1.619, .048, .026);
          p.z += .021 * brow - .022 * eye - .026 * nose - .014 * bump(0, 1.36, .15, .04);
          p.z += .138 * Math.exp(-((x / .475) ** 4 + ((y - 1.49) / .24) ** 2));
          tint.multiplyScalar(1 - .35 * eye - .3 * nose);
        }
        return p;
      });
    }
  }

  profile([
    [-.008, .002, .02, .03], [-.003, .4, -.358, .42], [.082, .553, -.52, .585],
    [.32, .67, -.64, .72], [.65, .694, -.72, .82], [.82, .685, -.762, .868],
    [.909, .691, -.774, .89, .019], [.964, .699, -.776, .908, .034],
    [1.01, .71, -.777, .93, .109], [1.079, .727, -.775, .957, .182],
    [1.17, .745, -.758, .995, .231], [1.28, .759, -.738, 1.042, .246],
    [1.44, .762, -.692, 1.096, .205], [1.605, .749, -.64, 1.123, .132],
    [1.79, .693, -.59, 1.1, .024],
    [1.99, .648, -.49, 1.028], [2.16, .601, -.424, .952],
    [2.32, .525, -.32, .847], [2.47, .375, -.16, .672], [2.565, .2, .006, .47],
    [2.6, .002, .235, .24],
  ]);

  // Cache each ring's cross section. Only its centre and orientation change
  // when the joints move. The dense head mesh never needs to be uploaded again.
  function limb(nodes: number[][], color: number, split = false, part = 0, roll = 0) {
    const path = new CatmullRomCurve3(nodes.map(([x,y,z]) => new Vector3(x,y,z)), false, 'catmullrom');
    const seated = path.points.map(p => p.clone());
    const radius = new CatmullRomCurve3(nodes.map(([, , , r]) => new Vector3(0,r,0)), false, 'catmullrom');
    const along = new Vector3(), across = new Vector3(), axis = new Vector3(), p = new Vector3();
    const steps = nodes.length * 4;
    const sides = split ? 30 : 20;
    const start = positions.length / 3;
    const sections: number[] = [];
    function frame(i: number) {
      if (!i) across.set(0, 0, 1);
      path.getPoint(i / steps, p);
      path.getTangent(i / steps, axis);
      if (Math.abs(across.dot(axis)) > .9999) across.set(0, 1, 0);
      along.crossVectors(across, axis).normalize();
      across.crossVectors(axis, along).normalize();
    }
    for (let i = 0; i <= steps; i++) {
      frame(i);
      const r = Math.max(.0001, radius.getPoint(i / steps).y);
      ring(sides, !i, part, a => {
        const cleft = split ? Math.exp(-40 * Math.sin(a - roll) ** 2) * .22 : 0;
        tint.setHex(color).convertLinearToSRGB().multiplyScalar(1 - cleft * 2);
        const u = -Math.sin(a) * r, v = Math.cos(a) * r * (1 - cleft);
        sections.push(u, v);
        return p.clone().addScaledVector(along, u).addScaledVector(across, v);
      });
    }
    const vertex = new Vector3();
    return (weight: number, pose: Vector3[], thickness = 1) => {
      path.points.forEach((node, i) => node.lerpVectors(seated[i], pose[i], weight));
      let k = 0, index = start;
      for (let i = 0; i <= steps; i++) {
        frame(i);
        for (let j = 0; j < sides; j++) {
          vertex.copy(p).addScaledVector(along, thickness * sections[k++])
            .addScaledVector(across, thickness * sections[k++]);
          live.setXYZ(index++, vertex.x, vertex.y, vertex.z);
        }
      }
    };
  }

  for (const s of [-1, 1]) {
    // Cupped ears with a dark rolled edge and a warm, recessed interior.
    for (let i = 0; i <= 42; i++) {
      const t = i / 42;
      const size = Math.sin(Math.PI * t) ** .68;
      ring(48, !i, -1, a => {
        const c = Math.cos(a), h = -s * Math.sin(a) * size;
        const hollow = Math.max(0, c) ** 3 * size;
        const lining = Math.min(1, Math.max(0, (c * size - .564 - .15 * h) * 9));
        tint.setHex(charcoal).lerp(cream, lining).convertLinearToSRGB();
        tint.multiplyScalar(1 - .31 * hollow);
        return new Vector3(
          s * (.465 + t * .46 - .069 * h * s),
          2.16 + .211 * t + .135 * h + .061 * size,
          .179 - .07 * t + .104 * c * size - .119 * hollow,
        );
      });
    }

  }

  const core = finish();
  const sides = [-1, 1].map(s => {
    const thigh = limb([[.33*s,.187,.07,.01], [.337*s,.248,.29,.25], [.304*s,.399,.585,.269],
      [.221*s,.631,.83,.213], [.18*s,.724,.969,.02]], milk, false, 2);
    const shin = limb([[.147*s,.078,1.12,.02], [.15*s,.144,1.116,.125], [.166*s,.355,1.071,.14],
      [.196*s,.66,1.01,.182], [.202*s,.758,.998,.172],
      [.205*s,.837,.994,.103], [.205*s,.862,.993,.001]], milk);
    const foot = limb([[.148*s,.002,1.15,.01], [.148*s,.014,1.15,.12], [.148*s,.06,1.143,.128],
      [.15*s,.135,1.12,.119], [.152*s,.162,1.115,.025]], hoof, true);

    const wrist = .708 - .05 * s;
    const arm = limb([[.431*s,1.23,-.086,.04], [.558*s,1.138,.179,.223], [.6*s,.925,.524,.208],
      [.562*s,.755,.789,.181], [.455*s,.704,1.042,.165], [.3*s,wrist,1.154,.155],
      [.166*s,wrist,1.192,.132], [.114*s,wrist,1.206,.024]], milk);
    // One front hoof rests just above the other, turned in toward the knee.
    const reach = 1.236 - .049 * s;
    const hand = limb([[.222*s,wrist,1.17,.035], [.154*s,wrist,reach-.021,.127], [.09*s,wrist,reach,.135],
      [.022*s,wrist,reach+.017,.106], [-.016*s,wrist,reach+.02,.002]], hoof, true, -2, s < 0 ? .94 : .18);
    const hip = new Vector3(.315*s, .26, 0), shoulder = new Vector3(.56*s, 1.135, .11);
    const between = (a: Vector3, b: Vector3, t: number) => a.clone().lerp(b, t);
    return (weight: number, knee: Vector3, ankle: Vector3, toe: Vector3, elbow: Vector3, wrist: Vector3) => {
      // Transfer weight to the feet before the torso lifts off the ground.
      const plant = Math.min(1, weight * 13);
      knee.lerp(new Vector3(.21*s,.71,.97), 1 - weight);
      thigh(plant, [hip, between(hip,knee,.25), between(hip,knee,.59), between(hip,knee,.88),
        between(hip,knee,1.19)], 1 - .17 * weight);
      shin(plant, [between(ankle,toe,.48), ankle, between(ankle,knee,.38), between(ankle,knee,.8),
        knee, between(ankle,knee,1.15), between(ankle,knee,1.21)]);
      foot(plant, [toe, between(toe,ankle,.09), between(toe,ankle,.42), ankle, between(toe,ankle,1.16)]);
      const forearm = (t: number) => between(elbow,wrist,t);
      const bend = between(elbow, between(shoulder,wrist,.5), .17);
      arm(weight, [new Vector3(.42*s,1.2,0), shoulder, between(shoulder,elbow,.64),
        bend, forearm(.37), forearm(.77), wrist, forearm(1.1)]);
      hand(weight, [forearm(.89), wrist, forearm(1.17), forearm(1.31), forearm(1.38)]);
    };
  });

  const tail = limb([[.521,.226,.037,.021], [.642,.12,.132,.029], [.682,.038,.255,.03],
    [.627,.025,.392,.024], [.578,.04,.588,.016]], milk);
  const tuft = limb([[.618,.047,.462,.005], [.594,.056,.57,.056], [.549,.067,.661,.073],
    [.484,.071,.745,.007]], charcoal);

  const limbs = finish();
  const live = limbs.getAttribute('position') as Float32BufferAttribute;
  live.setUsage(DynamicDrawUsage);
  const normals = limbs.getAttribute('normal') as Float32BufferAttribute;
  normals.setUsage(DynamicDrawUsage);
  const seatedNormals = normals.clone();
  const material = new ShaderMaterial({
    uniforms: {
      face: { value: expression('seated') }, gasp: { value: expression('startled') },
      scowl: { value: expression('annoyed') }, flying: { value: 0 },
      surprise: { value: 0 }, upright: { value: 0 },
    }, vertexShader, fragmentShader,
  });
  const body = new Group();
  const extremities = new Mesh(limbs, material);
  extremities.frustumCulled = false;
  body.add(new Mesh(core, material), extremities);

  function pose(weight: number, surprise: number, swing: number, flying = 0) {
    material.uniforms.upright.value = weight;
    material.uniforms.surprise.value = surprise;
    material.uniforms.flying.value = flying;
    if (weight === 0) {
      live.copyArray(limbs.getAttribute('rest').array);
      normals.copyArray(seatedNormals.array);
      normals.needsUpdate = true;
    } else {
      tail(weight, [new Vector3(.37,.26,-.36), new Vector3(.42,.24,-.63),
        new Vector3(.38,.2,-.81), new Vector3(.27+swing*.5,.15,-.98), new Vector3(.16+swing,.09,-1.15)]);
      tuft(weight, [new Vector3(.23+swing*.7,.13,-1.05), new Vector3(.16+swing,.09,-1.15),
        new Vector3(.11+swing,.05,-1.22), new Vector3(.04+swing,0,-1.32)]);
      limbs.computeVertexNormals();
    }
    live.needsUpdate = true;
  }
  return { body, sides, pose };

  function finish() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
    geometry.setAttribute('rest', new Float32BufferAttribute(positions, 3));
    geometry.setAttribute('pigment', new Float32BufferAttribute(colors, 4));
    geometry.setAttribute('region', new Float32BufferAttribute(parts, 1));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    // Bake contact shadows for the seated pose and release them as Boà stands.
    const normals = geometry.getAttribute('normal');
    const pigment = geometry.getAttribute('pigment');
    const normal = new Vector3();
    const shoulder = new Vector3();
    const forms = [
      [0, 1.78, .225, .65], [0, 1.493, .844, .473], [0, .637, 0, .65],
      [.562, .755, .789, .181], [.355, .702, 1.14, .15], [.109, .708, 1.23, .123],
      [.2, .695, 1.01, .172], [.185, .492, 1.049, .15], [.304, .399, .585, .25],
    ];
    for (let i = 0; i < pigment.count; i++) {
      const x = positions[i*3], y = positions[i*3+1], z = positions[i*3+2];
      normal.fromBufferAttribute(normals, i);
      // Ease the upper arms into the same rounded silhouette as the shoulders.
      if (Math.abs(x) > .4 && y > .74 && y < 1.44 && z > -.21 && z < .86) {
        shoulder.set(x, -.1, .67 * (z - .12)).normalize();
        const blend = Math.min(1, (y - .74) / .29, (1.44 - y) / .16,
          (z + .21) / .3, (.86 - z) / .36, (Math.abs(x) - .4) / .12);
        normal.lerp(shoulder, blend * blend * (3 - 2 * blend)).normalize();
        normals.setXYZ(i, normal.x, normal.y, normal.z);
      }
      let light = 1;
      for (const [cx, cy, cz, radius] of forms) {
        const dx = (x < 0 ? -cx : cx) - x, dy = cy - y, dz = cz - z;
        const d2 = Math.max(radius * radius, dx*dx + dy*dy + dz*dz);
        const projected = Math.max(0, normal.x*dx + normal.y*dy + normal.z*dz + .15*radius);
        light *= 1 - .5 * projected * radius * radius / (d2 * Math.sqrt(d2));
      }
      pigment.setW(i, light);
    }
    positions.length = indices.length = colors.length = parts.length = 0;
    return geometry;
  }
}

function contactShadow() {
  const shadow = new Mesh(new PlaneGeometry(3.2, 3.2), new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      upright: { value: 0 }, strength: { value: 1 }, brace: { value: 0 },
      feet: { value: [new Vector3(-.148,0,1.15), new Vector3(.148,0,1.15)] },
    },
    vertexShader: `
      varying vec2 ground;
      void main() {
        ground = vec2(position.x, .35 - position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec2 ground;
      uniform float upright, strength, brace;
      uniform vec3 feet[2];
      float contact(vec3 foot) {
        float d = length(ground - foot.xz);
        return (1. - smoothstep(.084, .254 + foot.y * .4, d)) * (1. - smoothstep(0., .41, foot.y));
      }
      void main() {
        float body = length((ground - vec2(0., .19)) / vec2(.79, .94));
        float shade = .84 * (1. - smoothstep(.29, 1.38, body));
        shade += .68 * (1. - smoothstep(.04, .164, length(ground - vec2(.56, .63))));
        float running = .53 * (1. - smoothstep(.05, 1.12, length(ground * vec2(1.2,.98))));
        float shadow = mix(shade, running, upright) + .68 * (contact(feet[0]) + contact(feet[1]));
        shadow += brace * (.86 * (1. - smoothstep(.073,.25,length(ground-vec2(-1.03,1.34))))
                         + .57 * (1. - smoothstep(.14,.41,length(ground-vec2(-.54,.33)))));
        gl_FragColor = vec4(.045,.064,.13, strength * min(.94, shadow));
      }
    `,
  }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, .016, .35);
  return shadow;
}

export function createBoa() {
  const root = new Group(), shadow = contactShadow();
  const rig = sculpture();
  root.name = 'Boà';
  root.add(rig.body, shadow);
  // Seat the back against the flare, between the two front roots.
  const angle = -.255;
  root.position.set(1.704 * Math.sin(angle), 0, 1.704 * Math.cos(angle));
  root.rotation.y = angle;
  return { root, shadow, ...rig };
}

export type Boa = ReturnType<typeof createBoa>;
