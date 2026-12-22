import { MathUtils, Raycaster, Vector2, Vector3, type PerspectiveCamera } from 'three';
import type { Boa } from './boa';
import type { createWhale } from './whale';

export type Character = 'whale' | 'boa';

export function inviteCharacters(stage: HTMLElement, camera: PerspectiveCamera,
  swimmer: ReturnType<typeof createWhale>, boa: Boa, launch: (character: Character) => void) {
  const button = document.querySelector<HTMLButtonElement>('#whale-invite')!;
  const warning = document.querySelector<HTMLButtonElement>('#boa-invite')!;
  const { whale, spine } = swimmer;
  // The tail is deformed in the vertex shader. Project small picking volumes
  // with the same joints so a tap follows the moving flukes as well as the head.
  const targets = [
    [1.55, 0, 0, 1.53, 0], [2.45, 0, 0, .94, 0], [.28, 0, 0, 1.27, 0],
    [-.85, 0, 0, .93, 3], [-1.9, 0, 0, .56, 6], [-2.8, 0, 0, .48, 8],
    [-3.45, 0, 0, .64, 9],
    ...[-1, 1].flatMap(s => [
      [-.3, -.6, s * 1.82, .78, 0], [-1.06, -1, s * 2.45, .72, 0],
      [-3.64, 0, s * .8, .6, 9], [-4.06, .12, s * 1.35, .45, 9],
    ]),
  ].map(([x, y, z, radius, joint]) => ({
    local: new Vector3(x, y, z), center: new Vector3(), joint, radius, pixels: 0,
  }));

  const seat = new Vector3(), view = new Vector3(), ray = new Raycaster();
  const cursor = new Vector2();
  let size = 0;
  function hit(x: number, y: number, exact = false): Character | undefined {
    if (!warning.hidden && Math.abs(x - seat.x) <= size * 1.05 + 6 &&
        Math.abs(y - seat.y) <= size * 1.46 + 6) {
      if (!exact || size < 24) return 'boa';
      cursor.set(2*x/stage.clientWidth - 1, 1 - 2*y/stage.clientHeight);
      ray.setFromCamera(cursor, camera);
      if (ray.intersectObject(boa.body, true).length) return 'boa';
    }
    if (targets.some(({ center, pixels }) => center.z >= -1 && center.z <= 1 &&
      Math.hypot(center.x - x, center.y - y) <= pixels + 6)) return 'whale';
  }

  let press: { x: number; y: number; id: number; character: Character } | undefined;
  let active = false;
  let mouseX = -1000, mouseY = -1000;
  stage.addEventListener('pointerdown', event => {
    press = undefined;
    if (active || !event.isPrimary || event.button !== 0) return;
    const character = event.target === button ? 'whale' : event.target === warning ? 'boa'
      : hit(event.clientX, event.clientY, true);
    if (character) press = { x: event.clientX, y: event.clientY, id: event.pointerId, character };
  });
  stage.addEventListener('pointermove', event => {
    if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 7) press = undefined;
    if (event.pointerType === 'mouse') {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!active) stage.classList.toggle('inviting', !!hit(mouseX, mouseY));
    }
  });
  stage.addEventListener('pointerleave', () => { mouseX = mouseY = -1000; });
  stage.addEventListener('pointercancel', () => { press = undefined; });
  stage.addEventListener('pointerup', event => {
    if (press?.id === event.pointerId && Math.hypot(event.clientX - press.x, event.clientY - press.y) <= 7) launch(press.character);
    press = undefined;
  });
  // Pointer taps are handled above with drag and multi-touch cancellation.
  button.addEventListener('click', event => { if (!active && event.detail === 0) launch('whale'); });
  warning.addEventListener('click', event => { if (!active && event.detail === 0) launch('boa'); });

  function update(playing: boolean) {
    active = playing;
    if (playing) {
      button.hidden = warning.hidden = true;
      press = undefined;
      stage.classList.remove('inviting');
      return;
    }
    const width = stage.clientWidth, height = stage.clientHeight;
    for (const target of targets) {
      const { center, local, joint, radius } = target;
      center.copy(local).applyMatrix4(spine[joint]).applyMatrix4(whale.matrixWorld)
        .applyMatrix4(camera.matrixWorldInverse);
      target.pixels = radius * height * camera.projectionMatrix.elements[5] / (-2 * center.z);
      center.applyMatrix4(camera.projectionMatrix);
      center.x = (center.x + 1) * width / 2;
      center.y = (1 - center.y) * height / 2;
    }
    // Project the seated character in the visitor's camera, including pans
    // and portrait layouts. Hide the prompt through the tree or the ice.
    seat.set(0,1.31,.34).applyMatrix4(boa.root.matrixWorld);
    view.subVectors(camera.position, seat);
    const horizontal = Math.hypot(view.x, view.z);
    const behind = view.dot(boa.root.position) < -.82 * horizontal * boa.root.position.length();
    const obscured = behind || camera.position.y < -.15 || (horizontal > 6 && view.y > .42 * horizontal);
    seat.applyMatrix4(camera.matrixWorldInverse);
    size = height * camera.projectionMatrix.elements[5] / (-2 * seat.z);
    seat.applyMatrix4(camera.projectionMatrix);
    seat.x = (seat.x + 1) * width / 2;
    seat.y = (1 - seat.y) * height / 2;
    warning.hidden = obscured || seat.z < -1 || seat.z > 1 || seat.x < -size || seat.x > width + size
      || seat.y < -size || seat.y > height + size;
    stage.classList.toggle('inviting', !!hit(mouseX, mouseY));
    const { center, pixels } = targets[0];
    button.hidden = center.z < -1 || center.z > 1 || center.x < -pixels || center.x > width + pixels
      || center.y < -pixels || center.y > height + pixels;
    function place(el: HTMLButtonElement, anchor: Vector3, gap: number,
      avoid?: { left: number; right: number; top: number; bottom: number }) {
      if (el.hidden) return;
      const w = el.offsetWidth, h = el.offsetHeight;
      const left = MathUtils.clamp(anchor.x - w/2, 10, width - w - 10);
      const above = anchor.y - gap - h;
      const overlap = avoid && left < avoid.right + 5 && left + w > avoid.left - 5 &&
        above < avoid.bottom + 10 && above + h > avoid.top - 10;
      const below = above < 8 || !!overlap;
      const top = MathUtils.clamp(below ? anchor.y + gap : above, 8, height - h - 8);
      el.classList.toggle('below', below);
      el.style.setProperty('--tail', MathUtils.clamp(anchor.x - left, 18, w - 18) + 'px');
      el.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
      return { left, right: left + w, top, bottom: top + h };
    }
    const whalePrompt = place(button, center, pixels + 20);
    place(warning, seat, size * 1.4 + 11, whalePrompt);
  }
  return update;
}
