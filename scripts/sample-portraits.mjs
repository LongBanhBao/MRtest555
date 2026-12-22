// Offline particle sampler. Import in a local browser and call samplePortraits
// with the Files in MauVat/anh. Save the returned Blob as src/portraits.bin.
// Sampling resolution follows the largest projected height in the finale.
// Within a figure, skin, hair, fabric and hands all use the same spacing.
const rowsByWave = {
  C: [252, 246, 260, 240, 249],
  B: [356, 220, 192, 223, 216, 194, 260, 228, 200],
  A: [208, 214, 240, 196, 187, 213, 208, 200, 290, 260, 250],
};

// B2 is the only opaque file. Restrict sampling to the veil and hands.
const veil = new Path2D('M0 614 Q65 474 138 374 L182 373 Q198 360 198 302 Q197 281 224 277 Q225 248 304 228 L342 101 L382 49 L386 25 L424 8 L506 25 Q582 57 663 265 Q682 266 680 301 Q714 296 700 350 L832 663 V1024 H0Z');

const clamp = x => Math.max(0, Math.min(1, x));
const byte = x => Math.round(clamp(x) * 255);

function sample(ctx, image, rows, id, random) {
  const ratio = image.width / image.height;
  const h = ctx.canvas.height = rows * 2;
  const w = ctx.canvas.width = Math.round(h * ratio);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, 0, 0, w, h);
  image.close();
  const data = ctx.getImageData(0,0,w,h).data;
  const luma = new Float32Array(w*h);
  for (let i = 0; i < luma.length; i++) {
    if (id === 'B2' && !ctx.isPointInPath(veil, (i%w)/w*832, Math.floor(i/w)/h*1024)) data[4*i+3] = 0;
    luma[i] = (.26*data[4*i] + .64*data[4*i+1] + .10*data[4*i+2])/255;
  }

  // Sample between pixels so fine lines stay continuous as the jitter
  // crosses a texel boundary. Preserve partial alpha at the silhouette.
  function channel(x, y, c) {
    const left = Math.max(0, x-.5), top = Math.max(0, y-.5);
    const x0 = Math.floor(left), y0 = Math.floor(top);
    const x1 = Math.min(w-1,x0+1), y1 = Math.min(h-1,y0+1);
    const dx = left-x0, dy = top-y0;
    const at = (i,j) => data[4*(i+j*w)+c];
    return ((1-dy)*((1-dx)*at(x0,y0)+dx*at(x1,y0)) +
      dy*((1-dx)*at(x0,y1)+dx*at(x1,y1)))/255;
  }

  // A jittered triangular lattice keeps neighbouring colour samples close.
  // Thin out the highlights by distance, independent of the subject's pose.
  const beads = [], fill = [];
  const gridSize = Math.ceil(w/3);
  const grid = new Array(gridSize*Math.ceil(h/3));
  function separated(x,y) {
    const gx = Math.floor(x/3), gy = Math.floor(y/3);
    for (let j = Math.max(0,gy-2); j <= gy+2; j++) {
      for (let i = Math.max(0,gx-2); i <= Math.min(gridSize-1,gx+2); i++) {
        const p = grid[j*gridSize+i];
        if (p && (p[0]-x)**2 + (p[1]-y)**2 < 12) return false;
      }
    }
    grid[gy*gridSize+gx] = [x,y];
    return true;
  }

  for (let row=0; row<rows; row++) {
    for (let col=0; col<w/2.28; col++) {
      const x = (col + .24 + .5*(row%2) + .6*(random()-.5))*2.28;
      const y = row*2 + 1 + 1.24*(random()-.5);
      if (x < 0 || x >= w) continue;
      const ix = Math.floor(x), iy = Math.floor(y), k = ix + iy*w;
      if (data[4*k+3]/255 < Math.max(.24,random())) continue;

      // Mark true contours separately from folds and embroidery. Ignore the
      // rectangular frame of the input at cropped elbows and skirts.
      const lum = luma[k];
      let rim = 0, ridge = 0, mean = 0, n = 0;
      for (const radius of [2, 6, 15]) {
        for (const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0],[-.7,-.7],[.7,.7],[.7,-.7],[-.7,.7]]) {
          const px = ix + Math.round(dx*radius), py = iy + Math.round(dy*radius);
          if (px < 0 || py < 0 || px >= w || py >= h) continue;
          const near = px + py*w;
          if (data[4*near+3] < 92) {
            rim = Math.max(rim, 2/radius);
          } else {
            mean += luma[near];
            n++;
            ridge = Math.max(ridge, (lum-luma[near]) * 2/radius);
          }
        }
      }
      const contrast = n ? lum-mean/n : 0;
      const edge = Math.max(rim, .57*clamp(ridge*3 + contrast*3));
      // Bring out embroidery and pleats in white fabrics without clipping
      // the high contrast transitions around the eyes or the lips.
      const detail = contrast * (.6 + 1.5*lum**3)/(1+10*Math.abs(contrast));
      const pigment = c => byte((rim === 1 ? data[k*4+c]/255 : channel(x,y,c)) + detail);
      const point = [Math.round(x/w*65535),Math.round(y/h*65535),pigment(0),pigment(1),pigment(2),byte(edge)];
      if (rim > .9 || separated(x,y)) beads.push(point);
      else fill.push(point);
    }
  }
  // The leading samples are also drawn as bright pinpoints. Reuse them
  // for both passes, without storing a second set of colours or positions.
  const points = beads.concat(fill);
  const xy = new Uint16Array(points.length*2), colors = new Uint8Array(points.length*4);
  points.forEach(([x,y,r,g,b,e],i) => {
    xy.set([x,y],i*2);
    colors.set([r,g,b,e],i*4);
  });
  return [new Float32Array([points.length, ratio, rows, beads.length]), xy, colors];
}

export async function samplePortraits(files) {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const buffers = [];
  let state = 251225;
  const random = () => ((state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296);
  for (const [group, rows] of Object.entries(rowsByWave)) {
    for (const [i, height] of rows.entries()) {
      const id = group + (i+1);
      const file = Array.from(files).find(f => f.name.split('.')[0] === id);
      if (!file) throw new Error('Missing ' + id);
      buffers.push(...sample(ctx, await createImageBitmap(file), height, id, random));
    }
  }
  return new Blob(buffers, { type: 'application/octet-stream' });
}
