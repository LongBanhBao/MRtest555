import {
  AdditiveBlending, BufferGeometry, DoubleSide, Float32BufferAttribute, Group,
  MathUtils, Mesh, Points, ShaderMaterial, Vector3, Vector4,
} from 'three';
import { calligraphy } from './calligraphy';
import { randomSource } from './random';

const { smoothstep } = MathUtils;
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

// Each section of the nib becomes a rounded gold fillet. Both the metal
// and the motes sample the same curve, so joins stay intact round the bend.
const sections = 80;
const writeIn = `
  float penHead(float u) {
    return clock*.39-.56-(1.-u)*.89;
  }
`;
const bend = `
  uniform vec4 curve[${sections+1}];
  uniform float clock, dissolve, party, spread;
  ${writeIn}
  vec3 onCord(vec3 p) {
    float knot = clamp(p.x,0.,1.) * ${sections}.;
    int k = min(int(knot),${sections-1});
    vec4 frame = mix(curve[k],curve[k+1],knot-float(k));
    return frame.xyz + vec3(-sin(frame.w)*p.y,cos(frame.w)*p.y,p.z)*spread;
  }
`;

function pen() {
  const random = randomSource(2412);
  const surface: number[] = [], normals: number[] = [], indices: number[] = [];
  const sparks: number[] = [], seeds: number[] = [];
  // The left-hand loop extends before the M. The final swash meets the
  // eye of the cord at the opposite edge of the 788-unit inscription.
  const scale = halfSpan*2/788;
  const sides = 10;
  function mote(x: number,y: number,z: number,kind: number) {
    sparks.push(x/(2*halfSpan),y,z);
    seeds.push(random(),random(),kind);
  }
  for (const stroke of calligraphy()) {
    for (let i=0; i<stroke.length; i++) {
      const p = stroke[i];
      const a = stroke[Math.max(0,i-1)], b = stroke[Math.min(stroke.length-1,i+1)];
      const norm = Math.hypot(b.x-a.x,b.y-a.y);
      const nx = (a.y-b.y)/norm, ny = (b.x-a.x)/norm;
      const r = p.width*.5*scale;
      const x = (p.x+40)*scale, y = (p.y-22)*scale;
      const start = surface.length/3;
      for (let j=0; j<=sides; j++) {
        const angle = Math.PI*(j/sides-.5);
        const side = sin(angle), front = cos(angle);
        surface.push((x+nx*r*side)/(2*halfSpan),y+ny*r*side,front*r*.62);
        normals.push(nx*side,ny*side,front);
        if (i && j) {
          const k = start+j;
          indices.push(k-sides-2,k-sides-1,k, k-sides-2,k,k-1);
        }
      }
      // Soft backlight, fine grains of gold and the occasional star tip.
      mote(x,y,-.06,0);
      for (let j=0; j<4; j++) {
        const d = 2*random()-1;
        mote(x+nx*r*d,y+ny*r*d,r*.63+.03,1);
      }
      if (random()<.037) mote(x,y,r*.65+.07,2);
      if (random()<.29) mote(x+(random()-.5)*1.8,y+(random()-.5)*2.6,.12,3);
    }
  }
  const ink = new BufferGeometry(), dust = new BufferGeometry();
  ink.setIndex(indices);
  ink.setAttribute('position',new Float32BufferAttribute(surface,3));
  ink.setAttribute('nib',new Float32BufferAttribute(normals,3));
  dust.setAttribute('position',new Float32BufferAttribute(sparks,3));
  dust.setAttribute('seed',new Float32BufferAttribute(seeds,3));
  return { ink, dust };
}

