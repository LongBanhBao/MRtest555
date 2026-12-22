import { MathUtils, PerspectiveCamera, Quaternion, Spherical, Vector3 } from 'three';
import type { Boa } from './boa';
import { rim } from './island';

const { lerp, smoothstep, clamp } = MathUtils;
const runStart = 2.25, runEnd = 5.8, jump = 6.12, fall = jump + .43;
const exit = fall + 3.12, cut = exit + .88;
const tau = 2 * Math.PI;

// Accelerate into a steady cadence and gather both feet before take-off.
function distanceFraction(t: number) {
  const u = clamp((t - runStart) / (runEnd - runStart), 0, 1);
  const ramp = .12;
  if (u < ramp) return u * u / (2 * ramp * (1 - ramp));
  if (u > 1 - ramp) return 1 - (1 - u) ** 2 / (2 * ramp * (1 - ramp));
  return (u - .5 * ramp) / (1 - ramp);
}

// A fixed pool of letters moves out from the mouth. After eight beats
// the oldest letter dissolves as the next one takes its place.
function createCry() {
  const trail = document.querySelector<HTMLElement>('#cry')!;
  const letters = Array.from({ length: 9 }, () => {
    const letter = document.createElement('span');
    letter.textContent = 'A';
    return letter;
  });
  trail.replaceChildren(...letters);
  const mouth = new Vector3();
  return (t: number, boa: Boa, camera: PerspectiveCamera) => {
    trail.hidden = t < fall || t >= exit + .5;
    if (trail.hidden) return;
    camera.updateMatrixWorld();
    mouth.set(0, 1.36, 1.43);
    boa.body.localToWorld(mouth).project(camera);
    const x = (mouth.x + 1) * innerWidth / 2, y = (1 - mouth.y) * innerHeight / 2;
    const clock = (t - fall) / .142;
    const reach = Math.min(innerWidth - x - 30, innerHeight * .51);
    const height = Math.min(innerHeight * .46, y - 24);
    const size = clamp(Math.hypot(reach, height) / 11.4, 16, 54);
    for (let i = 0; i < letters.length; i++) {
      const letter = letters[i];
      const age = clock < i ? -1 : (clock - i) % letters.length;
      const u = age / 9;
      const opacity = smoothstep(age, 0, .5) * (1 - smoothstep(age, 7.5, 9))
        * (1 - smoothstep(t, exit, exit + .45));
      letter.style.opacity = String(opacity);
      if (opacity <= 0) continue;
      const dx = reach * (.1 + .9 * Math.sin(u * 1.68));
      const dy = height * u ** 1.86 + Math.sin(12 * u + t * 5) * size * .16;
      const tilt = .22 * Math.cos(i * 17 + t * 6) - .18;
      const scale = (.56 + .63 * Math.sin(u * 2.9)) * size / 40;
      letter.style.transform = `translate3d(${x+dx}px,${y-dy}px,0) translate(-50%,-50%) rotate(${tilt}rad) scale(${scale})`;
    }
  };
}

