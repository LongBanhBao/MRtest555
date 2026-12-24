import type { Object3D, PerspectiveCamera } from 'three';
import type { Anchor, Show } from './cues';
import { Player, warmEffects } from './player';

export function createSound(anchors: Record<Anchor, Object3D>) {
  const sound = document.querySelector<HTMLElement>('#sound')!;
  const speaker = document.querySelector<HTMLButtonElement>('#speaker')!;
  const levels = document.querySelector<HTMLButtonElement>('#levels')!;
  const mixer = document.querySelector<HTMLElement>('#mixer')!;
  const music = document.querySelector<HTMLInputElement>('#music')!;
  const effects = document.querySelector<HTMLInputElement>('#effects')!;
  const musicLevel = document.querySelector<HTMLOutputElement>('#music-level')!;
  const effectsLevel = document.querySelector<HTMLOutputElement>('#effects-level')!;
  const key = 'winter-sound';
  let player: Player | undefined;
  let enabled = true;

  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '{}');
    enabled = saved.enabled !== false;
    if (Number.isFinite(saved.music)) music.valueAsNumber = saved.music;
    if (Number.isFinite(saved.effects)) effects.valueAsNumber = saved.effects;
  } catch { /* Storage is optional in private browsers. */ }

  function refresh() {
    const audible = enabled && player?.ctx.state === 'running';
    speaker.classList.toggle('on', audible);
    speaker.title = audible ? 'Tắt âm thanh' : 'Bật âm thanh';
    speaker.setAttribute('aria-label', speaker.title);
    musicLevel.value = music.value + '%';
    effectsLevel.value = effects.value + '%';
    player?.volume(enabled, music.valueAsNumber / 100, effects.valueAsNumber / 100);
  }

  function unlock() {
    if (!enabled || document.hidden || player?.ctx.state === 'running') return;
    try {
      if (!player) {
        player = new Player(anchors);
        player.ctx.onstatechange = refresh;
        refresh();
      }
      void player.ctx.resume().catch(refresh);
    } catch {
      // Browsers without an available audio device can still explore the island.
      sound.hidden = true;
      enabled = false;
    }
  }

  function save() {
    refresh();
    try {
      localStorage.setItem(key, JSON.stringify({
        enabled, music: music.valueAsNumber, effects: effects.valueAsNumber,
      }));
    } catch { /* The mix still works for this visit. */ }
  }

  function open(value: boolean) {
    mixer.hidden = !value;
    levels.setAttribute('aria-expanded', String(value));
  }

  if (typeof AudioContext !== 'undefined') {
    sound.hidden = false;
    refresh();
    if (enabled) warmEffects();
    // Touch devices may only grant playback on release. Never turn a request
    // to change volume or mute into an extra click on the island.
    const gesture = (event: Event) => {
      if (sound.contains(event.target as Node)) return;
      if (!mixer.hidden) open(false);
      unlock();
    };
    document.addEventListener('pointerdown', gesture, true);
    document.addEventListener('pointerup', gesture, true);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !mixer.hidden) {
        open(false);
        levels.focus();
      } else if (!event.ctrlKey && !event.metaKey && !event.altKey) gesture(event);
    });
    speaker.addEventListener('click', () => {
      enabled = !(enabled && player?.ctx.state === 'running');
      if (enabled) unlock();
      save();
    });
    levels.addEventListener('click', () => open(!!mixer.hidden));
    mixer.addEventListener('input', () => {
      if (enabled) unlock();
      save();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) void player?.ctx.suspend().catch(() => {});
      else if (player) unlock();
    });
  }

  return {
    lock(playing: boolean) {
      open(false);
      sound.classList.toggle('performing', playing);
    },
    frame(show: Show, t: number, camera: PerspectiveCamera, count: number) {
      if (enabled) player?.frame(show, t, camera, count);
    },
  };
}
