import {
  BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial, Sphere, Vector3,
} from 'three';
import cloudUrl from './portraits.bin?url';

// All passes use the same positions, flight paths and release times. During
// the hold, fine overlapping grains carry the colour, with a more widely
// spaced subset of pearl-like cores picking out the silhouette and folds.
const vertexShader = `
  attribute vec4 pigment;
  uniform vec3 anchor, accent;
  uniform float age, height, ratio, rows, phase;
  varying vec3 light;
  varying vec3 shape;

  void main() {
    vec2 uv = position.xy;
    float seed = float(gl_VertexID) + 1.;
    vec3 rnd = fract(seed * vec3(.61803399,.75487767,.5698403) + phase);
    float edge = pigment.a;
    float clock = 5.5 * age;
    float pulse = .5 + .5 * sin(clock * (4. + 3.*rnd.x) + rnd.y*92.);
    float sweep = sin(13.*uv.y + 6.*uv.x - clock*3.4 + phase);
    float glint = pow(pulse, 7.) * (.5 + .5*sweep);
    // Let the points settle before their colour comes in. On release,
    // return to incandescent sparks before the individual paths diverge.
    float cue = .012*sin(phase);
    float start = .027*rnd.z + cue;
    float t = clamp((age - start) / .165, 0., 1.);
    float gather = smoothstep(.21, 1., t);
    float release = .748 + cue + .052*rnd.y + .023*sin(phase+uv.x*6.+uv.y*5.);
    float depart = smoothstep(release, 1., age);
    float hold = smoothstep(.18,.248,age-cue) * (1.-smoothstep(.665,.746,age-cue));
    float focus = smoothstep(.115,.195,age-cue) * (1.-smoothstep(.73,.82,age-cue));
    float fade = smoothstep(0., .085, age) * (1.-smoothstep(.79+.13*rnd.x, 1., age));

    // The burst turns in depth before folding onto a gently convex surface.
    float turn = 6.283185*rnd.x + .63*t;
    float shell = (.24 + .38*rnd.y) * (1.-exp(-6.*t));
    vec3 spark = vec3(cos(turn), sin(turn), (rnd.z-.5)*1.5) * shell;
    vec2 xy = vec2((uv.x-.5)*ratio, .5-uv.y);
    vec3 target = vec3(xy, .016 - .10*dot(xy,xy) + .006*(rnd.z-.5));
    target.xy += .006*vec2(cos(clock*1.24+phase), sin(clock*1.6+phase));
    vec3 p = mix(spark,target,gather);
    float wind = sin(phase + clock*2. + uv.y*6.);
    p += vec3((rnd.x-.5)*.7 + .18*wind, .3*rnd.z-(.71+rnd.y)*depart, rnd.z-.5)*depart;

    // Feather only where the original cutout meets the frame. Keep the
    // hands, neckline and full length of the veil intact until release.
    float hem = uv.y + .036*sin(uv.x*7.4+phase) + .21*abs(uv.x-.5);
    float skirt = 1.-smoothstep(.79,1.04,hem);
    float crop = smoothstep(0.,.134,min(uv.x,1.-uv.x)) * (1.-smoothstep(.94,1.,uv.y));
    float mask = skirt*crop;
    float spacing = height*anchor.z/rows;
    vec3 rgb = pigment.rgb;
    float luma = dot(rgb,vec3(.26,.64,.10));
    vec3 ice = mix(vec3(.62,.76,1.),accent,.54);
    vec3 pearl = mix(ice,vec3(1.,.92,.74),rnd.z*rnd.z);
    vec3 fire = mix(accent,vec3(1.,.81,.47),rnd.z*rnd.z);
    #if defined(BEAD) || defined(HALO)
      // Keep the fine stippling across the whole figure. Reserve the
      // stronger reflections for the outline, veil and lower garment.
      float rim = smoothstep(.57,1.,edge);
      float cloth = smoothstep(.39,.65,uv.y+.56*abs(uv.x-.5));
      float skin = smoothstep(.016,.105,rgb.r-rgb.g)*smoothstep(.46,.73,luma);
      float reflectance = max(rim,cloth)*(1.-.82*skin);
      float glimmer = pow(pulse,6.)*(.53+.47*sweep)*reflectance*hold;
    #endif
    #ifdef DUST
      // Emit a thin train of gold or ice from the sampled outline. The
      // cropped edges trail further, so a veil or sleeve tapers into sparks.
      float flight = fract(rnd.z + age*(1.4+.9*rnd.x));
      float stream = .11+.65*(1.-mask)+.13*uv.y;
      float side = sign(xy.x);
      vec3 flow = vec3(side*(.17 + .17*rnd.x)+.11*wind, .08*(rnd.y-.32)-.41*flight, .24*(rnd.z-.5));
      flow.x += .096*sin(uv.y*11.+phase+clock*1.32+flight*3.);
      p = target + flight*stream*flow;
      float glimmer = pow(pulse,4.);
      float bright = smoothstep(0.,.09,flight)*(1.-smoothstep(.16,.98,flight));
      float strength = bright * hold * (.16+.81*glimmer) * (1.-.51*mask);
      light = mix(fire,vec3(1.,.96,.82),glimmer*.64);
      gl_PointSize = clamp(height*anchor.z*.012,2.7,6.2) * (.8+.69*glimmer);
      shape = vec3(strength,3.8,.48*glimmer);
    #elif defined(BEAD)
      // Tiny neutral cores on skin, pearl and ice along lace and hair.
      // Vary the reflectance continuously rather than along a face mask.
      float energy = .13 + .43*smoothstep(.23,.92,luma) + edge*.39 + rim*.32;
      float shine = (.59+.48*rnd.z+.49*glint)*energy + .63*glimmer;
      float diameter = clamp(spacing*.714,.83,2.2) * (.73+.415*rnd.y+edge*.37);
      float twinkle = 1.+.45*glint+.15*edge+.19*rim+.5*glimmer;
      float opacity = mix(.30+.63*pow(pulse,4.), shine, hold);
      opacity += (focus-hold)*.32;
      float silhouette = smoothstep(.3,.98,gather)*(1.-smoothstep(.08,.4,depart));
      opacity *= fade * mix(1.,pow(mask,.68),silhouette);
      float size = max(.91,diameter * mix(1.2,twinkle,hold));
      // Only a few of the existing beads produce a diffraction star at
      // once. Keep their cores small as the rays open and close.
      float rays = smoothstep(.971,.998,rnd.x)*glimmer*mask;
      gl_PointSize = size*3.65 + clamp(height*anchor.z*.077,9.,39.)*sqrt(rays);
      light = mix(fire, mix(vec3(1.,.975,.95),pearl,.26+.58*edge),hold);
      light = mix(light,accent,.38*glimmer);
      shape = vec3(opacity,gl_PointSize/size,rays);
    #elif defined(HALO)
      gl_PointSize = max(4.,height*anchor.z*(.072+.085*rnd.y+.037*rim*hold));
      light = mix(fire,mix(pearl,accent,.64*rim),hold);
      float glow = .014+.125*edge+.063*glint + .066*rim*hold + .20*glimmer;
      shape = vec3(fade*glow*mix(1.,mask,hold),0.,0.);
    #else
      // Soft colour grading leaves headroom for the white cores on
      // pale surfaces and preserves the warm reflected light on skin.
      vec3 color = max(vec3(0.), (rgb-.115)*.963 + (rgb-luma)*.44);
      float bounce = smoothstep(.318,.65,uv.y+.65*abs(uv.x-.5));
      float silk = smoothstep(.52,.97,luma)*(1.-smoothstep(-.08,.19,rgb.r-rgb.g))*bounce;
      color *= vec3(.966,.89,.911);
      color *= mix(vec3(1.),vec3(.58,.67,.85)+.18*ice,silk);
      color += vec3(.022,.024,.046) * (1.-luma) + ice*edge*.125;
      light = color * (.94+.069*pulse+.029*sweep);
      gl_PointSize = max(2.,spacing*2.9);
      shape = vec3(fade * hold * hold * pow(mask,1.58),0.,0.);
    #endif
    vec3 world = vec3(anchor.xy,0.) + anchor.z*p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(world,1.);
  }
`;

