import {
  DirectionalLight, HemisphereLight, MathUtils, PerspectiveCamera, Scene,
  Spherical, SRGBColorSpace, TextureLoader, Vector3, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { inviteWhale } from './invite';
import { createIsland, islandRadius } from './island';
import { Journey } from './journey';
import { createSnow } from './snow';
import { createStardust } from './stardust';
import { createTree, crownLift } from './tree';
import { createWhale } from './whale';
import skyUrl from './sky.png';

const canvas = document.querySelector<HTMLCanvasElement>('#world')!;
const hint = document.querySelector<HTMLElement>('#hint')!;
const focus = document.querySelector<HTMLButtonElement>('#focus')!;
const reset = document.querySelector<HTMLButtonElement>('#reset')!;
const fullscreen = document.querySelector<HTMLButtonElement>('#fullscreen')!;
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
  const { tree, lights, star, starLights } = createTree();
  const moon = new DirectionalLight(0xc3edff, 2.85);
  moon.position.set(-10, 13, 6);
  const gold = new DirectionalLight(0xffca77, 2.25);
  gold.position.set(6, 5, 8);
  scene.add(createIsland(), tree, moon, gold, new HemisphereLight(0xebf6ff, 0x44678e, 1.4));
  star.visible = false;
  const snow = createSnow(renderer, scene);
  star.visible = true;
  const swimmer = createWhale();
  const dust = createStardust();
  scene.add(snow.points, swimmer.whale, swimmer.bubbles, dust.sparks);

  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableDamping = !motion.matches;
  controls.dampingFactor = .085;
  controls.minPolarAngle = .17;
  controls.maxPolarAngle = 2.31;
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

  function targetHeight(distance: number) {
    return MathUtils.lerp(4.95, 11.5 + crownLift / 2, MathUtils.smoothstep(homeDistance - distance, 0, homeDistance - treeDistance));
  }

  function setView(view: Spherical) {
    controls.target.set(0, targetHeight(view.radius), 0);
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
    controls.minDistance = 16;
    controls.maxDistance = 1.48 * homeDistance;
    if (oldDistance === 0) {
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

  function goTo(closeUp: boolean) {
    hint.style.opacity = '0';
    controls.update();
    const angle = closeUp ? controls.getAzimuthalAngle() : 0;
    destination.set(closeUp ? treeDistance : homeDistance, closeUp ? 1.49 : homeAngle, angle);
    destinationOffset.setFromSpherical(destination);
    moving = true;
  }
  controls.addEventListener('start', () => {
    moving = false;
    hint.style.opacity = '0';
  });
  focus.addEventListener('click', () => goTo(!focused));
  reset.addEventListener('click', () => goTo(false));
  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener('click', async () => {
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
  let journey: Journey | undefined;
  const invite = inviteWhale(canvas, camera, swimmer, () => {
    if (journey) return;
    journey = new Journey(swimmer, star, controls.getAzimuthalAngle(), swimTime);
    elapsed = 0;
    dirty = true;
    invite(true);
  });
  controls.addEventListener('change', () => { dirty = true; });
  motion.addEventListener('change', () => {
    controls.enableDamping = !motion.matches;
    dirty = true;
  });
  renderer.setAnimationLoop(now => {
    const delta = Math.min(now - lastFrame, journey && elapsed > 0 ? 200 : 80);
    // Give the fast spiral up to 60 fps, keeping the idle scene at 30 fps.
    if (!moving && !dirty && (journey ? delta < 15 : motion.matches || delta < 32)) return;
    lastFrame = now;
    dirty = false;
    if (moving) {
      spherical.setFromVector3(offset.subVectors(camera.position, controls.target));
      const speed = motion.matches ? 1 : 1 - Math.exp(-delta / 175);
      const turn = destination.theta - spherical.theta;
      spherical.theta += Math.atan2(Math.sin(turn), Math.cos(turn)) * speed;
      spherical.phi = MathUtils.lerp(spherical.phi, destination.phi, speed);
      spherical.radius = MathUtils.lerp(spherical.radius, destination.radius, speed);
      if (offset.setFromSpherical(spherical).distanceTo(destinationOffset) < .03) {
        moving = false;
        spherical.copy(destination);
      }
      setView(spherical);
    } else {
      const shift = targetHeight(controls.getDistance()) - controls.target.y;
      controls.target.y += shift;
      camera.position.y += shift;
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
    if (!motion.matches || journey) swimTime += delta * .001;
    if (journey) {
      elapsed += delta * .001;
      journey.pose(elapsed, swimTime, swimmer, star);
      if (elapsed >= journey.end) {
        phase = journey.phase;
        journey = undefined;
      }
    } else {
      swimmer.update(swimTime, phase);
    }
    dust.update(journey, elapsed, swimmer, star, canvas.height);
    renderer.render(scene, journey ? journey.frame(elapsed, camera, controls.target) : camera);
    invite(!!journey);
  });
}

const context = canvas.getContext('webgl2', { antialias: true });
if (context) {
  start(context);
} else {
  hint.hidden = true;
  document.querySelector<HTMLElement>('.controls')!.hidden = true;
  document.querySelector<HTMLElement>('#error')!.hidden = false;
}
