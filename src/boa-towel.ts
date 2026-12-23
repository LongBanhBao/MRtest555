import {
  CatmullRomCurve3, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, Group, MathUtils,
  Mesh, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three';

const { PI, sin, cos } = Math;
const { lerp, smoothstep } = MathUtils;

// The same two-sided terrycloth is used for the wrap and the loose towel.
// Crease shading is attached to the fabric, so the folds carry it as they move.
function terrycloth() {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { cape: { value: 0 } },
    vertexShader: `
      attribute float shade;
      varying float occlusion;
      varying vec3 N;
      varying vec2 cloth;
      void main() {
        occlusion = shade;
        cloth = uv;
        N = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      uniform float cape;
      varying float occlusion;
      varying vec3 N;
      varying vec2 cloth;
      void main() {
        vec3 n = normalize(N) * (gl_FrontFacing ? 1. : -1.);
        float key = dot(n, normalize(vec3(-.6, .8, .7)));
        float rim = pow(1. - clamp(n.z, 0., 1.), 3.);
        vec3 c = mix(vec3(.52,.61,.74), vec3(1.05,1.04,1.01), .51 + .49 * key);
        c += vec3(.16,.2,.22) * rim;
        c += vec3(.1,.085,.057) * pow(max(0., dot(n, normalize(vec3(.93,.37,.42)))), 4.);
        float loops = sin(1160. * cloth.x) * sin(440. * cloth.y);
        float edge = min(abs(cloth.y),min(cloth.x,1.-cloth.x));
        float hem = 1.-smoothstep(.004,.009,abs(edge-.033));
        c = mix(c,vec3(.54,.72,.94)*(.88+.25*key),cape*(1.-smoothstep(.0,.066,edge)));
        c = mix(c,vec3(1.,.79,.39),hem*cape);
        gl_FragColor = vec4((c + .016 * loops) * occlusion, 1.);
      }
    `,
  });
}

function headWrap(material: ShaderMaterial) {
  const wrap = new Group();
  const point = new Vector3();
  function panel(cols: number, rows: number, sample: (u: number, v: number) => number) {
    const geo = new PlaneGeometry(1, 1, cols, rows);
    const { position } = geo.attributes;
    const shade = new Float32BufferAttribute(new Float32Array(position.count), 1);
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const index = j * (cols + 1) + i;
        shade.setX(index, sample(i / cols, j / rows));
        position.setXYZ(index, point.x, point.y, point.z);
      }
    }
    geo.setAttribute('shade', shade);
    geo.computeVertexNormals();
    wrap.add(new Mesh(geo, material));
  }

  // Pleat the cap, crossing a pair of bands diagonally above the brow.
  panel(100, 36, (u, v) => {
    const a = (u - .5) * 2 * PI, h = v * PI / 2;
    const fold = sin(4 * a + 2.4 * h) ** 8;
    const r = cos(h) * (.985 + .028 * sin(7 * a) - .04 * fold);
    const brow = -.27 + .35 * Math.max(0, cos(a));
    point.set(.724 * sin(a) * r, lerp(brow, .693, sin(h)), .775 * cos(a) * r);
    return .95 - .12 * fold * cos(h);
  });
  for (const s of [-1, 1]) {
    panel(88, 24, (u, v) => {
      const a = s * (u * 4.23 - 2.33);
      const tilt = -.024 + .346 * sin(a) * s + .12 * cos(a);
      const y = tilt + v * .294;
      const fold = .038 * sin(PI * v) - .021 * Math.exp(-((v - .35) ** 2) * 200);
      const tuck = .19 * Math.exp(-22 * v) + .23 * smoothstep(v, .86, 1)
        + .26 * smoothstep(Math.abs(u - .5), .388, .5);
      const r = Math.sqrt(Math.max(.04, 1 - Math.max(0, y) ** 2 / .51))
        * (1.022 + fold + .045 * s - tuck);
      point.set(.717 * sin(a) * r, y, .806 * cos(a) * r);
      return .78 + .22 * smoothstep(v, 0, .18) - .093 * Math.exp(-((v - .35) ** 2) * 200);
    });

    // Roll each end in on itself, leaving a deep opening beside the ear.
    const scroll = new CatmullRomCurve3([
      [.48,.13, .62], [.63,.285,.95], [.76,.321,1], [.96,.296,.98],
      [1.062,.288,.98], [1.086,.258,.9], [1.02,.222,.72], [.86,.179,.47], [.78,.001,.32],
    ].map(pt => new Vector3(...pt)));
    const section = new Vector3();
    panel(54, 42, (u, v) => {
      scroll.getPoint(v, section);
      const a = 2 * PI * u;
      const y = section.y * sin(a), z = section.y * cos(a);
      point.set(s * (section.x - .16 * y - .31 * z), -.086 + y + .18 * (section.x - .72),
        .104 + z + .33 * (section.x - .72));
      return section.z;
    });
  }
  return wrap;
}