const fragmentShader = `
  varying vec3 light;
  varying vec3 shape;

  void main() {
    vec2 p = abs(gl_PointCoord-.5)*2.;
    float r2 = dot(p,p);
    #if defined(BEAD) || defined(DUST)
      vec2 d = p * (.5*shape.y);
      float rr = dot(d,d);
      float core = 1.34*exp(-3.86*rr) + .07*exp(-.88*rr);
      #ifdef DUST
        core += 1.9*shape.z*exp(-7.*min(d.x,d.y)-.64*max(d.x,d.y));
      #endif
      float brightness = core*shape.x;
      vec3 color = light*brightness;
      #ifdef BEAD
        if (shape.z > .001) {
          float reach = max(p.x,p.y);
          float spike = exp(-min(p.x,p.y)*(14.+30.*reach))*(1.-reach);
          float glow = .36*exp(-5.*r2) + .72*exp(-29.*r2);
          color += shape.z * (light*glow + vec3(1.,.98,.91)*spike*1.65);
        }
      #endif
      gl_FragColor = vec4(color,.48*brightness);
    #elif defined(HALO)
      gl_FragColor = vec4(light*shape.x*exp(-4.5*r2),0.);
    #else
      float alpha = shape.x * (1.-smoothstep(.055,.96,r2));
      gl_FragColor = vec4(light * alpha, alpha);
    #endif
  }
`;