export function createBoaShow(boa: Boa) {
  const { body, root, shadow, sides } = boa;
  const feet: Vector3[] = shadow.material.uniforms.feet.value;
  const camera = new PerspectiveCamera();
  const curtain = document.querySelector<HTMLElement>('#curtain')!;
  const cry = createCry();
  const view = new Spherical(), focus = new Vector3();
  const inverse = new Quaternion();
  const edge = rim(Math.PI / 2 - root.rotation.y) - root.position.length();
  const standZ = .96;
  const runway = edge - .59 - standZ;
  const stride = runway / 6;

  function pose(t: number) {
    const stand = smoothstep(t, 1.33, 2.18);
    const release = smoothstep(t, 1.11, 1.94);
    const sprint = smoothstep(t, runStart, runStart + .38) * (1 - smoothstep(t, runEnd - .35, runEnd));
    const distance = runway * distanceFraction(t);
    const cycles = distance / stride;
    const beat = tau * cycles;
    const tuck = smoothstep(t, runEnd - .23, jump - .13) * (1 - smoothstep(t, jump - .13, jump));
    const air = Math.max(0, t - jump);
    const dive = smoothstep(air, .08, .86);
    const spread = smoothstep(air, 0, .57);
    const flutter = Math.sin(air * 10);
    const rise = air * (4.8 - 5.6 * air);
    const lean = smoothstep(t, 1.26, 1.57) * (1 - smoothstep(t, 1.57, 2.25));
    const lift = .84 * stand - .33 * tuck + .12 * sprint * Math.sin(beat) ** 2;
    const forward = standZ * smoothstep(t, 1.22, 2.1) + distance + 2.86 * (1 - Math.exp(-air * 2.1));
    body.position.set(.063 * sprint * Math.sin(beat), lift + rise, forward);
    body.rotation.set(.31 * lean + .16 * sprint + .24 * tuck + dive * (1.05 + .063 * flutter),
      -.105 * sprint * Math.sin(beat) + dive * .13 * Math.sin(air * 3.9),
      .048 * sprint * Math.cos(beat) + dive * .14 * Math.sin(air * 5.3), 'YXZ');
    shadow.position.z = forward + .35;
    shadow.material.uniforms.upright.value = stand;
    shadow.material.uniforms.strength.value = 1 - smoothstep(air, 0, .16);
    shadow.visible = air < .16;
    if (t < 1.11) return;

    inverse.copy(body.quaternion).invert();
    sides.forEach((bend, i) => {
      const s = i * 2 - 1;
      // The planted hoof travels backwards at the running speed. Lift it
      // on the return stroke. The other hoof is half a stride ahead.
      const phase = (cycles + .5 * i + .2) % 1;
      const recovery = Math.max(0, (phase - .4) / .6);
      const step = phase < .4 ? .2 - phase : -.2 * Math.cos(Math.PI * recovery);
      const swing = Math.sin(Math.PI * recovery);
      const contact = feet[i].set(lerp(.148,.31,release)*s, .004 + .43 * sprint * swing,
        1.15 - Math.min(standZ, forward) + sprint * (stride * step - .18 * swing));
      const toe = contact.clone().sub(new Vector3(body.position.x, lift, 0)).applyQuaternion(inverse);
      const ankle = toe.clone().add(new Vector3(0,.136,-.024).applyQuaternion(inverse));
      const knee = ankle.clone().lerp(new Vector3(.32*s,.25,0), .54);
      knee.z += .16 + .23 * tuck + .31 * sprint * swing;
      const kick = Math.sin(air * 8 + s * 1.5);
      knee.lerp(new Vector3(.65*s, -.22, -.19 + .12*kick), spread);
      ankle.lerp(new Vector3(1.01*s, -.63 + .11*kick, -.62 + .18*kick), spread);
      toe.lerp(ankle.clone().add(new Vector3(.086*s,-.098,-.078)), spread);
      // Pump the arms opposite the legs. The elbows open out into the wind.
      const pump = s * Math.sin(beat - .45) * sprint;
      const elbow = new Vector3(.84*s, .62 + .14*sprint, .06 - .48*pump - .39*tuck);
      const wrist = new Vector3(.84*s, .14 + .4*sprint - .24*pump, .21 + .17*sprint - .77*pump - .86*tuck);
      elbow.lerp(new Vector3(1.12*s,1.26+.09*kick,-.13),spread);
      wrist.lerp(new Vector3(1.56*s,1.61+.16*kick,-.44-.12*flutter),spread);
      bend(release, knee, ankle, toe, elbow, wrist);
    });
    boa.pose(release, smoothstep(air, .16, .4), .24 * Math.sin(t * 9));
  }

  // The orbit camera stays untouched. Track from beside the runway, then
  // swing under the lip to see the face and all four hooves against the sky.
  function track(t: number, original: PerspectiveCamera, target: Vector3) {
    camera.copy(original);
    const blend = smoothstep(t, 0, 1.42);
    const run = smoothstep(t, 1.95, runEnd);
    const diving = smoothstep(t, jump - .2, fall + .99);
    const air = clamp(t - jump, 0, exit - jump);
    const y = 1.26 + .63 * smoothstep(t, 1.36, 2.25) + air * (4.8 - 5.6 * air);
    focus.set(0, y - .96 * diving, body.position.z + .33 + .98 * diving);
    root.localToWorld(focus).lerp(target, 1 - blend);
    const offset = camera.position.sub(target);
    view.setFromVector3(offset);
    const desired = root.rotation.y + .53 + run * .77 - diving * 1.21;
    const turn = desired - view.theta;
    view.theta += Math.atan2(Math.sin(turn), Math.cos(turn)) * blend;
    view.phi = lerp(view.phi, 1.43 - .16 * run + .93 * diving, blend);
    const distance = Math.max(8.65 + 2.35 * run, (5.3 + 3.9 * diving) / original.aspect);
    view.radius *= (distance / view.radius) ** blend;
    offset.setFromSpherical(view).add(focus);
    camera.lookAt(focus);
    // Leave room for the cry to clear the right hoof, even in portrait.
    if (diving > 0) {
      const shift = Math.min(innerWidth * .11, innerHeight * .105) * diving;
      camera.setViewOffset(innerWidth, innerHeight, shift, 0, innerWidth, innerHeight);
    }
    return camera;
  }

  function frame(t: number, original: PerspectiveCamera, target: Vector3) {
    curtain.style.opacity = String(smoothstep(t, exit + .3, cut) * (1 - smoothstep(t, cut, cut + .72)));
    if (t >= cut) {
      if (body.position.z !== 0) {
        body.position.set(0, 0, 0);
        body.rotation.set(0, 0, 0);
        shadow.position.z = .35;
        shadow.visible = true;
        shadow.material.uniforms.strength.value = 1;
        shadow.material.uniforms.upright.value = 0;
        feet.forEach((foot, i) => foot.set(i ? .148 : -.148,0,1.15));
        boa.pose(0, 0, 0);
      }
      cry(t, boa, original);
      return original;
    }
    pose(t);
    const shot = track(t, original, target);
    cry(t, boa, shot);
    return shot;
  }
  return { frame, end: cut + .72 };
}
