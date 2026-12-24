import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Group,
  MathUtils, Points, ShaderMaterial, Vector3, Vector4, type PerspectiveCamera,
} from 'three';
import { halfSpan, towPath } from './greeting';
import { randomSource } from './random';
import { createBursts, type Bloom } from './sky-bursts';

const { smoothstep } = MathUtils;
const { sin, cos } = Math;
const tau = Math.PI*2;
export const fireworksDuration = 5;
export const starsAt = 1.43, willowsAt = 2.86;

const ruby = new Vector3(1,.036,.005), emerald = new Vector3(.018,1,.46);
const azure = new Vector3(.03,.36,1), ice = new Vector3(.35,.9,1);
const amber = new Vector3(1,.5,.064), gold = new Vector3(1,.71,.23);
const pearl = new Vector3(1,.98,.8);

// Positions are fractions of the frame. Radii use the height as one unit.
// Swap the stars from below the inscription to above it in portrait, so
// they never pass behind the lettering at intermediate aspect ratios.
type Placement = [x: number, y: number, radius: number];
function choreography(aspect: number) {
  const wide = smoothstep(aspect,1,1.72);
  const portrait = aspect < .78;
  const tall = 1-smoothstep(aspect,.53,1.03);
  const unit = Math.min(1,aspect);
  const horizon = .748-.048*tall;
  const outer = portrait ? .247 : .333+.018*wide;
  const high = portrait ? .197-.056*smoothstep(aspect,.46,.78) : .351-.083*wide;
  const radius = portrait ? .231*Math.min(.58,unit) : (.175+.086*wide)*unit;
  const starY = portrait ? high : .445-.177*smoothstep(aspect,1.26,1.72);
  const inner = portrait ? .302 : .161+.031*wide;
  const low = .533-.097*wide-.01*tall;
  const middle = unit*(portrait ? 1 : .7+.3*wide);
  const cues: {
    kind: Bloom, start: number, life: number, tint: Vector3, core: Vector3,
    position: Placement, target?: Placement,
  }[] = [];

  // The two halves answer each other in the middle movement. Only the
  // opening and the final curtain are struck in unison.
  for (const side of [-1,1]) {
    const right = side>0;
    const echo = right ? .115 : 0;
    function at(x: number, y: number, r: number): Placement {
      return [side*x,y,r];
    }
    function flower(kind: Bloom, start: number, life: number, tint: Vector3, core: Vector3,
                    position: Placement, launch?: number) {
      if (launch !== undefined) {
        const flight = Math.min(start,.51);
        cues.push({kind:'comet',start:start-flight,life:flight,tint:gold,core:pearl,
          position:at(launch,horizon,.196*unit),target:position});
      }
      cues.push({kind,start,life,tint,core,position});
    }
    function fan(start: number, base: number, height: number, tint: Vector3, life = 1.09) {
      flower('fan',start,life,tint,pearl,
        at(base*(.95+.05*wide),horizon,height*unit*(.77+.23*wide+.1*tall)));
    }

    // Touchdown. Red and gold shells unfold over a travelling fan of comets.
    flower('chrysanthemum',0,1.78,ruby,ice,at(outer,high,radius));
    fan(0,.142,.238,gold);
    fan(.092,.272,.262,amber);
    fan(.18,.41,.213,gold);
    flower('peony',.35+echo,1.36,right ? emerald : azure,gold,
      at(inner,low,.152*middle),.105);
    flower('peony',.78+echo,1.17,gold,pearl,
      at(.238-.128*tall,.104-.019*tall,.115*unit),.343);

    // A chase of smaller flowers, then gold stars outlined in ice blue.
    for (let i=0; i<3; i++) {
      flower('peony',.967+.117*i+echo,1.06,i===1 ? ruby : gold,pearl,
        at(.427-.128*i,.507+.051*sin(1.8*i)+.035*tall,.098*unit),.33-.099*i);
    }
    fan(1.12+echo,.39,.207,ice);
    fan(1.38+echo,.225,.232,gold);
    fan(1.69+echo,.11,.24,amber);
    flower('star',starsAt+echo,1.63,azure,ice,at(outer,starY,radius*.916),.144);
    flower('chrysanthemum',1.94+echo,1.23,emerald,gold,
      at(inner,low,.138*middle),.382);

    // Finale. Staggered satellite bursts break through a broad gold willow.
    flower('peony',2.285+echo,1.09,ruby,gold,at(outer+.054,low+.056,.131*middle),.26);
    fan(2.41,.153,.275,amber);
    fan(2.49,.312,.225,gold);
    flower('willow',willowsAt,fireworksDuration-willowsAt,gold,ruby,
      at(outer-.015,high-.022,radius*1.11),.18);
    flower('peony',3.08,1.28,gold,pearl,
      at(.183-.096*tall,.079+.007*tall,.105*unit),.267);
    flower('chrysanthemum',3.23,1.51,ruby,gold,
      at(inner,low,.177*middle),.35);
    flower('peony',3.42,1.14,ice,pearl,
      at(.432-.05*tall,.434+.064*tall,.116*middle));
    fan(3.32,.409,.218,gold,1.44);
    fan(3.4,.28,.293,gold,1.47);
    fan(3.48,.151,.257,pearl,1.4);
    for (let i=0; i<4; i++) {
      flower('peony',3.78+.066*i,.984-.035*i,i%2 ? amber : gold,pearl,
        at(.136+i*.096,.499+.067*sin(i*1.23)+.08*tall,.067*middle));
    }
  }
  return cues;
}