export interface Portrait {
  anchor: Vector3;
  accent: Vector3;
}

// Each record has a four-float header followed by normalized XY positions
// and RGB + contour strength. Pinpoints share the start of the colour buffer.
export function loadPortraits(waves: Portrait[][]) {
  const group = new Group();
  const clocks = waves.map(() => ({ value: 0 }));
  const clouds = waves.map(() => new Group());
  const layers = waves.map(() => [] as {
    anchor: Vector3; figure: Points<BufferGeometry,ShaderMaterial>; beadsLayer: Points; dust: Points;
  }[]);
  group.add(...clouds);
  const height = { value: 1 };
  async function load() {
    const url = new URL(cloudUrl, document.baseURI);
    url.searchParams.set('v', '2');
    const response = await fetch(url);
    if (response.status !== 200) throw new Error('Unable to load portrait particles');
    const data = await response.arrayBuffer();
    let offset = 0;
    waves.forEach((portraits, wave) => {
      portraits.forEach(({ anchor, accent }, i) => {
        const [count, ratio, rows, beads] = new Float32Array(data, offset, 4);
        offset += 16;
        const xy = new BufferAttribute(new Uint16Array(data,offset,2*count),2,true);
        offset += 4 * count;
        const pigment = new BufferAttribute(new Uint8Array(data,offset,4*count),4,true);
        offset += 4 * count;
        const uniforms = {
          anchor: { value: anchor }, accent: { value: accent }, age: clocks[wave], height,
          phase: { value: i*2.4 }, ratio: { value: ratio }, rows: { value: rows },
        };
        function layer(pass: 'GRAIN' | 'BEAD' | 'HALO' | 'DUST') {
          const geometry = new BufferGeometry();
          // The shader projects these two-component samples into 3D.
          geometry.boundingSphere = new Sphere(new Vector3(), 2);
          geometry.setAttribute('position', xy);
          geometry.setAttribute('pigment', pigment);
          if (pass === 'DUST') {
            const outline = [];
            for (let j = 0; j < beads; j++) {
              const u = xy.getX(j), v = xy.getY(j);
              if (pigment.getW(j) > .9 || v > .785 || u < .098 || u > .902) outline.push(j);
            }
            geometry.setIndex(outline);
          }
          if (pass === 'BEAD') geometry.setDrawRange(0,beads);
          if (pass === 'HALO') geometry.setIndex(Array.from({length: Math.floor(beads/11)}, (_,k) => k*11));
          const points = new Points(geometry, new ShaderMaterial({
            uniforms, vertexShader, fragmentShader, defines: { [pass]: 1 },
            transparent: true, depthWrite: false, premultipliedAlpha: true,
          }));
          points.frustumCulled = false;
          return points;
        }
        const figure = layer('GRAIN');
        const beadsLayer = layer('BEAD');
        const glow = layer('HALO');
        glow.renderOrder = -3;
        const dust = layer('DUST');
        dust.renderOrder = -2.1;
        figure.add(beadsLayer, glow, dust);
        layers[wave].push({ anchor, figure, beadsLayer, dust });
        clouds[wave].add(figure);
      });
    });
    sort();
  }
  // Larger foreground figures overlap the sparks of the more distant ones.
  function sort() {
    layers.forEach(wave => wave.forEach(({anchor, figure, beadsLayer}) => {
      figure.renderOrder = -1.9 + anchor.z;
      beadsLayer.renderOrder = figure.renderOrder + .001;
    }));
  }
  void load().catch(error => console.warn(error));
  function update(wave: number, age: number, pixels: number) {
    clouds[wave].visible = age > 0 && age < 1;
    if (clouds[wave].visible) {
      for (const {figure, dust} of layers[wave]) {
        figure.material.visible = dust.visible = age > .165 && age < .76;
      }
    }
    clocks[wave].value = age;
    height.value = pixels;
  }
  return { group, update, sort };
}
