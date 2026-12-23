import { spotlightFeatures } from "@/config/featureSpotlight";

/*
 * Timeline of the Feature spotlight, in units of one feature:
 *   0 → INTRO        the heading splits apart while the spiral of screens rushes in
 *   then, per feature: DWELL (screen faces you, its points fly out) and a turn to the next one
 */
export const COUNT = spotlightFeatures.length;
export const INTRO = 0.8;
export const DWELL = 0.62;
export const TOTAL = INTRO + COUNT - 1 + DWELL + 0.1;

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

/** How far the intro still has to go: 1 at the start, 0 once the spiral has arrived. */
export const rushAt = (u: number) => 1 - smooth(clamp(u / INTRO));

/** Which screen faces the viewer, as a decimal: 2.5 is halfway between the third and the fourth. */
export function turnAt(u: number) {
  if (u < INTRO) return -0.55 * rushAt(u);
  const f = Math.min(u - INTRO, COUNT - 1);
  const i = Math.floor(f);
  return i + smooth(clamp((f - i - DWELL) / (1 - DWELL)));
}

/** Progress through feature i's own dwell, 0 → 1. */
export const dwellAt = (u: number, i: number) => clamp((u - INTRO - i) / DWELL);

/** The reverse of turnAt: where on the timeline the spiral has turned this far (whole numbers: that screen just landed). */
export function timeAt(turn: number) {
  const i = Math.floor(turn);
  const part = turn - i;
  if (part === 0) return INTRO + i;
  return INTRO + i + DWELL + (1 - DWELL) * (0.5 - Math.sin(Math.asin(1 - 2 * part) / 3));
}
