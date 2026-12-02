import { ref } from 'vue';

export interface Shot {
  src: string;
  alt: string;
}

/** Every screenshot on the page, in page order, so the viewer can step through them. */
export const shots = ref<Shot[]>([]);
/** Index into `shots` of the open screenshot, or null when closed. */
export const current = ref<number | null>(null);

/** Adds a screenshot, or updates its text (the language can change). */
export function register(shot: Shot) {
  const i = shots.value.findIndex((s) => s.src === shot.src);
  if (i < 0) shots.value.push(shot);
  else shots.value[i] = shot;
}

export function open(src: string) {
  const i = shots.value.findIndex((s) => s.src === src);
  current.value = i < 0 ? null : i;
}

export function close() {
  current.value = null;
}

export function step(by: number) {
  if (current.value === null || !shots.value.length) return;
  current.value = (current.value + by + shots.value.length) % shots.value.length;
}
