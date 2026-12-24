import {
  DirectionalLight, HemisphereLight, MathUtils, Mesh, PerspectiveCamera, Raycaster,
  Scene, Spherical, SRGBColorSpace, TextureLoader, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createSound } from './audio';
import { createBoaShow } from './boa-show';
import { createFinale } from './finale';
import { createFireworks } from './fireworks';
import { inviteCharacters } from './invite';
import { createIsland, islandRadius } from './island';
import { Journey } from './journey';
import { createSnow } from './snow';
import { createStardust } from './stardust';
import { createTree, crownLift } from './tree';
import { createWhale } from './whale';
import skyUrl from './sky.png';

const canvas = document.querySelector<HTMLCanvasElement>('#world')!;
const stage = document.querySelector<HTMLElement>('#stage')!;
const hint = document.querySelector<HTMLElement>('#hint')!;
const focus = document.querySelector<HTMLButtonElement>('#focus')!;
const reset = document.querySelector<HTMLButtonElement>('#reset')!;
const fullscreen = document.querySelector<HTMLButtonElement>('#fullscreen')!;
const toolbar = document.querySelector<HTMLElement>('.controls')!;
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function label(button: HTMLButtonElement, text: string) {
  button.title = text;
  button.setAttribute('aria-label', text);
}

function start(context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, antialias: true });
  renderer.setClearColor(0x06132f);
  const scene = new Scene();
  let dirty = true;
  const sky = new TextureLoader().load(skyUrl, () => {
    scene.background = sky;
    fitSky();
    dirty = true;
  });
  sky.colorSpace = SRGBColorSpace;
  function fitSky() {
    if (!sky.image) return;
    const ratio = (innerWidth / innerHeight) / (sky.image.width / sky.image.height);
    sky.repeat.set(Math.min(ratio, 1), Math.min(1 / ratio, 1));
    sky.offset.set((1 - sky.repeat.x) / 2, (1 - sky.repeat.y) / 2);
  }
  const camera = new PerspectiveCamera(32, 1, .2, 600);
  const { tree, lights, star, starLights, boa } = createTree();
  const boaShow = createBoaShow(boa);
  const moon = new DirectionalLight(0xc3edff, 2.85);
  moon.position.set(-10, 13, 6);
  const gold = new DirectionalLight(0xffca77, 2.25);
  gold.position.set(6, 5, 8);
  scene.add(createIsland(), tree, moon, gold, new HemisphereLight(0xebf6ff, 0x44678e, 1.4));
  star.visible = false;
  const snow = createSnow(renderer, scene);
  star.visible = true;
  const swimmer = createWhale();
  const sound = createSound({ boa: boa.body, whale: swimmer.whale, star, wave: lights.wave, tree });
  const dust = createStardust();
  const fireworks = createFireworks();
  const finale = createFinale(star);
  scene.add(snow.points, swimmer.whale, swimmer.bubbles, dust.sparks, fireworks.bursts);

  // A pinch may start with one finger on the moving speech bubble.
  const controls = new OrbitControls(camera, stage);
  controls.zoomToCursor = true;
  controls.screenSpacePanning = true;
  // Leave room for both the star and the ice tip. A larger island also
  // expands the space reachable by dragging, pinching or changing the pivot.
  const panRadius = 1.35 * islandRadius;
  controls.cursor.set(0, 3.6, 0);
  controls.maxTargetRadius = panRadius;
  controls.enableDamping = !motion.matches;
  controls.dampingFactor = .085;
  controls.minPolarAngle = .05;
  controls.maxPolarAngle = Math.PI - .05;
  controls.zoomSpeed = 1.04;
  controls.rotateSpeed = .65;
  const homeAngle = Math.PI / 2 - .14;
  const offset = new Vector3();
  const spherical = new Spherical();
  let homeDistance = 0;
  let treeDistance = 0;
  let focused = false;
  let moving = false;
  const destination = new Spherical();
  const destinationOffset = new Vector3();
  const destinationTarget = new Vector3();
  const homeTarget = new Vector3(0, 4.95, 0);
  const treeTarget = new Vector3(0, 11.5 + crownLift / 2, 0);

  function setView(view: Spherical) {
    camera.position.setFromSpherical(view).add(controls.target);
    controls.update();
  }

  function resize() {
    fitSky();
    dirty = true;
    const oldDistance = homeDistance;
    const aspect = innerWidth / innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(3_200_000 / (innerWidth * innerHeight))));
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    homeDistance = Math.max(88, 4 * islandRadius / aspect);
    treeDistance = Math.max(53, 32 / aspect);
    controls.minDistance = 2.5;
    controls.maxDistance = 2 * homeDistance;
    if (oldDistance === 0) {
      controls.target.copy(homeTarget);
      setView(new Spherical(homeDistance, homeAngle, 0));
    } else {
      moving = false;
      spherical.setFromVector3(offset.subVectors(camera.position, controls.target));
      spherical.radius *= homeDistance / oldDistance;
      setView(spherical);
    }
  }
  resize();
  window.addEventListener('resize', resize);

  // Clear damping without letting a pending drag alter the view we return to.
  function stopMotion() {
    moving = false;
    const position = camera.position.clone(), target = controls.target.clone();
    controls.enableDamping = false;
    controls.update();
    controls.target.copy(target);
    camera.position.copy(position);
    controls.update();
    controls.enableDamping = !motion.matches;
  }

  function goTo(closeUp: boolean) {
    if (!controls.enabled) return;
    hint.style.opacity = '0';
    stopMotion();
    const angle = closeUp ? controls.getAzimuthalAngle() : 0;
    destinationTarget.copy(closeUp ? treeTarget : homeTarget);
    destination.set(closeUp ? treeDistance : homeDistance, closeUp ? 1.49 : homeAngle, angle);
    destinationOffset.setFromSpherical(destination);
    moving = true;
  }
  controls.addEventListener('start', () => {
    moving = false;
    hint.style.opacity = '0';
  });
  const picker = new Raycaster();
  const solids: Mesh[] = [];
  scene.traverse(object => {
    if (object instanceof Mesh && object !== swimmer.bubbles) solids.push(object);
  });
  // The shader positions the spark strips. Their raw meshes aren't pick targets.
  scene.add(finale.group);
  stage.addEventListener('dblclick', event => {
    if (!controls.enabled || event.button !== 0) return;
    stopMotion();
    const cursor = new Vector2(2 * event.clientX / canvas.clientWidth - 1, 1 - 2 * event.clientY / canvas.clientHeight);
    picker.setFromCamera(cursor, camera);
    const hit = picker.intersectObjects(solids, false)[0];
    // Empty sky has no depth, so use the plane through the current pivot.
    if (hit) destinationTarget.copy(hit.point);
    else {
      const depth = destinationTarget.copy(controls.target).project(camera).z;
      destinationTarget.set(cursor.x, cursor.y, depth).unproject(camera);
    }
    destinationTarget.sub(controls.cursor).clampLength(0, panRadius).add(controls.cursor);
    destination.setFromVector3(offset.subVectors(camera.position, controls.target));
    if (hit) destination.radius = MathUtils.clamp(hit.distance, controls.minDistance, controls.maxDistance);
    destinationOffset.setFromSpherical(destination);
    moving = true;
  });
  stage.addEventListener('contextmenu', event => event.preventDefault());
  stage.addEventListener('wheel', event => {
    if (!controls.enabled) event.preventDefault();
  }, { passive: false });
  focus.addEventListener('click', () => goTo(!focused));
  reset.addEventListener('click', () => goTo(false));
  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener('click', async () => {
      if (!controls.enabled) return;
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        fullscreen.hidden = true;
      }
    });
    document.addEventListener('fullscreenchange', () => {
      label(fullscreen, document.fullscreenElement ? 'Thoát toàn màn hình' : 'Toàn màn hình');
    });
  }
  canvas.addEventListener('keydown', event => {
    if (!controls.enabled) return;
    if (event.key === 'Home') return goTo(false);
    spherical.setFromVector3(offset.subVectors(camera.position, controls.target));
    switch (event.key) {
      case 'ArrowLeft': spherical.theta -= .1; break;
      case 'ArrowRight': spherical.theta += .1; break;
      case 'ArrowUp': spherical.phi -= .08; break;
      case 'ArrowDown': spherical.phi += .08; break;
      case '+': case '=': spherical.radius *= .9; break;
      case '-': spherical.radius /= .9; break;
      default: return;
    }
    event.preventDefault();
    moving = false;
    hint.style.opacity = '0';
    setView(spherical);
  });

  let lastFrame = 0;
  let swimTime = 0;
  let phase = 0;
  let elapsed = 0;
  // Only one show owns the camera and input at any time.
  let show: Journey | typeof boaShow | undefined;
  function lockShow(playing: boolean) {
    controls.enabled = !playing;
    sound.lock(playing);
    toolbar.hidden = playing;
    hint.hidden = playing;
    canvas.classList.toggle('playing', playing);
    for (const button of [focus, reset, fullscreen]) button.disabled = playing;
  }
  const invite = inviteCharacters(stage, camera, swimmer, boa, character => {
    if (show) return;
    stopMotion();
    show = character === 'boa' ? boaShow : new Journey(swimmer, star, controls.getAzimuthalAngle(), swimTime);
    if (show === boaShow) swimmer.whale.visible = swimmer.bubbles.visible = false;
    lockShow(true);
    elapsed = 0;
    dirty = true;
    invite(true);
  });
  controls.addEventListener('change', () => { dirty = true; });
  motion.addEventListener('change', () => {
    controls.enableDamping = !motion.matches;
    dirty = true;
  });
  document.addEventListener('visibilitychange', () => { lastFrame = performance.now(); });
  renderer.setAnimationLoop(now => {
    if (document.hidden) return;
    const delta = MathUtils.clamp(now - lastFrame, 0, show && elapsed > 0 ? 200 : 80);
    // Give both performances up to 60 fps, keeping the idle scene at 30 fps.
    if (!moving && !dirty && (show ? delta < 15 : motion.matches || delta < 32)) {
      if (!show && motion.matches) sound.frame(undefined, 0, camera, 0);
      return;
    }
    lastFrame = now;
    dirty = false;
    if (moving) {
      spherical.setFromVector3(offset.subVectors(camera.position, controls.target));
      const speed = motion.matches ? 1 : 1 - Math.exp(-delta / 175);
      const turn = destination.theta - spherical.theta;
      spherical.theta += Math.atan2(Math.sin(turn), Math.cos(turn)) * speed;
      spherical.phi = MathUtils.lerp(spherical.phi, destination.phi, speed);
      spherical.radius = MathUtils.lerp(spherical.radius, destination.radius, speed);
      controls.target.lerp(destinationTarget, speed);
      if (offset.setFromSpherical(spherical).distanceTo(destinationOffset) < .03 &&
          controls.target.distanceTo(destinationTarget) < .01) {
        moving = false;
        spherical.copy(destination);
        controls.target.copy(destinationTarget);
      }
      setView(spherical);
    } else if (controls.enabled) {
      controls.update();
    }
    const closeUp = controls.getDistance() < (homeDistance + treeDistance) / 2;
    if (focused !== closeUp) {
      focused = closeUp;
      label(focus, focused ? 'Thu nhỏ' : 'Ngắm cây thông');
      focus.setAttribute('aria-pressed', String(focused));
    }
    const seconds = motion.matches ? 0 : now * .001;
    lights.update(seconds, canvas.height);
    starLights.update(seconds, canvas.height);
    snow.update(motion.matches ? 0 : delta * .001, canvas.height);
    if (show) elapsed += delta * .001;
    if (show !== boaShow && (!motion.matches || show)) swimTime += delta * .001;
    let journey = show instanceof Journey ? show : undefined;
    if (journey) {
      journey.pose(elapsed, swimTime, swimmer, star);
      if (elapsed >= journey.end) {
        phase = journey.phase;
        show = journey = undefined;
      }
    } else if (!show) {
      swimmer.update(swimTime, phase);
    }
    dust.update(journey, elapsed, swimmer, star, canvas.height);
    const bursts = fireworks.update(journey, elapsed, canvas.height);
    const shot = show ? show.frame(elapsed, camera, controls.target) : camera;
    finale.update(journey, elapsed, canvas.height, shot);
    if (show === boaShow && shot === camera) {
      swimmer.whale.visible = swimmer.bubbles.visible = true;
      if (elapsed >= boaShow.end) show = undefined;
    }
    if (!show && !controls.enabled) lockShow(false);
    renderer.render(scene, shot);
    if (show === boaShow) sound.frame('boa', elapsed, shot, boaShow.footfalls);
    else sound.frame(journey, elapsed, shot, bursts ?? 0);
    invite(!!show);
  });
}

const context = canvas.getContext('webgl2', { antialias: true });
if (context) {
  start(context);
} else {
  hint.hidden = true;
  toolbar.hidden = true;
  document.querySelector<HTMLElement>('#error')!.hidden = false;
}
