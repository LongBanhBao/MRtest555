import { CubicBezierCurve3, MathUtils, PerspectiveCamera, Quaternion, Spherical, Vector3 } from 'three';
import type { Boa } from './boa';
import { createBoaEffects, fireworksDuration } from './boa-effects';
import { createRope } from './boa-rope';
import { createTowel } from './boa-towel';
import { createGreeting, halfSpan, towPath } from './greeting';
import { rim } from './island';

const { lerp, smoothstep, clamp } = MathUtils;
const runStart = 2.25, runEnd = 5.8, jump = 6.12, fall = jump + .43;
const exit = fall + 3.12, cut = exit + .88;
const liftOff = cut + .48, tow = liftOff + 4.78;
const snip = tow + 7.21, touchdown = snip + 2.22;
const pan = touchdown + fireworksDuration, rise = pan + 2.89, walk = rise + 1.75;
const pivot = walk + 4.7, sit = pivot + .86;
const settled = sit + 1.16, end = settled + 1.65;
const strokeRate = 1.47, replyAt = liftOff + 1.14;
export const boaTimes = {
  jump, fall, exit, liftOff, strokeRate, replyAt, tow,
  snip, touchdown, pan, rise, walk, pivot, sit,
};
const tau = 2 * Math.PI;
const depth = (exit - jump) * (4.8 - 5.6 * (exit - jump)) + .93;
const towStart = -56.3, towEnd = halfSpan + 6;
const climbSpeed = (3.12 - depth + 1.62) / 4.4;
const startingY = 3.12 - climbSpeed * .62;

