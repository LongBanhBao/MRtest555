import { MathUtils, Vector3, type PerspectiveCamera } from 'three';
import type { createWhale } from './whale';

export function inviteWhale(stage: HTMLElement, camera: PerspectiveCamera,
  swimmer: ReturnType<typeof createWhale>, launch: () => void) {
  const button = document.querySelector<HTMLButtonElement>('#whale-invite')!;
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

  function hit(x: number, y: number) {
    return targets.some(({ center, pixels }) => center.z >= -1 && center.z <= 1 &&
      Math.hypot(center.x - x, center.y - y) <= pixels + 6);
  }

  let press: { x: number; y: number; id: number } | undefined;
  let active = false;
  let mouseX = -1000, mouseY = -1000;
  stage.addEventListener('pointerdown', event => {
    press = undefined;
    if (!active && event.isPrimary && event.button === 0 &&
        (event.target === button || hit(event.clientX, event.clientY))) {
      press = { x: event.clientX, y: event.clientY, id: event.pointerId };
    }
  });
  stage.addEventListener('pointermove', event => {
    if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 7) press = undefined;
    if (event.pointerType === 'mouse') {
      mouseX = event.clientX;
      mouseY = event.clientY;
    }
  });
  stage.addEventListener('pointerleave', () => { mouseX = mouseY = -1000; });
  stage.addEventListener('pointercancel', () => { press = undefined; });
  stage.addEventListener('pointerup', event => {
    if (press?.id === event.pointerId && Math.hypot(event.clientX - press.x, event.clientY - press.y) <= 7) launch();
    press = undefined;
  });
  // Pointer taps are handled above with drag and multi-touch cancellation.
  button.addEventListener('click', event => { if (event.detail === 0) launch(); });

  function update(playing: boolean) {
    active = playing;
    if (playing) {
      button.hidden = true;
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
    stage.classList.toggle('inviting', hit(mouseX, mouseY));
    const { center, pixels } = targets[0];
    button.hidden = center.z < -1 || center.z > 1 || center.x < -pixels || center.x > width + pixels
      || center.y < -pixels || center.y > height + pixels;
    if (button.hidden) return;
    const w = button.offsetWidth, h = button.offsetHeight;
    const left = MathUtils.clamp(center.x - w / 2, 10, width - w - 10);
    const below = center.y - pixels - h < 28;
    const y = below ? center.y + pixels + 20 : center.y - pixels - h - 20;
    button.classList.toggle('below', below);
    button.style.setProperty('--tail', MathUtils.clamp(center.x - left, 18, w - 18) + 'px');
    button.style.transform = 'translate3d(' + left + 'px,' + MathUtils.clamp(y, 8, height - h - 8) + 'px,0)';
  }
  return update;
}
