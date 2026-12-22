import { BufferGeometry, Float32BufferAttribute, Points, ShaderMaterial } from 'three';
import { randomSource } from './random';

// A pair of currents passes behind the figures. The inner tips travel
// with the star, and each successive burst changes the direction of flow.
export function starTrails() {
  const random = randomSource(2612);
  const particles = new Float32BufferAttribute(7400 * 3, 3);
  for (let i=0; i<particles.count; i++) particles.setXYZ(i, random(), random(), random());
  const geometry = new BufferGeometry();
  geometry.setAttribute('position',particles);
  const uniforms = {
    aspect: { value: 1 }, height: { value: 1 }, origin: { value: 0 },
    wave: { value: 0 }, age: { value: 0 },
  };
  const sparks = new Points(geometry, new ShaderMaterial({
    uniforms, depthWrite: false, transparent: true, premultipliedAlpha: true,
    vertexShader: `
      uniform float aspect, height, origin, wave, age;
      varying vec3 tint;
      varying float glint;
      void main() {
        float side = sign(position.x-.5);
        float t = abs(position.x-.5)*2.;
        float time = (age-.15)*1.62;
        float phase = t*6. + time*2. + side + wave*1.8;
        float ripple = .028*sin(phase);
        float branch = mod(float(gl_VertexID),3.);
        float h = .29*t*t + ripple;
        if (wave > .5) h = side < 0. ? .225*sin(4.*t)-.162*t : .34*t-.235*sin(t*3.24);
        if (wave > 1.5) h = side*(.251*sin(5.*t)-.094*t);
        float trail = pow(position.y,4.);
        float theta = 6.283185 * position.z;
        float scatter = (.0025+.113*trail)*cos(theta);
        float thickness = (.018+.02*sin(t*3.14)) * sin(phase+branch*.95);
        float arc = h + ripple + thickness + scatter;
        vec3 p = vec3(.555*side*t*aspect, origin + arc*smoothstep(0.,.35,t),
                      -.08+.062*trail*sin(theta));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
        float pulse = pow(.5+.5*cos(phase*3.+theta*4.-time*25.),5.);
        float tip = smoothstep(.0,.13,time-.24*t)*(1.-smoothstep(.56,.87,time-.16*t));
        float gain = tip*smoothstep(.012,.14,t)*(.52+.48*sin(t*14.+phase+theta));
        float bright = smoothstep(.955,1.,position.y)*pulse;
        glint = bright;
        float scale = min(1.,sqrt(aspect));
        gl_PointSize = max(2.,height*.0033*scale) * (1.+1.86*pulse+3.*bright);
        vec3 ice = vec3(.19,.65,1.), gold = vec3(1.,.64,.22);
        vec3 color = mix(ice,gold,.5+.5*sin(phase+1.17*branch));
        tint = mix(color,vec3(1.),.35*pulse)*gain*(.245+.56*pulse+.93*bright);
      }
    `,
    fragmentShader: `
      varying vec3 tint;
      varying float glint;
      void main() {
        vec2 p = abs(gl_PointCoord-.5)*2.;
        float d = dot(p,p);
        float star = exp(-18.*min(p.x,p.y)-1.84*max(p.x,p.y));
        float core = exp(-12.*d)+.14*exp(-3.7*d);
        gl_FragColor = vec4(tint*(core+glint*star),0.);
      }
    `,
  }));
  sparks.frustumCulled = false;
  sparks.renderOrder = -4;
  function update(wave: number, age: number, origin: number, aspect: number, height: number) {
    sparks.visible = age > .15 && age < .79;
    uniforms.wave.value = wave;
    uniforms.age.value = age;
    uniforms.origin.value = origin;
    uniforms.aspect.value = aspect;
    uniforms.height.value = height;
  }
  return { sparks, update };
}
