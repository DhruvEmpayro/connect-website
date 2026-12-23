/* The closing story over its section's scroll, 0 → 1: scattered tools → one point → the Connect loop → the ask. */

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const between = (p: number, a: number, b: number) => smooth(clamp((p - a) / (b - a)));

/** Tile `i` being pulled into the middle: slow at first, then fast. */
export const pullAt = (p: number, i: number) => clamp((p - 0.1 - i * 0.008) / 0.32) ** 2.4;
/** The opening line, swallowed last. */
export const swallowAt = (p: number) => clamp((p - 0.34) / 0.13) ** 2;
export const burstAt = (p: number) => clamp((p - 0.48) / 0.2);
/** The dark room opening from the middle. */
export const roomAt = (p: number) => between(p, 0.48, 0.66);
/** The loop drawing itself. */
export const drawAt = (p: number) => between(p, 0.53, 0.74);
/** The loop moving up to make space for the text. */
export const liftAt = (p: number) => between(p, 0.6, 0.76);
/** Heading, text and buttons, one after the other. */
export const askAt = (p: number, i: number) => between(p, 0.7 + i * 0.045, 0.8 + i * 0.045);

/** A point on the ∞ for `t` in turns. The loop is 2 wide and about 0.88 tall. */
export function loopPoint(t: number) {
  const a = t * Math.PI * 2 + Math.PI / 2;
  const d = 1 + Math.sin(a) ** 2;
  return { x: -Math.cos(a) / d, y: (1.25 * Math.sin(a) * Math.cos(a)) / d };
}
