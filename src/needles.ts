import { CanvasTexture, SRGBColorSpace } from 'three';
import { randomSource } from './random';

export const variants = 8;

// A small atlas of transparent spruce sprays. Each spray is folded over its
// central stem in 3D, so the needles stay visible from above and from the side.
export function createNeedles() {
  const canvas = document.createElement('canvas');
  const width = 384;
  const height = 512;
  canvas.width = variants * width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const random = randomSource(1326);
  const greens = ['#06241f', '#0e4437', '#1d5e41', '#288461', '#166258', '#448673'];
  const frost = ['#82aabf', '#bdd8e6', '#d1e8f2', '#f1faff'];
  ctx.lineCap = 'round';

  function line(x: number, y: number, dx: number, dy: number, size: number, color: string) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }

  function shoot(x: number, y: number, dx: number, dy: number, snow: number) {
    const length = Math.hypot(dx, dy);
    line(x, y, dx, dy, 7, '#193a2d');
    const dir = Math.atan2(dy, dx);
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const angle = dir + (random() - .5) * 2.45;
      const size = (13 + random() * 32) * (1 - .42 * t);
      const color = random() < snow * .44 ? frost[0] : greens[Math.floor(random() * greens.length)];
      line(x + t * dx, y + t * dy, Math.cos(angle) * size, Math.sin(angle) * size, 1.65 + random() * 2.7, color);
    }
    if (snow === 0) return;
    // Uneven cushions of powder, with shaded lower edges.
    for (let layer = 0; layer < 3; layer++) {
      for (let i = 0; i < length * .5; i++) {
        const t = random();
        const size = (3 + random() * 14) * snow * (1.18 - .68 * t);
        const px = x + dx * t + (random() - .5) * 27 * snow;
        const py = y + dy * t - layer * 3 + (random() - .5) * 11;
        ctx.fillStyle = frost[layer + (random() > .7 ? 1 : 0)];
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  for (let variant = 0; variant < variants; variant++) {
    const x = width * (variant + .5);
    const bend = (random() - .5) * 30;
    const cover = [0, .12, .52, .94][variant % 4];
    line(x, 506, bend, -430, 9, '#304633');
    for (let i = 0; i < 9; i++) {
      const t = i / 9;
      for (const side of [-1, 1]) {
        const reach = (1 - .69 * t) * (86 + random() * 65);
        const snow = random() < cover + .1 ? cover * (.65 + .57 * random()) : 0;
        shoot(x + t * bend, 483 - t * 363 + random() * 14,
          side * reach, -(76 + random() * 92) * (1 - t * .42), snow);
      }
      shoot(x + t * bend, 492 - t * 396, (random() - .5) * 60, -63, cover * .8);
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
