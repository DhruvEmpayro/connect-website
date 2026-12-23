import { between, clamp } from "@/components/features/overview/tourTimeline";

/*
 * Time `u` counts modules: the box lands and opens before 0, and module i is out of the box from i to i + 1.
 */

/** Time before the first module, and how long the last one stays after it has settled. */
export const LEAD = 0.9;
export const TAIL = 0.75;
export const lengthOf = (count: number) => LEAD + count - 1 + TAIL;

/** 1 high above the screen, 0 on the floor, with one small bounce. */
export const dropAt = (u: number) => {
  const k = clamp((u + LEAD - 0.04) / 0.34);
  if (k < 0.7) return 1 - (k / 0.7) ** 2;
  return Math.sin(((k - 0.7) / 0.3) * Math.PI) * 0.09;
};
/** Flap `k`: 0 shut, 1 open. The front and back ones lie on top, so they go first. */
export const flapAt = (u: number, k: number) => {
  const start = -0.5 + (k % 2) * 0.09;
  const t = clamp((u - start) / 0.26);
  return between(t, 0, 1) + Math.sin(t * Math.PI) * 0.1 * t;
};
export const glowAt = (u: number) => between(u, -0.42, -0.12);

/** Which module's name the box shows in front, and which one is out. */
export const activeAt = (u: number, count: number) => Math.min(count - 1, Math.max(0, Math.floor(u + 0.09)));
/** Quarter turns of the box: one to every next module. */
export const turnsAt = (u: number, count: number) => {
  const v = Math.max(0, Math.min(count - 1, u + 0.12));
  const whole = Math.floor(v);
  return whole + (whole < count - 1 ? between(v - whole, 0.8, 1) : 0);
};
/** The box squashes as things land in it, and stretches as they shoot out. */
export const squashAt = (u: number, count: number) => {
  const landing = clamp((u + LEAD - 0.27) / 0.13);
  let squash = landing > 0 && landing < 1 ? Math.sin(landing * Math.PI) * 0.12 : 0;
  for (let i = 0; i < count; i++) {
    const t = clamp((u - i + 0.1) / 0.2);
    if (t > 0 && t < 1) squash += Math.sin(t * Math.PI * 2) * 0.07;
  }
  return squash;
};

/** Capability `order` of `total` in module `i`: 0 in the box, 1 in its place. */
export const outAt = (u: number, i: number, order: number, total: number, last: boolean) => {
  const wait = (order / total) * 0.16;
  const out = clamp((u - i + 0.04 - wait) / 0.26);
  const back = last ? 0 : clamp((u - i - 0.74 - wait * 0.5) / 0.15);
  // It overshoots its place a little on the way out
  const eased = out === 1 ? 1 : 1 + 2.1 * (out - 1) ** 3 + 1.1 * (out - 1) ** 2;
  return eased * (1 - back * back);
};
