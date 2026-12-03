"use client";

/**
 * Coordinates the preloader → hero hand-off (reference A2/A3: the hero
 * image settles at the same moment the preloader panel starts to leave).
 * The preloader calls `releaseIntro()`; the hero waits on `onIntro()`.
 */

let released = false;
const listeners = new Set<() => void>();

export const INTRO_SEEN_KEY = "aura-intro-seen";

export function releaseIntro() {
  if (released) return;
  released = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

/** Runs `fn` when the intro is released (immediately if it already was). Returns an unsubscribe. */
export function onIntro(fn: () => void) {
  if (released) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** True when the preloader will not play (reduced motion, or already seen this session). */
export function introSkipped() {
  const html = document.documentElement;
  return !html.classList.contains("motion") || html.dataset.intro === "seen";
}