// The last stretch is unpowered. Match both position and velocity at
// the scissors, so the lettering coasts to rest exactly at touchdown.
function towDistance(t: number) {
  const coast = 3.85;
  if (t >= snip) {
    const remaining = Math.max(0, (touchdown - t) / (touchdown - snip));
    return towEnd - coast * remaining ** 2;
  }
  const releaseSpeed = 2 * coast / (touchdown - snip);
  const u = clamp((t - tow) / (snip - tow), 0, 1);
  return lerp(towStart, towEnd - coast, smoothstep(u, 0, 1))
    + (snip - tow) * u * (1-u) * ((1-u)*climbSpeed - u*releaseSpeed);
}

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
  const rope = createRope();
  const greeting = createGreeting();
  const canvas = document.querySelector<HTMLCanvasElement>('#world')!;
  const cry = createCry();
  const view = new Spherical(), focus = new Vector3();
  const inverse = new Quaternion();
  const edge = rim(Math.PI / 2 - root.rotation.y) - root.position.length();
  const standZ = .96;
  const landing = new Vector3(6.6,0,8.8), landingYaw = -.35;
  // Curve into the gap between the two roots instead of crossing the fork.
  const path = new CubicBezierCurve3(landing,new Vector3(2.34,0,6.77),
    new Vector3(0,0,4.05),new Vector3(0,0,standZ));
  const stepPoint = new Vector3(), direction = new Vector3();
  let seated = true, footfalls = 0;

  function placeShadow(z: number, heading: number, strength: number, x = 0) {
    shadow.rotation.set(-Math.PI / 2, heading, 0, 'YXZ');
    shadow.position.set(x + .35 * Math.sin(heading), .016, z + .35 * Math.cos(heading));
    shadow.material.uniforms.strength.value = strength;
    shadow.visible = strength > 0;
  }

  // Run the same gait in either direction, with foot contacts measured
  // relative to the heading. Reverse the stand-up motion to sit back down.
  function pose(t: number, home = false, turn = 0, depart = 1) {
    const runway = home ? path.getLength() : edge - .59 - standZ;
    const stride = runway / (home ? 7 : 6);
    const stand = smoothstep(t, 1.33, 2.18);
    const release = smoothstep(t, 1.11, 1.94);
    const gait = smoothstep(t, runStart, runStart + .38) * (1 - smoothstep(t, runEnd - .35, runEnd));
    const sprint = home ? gait * .51 : gait;
    const fraction = distanceFraction(t);
    const distance = runway * fraction;
    const cycles = distance / stride;
    // Each hoof plants when its phase wraps through zero, half a stride apart.
    footfalls = Math.floor(2 * (cycles + .2));
    const beat = tau * cycles;
    const tuck = home ? 0 : smoothstep(t, runEnd - .23, jump - .13) * (1 - smoothstep(t, jump - .13, jump));
    const air = Math.max(0, t - jump);
    const dive = smoothstep(air, .08, .86);
    const spread = smoothstep(air, 0, .57);
    const flutter = Math.sin(air * 10);
    const rise = air * (4.8 - 5.6 * air);
    const lean = smoothstep(t, 1.26, 1.57) * (1 - smoothstep(t, 1.57, 2.25));
    const shuffle = home ? Math.sin(tau * turn) - Math.sin(tau * depart) : 0;
    const lift = .84 * stand - .33 * tuck + .12 * sprint * Math.sin(beat) ** 2 + .066 * shuffle ** 2;
    const forward = standZ * smoothstep(t, 1.22, 2.1) + distance + 2.86 * (1 - Math.exp(-air * 2.1));
    body.position.set(.063 * sprint * Math.sin(beat), lift + rise, forward);
    body.rotation.set(.31 * lean + .16 * sprint + .24 * tuck + dive * (1.05 + .063 * flutter),
      -.105 * sprint * Math.sin(beat) + dive * .13 * Math.sin(air * 3.9),
      .048 * sprint * Math.cos(beat) + dive * .14 * Math.sin(air * 5.3), 'YXZ');
    let heading = 0;
    stepPoint.set(0,0,forward);
    if (home) {
      path.getPointAt(fraction,stepPoint);
      path.getTangentAt(fraction,direction);
      const yaw = Math.atan2(-direction.x,-direction.z) - Math.PI;
      heading = lerp(landingYaw,yaw,depart)*(1-turn);
    }
    const { x,z } = stepPoint;
    placeShadow(z, heading, 1 - smoothstep(air, 0, .16), x);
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
        1.15 - Math.min(standZ, forward) + gait * stride * step - sprint * .18 * swing);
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
      const sway = body.position.x;
      body.position.set(x + sway*Math.cos(heading), lift, z - sway*Math.sin(heading));
      body.rotation.y += heading;
    }
    boa.pose(release, smoothstep(air, .16, .4), .24 * Math.sin(t * 9));
  }

  const carriage = new Vector3(), drift = new Vector3();
  const pivotOffset = new Vector3();
  let snipped = false;
  const firstPoint = towPath(towStart, new Vector3());
  const effects = createBoaEffects(root,landing);
  const centre = new Vector3(0,16.8,2);

  function fly(t: number) {
    const time = t - liftOff;
    const elapsed = t - tow;
    const handoff = smoothstep(elapsed,0,1.3);
    const bank = smoothstep(t,tow-.62,tow+1.74)*(1-handoff);
    const plunge = clamp((t-snip)/(touchdown-snip),0,1);
    const glide = smoothstep(plunge,.075,1);
    const flip = smoothstep(t,snip-.29,snip+1.17);
    const tuck = Math.sin(Math.PI*flip);
    const snipping = smoothstep(t,snip-.79,snip-.18) * (1-smoothstep(t,snip+.04,snip+.34));
    const unwind = smoothstep(t, touchdown+.04, touchdown+.64);
    const open = 1 - smoothstep(t, rise+.22, rise+.99);
    const cape = smoothstep(t,touchdown-1.12,touchdown-.29);
    const stroke = tau * strokeRate * time;
    const amplitude = 1 - smoothstep(t,snip-.94,snip+.18);
    const bob = -.125 * Math.cos(stroke - .65) * amplitude;

    // Match the speed of the original vertical climb at the handoff.
    // The moving bend swings out left before unfurling across the tree.
    const s = towDistance(t);
    const lead = s - (towEnd-halfSpan);
    drift.set(-firstPoint.x*(1-smoothstep(elapsed,0,3.58)),
      (startingY-firstPoint.y)*(1-handoff),
      (edge+3.6-firstPoint.z)*(1-smoothstep(elapsed,0,4.13)));
    towPath(s,carriage).add(drift);
    carriage.y += climbSpeed*Math.min(0,elapsed);
    carriage.z += .38 * Math.sin(time*1.84) * (1-handoff);
    carriage.x += (.33 * Math.sin(2.23*time) + 1.1*Math.sin(Math.PI*bank)) * (1-handoff);
    carriage.y += .21 * Math.sin(time*2.8) * handoff * (1-glide);
    const swoop = Math.sin(Math.PI*smoothstep(plunge,.27,1));
    carriage.x = lerp(carriage.x,landing.x,glide);
    carriage.z = lerp(carriage.z,landing.z,glide) + 2.8*swoop;
    const stand = smoothstep(t,rise,rise+1.02);
    const crouch = smoothstep(t,touchdown-.5,touchdown) * (1-stand);
    const brake = smoothstep(t,touchdown-.8,touchdown);
    const floor = .84 - .34*crouch;
    carriage.y = lerp(carriage.y + bob + 1.5*tuck, floor, plunge**2.32);
    body.position.copy(carriage);
    const turn = smoothstep(elapsed,1.6,4.5);
    const face = smoothstep(t,snip-1.68,snip-.16);
    const heading = Math.PI*bank - .92*handoff + 2.12*turn - 1.44*face
      - .82*swoop + (landingYaw+.24)*glide;
    const tilt = Math.sin(time*2.23);
    const roll = -.058*tilt*amplitude - .235*Math.sin(Math.PI*bank) + .35*handoff*(1-turn)
      - .23*turn*(1-face) - .39*swoop + .135*crouch + tau*flip;
    body.rotation.set(-.036*amplitude + .19*Math.sin(Math.PI*bank) + .41*turn*(1-face)
      + .37*tuck + .87*swoop + .47*crouch, .105*Math.sin(time*2.23+.7)*(1-handoff), roll, 'YXZ');
    inverse.copy(body.quaternion).invert();
    body.rotation.y += heading;
    // Roll about the centre of the torso, not the origin at the hooves.
    if (flip > 0 && flip < 1) {
      pivotOffset.set(Math.sin(tau*flip),Math.cos(tau*flip)-1,0).multiplyScalar(1.18);
      body.position.add(pivotOffset.applyQuaternion(body.quaternion));
    }
    placeShadow(carriage.z, heading, smoothstep(t,touchdown-.25,touchdown), carriage.x);
    shadow.material.uniforms.brace.value = crouch;

    sides.forEach((bend,i) => {
      const side = i*2-1;
      const kick = Math.sin(time*7.4 + side*1.5);
      // The left knee and fist strike the snow, with the other foot planted
      // out in front. Solve contacts after undoing the torso's forward tilt.
      const foot = feet[i].set(.31*side,.004,.19);
      foot.lerp(i ? new Vector3(.78,.004,.79) : new Vector3(-.49,.004,-.51),crouch);
      const planted = foot.clone();
      planted.y -= floor;
      planted.applyQuaternion(inverse);
      foot.y += Math.max(0,carriage.y-floor);
      const toe = new Vector3(.39*side,-.425+.066*kick,-.06+.14*kick-.34*swoop).lerp(planted,brake);
      toe.lerp(new Vector3(.42*side,.06,.45),tuck);
      const ankle = toe.clone().add(new Vector3(0,.136,-.024).applyQuaternion(inverse));
      const knee = ankle.clone().lerp(new Vector3(.32*side,.25,0),.54);
      knee.z += .16 + .42*tuck;
      const bent = i ? new Vector3(.75,.925,.935) : new Vector3(-.54,.167,.33);
      bent.y -= floor;
      knee.lerp(bent.applyQuaternion(inverse),crouch);

      const phase = stroke + .082*side;
      const angle = .32 + .47*Math.sin(phase)*amplitude;
      const elbow = new Vector3(side*(.56+.51*Math.cos(angle)),1.135+.51*Math.sin(angle),.116);
      const reach = angle-.102-.153*Math.cos(phase)*amplitude;
      const wrist = elbow.clone().add(new Vector3(.465*side*Math.cos(reach),.465*Math.sin(reach),.096));
      if (!i) {
        elbow.lerp(new Vector3(-1.04,1.33,.13),snipping);
        wrist.lerp(new Vector3(-1.43,1.038,.22),snipping);
      }
      elbow.lerp(new Vector3(.95*side,.62,-.21),tuck);
      wrist.lerp(new Vector3(.87*side,.43,.38),tuck);
      elbow.lerp(new Vector3(1.03*side,1.37,-.28),swoop);
      wrist.lerp(new Vector3(1.32*side,1.71,-.67),swoop);
      const fist = new Vector3(-1.03,.125-floor,1.34).applyQuaternion(inverse);
      const arm = new Vector3(-1.08,.795-floor,.95).applyQuaternion(inverse);
      const brace = smoothstep(t,touchdown-.65,touchdown);
      elbow.lerp(i ? new Vector3(1.06,1.03,-.37) : arm,brace);
      wrist.lerp(i ? new Vector3(1.36,.56,-.87) : arm.lerp(fist,1/1.16),brace);
      elbow.lerp(new Vector3(.84*side,.62,.06),stand);
      wrist.lerp(new Vector3(.84*side,.14,.21),stand);
      towel.hands[i].lerpVectors(elbow,wrist,1.16);
      bend(1,knee,ankle,toe,elbow,wrist);
    });
    if (open > 0) {
      if (!towel.group.parent) body.add(towel.group);
      towel.update(stroke,amplitude,open,unwind,cape,t-touchdown);
    } else towel.group.removeFromParent();
    boa.pose(1,0,lerp(.19*Math.sin(time*7.4),.24*Math.sin(runStart*9),stand),1-unwind);

    if (elapsed >= 0 && t < pan + 1.04) {
      if (!greeting.group.parent) root.add(greeting.group);
      const ring = greeting.update(elapsed, lead, drift, smoothstep(t,touchdown,touchdown+.28),
        smoothstep(t,pan,pan+1.04), canvas.height);
      if (t < snip+1.22) {
        if (!rope.group.parent) root.add(rope.group);
        const blades = rope.update(body,towel.hands[0],ring,elapsed,t-snip,snipping);
        if (t <= snip) effects.origin.copy(blades);
      } else rope.group.removeFromParent();
    } else greeting.group.removeFromParent();
  }

  function speak(t: number) {
    const show = smoothstep(t, replyAt, replyAt + .33);
    const opacity = show * (1 - smoothstep(t, tow - .43, tow));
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
    const aspect = original.aspect;
    const enter = smoothstep(t,cut,liftOff+1.36);
    const elapsed = t-tow;
    const approach = smoothstep(t,tow-1,tow+2.26) * (1-smoothstep(elapsed,0,1.9));
    const reveal = smoothstep(elapsed,0,3.5);
    const wide = smoothstep(elapsed,1.1,4.6);
    const detail = smoothstep(t,snip-2.08,snip+.02);
    const dive = smoothstep(t,snip+.06,touchdown-.08);
    const close = smoothstep(t,pan+.28,pan+1.94);
    const run = smoothstep(t,walk,pivot);
    const lower = smoothstep(t,sit,settled);
    const restore = smoothstep(t,settled,end);
    // Ease into pursuit as the towel enters the shot from below.
    const lift = t-liftOff-1;
    const y = lift < .34 ? depth + climbSpeed*Math.max(0,lift+.34)**2 / 1.36 : startingY + elapsed*climbSpeed + 1.62;
    focus.set(body.position.x*.71*enter, y-.58*approach,
      lerp(edge+3.58,body.position.z+.33*(1-approach),enter));
    const panorama = Math.max(44.8,45/aspect);
    const narrow = 1-smoothstep(aspect,1.42,1.87);
    if (elapsed > 0) {
      focus.x = body.position.x * lerp(.71,.92,smoothstep(elapsed,0,1.34));
      focus.y = carriage.y + 1.62 - .58*approach - 4.82*reveal;
      focus.lerp(centre,wide);
      // Follow the trailing M at the bend, then favour the leading hoof
      // on the opposite side. Keep the full arch inside narrow viewports.
      focus.x += narrow * (12.8*smoothstep(elapsed,4.47,7.4)-9.45*smoothstep(elapsed,1.37,3.78));
      // Follow the blades at the S, then pull back in time for the impact.
      const lead = 1-smoothstep(t,snip-.24,snip+.64);
      crown.copy(carriage);
      crown.x -= 2.33*lead;
      crown.y += 1.21;
      crown.z -= .54*lead;
      focus.lerp(crown,detail);
      focus.lerp(centre,dive);
      focus.x += narrow * 3.1 * Math.sin(Math.PI*dive);
    }
    const rising = smoothstep(t,rise,rise+1.02);
    focus.lerp(crown.copy(body.position).setY(1.23+.65*rising-.62*lower)
      .add(new Vector3(-.2*(1-run)+.59*(1-rising),0,.51-.18*run)),close);
    root.localToWorld(focus).lerp(target,restore);
    const full = wide*(1-detail+dive)*(1-close);
    const theta = root.rotation.y + .09*(1-enter) + 1.93*approach - .095*detail*(1-dive)
      + close*(-.13 + 1.3*smoothstep(t,rise,walk+1.4) - .81*run);
    const phi = 2.2 - .68*enter - .27*approach + lerp(.075,.198,smoothstep(aspect,.45,1.12))*full
      + close*(-.07-.16*smoothstep(t,rise,walk)+.18*run);
    const entrance = lerp(Math.max(11,9.2/aspect),Math.max(8.65+2.68*approach,8.1/aspect),enter);
    const initialHeight = 2*entrance*Math.tan(original.fov*Math.PI/360);
    const arcHeight = Math.max(44.8,54/aspect);
    let height = lerp(initialHeight,arcHeight,reveal);
    height = lerp(height,Math.max(7.36,11.5/aspect),detail);
    height = lerp(height,lerp(arcHeight,panorama,smoothstep(dive,.52,1)),dive);
    height = lerp(height,Math.max(4.43+2.06*smoothstep(t,rise,walk)-1.53*run,
      (5.15+1.65*smoothstep(t,rise,walk)-1.1*run)/aspect),close);
    camera.fov = lerp(original.fov,43,full);
    const distance = height / (2*Math.tan(camera.fov*Math.PI/360));
    const offset = camera.position.sub(target);
    view.setFromVector3(offset);
    const turn = view.theta - theta;
    view.theta = theta + Math.atan2(Math.sin(turn),Math.cos(turn))*restore;
    view.phi = lerp(phi,view.phi,restore);
    view.radius = distance*(view.radius/distance)**restore;
    offset.setFromSpherical(view).add(focus);
    camera.lookAt(focus);
    if (enter < 1) {
      const shift = Math.min(innerWidth*.11,innerHeight*.105)*(1-enter);
      camera.setViewOffset(innerWidth,innerHeight,shift,0,innerWidth,innerHeight);
    } else camera.updateProjectionMatrix();
    return camera;
  }

  function frame(t: number, original: PerspectiveCamera, target: Vector3) {
    footfalls = 0;
    const dark = smoothstep(t, exit + .3, cut) * (1 - smoothstep(t, cut + .1, liftOff));
    curtain.style.opacity = String(.7 * dark);
    if (t < cut) {
      pose(t);
      const shot = track(t, original, target);
      cry(t, boa, shot);
      return shot;
    }
    // Cache the exact cut once, including when a slow frame crosses it.
    if (t < snip) snipped = false;
    else if (!snipped) {
      fly(snip);
      snipped = true;
    }
    if (t < rise+1.02) {
      fly(t);
    } else if (t < sit) {
      // A slow frame can skip the last fold of the cape.
      towel.group.removeFromParent();
      shadow.material.uniforms.brace.value = 0;
      pose(lerp(runStart, runEnd, clamp((t-walk)/(pivot-walk),0,1)), true,
        smoothstep(t,pivot,sit), smoothstep(t,rise+1.02,walk));
    } else if (!seated) {
      pose(lerp(runStart, 1.11, Math.min(1, (t - sit) / (settled - sit))));
    }
    const shot = t < end ? followHome(t, original, target) : original;
    effects.frame(t-snip,t-touchdown,shot,canvas.height);
    cry(t, boa, shot);
    speak(t);
    return shot;
  }
  return { frame, end, get footfalls() { return footfalls; } };
}
