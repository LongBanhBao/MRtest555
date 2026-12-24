import { starsAt, willowsAt } from '../boa-effects';
import { boaTimes as b } from '../boa-show';
import { split } from '../comets';
import { shellLifetime } from '../finale';
import type { Journey } from '../journey';
import type { Clip } from './clips';

export type Show = 'boa' | Journey | undefined;
export type Anchor = 'boa' | 'whale' | 'star' | 'wave' | 'tree';
export type Cue = [
  at: number, clip: Clip, level: number, direction?: Anchor | number, rate?: number, until?: number,
];

const steps = ['step1', 'step2', 'step3', 'step4'] as const;

export function footstep(count: number, t: number): Cue {
  const home = t >= b.walk;
  return [t, steps[count % 4], home ? .31 : .36, 'boa', (home ? 1 : 1.24) + .09 * Math.sin(count * 4)];
}

// Triggered by the same arc-length thresholds as the particles along the helix.
export function spiralPop(journey: Journey, count: number, t: number, pan: number): Cue {
  const climb = journey.spiralProgress(t);
  const accent = count % 4 === 1;
  return [t, accent ? 'thunder' : 'burst', (accent ? .27 : .18) + .12 * climb,
    pan, 1.65 + .36 * Math.sin(2.4 * count) - .35 * climb, journey.touch + .08];
}

function boaCues() {
  const { jump, fall, exit, liftOff, tow, snip, touchdown, pan, rise, pivot, sit } = b;
  const stars = touchdown + starsAt, willows = touchdown + willowsAt;
  const cues: Cue[] = [
    [.12, 'jump', .19, 'boa', 1.4],
    [1.24, 'shuffle', .36, 'boa'], [1.94, 'powder', .26, 'boa', 1.4],
    [jump - .31, 'step2', .46, 'boa'], [jump, 'jump', .37, 'boa'],
    [jump + .03, 'powder', .28, 'boa'],
    [fall, 'drop', .29, 'boa', .58], [fall, 'wind', .24, 0, 1.74, exit],
    [exit - 1.85, 'sweep', .21, 'boa', .63, exit + .49],

    [liftOff - .38, 'glint', .41], [liftOff - .22, 'sweep', .27, 'boa', 1.26],
    [b.replyAt, 'jump', .21, 'boa', 1.66],
    [tow, 'pull', .27, 'boa'], [tow + .43, 'shimmer', .3, -.53],
    [tow + 2.32, 'sweep', .16, 'boa', .78], [tow + 3.41, 'glint', .32, .36, .85],
    [snip - 1.04, 'pull', .32, 'boa', 1.13],
    [snip - .06, 'snip', .64, 'boa'], [snip + .03, 'fizz', .19, -.3, 1.47],
    [snip + .16, 'turn', .42, 'boa', .83],
    [snip + .72, 'sweep', .52, 'boa', .73, touchdown - .14],

    // The snow hits first. Leave room for the cape and the two star outlines.
    [touchdown, 'land', .79], [touchdown + .04, 'powder', .41, 'boa', .94],
    [touchdown, 'burst', .43, -.58, .74], [touchdown + .09, 'thunder', .38, .63, .88],
    [touchdown + .16, 'embers', .23, 0, 1.32],
    [touchdown + .45, 'flutter', .19, 'boa', 1, rise + .5],
    [stars - .68, 'launch', .14, -.48, 1.25],
    [stars, 'burst', .34, -.6, 1.2], [stars + .115, 'burst', .31, .6, 1.26],
    [stars + .08, 'ting', .23, -.54], [stars + .22, 'glint', .34, .56, 1.24],
    [willows - .68, 'launch', .22, .4, 1.19],
    [willows, 'display', .54, 0, 1.18, pan],
    [willows + .36, 'thunder', .39, -.71], [willows + .56, 'burst', .33, .71],
    [willows + .68, 'embers', .26, -.15, 1.32, pan],
    [pan, 'shimmer', .14, 0, 1.4, pan + 1.08],
    [rise + .18, 'flap', .32, 'boa', .91], [rise + .96, 'shuffle', .26, 'boa', 1.22],
    [pivot + .18, 'step3', .25, 'boa'], [pivot + .62, 'step1', .25, 'boa'],
    [sit + .35, 'shuffle', .36, 'boa', .84],
  ];
  // Arms move fastest on the downward stroke, half a cycle after lift-off.
  for (let i = 0; ; i++) {
    const t = liftOff + (i + .5) / b.strokeRate;
    if (t >= snip - .55) break;
    cues.push([t - .22, 'flap', (.16 + .036 * Math.cos(i)) * (t < tow ? 1.34 : 1),
      'boa', 1.03 + .09 * Math.sin(i * 2.7)]);
  }
  return cues;
}

function whaleCues(j: Journey) {
  const { diveEnd, spiralStart, touch, launch, apex, land } = j;
  const cues: Cue[] = [
    [.04, 'glint', .33, 'whale'], [.19, 'call', .29, 'whale', 1.03],
    [diveEnd - 1.07, 'sweep', .24, 'whale', .89],
    [spiralStart, 'shimmer', .21, 'whale', .82],
    [spiralStart + 3.7, 'embers', .17, 'whale', .92],
    [spiralStart + 7.5, 'crackle', .17, 'whale', 1.25, touch],
    [touch, 'star', .32, 'star', .93], [touch + .05, 'shimmer', .26, 'star'],
    [launch, 'sweep', .34, 'whale', .69],
    [launch + .29, 'rocket', .1, -.63, .77, apex],
    [launch + .92, 'launch', .25, .63, .73],
    [apex + 1.2, 'coo', .17, 'whale'],
    [land - 3.5, 'shimmer', .26, 'star', .88, land],
    [land, 'star', .23, 'star', 1.16], [land + .06, 'ting', .16, 'star'],
  ];
  const gap = shellLifetime(j) * split;
  for (let i = 0; i < 3; i++) {
    const at = apex + i * gap;
    const end = i === 2 ? land : at + gap;
    if (i) cues.push([at - .85, 'launch', .18, i === 1 ? -.5 : .5]);
    cues.push([at, 'display', [.42, .36, .57][i], 0, [.87, 1.14, 1][i], end],
      [at + .33, 'shimmer', .34, 'star', 1.1, end],
      [at + .75, 'glint', .23, i === 1 ? -.45 : .45, .9],
      [at + 2, 'embers', .18 + i * .035, 0, .87, end]);
    for (let k = 0; k <= i; k++) {
      cues.push([at + .12 + .23 * k, k % 2 ? 'thunder' : 'burst',
        .39, k % 2 ? -.66 : .66, .76 + .16 * k]);
    }
  }
  return cues;
}

export function performanceCues(show: Show) {
  const cues = show === 'boa' ? boaCues() : show ? whaleCues(show) : [];
  return cues.sort((a, b) => a[0] - b[0]);
}