export function createTowel() {
  const material = terrycloth();
  const wrap = headWrap(material);
  const cols = 100, rows = 32;
  const geo = new PlaneGeometry(1, 1, cols, rows);
  const position = geo.attributes.position as Float32BufferAttribute;
  const normal = geo.attributes.normal as Float32BufferAttribute;
  const shade = new Float32BufferAttribute(new Float32Array(position.count), 1);
  geo.setAttribute('shade', shade);
  for (const attribute of [position, normal, shade]) attribute.setUsage(DynamicDrawUsage);
  const towel = new Mesh(geo, material);
  towel.frustumCulled = false;
  const group = new Group();
  group.add(wrap, towel);

  // One continuous sheet. Its two pinning points are on the front hooves.
  // The loose corners overhang the hands. Successive rows respond later to
  // each arm stroke, drawing diagonal creases out from the grips.
  const hands = [new Vector3(), new Vector3()];
  function update(phase: number, amplitude: number, open: number, unwind: number,
                  cape: number, impact: number) {
    material.uniforms.cape.value = cape;
    // The wrap rolls over the crown and folds into the towel behind Boà.
    wrap.visible = unwind < 1;
    wrap.position.set(0, 2.28 + .82 * sin(PI * unwind) - 1.24 * unwind, .25 - 1.34 * sin(PI / 2 * unwind));
    wrap.rotation.x = -PI * unwind;
    wrap.scale.setScalar(1 - unwind ** 2);
    const gathered = smoothstep(open, 0, .48);
    const gust = 1 - smoothstep(impact,0,.88);
    for (let i = 0; i <= cols; i++) {
      const across = 2*i/cols-1;
      const s = i < cols / 2 ? -1 : 1;
      const hand = hands[s < 0 ? 0 : 1];
      const u = Math.abs(i - cols / 2) / 38;
      const span = Math.min(1, u), tip = Math.max(0, (u - 1) * 38 / 12);
      const pin = span ** 2;
      const x = span * Math.abs(hand.x) + .42 * tip;
      const y = lerp(1.28, hand.y, span) - .118 * sin(PI * span) - .38 * tip;
      const z = lerp(-.84, hand.z - .06, pin) - .13 * tip;
      for (let j = 0; j <= rows; j++) {
        const index = j * (cols + 1) + i;
        const v = j / rows;
        const lag = phase - v * 1.54 - .44 * tip;
        const wind = amplitude * sin(lag);
        const fold = sin(13.5 * u + 3.6 * v + .8 * wind * v);
        const gather = sin((1 - u) * 16 / (.4 + v) + 4 * v);
        const crease = .071 * fold + .074 * gather;
        const hem = smoothstep(v, .92, .98) + smoothstep(tip, .88, .98);
        const edgeY = .235 + .184 * span + .06 * tip + .246 * wind * pin - .059 * fold;
        const px = x + v * (.112 * sin(4.4 * u) + .08 * pin - .204 * tip + .058 * wind * span);
        const py = lerp(y, edgeY, v) - .082 * sin(v * PI) + .012 * hem;
        const pz = z - .24 * sin(v * 2.5) - .32 * v + .35 * wind * v + crease * (v + .23) + .036 * hem;
        let cx = s*px, cy = py, cz = pz;
        let light = .78 + .143 * span + crease * .74 + .08 * hem - .13 * (1 - v) * (1 - tip);
        if (cape > 0) {
          // Transfer the grips to the shoulders. The leading seam stays
          // pinned, while the landing gust and crosswind travel to the hem.
          const wave = 5.7*impact - 6.4*v + across*1.39;
          const ripple = sin(8.8*across - 2.5*v + .65*sin(wave));
          const billow = (.19+.14*gust)*sin(wave) + .077*sin(wave*1.8+across);
          const sweep = 1.99 + .16*sin(3.2*impact-3*v) + .066*ripple;
          cx = lerp(cx,.56*across + v*(sweep-.29*across),cape);
          cy = lerp(cy,1.24 + v*(-1.17 + 1.24*across + billow + .35*gust)
            + .26*sin(Math.PI*v) + .083*ripple*v,cape);
          cz = lerp(cz,-.29 - .29*(1-across*across) - v*(1.64 + billow - .15*across)
            + ripple*(.055+.083*v),cape);
          light = lerp(light,.86+.074*ripple+.073*across+.06*hem,cape);
        }
        position.setXYZ(index, cx*gathered, lerp(.94,cy,gathered), lerp(-.43,cz,gathered));
        shade.setX(index,light);
      }
    }
    position.needsUpdate = shade.needsUpdate = true;
    geo.computeVertexNormals();
  }

  return { group, hands, update };
}