function fireworks() {
  const sky = new Group();
  const arch = new Vector4(), top = new Vector3(), edge = new Vector3();
  const burst = createBursts(arch);
  const effects = choreography(1).map(({kind,start,life,tint,core}) => {
    const {body,uniforms} = burst(kind,tint,core);
    sky.add(body);
    return {start,life,body,uniforms};
  });
  let lastAspect = 0;
  function layout(aspect: number) {
    const width = Math.min(2.45,aspect);
    const cues = choreography(width);
    effects.forEach(({body,uniforms},i) => {
      const { kind, position:[x,y,r],target } = cues[i];
      body.position.set(x*width,.5-y,0);
      body.scale.setScalar(r);
      if (kind === 'fan') body.scale.x *= .67+.33*smoothstep(width,1,1.72);
      if (target) {
        uniforms.ascent.value.set((target[0]-x)*width/r,(y-target[1])/r,0);
      }
    });
    lastAspect = aspect;
  }

  function update(age: number, root: Group, shot: PerspectiveCamera, pixels: number) {
    if (shot.aspect !== lastAspect) layout(shot.aspect);
    shot.updateMatrixWorld();
    root.localToWorld(towPath(0,top)).project(shot);
    root.localToWorld(towPath(halfSpan,edge)).project(shot);
    arch.set(shot.aspect,1+top.y,edge.x*shot.aspect,top.y-edge.y).multiplyScalar(pixels/2);

    // Place the display behind the island, facing the locked camera.
    const distance = shot.position.length()+48;
    sky.position.set(0,0,-distance).applyQuaternion(shot.quaternion).add(shot.position);
    root.worldToLocal(sky.position);
    sky.quaternion.copy(root.quaternion).invert().multiply(shot.quaternion);
    sky.scale.setScalar(2*distance*Math.tan(shot.fov*Math.PI/360));
    for (const {start,life,body,uniforms} of effects) {
      const t = (age-start)/life;
      body.visible = t >= 0 && t < 1;
      if (!body.visible) continue;
      uniforms.pixels.value = pixels;
      uniforms.age.value = t;
    }
  }
  return { sky, update };
}

// Loose powder kicked up by the landing and a smaller shower where the
// shears meet the rope. Both effects expand from a fixed point in space.
function spray(snow: boolean) {
  const random = randomSource(snow ? 116 : 55);
  const geo = new BufferGeometry();
  const v: number[] = [], seeds: number[] = [];
  for (let i = 0; i < (snow ? 380 : 105); i++) {
    const a = tau*random();
    const speed = .36+.64*random();
    if (snow) v.push(6.1*speed*cos(a), .44+random()**2*1.74, 5*speed*sin(a));
    else v.push(speed*cos(a),speed*sin(a)+.29,random()-.34);
    seeds.push(random());
  }
  geo.setAttribute('position',new Float32BufferAttribute(v,3));
  geo.setAttribute('seed',new Float32BufferAttribute(seeds,1));
  const uniforms = {age:{value:0},pixels:{value:1}};
  const points = new Points(geo,new ShaderMaterial({
    uniforms,defines:snow ? { SNOW:1 } : {}, transparent:true,depthWrite:false,
    blending:AdditiveBlending,
    vertexShader:`
      uniform float pixels,age;
      attribute float seed;
      varying vec4 glow;
      void main() {
        float t = age * (1. + seed*.33);
        vec3 p = position * (1.-exp(-t*3.6));
        float fade = 1.-smoothstep(.24,1.,t);
        #ifdef SNOW
          p.y = position.y*4.*t*(1.-t);
          float size = .18 + pow(seed,3.)*1.4;
          glow = vec4(.63,.84,1.,fade*.48);
        #else
          p.y -= 1.05*t*t;
          float size = .086+.135*seed;
          glow = vec4(1.,.49+.43*seed,.13+.38*seed,fade);
        #endif
        vec4 view = modelViewMatrix*vec4(p,1.);
        gl_PointSize = max(3.,size*pixels*projectionMatrix[1][1]/(-2.*view.z));
        gl_Position = projectionMatrix*view;
      }
    `,
    fragmentShader:`
      varying vec4 glow;
      void main(){
        float r = length(gl_PointCoord-.5);
        gl_FragColor = vec4(glow.rgb,glow.a*(exp(-62.*r*r)+.25*exp(-16.*r*r)));
      }
    `,
  }));
  points.frustumCulled = false;
  function update(time: number, pixels: number) {
    points.visible = time >= 0 && time < 1;
    uniforms.age.value = time;
    uniforms.pixels.value = pixels;
  }
  return {points,update};
}

export function createBoaEffects(root: Group, landing: Vector3) {
  const { sky, update } = fireworks();
  const spark = spray(false), powder = spray(true);
  powder.points.position.copy(landing);
  const group = new Group();
  group.add(sky, spark.points, powder.points);
  function frame(cut: number, impact: number, shot: PerspectiveCamera, pixels: number) {
    if (cut < 0 || impact >= fireworksDuration) {
      group.removeFromParent();
      return;
    }
    if (!group.parent) root.add(group);
    spark.update(cut/.68,pixels);
    powder.update(impact/1.04,pixels);
    sky.visible = impact >= 0;
    if (sky.visible) update(impact,root,shot,pixels);
  }
  return {frame, origin:spark.points.position};
}
