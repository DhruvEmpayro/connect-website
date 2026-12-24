/* One working day over the section's scroll, 0 → 1. */

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
const between = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Person `i` flying to their window. */
export const arriveAt = (p: number, i: number) => between(p, 0.05 + i * 0.014, 0.16 + i * 0.014);
/** Rule `i` being switched on. */
export const ruleAt = (p: number, i: number) => between(p, 0.42 + i * 0.06, 0.46 + i * 0.06);
/** The light that runs over floor `i` when its rule goes on. */
export const sweepAt = (p: number, i: number) => clamp((p - 0.42 - i * 0.06) / 0.07);
export const duskAt = (p: number) => between(p, 0.56, 0.68) * (1 - between(p, 0.7, 0.8));
export const nightAt = (p: number) => between(p, 0.64, 0.76);
/** Window `i` lighting up. */
export const lightAt = (p: number, i: number) => between(p, 0.68 + ((i * 7) % 15) * 0.009, 0.72 + ((i * 7) % 15) * 0.009);
/** The title's "a quarter" is crossed out, then "a day" is underlined. */
export const strikeAt = (p: number) => between(p, 0.66, 0.72);
export const underlineAt = (p: number) => between(p, 0.72, 0.78);
/** Person `i` throwing their arms up, desk by desk. */
export const cheerAt = (p: number, i: number) => between(p, 0.79 + (i % 5) * 0.004, 0.82 + (i % 5) * 0.004);
export const smokeAt = (p: number) => clamp((p - 0.825) / 0.12);
export const rocketAt = (p: number) => clamp((p - 0.82) / 0.13) ** 2;
export const burstAt = (p: number, i: number) => clamp((p - 0.85 - i * 0.022) / 0.1);
/** Nine in the morning to six in the evening. */
export const hourAt = (p: number) => 9 + 9 * clamp((p - 0.04) / 0.8);
/** 0 invite, 1 rules, 2 live. */
export const stepAt = (p: number) => (p < 0.4 ? 0 : p < 0.63 ? 1 : 2);
