import { MathUtils, Vector3, type Object3D, type PerspectiveCamera } from 'three';
import { boaTimes as b } from '../boa-show';
import { clips } from './clips';
import { footstep, performanceCues, spiralPop, type Anchor, type Cue, type Show } from './cues';

// Each recording lives in its own lazy Vite chunk. Direct media requests can
// be intercepted by a download manager and return 204 with no audio bytes.
const tracks = {
  island: () => import('./island.mp3?inline'),
  cape: () => import('./cape.mp3?inline'),
  flight: () => import('./flight.mp3?inline'),
  effects: () => import('./effects.mp3?inline'),
};
type Track = keyof typeof tracks;
type Source = { node: AudioBufferSourceNode; volume: GainNode };
type Emitter = Source & { anchor?: Anchor; pan: StereoPannerNode; level: number };
const { clamp } = MathUtils;

// Preload only the shared effects. The audio device stays closed until input.
export function warmEffects() {
  void tracks.effects().catch(() => {});
}

function fade({node, volume}: Source, seconds: number) {
  const now = node.context.currentTime;
  volume.gain.cancelScheduledValues(now);
  volume.gain.setTargetAtTime(0, now, seconds / 4);
  node.stop(now + seconds);
}

export class Player {
  readonly ctx = new AudioContext({ latencyHint: 'interactive' });
  private readonly music = this.ctx.createGain();
  private readonly effects = this.ctx.createGain();
  private readonly master = this.ctx.createGain();
  private readonly loaded = new Map<Track, AudioBuffer>();
  private readonly pending = new Set<Track>();
  private readonly sources = new Set<Emitter>();
  private readonly point = new Vector3();
  private score?: Source & { epoch: number };
  private wind?: Emitter;
  private pine?: Emitter;
  // null means audio is off. undefined is the free camera on the island.
  private show: Show | null = null;
  private cues: Cue[] = [];
  private cursor = 0;
  private count = 0;
  private nextCall = 0;
  private nextGlint = 0;
  private nextStar = 0;
  private idleSince = 0;
  private camera!: PerspectiveCamera;
  private clock = 0;

  constructor(private readonly anchors: Record<Anchor, Object3D>) {
    const limiter = this.ctx.createDynamicsCompressor();
    limiter.threshold.value = -10;
    limiter.knee.value = 8;
    limiter.ratio.value = 8;
    limiter.attack.value = .004;
    limiter.release.value = .18;
    this.effects.connect(this.master);
    this.music.connect(this.master);
    this.master.gain.value = 0;
    this.master.connect(limiter).connect(this.ctx.destination);
  }

  private async load(track: Track) {
    if (this.loaded.has(track) || this.pending.has(track)) return;
    this.pending.add(track);
    try {
      const { default: uri } = await tracks[track]();
      const data = atob(uri.slice(uri.indexOf(',') + 1));
      const bytes = new Uint8Array(data.length);
      for (let i = 0; i < bytes.length; i++) bytes[i] = data.charCodeAt(i);
      this.loaded.set(track, await this.ctx.decodeAudioData(bytes.buffer));
    } catch (error) {
      // A missing clip must never interrupt the WebGL render loop.
      console.warn('Không tải được âm thanh', track, String(error));
    } finally {
      this.pending.delete(track);
    }
  }

  volume(enabled: boolean, music: number, effects: number) {
    if (!enabled && this.show !== null) this.changeScene(null);
    const now = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(enabled ? 1 : 0, now, .012);
    this.music.gain.setTargetAtTime(music, now, .025);
    this.effects.gain.setTargetAtTime(effects, now, .025);
  }

  private locate(anchor: Anchor) {
    const point = this.point.setFromMatrixPosition(this.anchors[anchor].matrixWorld)
      .applyMatrix4(this.camera.matrixWorldInverse);
    // Scale by the current view width so a pass across a phone screen also
    // crosses the stereo image, even when the camera is much farther back.
    const half = Math.max(3, Math.abs(point.z) / this.camera.projectionMatrix.elements[0]);
    return clamp(.88 * point.x / half, -.91, .91);
  }

  private position(source: Emitter, immediate = false) {
    if (!source.anchor) return;
    const pan = this.locate(source.anchor);
    const d = this.point.length();
    const distance = this.show ? 1 : clamp(95 / (32 + d), .29, 2.28);
    const gain = source.level * distance;
    if (immediate) {
      source.pan.pan.value = pan;
      source.volume.gain.value = gain;
    } else {
      source.pan.pan.setTargetAtTime(pan, this.ctx.currentTime, .039);
      source.volume.gain.setTargetAtTime(gain, this.ctx.currentTime, .064);
    }
  }

  private play([at, clip, level, direction = 0, rate = 1, until]: Cue, loop = false) {
    const buffer = this.loaded.get('effects');
    if (!buffer) return;
    const [start, length] = clips[clip];
    const late = Math.max(0, this.clock - at);
    // Preserve attacks on the first frame past the cue. When joining a show
    // in progress, only resume sounds that still belong to the current shot.
    const offset = late <= .21 ? 0 : late * rate;
    if (!loop && (offset >= length || (offset > 0 && length < 1.9))) return;
    if (until !== undefined && until <= this.clock) return;

    const node = this.ctx.createBufferSource();
    const volume = this.ctx.createGain(), pan = this.ctx.createStereoPanner();
    node.buffer = buffer;
    node.playbackRate.value = rate;
    node.connect(pan).connect(volume);
    const source: Emitter = { node, volume, pan, level };
    if (typeof direction === 'number') {
      pan.pan.value = direction;
      volume.gain.value = level;
    } else {
      source.anchor = direction;
      this.position(source, true);
    }
    node.onended = () => this.sources.delete(source);
    this.sources.add(source);
    if (loop) {
      node.loop = true;
      node.loopStart = start;
      node.loopEnd = start + length;
      node.start(0, start + offset % length);
    } else node.start(0, start + offset, length - offset);
    if (until !== undefined) {
      const stop = this.ctx.currentTime + until - this.clock;
      const trim = this.ctx.createGain();
      volume.connect(trim).connect(this.effects);
      trim.gain.setValueAtTime(1, Math.max(this.ctx.currentTime, stop - .16));
      trim.gain.linearRampToValueAtTime(0, stop);
      node.stop(stop);
    } else volume.connect(this.effects);
    return source;
  }

