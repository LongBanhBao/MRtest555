import {
  BufferGeometry, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, Group, MathUtils, Mesh,
  MeshBasicMaterial, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, TorusGeometry, Vector3,
} from 'three';

const { smoothstep } = MathUtils;
const { sin, cos, PI } = Math;
const tau = 2 * PI;

// Reuse the tube buffers as both ends of the cord move. Parallel transport
// the cross section to keep the braided highlights continuous through bends.
function cord(steps: number, material: ShaderMaterial) {
  const geo = new BufferGeometry();
  const sides = 10;
  const position = new Float32BufferAttribute((steps+1)*(sides+1)*3, 3).setUsage(DynamicDrawUsage);
  const uv = new Float32BufferAttribute((steps+1)*(sides+1)*2, 2).setUsage(DynamicDrawUsage);
  const indices: number[] = [];
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < sides; j++) {
      const a = i*(sides+1)+j, b = a+sides+1;
      indices.push(a,b,a+1, b,b+1,a+1);
    }
  }
  geo.setIndex(indices);
  geo.setAttribute('position', position);
  geo.setAttribute('uv', uv);
  const mesh = new Mesh(geo, material);
  mesh.frustumCulled = false;
  const centres = Array.from({length:steps+1}, () => new Vector3());
  const axis = new Vector3(), across = new Vector3(), up = new Vector3(), v = new Vector3();
  function update(radius: number, sample: (point: Vector3, u: number) => void) {
    mesh.visible = radius > .001;
    if (!mesh.visible) return;
    centres.forEach((p,i) => sample(p,i/steps));
    up.set(0,0,1);
    let distance = 0;
    for (let i = 0; i <= steps; i++) {
      const p = centres[i];
      if (i) distance += centres[i-1].distanceTo(p);
      axis.subVectors(centres[Math.min(i+1,steps)],centres[Math.max(i-1,0)]).normalize();
      if (Math.abs(up.dot(axis)) > .999) up.set(0,1,0);
      across.crossVectors(axis, up).normalize();
      up.crossVectors(across, axis);
      for (let j = 0; j <= sides; j++) {
        const k = i*(sides+1)+j, a = tau*j/sides;
        v.copy(p).addScaledVector(across, radius*cos(a)).addScaledVector(up, radius*sin(a));
        position.setXYZ(k,v.x,v.y,v.z);
        uv.setXY(k,j/sides,distance);
      }
    }
    position.needsUpdate = uv.needsUpdate = true;
  }
  return { mesh, update };
}

function shears() {
  const group = new Group();
  const gold = new MeshBasicMaterial({ color: 0xffc154 });
  const shape = new Shape();
  shape.moveTo(-.048, .08);
  shape.lineTo(-.041, -.21);
  shape.quadraticCurveTo(-.04, -.35, .008, -.44);
  shape.lineTo(.044, .08);
  const edge = new ShapeGeometry(shape);
  const handles = [-1,1].map(s => {
    const arm = new Group();
    const blade = new Mesh(edge, new MeshBasicMaterial({
      color: s < 0 ? 0x8cbbdf : 0xf2fbff, side: DoubleSide,
    }));
    const handle = new Mesh(new TorusGeometry(.095, .028, 8, 28), gold);
    handle.position.y = .174;
    handle.scale.y = 1.31;
    arm.position.z = .009*s;
    arm.add(handle, blade);
    group.add(arm);
    return arm;
  });
  const pivot = new Mesh(new SphereGeometry(.056, 12, 8), gold);
  group.add(pivot);
  return { group, handles };
}

export function createRope() {
  const group = new Group();
  const material = new ShaderMaterial({
    side: DoubleSide,
    vertexShader: `
      varying vec2 braid;
      void main(){
        braid = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,
    fragmentShader: `
      varying vec2 braid;
      void main(){
        float angle = braid.x * 6.283185;
        float twist = 2.*angle - 37.*braid.y;
        float weave = .5 + .5 * sin(twist);
        vec3 c = mix(vec3(.59,.156,.016),vec3(1.,.78,.32), .23+.77*weave);
        c += vec3(.54,.36,.30)*pow(weave,4.);
        gl_FragColor = vec4(c * (.79 + .29*cos(angle-.5)),1.);
      }
    `,
  });
  const waist = cord(116, material), line = cord(48, material), endPiece = cord(14,material);
  const scissors = shears();
  const eye = new Mesh(new TorusGeometry(.2, .065, 8, 24), new MeshBasicMaterial({color: 0xffcc57}));
  group.add(waist.mesh, line.mesh, endPiece.mesh, eye, scissors.group);
  const knot = new Vector3(), grip = new Vector3(), cut = new Vector3(), loose = new Vector3();
  const end = new Vector3(), separation = new Vector3();
  function update(body: Group, ring: Vector3, time: number, sinceCut: number, reach: number) {
    const wrap = smoothstep(time,0,.68);
    const recoil = smoothstep(sinceCut,0,.58);
    const drop = smoothstep(sinceCut,.02,1.22);
    const tight = smoothstep(time,.4,1.13);
    const span = wrap*(1-recoil);
    const transform = (point: Vector3) => point.applyQuaternion(body.quaternion).add(body.position);
    waist.update(.054*span, (point, u) => {
      const a = -1.24 + 2.1*tau*(1-u)*span;
      point.set(.738*sin(a), .56 - .162*(1-u)*span, .05 + .814*cos(a));
      transform(point);
      if (u === 1) knot.copy(point);
    });
    const size = smoothstep(sinceCut,-.86,-.49) * (1-smoothstep(sinceCut,.09,.31));
    const close = smoothstep(sinceCut,-.18,.01);
    scissors.group.visible = size > 0;
    grip.set(-1.49,.99,.23);
    cut.copy(grip);
    cut.y -= .475;
    grip.y += .47*(1-reach);
    transform(cut);
    transform(grip);
    scissors.group.position.copy(grip);
    scissors.group.position.y -= .24;
    scissors.group.position.z += .11;
    scissors.group.quaternion.copy(body.quaternion);
    scissors.group.scale.setScalar(1.24*size);
    scissors.handles.forEach((arm,i) => arm.rotation.z = (i ? 1 : -1)*(.55 - .53*close));

    end.copy(knot).lerp(ring,tight);
    end.y -= 8.4 * drop * drop;
    end.x -= 1.8 * drop;
    eye.visible = tight > 0 && drop < 1;
    eye.scale.setScalar(tight*(1-drop));
    eye.position.copy(end);
    // Pass the taut cord between the blades, then let the severed end
    // recoil and the whole line fall away independently of Boà.
    if (sinceCut < 0) separation.copy(cut);
    loose.copy(knot).lerp(sinceCut < 0 ? cut : separation,sinceCut < 0 ? reach : 1);
    endPiece.update(.066*reach*(1-recoil),(point,u) => {
      point.lerpVectors(knot,loose,u*(1-recoil));
      point.y -= .65*recoil*u;
    });
    loose.x -= 2.2 * smoothstep(sinceCut,0,.41);
    loose.y += .65*recoil - 14 * drop * drop;
    line.update((.066 + .046*sin(PI*smoothstep(time,1,8.6)))*tight*(1-drop), (point,u) => {
      point.lerpVectors(loose,end,u);
      const bow = sin(PI*u);
      point.y -= bow * (.49 + .32*sin(time*5) * (1-reach) + 2.2*drop);
      point.x += bow * (.31*sin(time*4+u*4) * (1-reach) + drop*sin(u*8.2));
      point.z += bow*.29*sin(u*6+time*5);
    });
    return cut;
  }
  return { group, update };
}
