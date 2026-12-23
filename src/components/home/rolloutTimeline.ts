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
export const duskAt = (p: number) => between(p, 0.56, 0.68) * (1 - between(p, 0.7, 0.8));
export const nightAt = (p: number) => between(p, 0.64, 0.76);
/** Window `i` lighting up. */
export const lightAt = (p: number, i: number) => between(p, 0.68 + ((i * 7) % 15) * 0.009, 0.72 + ((i * 7) % 15) * 0.009);
export const rocketAt = (p: number) => clamp((p - 0.82) / 0.13) ** 2;
export const burstAt = (p: number, i: number) => clamp((p - 0.85 - i * 0.022) / 0.1);
/** Nine in the morning to six in the evening. */
export const hourAt = (p: number) => 9 + 9 * clamp((p - 0.04) / 0.8);
/** 0 invite, 1 rules, 2 live. */
export const stepAt = (p: number) => (p < 0.4 ? 0 : p < 0.63 ? 1 : 2);