  private changeScene(show: Show | null) {
    const off = show === null;
    if (this.score) fade(this.score, off ? .05 : .64);
    this.score = undefined;
    for (const source of this.sources) {
      if (!off && (source === this.wind || source === this.pine)) continue;
      fade(source, off ? .05 : .2);
      this.sources.delete(source);
    }
    this.show = show;
    if (show === null) {
      this.wind = this.pine = undefined;
      return;
    }
    this.cues = performanceCues(show);
    this.cursor = this.count = 0;
    this.idleSince = this.ctx.currentTime;
    this.nextCall = 3;
    this.nextStar = 9;
    this.nextGlint = .9;
    this.load('effects');
    this.load(show === 'boa' ? 'cape' : show ? 'flight' : 'island');
  }

  private musicFrame(t: number) {
    const show = this.show;
    const track = show === 'boa' ? 'cape' : show ? 'flight' : 'island';
    const buffer = this.loaded.get(track);
    if (!buffer) return;
    // Anchor the orchestral swell to the start of the spiral. The dive can
    // last longer or shorter depending on where the player tapped the whale.
    const offset = show === 'boa' ? t - .52 : show ? t - show.spiralStart : t;
    if (offset < 0 || (show && offset >= buffer.duration)) return;
    const epoch = this.ctx.currentTime - offset;
    if (this.score && Math.abs(epoch - this.score.epoch) > .28) {
      fade(this.score, .09);
      this.score = undefined;
    }
    if (!this.score) {
      const node = this.ctx.createBufferSource(), volume = this.ctx.createGain();
      node.buffer = buffer;
      node.loop = !show;
      volume.gain.value = 0;
      node.connect(volume).connect(this.music);
      node.start(0, offset % buffer.duration);
      this.score = { node, volume, epoch };
    }
    let level = show ? .83 : .54;
    if (show === 'boa') {
      if (t > b.fall - .16 && t < b.exit) level = .38;
      if (t > b.replyAt - .08 && t < b.replyAt + .32) level = .51;
      if (t > b.snip - .26 && t < b.snip + .31) level = .36;
      if (t > b.touchdown - .27 && t < b.touchdown) level = 0;
      if (t >= b.touchdown && t < b.pan) level = .62;
    } else if (show && t > show.touch - .22 && t < show.launch) level = .37;
    this.score.volume.gain.setTargetAtTime(level, this.ctx.currentTime, level === 0 ? .023 : .12);
  }

  private ambience(t: number) {
    this.wind ??= this.play([t, 'wind', 0], true);
    this.pine ??= this.play([t, 'pine', 0, 'tree'], true);
    if (!this.wind || !this.pine) return;
    const dark = this.show === 'boa' && t > b.exit && t < b.liftOff;
    this.wind.volume.gain.setTargetAtTime(dark ? 0 : this.show ? .043 : .096, this.ctx.currentTime, .24);
    this.pine.level = this.show ? 0 : .047;
    if (this.show) return;
    if (t >= this.nextCall) {
      this.play([t, Math.random() < .55 ? 'call' : 'coo', .175, 'whale']);
      this.nextCall = t + 18 + Math.random() * 13;
    }
    if (t >= this.nextGlint) {
      this.play([t, 'shimmer', .095, 'wave', .9 + .28 * Math.random()]);
      this.play([t, 'ting', .045, Math.random() * 1.6 - .8, .87 + .39 * Math.random()]);
      this.nextGlint = t + 5 + Math.random() * 5;
    }
    if (t >= this.nextStar) {
      this.play([t, 'star', .05, 'star']);
      this.nextStar = t + 20 + Math.random() * 14;
    }
  }

  frame(show: Show, elapsed: number, camera: PerspectiveCamera, count: number) {
    if (this.ctx.state !== 'running') return;
    const joining = show !== this.show;
    if (joining) this.changeScene(show);
    this.clock = show ? elapsed : this.ctx.currentTime - this.idleSince;
    this.camera = camera;
    this.musicFrame(this.clock);
    this.ambience(this.clock);
    for (const source of this.sources) this.position(source);
    if (!show) return;
    // Follow the visual counter even while assets load so old bursts and
    // footfalls can't fire when sound is enabled in the middle of a shot.
    const previous = this.count;
    this.count = count;
    if (!this.loaded.has('effects')) return;
    while (this.cursor < this.cues.length && this.cues[this.cursor][0] <= elapsed) {
      const cue = this.cues[this.cursor++];
      this.play(cue, cue[1] === 'flutter');
    }
    if (!joining && count > previous) {
      this.play(show === 'boa' ? footstep(count, elapsed)
        : spiralPop(show, count, elapsed, this.locate('whale')));
      if (show !== 'boa' && count % 3 === 0) this.play([elapsed, 'fizz', .13, 'whale']);
    }
  }
}
