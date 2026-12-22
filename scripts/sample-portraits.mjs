// Offline sampler for the static WebGL point buffers. Run with this module
// imported in a local browser, passing File objects from MauVat/anh.
// write the resulting Blob to src/portraits.bin. No photos ship with the app.
// Each record identifies the centre and radius of the high-detail region
// (x relative to frame width, y and radius relative to frame height), and
// the last row used for the dissolving hem.
const portraits = {
  C1: [.405,.236,.164,.94], C2: [.47,.23,.146,.87], C3: [.472,.252,.157,.94],
  C4: [.47,.23,.151,.96], C5: [.49,.234,.146,.89],
  B1: [.51,.235,.14,.86], B2: [.53,.208,.171,.87], B3: [.49,.24,.139,.89],
  B4: [.47,.215,.14,.93], B5: [.49,.249,.148,.88], B6: [.515,.237,.161,.94],
  B7: [.496,.238,.167,.92], B8: [.458,.206,.129,.9], B9: [.51,.206,.123,.79],
  A1: [.512,.32,.176,.88], A2: [.573,.342,.192,.97], A3: [.506,.298,.157,.94],
  A4: [.478,.259,.147,.9], A5: [.55,.301,.16,.94], A6: [.511,.358,.162,.93],
  A7: [.48,.29,.207,.95], A8: [.49,.25,.153,.91], A9: [.506,.296,.168,.88],
  A10: [.479,.28,.15,.9], A11: [.493,.2,.122,.78],
};

// B2 is the only opaque file. Restrict sampling to the veil and hands.
const veil = new Path2D('M0 614 Q65 474 138 374 L182 373 Q198 360 198 302 Q197 281 224 277 Q225 248 304 228 L342 101 L382 49 L386 25 L424 8 L506 25 Q582 57 663 265 Q682 266 680 301 Q714 296 700 350 L832 663 V1024 H0Z');

export async function samplePortraits(files) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const buffers = [];
  let state = 251225;
  const random = () => ((state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296);
  for (const [id, [cx, cy, radius, bottom]] of Object.entries(portraits)) {
    const file = Array.from(files).find(f => f.name.split('.')[0] === id);
    if (!file) throw new Error('Missing ' + id);
    const image = await createImageBitmap(file);
    const aspect = image.width / image.height;
    const rows = id.startsWith('C') ? 108 : 90;
    const h = canvas.height = Math.ceil(rows * 2 / bottom);
    const w = canvas.width = Math.round(h * aspect);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, 0, 0, w, h);
    image.close();
    const data = ctx.getImageData(0,0,w,h).data;
    const points = [], tints = [];
    // Staggered, jittered cells break the regular grid. Use four small
    // emitters in place of one for eyes, lips and high-contrast details.
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < w/2; col++) {
        const left = col*2 + (row%2)*.86;
        const top = row*2;
        const r = Math.hypot((left+1 - cx*w) / h, (top+1 - cy*h) / h);
        const detail = r < radius * (.93 + .14*random());
        for (let i = 0; i < (detail ? 4 : 1); i++) {
          const jitter = detail ? .18 : .66;
          const x = left + (detail ? .5 + i%2 : 1) + (random() - .5) * jitter;
          const y = top + (detail ? .5 + (i>>1) : 1) + (random() - .5) * jitter;
          if (x >= w || (id === 'B2' && !ctx.isPointInPath(veil, x/w*832, y/h*1024))) continue;
          const k = (Math.floor(y)*w + Math.floor(x))*4;
          const coverage = data[k+3] / 255;
          if (coverage < .45 || random() > coverage) continue;
          const u = x / w, v = y / (2*rows);
          const edge = Math.min(1, 18*Math.min(u,1-u));
          const hem = Math.min(1, Math.max(0, (1-v + .033*Math.cos(u*12) + .018*Math.sin(u*19)) / .28));
          if (!detail && random() > edge * hem) continue;
          points.push(Math.round(65535*u), Math.round(65535*v));
          tints.push(data[k], data[k+1], data[k+2], detail ? 255 : 0);
        }
      }
    }
    buffers.push(new Float32Array([points.length/2, aspect/bottom, rows]),
      new Uint16Array(points), new Uint8Array(tints));
    console.log(id, points.length/2);
  }
  return new Blob(buffers, { type: 'application/octet-stream' });
}