export function createGreeting() {
  const group = new Group();
  group.name = 'Merry Christmas';
  const curve = Array.from({length:sections+1},()=>new Vector4());
  const uniforms = {
    clock:{value:0}, party:{value:0}, dissolve:{value:0}, pixels:{value:1},
    spread:{value:1}, curve:{value:curve},
  };
  const { ink,dust } = pen();
  const script = new Mesh(ink,new ShaderMaterial({
    uniforms,side:DoubleSide,
    vertexShader: bend + `
      attribute vec3 nib;
      varying vec3 n, v;
      void main(){
        n = nib;
        v = position;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(onCord(position),1.);
      }
    `,
    fragmentShader: `
      varying vec3 n, v;
      uniform float clock, party, dissolve;
      ${writeIn}
      void main(){
        float burn = smoothstep(.0,.55,dissolve-.38*(1.-v.x));
        float grain = fract(sin(dot(floor(v.xy*vec2(840.,22.)),vec2(53.1,18.9)))*2371.7);
        float head = penHead(v.x);
        if (burn > grain || head<.0) discard;
        vec3 N = normalize(n);
        float highlight = max(0.,dot(N,normalize(vec3(-.32,.61,.85))));
        float beam = fract(.41*clock-.86*v.x-.021*v.y);
        float sweep = exp(-pow(abs(beam-.5)*18.,2.));
        float wink = pow(.5+.5*cos(clock*5.-v.x*28.),4.);
        vec3 c = mix(vec3(.62,.185,.013),vec3(1.,.69,.22),smoothstep(.05,.89,N.z));
        c += vec3(.44,.4,.72)*pow(highlight,3.);
        c += vec3(.16,.19,.22)*smoothstep(.1,.74,N.z);
        c += vec3(.41,.58,.44)*(1.-smoothstep(.02,.24,N.z));
        c += vec3(.42,.42,.56)*(sweep+.44*party*wink+burn+1.-smoothstep(.0,.09,head));
        gl_FragColor = vec4(c,1.);
      }
    `,
  }));
  const motes = new Points(dust,new ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:AdditiveBlending,
    vertexShader: bend + `
      uniform float pixels;
      attribute vec3 seed;
      varying vec3 glow;
      varying float kind;
      void main(){
        float u = position.x;
        float time = clock*(1.9+seed.z*.3+seed.y*1.87)+seed.x*64.;
        float t = smoothstep(.0,.59,dissolve-.29*(1.-u)-seed.y*.11);
        vec3 p = onCord(position) + t*vec3((seed.y-.54)*7.+sin(time)*.67,seed.x*6.3-1.,5.4*seed.y);
        vec4 view = modelViewMatrix*vec4(p,1.);
        float flash = pow(.5+.5*sin(time),12.);
        float bright = .65+.35*party;
        float size = .14+.34*flash;
        kind = seed.z;
        vec3 c = vec3(1.,.72,.28);
        if (kind<.5) {
          c = vec3(.054,.024,.004)*bright;
          size = 2.58;
        } else if (kind<1.5) {
          c *= (.14+1.28*flash)*bright + .63*t;
          size = .105+.27*flash+.27*t;
        } else if (kind<2.5) {
          c = vec3(1.,.89,.65)*flash*(1.52+party);
          size = 2.66+.78*flash;
        } else {
          c = mix(vec3(.58,.89,1.),c,seed.x)*(.085+.91*flash);
          size = .21+.48*flash;
        }
        glow = c*smoothstep(.0,.17,penHead(u))*(1.-smoothstep(.26,1.,t))*(1.-smoothstep(.83,1.,dissolve));
        gl_PointSize = clamp(size*pixels*projectionMatrix[1][1]/(-2.*view.z),1.5,160.);
        gl_Position = projectionMatrix*view;
      }
    `,
    fragmentShader: `
      varying vec3 glow;
      varying float kind;
      void main(){
        vec2 p = abs(gl_PointCoord-.5);
        float d = length(p);
        float lamp = exp(-32.*d*d);
        if (kind>1.5 && kind<2.5) {
          lamp = exp(-17.*d) + exp(-6.6*d-94.*min(p.x,p.y)) + .16*exp(-27.*d*d);
        }
        gl_FragColor = vec4(glow*lamp*(1.-smoothstep(.39,.5,d)),1.);
      }
    `,
  }));
  script.frustumCulled = motes.frustumCulled = false;
  group.add(script,motes);

  const p = new Vector3(), tangent = new Vector3(), ring = new Vector3();
  function update(time: number, lead: number, shift: Vector3, party: number, dissolve: number, pixels: number) {
    uniforms.clock.value = time;
    uniforms.party.value = party;
    uniforms.dissolve.value = dissolve;
    uniforms.pixels.value = pixels;
    const spread = .61+.39*smoothstep(time,1,6.5);
    uniforms.spread.value = spread;
    const lag = 1-smoothstep(lead,halfSpan-12,halfSpan);
    for (let i=0;i<=sections;i++) {
      const s = lead-2*halfSpan*(1-i/sections)*spread;
      towPath(s,p);
      towPath(s+.03,tangent).sub(p);
      const angle = Math.atan2(tangent.y,tangent.x);
      p.y += lag*.29*sin(.35*s-time*3.81);
      curve[i].set(p.x,p.y,p.z,angle);
    }
    group.position.copy(shift);
    const last = curve[sections];
    return ring.set(last.x,last.y+.24*spread,last.z).add(shift);
  }
  return { group, update };
}
