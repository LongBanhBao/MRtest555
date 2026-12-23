import { MathUtils, PerspectiveCamera, Quaternion, Spherical, Vector3 } from 'three';
import type { Boa } from './boa';
import { createTowel } from './boa-towel';
import { rim } from './island';

const { lerp, smoothstep, clamp } = MathUtils;
const runStart = 2.25, runEnd = 5.8, jump = 6.12, fall = jump + .43;
const exit = fall + 3.12, cut = exit + .88;
const liftOff = cut + .48, crest = liftOff + 5.9, touchdown = crest + 1.14;
const homeRun = touchdown + .88, pivot = homeRun + 3.08, sit = pivot + .86;
const settled = sit + 1.16, end = settled + 1.65;
const tau = 2 * Math.PI;
const depth = (exit - jump) * (4.8 - 5.6 * (exit - jump)) + .93;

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
  const reply = document.querySelector<HTMLElement>('#boa-reply')!;
  const crown = new Vector3();
  const towel = createTowel();
  const cry = createCry();
  const view = new Spherical(), focus = new Vector3();
  const inverse = new Quaternion();
  const edge = rim(Math.PI / 2 - root.rotation.y) - root.position.length();
  const standZ = .96;
  const landingZ = edge - 2.05;
  let seated = true;

  function placeShadow(z: number, heading: number, strength: number) {
    shadow.rotation.set(-Math.PI / 2, heading, 0, 'YXZ');
    shadow.position.set(.35 * Math.sin(heading), .016, z + .35 * Math.cos(heading));
    shadow.material.uniforms.strength.value = strength;
    shadow.visible = strength > 0;
  }

  // Run the same gait in either direction, with foot contacts measured
  // relative to the heading. Reverse the stand-up motion to sit back down.
  function pose(t: number, home = false, turn = 0) {
    const runway = (home ? landingZ : edge - .59) - standZ;
    const stride = runway / (home ? 5.5 : 6);
    const stand = smoothstep(t, 1.33, 2.18);
    const release = smoothstep(t, 1.11, 1.94);
    const sprint = smoothstep(t, runStart, runStart + .38) * (1 - smoothstep(t, runEnd - .35, runEnd));
    const distance = runway * distanceFraction(t);
    const cycles = distance / stride;
    const beat = tau * cycles;
    const tuck = home ? 0 : smoothstep(t, runEnd - .23, jump - .13) * (1 - smoothstep(t, jump - .13, jump));
    const air = Math.max(0, t - jump);
    const dive = smoothstep(air, .08, .86);
    const spread = smoothstep(air, 0, .57);
    const flutter = Math.sin(air * 10);
    const rise = air * (4.8 - 5.6 * air);
    const lean = smoothstep(t, 1.26, 1.57) * (1 - smoothstep(t, 1.57, 2.25));
    const shuffle = Math.sin(tau * turn);
    const lift = .84 * stand - .33 * tuck + .12 * sprint * Math.sin(beat) ** 2 + .066 * shuffle ** 2;
    const forward = standZ * smoothstep(t, 1.22, 2.1) + distance + 2.86 * (1 - Math.exp(-air * 2.1));
    body.position.set(.063 * sprint * Math.sin(beat), lift + rise, forward);
    body.rotation.set(.31 * lean + .16 * sprint + .24 * tuck + dive * (1.05 + .063 * flutter),
      -.105 * sprint * Math.sin(beat) + dive * .13 * Math.sin(air * 3.9),
      .048 * sprint * Math.cos(beat) + dive * .14 * Math.sin(air * 5.3), 'YXZ');
    const heading = home ? Math.PI * (1 - turn) : 0;
    const z = home ? landingZ - distance : forward;
    placeShadow(z, heading, 1 - smoothstep(air, 0, .16));
    shadow.material.uniforms.upright.value = stand;
    if (release === 0) {
      if (!seated) {
        feet.forEach((foot, i) => foot.set(i ? .148 : -.148, 0, 1.15));
        boa.pose(0, 0, 0);
        seated = true;
      }
      return;
    }
    seated = false;

    inverse.copy(body.quaternion).invert();
    sides.forEach((bend, i) => {
      const s = i * 2 - 1;
      // The planted hoof travels backwards at the running speed. Lift it
      // on the return stroke. The other hoof is half a stride ahead.
      const phase = (cycles + .5 * i + .2) % 1;
      const recovery = Math.max(0, (phase - .4) / .6);
      const step = phase < .4 ? .2 - phase : -.2 * Math.cos(Math.PI * recovery);
      const swing = Math.sin(Math.PI * recovery);
      const contact = feet[i].set(lerp(.148,.31,release)*s, .004 + .43 * sprint * swing + .22 * Math.max(0, s * shuffle),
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
      const pump = s * (Math.sin(beat - .45) * sprint + .27 * shuffle);
      const elbow = new Vector3(.84*s, .62 + .14*sprint, .06 - .48*pump - .39*tuck);
      const wrist = new Vector3(.84*s, .14 + .4*sprint - .24*pump, .21 + .17*sprint - .77*pump - .86*tuck);
      elbow.lerp(new Vector3(1.12*s,1.26+.09*kick,-.13),spread);
      wrist.lerp(new Vector3(1.56*s,1.61+.16*kick,-.44-.12*flutter),spread);
      bend(release, knee, ankle, toe, elbow, wrist);
    });
    if (home) {
      body.position.set(-body.position.x, lift, z);
      body.rotation.y += heading;
    }
    boa.pose(release, smoothstep(air, .16, .4), .24 * Math.sin(t * 9));
  }

  // Keep the rise at cruising speed through the entrance. Brake vertically
  // over the last second, clearing the ice before banking over the rim.
  const peak = 3.12;
  const climbSpeed = (peak - depth + 1.62) / (crest - liftOff - 1.5);
  function altitude(t: number) {
    const remaining = crest - t;
    if (remaining > 0) return peak - climbSpeed * (remaining > 1 ? remaining - .5 : remaining ** 2 / 2);
    return lerp(peak, .84, clamp(-remaining / (touchdown - crest), 0, 1) ** 1.62);
  }

  function fly(t: number) {
    const time = t - liftOff;
    const bank = smoothstep(t, crest - 1.74, crest + .62);
    const glide = smoothstep(t, crest - .63, touchdown);
    const extend = smoothstep(t, crest, touchdown);
    const unwind = smoothstep(t, touchdown + .04, touchdown + .64);
    const open = 1 - smoothstep(t, touchdown + .17, homeRun - .03);
    const stroke = tau * (1.47 * time - .23 * Math.max(0, t - crest + 1.1) ** 2);
    const amplitude = 1 - smoothstep(t, crest - .65, touchdown);
    const bob = -.125 * Math.cos(stroke - .65) * amplitude;
    const crouch = smoothstep(t, touchdown, touchdown + .16) * (1 - smoothstep(t, touchdown + .16, homeRun));
    const flightY = altitude(t);
    const height = flightY + bob - .265 * crouch;
    const z = lerp(edge + 3.6 + .38 * Math.sin(time * 1.84), landingZ, glide);
    const sway = .33 * Math.sin(2.23 * time) * amplitude;
    body.position.set(sway + 1.1 * Math.sin(Math.PI * bank), height, z);
    body.rotation.set(-.036 * amplitude + .19 * Math.sin(Math.PI * bank) + .15 * crouch,
      .105 * Math.sin(time * 2.23 + .7) * amplitude,
      -.058 * Math.sin(2.23 * time) * amplitude - .235 * Math.sin(Math.PI * bank), 'YXZ');
    // The feet and the shadow turn together. Only undo the torso's tilt
    // when finding the local hoof positions relative to the ground.
    inverse.copy(body.quaternion).invert();
    body.rotation.y += Math.PI * bank;
    placeShadow(z, Math.PI * bank, smoothstep(t, crest + .38, touchdown));
    sides.forEach((bend, i) => {
      const s = i * 2 - 1;
      const kick = Math.sin(time * 7.4 + s * 1.5);
      const foot = feet[i].set(.31 * s, .004 + Math.max(0, flightY - .84), .19);
      const planted = foot.clone().sub(new Vector3(0, height, 0)).applyQuaternion(inverse);
      const toe = new Vector3(.39 * s, -.425 + .066 * kick, -.06 + .14 * kick).lerp(planted, extend);
      const ankle = toe.clone().add(new Vector3(0, .136, -.024).applyQuaternion(inverse));
      const knee = ankle.clone().lerp(new Vector3(.32 * s, .25, 0), .54);
      knee.z += .16 + .22 * crouch;

      const phase = stroke + .082 * s;
      const angle = .32 + .47 * Math.sin(phase) * amplitude - .16 * glide;
      const elbow = new Vector3(s * (.56 + .51 * Math.cos(angle)), 1.135 + .51 * Math.sin(angle), .116);
      const reach = angle - .102 - .153 * Math.cos(phase) * amplitude;
      const wrist = elbow.clone().add(new Vector3(.465 * s * Math.cos(reach), .465 * Math.sin(reach), .096));
      elbow.lerp(new Vector3(.84 * s, .62, .06), 1 - open);
      wrist.lerp(new Vector3(.84 * s, .14, .21), 1 - open);
      elbow.z -= .38 * Math.sin(open * Math.PI);
      wrist.z -= .91 * Math.sin(open * Math.PI);
      towel.hands[i].lerpVectors(elbow, wrist, 1.16);
      bend(1, knee, ankle, toe, elbow, wrist);
    });
    if (!towel.group.parent) body.add(towel.group);
    towel.update(stroke, amplitude, open, unwind);
    boa.pose(1, 0, lerp(.19 * Math.sin(time * 7.4), .24 * Math.sin(runStart * 9), 1 - open), open);
  }

  function speak(t: number) {
    const show = smoothstep(t, liftOff + 1.14, liftOff + 1.47);
    const opacity = show * (1 - smoothstep(t, crest - 1.55, crest - 1.12));
    reply.hidden = opacity <= 0;
    if (reply.hidden) return;
    camera.updateMatrixWorld();
    crown.set(0, 3.04, .32);
    body.localToWorld(crown).project(camera);
    const x = (1 + crown.x) * innerWidth / 2;
    const y = (1 - crown.y) * innerHeight / 2;
    const pop = .8 + .2 * show + .12 * Math.sin(Math.PI * show);
    reply.style.opacity = String(opacity);
    reply.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%, -100%) scale(${pop})`;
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

  function followHome(t: number, original: PerspectiveCamera, target: Vector3) {
    camera.copy(original);
    const enter = smoothstep(t, cut, liftOff + 1.36);
    const approach = smoothstep(t, crest - 2.12, touchdown);
    const run = smoothstep(t, homeRun, pivot);
    const lower = smoothstep(t, sit, settled);
    const restore = smoothstep(t, settled, end);
    // Ease into pursuit as the towel enters the shot from below.
    const lift = t - liftOff - 1;
    const y = lift < .34 ? depth + climbSpeed * Math.max(0, lift + .34) ** 2 / 1.36 : altitude(t) + 1.62;
    focus.set(body.position.x * .71 * enter,
      y - .58 * approach - .62 * lower,
      lerp(edge + 3.58, body.position.z + .33 * (1 - approach + run), enter));
    root.localToWorld(focus).lerp(target, restore);
    const theta = root.rotation.y + .09 * (1 - enter) + 1.93 * approach - 1.57 * run;
    const phi = 2.2 - .68 * enter - .27 * approach + .22 * run;
    const distance = lerp(Math.max(11, 9.2 / original.aspect),
      Math.max(8.65 + 2.68 * (approach - run), (8.1 - 2.4 * run) / original.aspect), enter);
    const offset = camera.position.sub(target);
    view.setFromVector3(offset);
    const turn = view.theta - theta;
    view.theta = theta + Math.atan2(Math.sin(turn), Math.cos(turn)) * restore;
    view.phi = lerp(phi, view.phi, restore);
    view.radius = distance * (view.radius / distance) ** restore;
    offset.setFromSpherical(view).add(focus);
    camera.lookAt(focus);
    if (enter < 1) {
      const shift = Math.min(innerWidth * .11, innerHeight * .105) * (1 - enter);
      camera.setViewOffset(innerWidth, innerHeight, shift, 0, innerWidth, innerHeight);
    }
    return camera;
  }

  function frame(t: number, original: PerspectiveCamera, target: Vector3) {
    const dark = smoothstep(t, exit + .3, cut) * (1 - smoothstep(t, cut + .1, liftOff));
    curtain.style.opacity = String(.7 * dark);
    if (t < cut) {
      pose(t);
      const shot = track(t, original, target);
      cry(t, boa, shot);
      return shot;
    }
    if (t < homeRun) {
      fly(t);
    } else if (t < sit) {
      // Remove the cloth from picking as well as rendering after landing.
      towel.group.removeFromParent();
      pose(lerp(runStart, runEnd, clamp((t - homeRun) / (pivot - homeRun), 0, 1)), true,
        smoothstep(t, pivot, sit));
    } else if (!seated) {
      pose(lerp(runStart, 1.11, Math.min(1, (t - sit) / (settled - sit))));
    }
    const shot = t < end ? followHome(t, original, target) : original;
    cry(t, boa, shot);
    speak(t);
    return shot;
  }
  return { frame, end };
}
