/*
 * Timeline of the seven features, in units of one feature:
 *   0 → START        the row of icons shrinks into the dock
 *   then, per feature (k goes 0 → 1): its screen slides in from the right, stays, and leaves to the left
 */
export const COUNT = 7;
export const START = 0.5;
export const TOTAL = START + COUNT - 0.05;

/** Parts of one feature's time. */
const OPEN_END = 0.42;
const CLOSE_FROM = 0.88;
/** A screen leaves while the next one arrives, so the two move as one strip. */
const CLOSE_END = 1 + OPEN_END;
/** Where links and clicks land: the screen is open and its points are out. */
export const REST = 0.66;

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
export const between = (v: number, from: number, to: number) => smooth(clamp((v - from) / (to - from)));

/** The feature whose time it is; -1 while the icons are still in the opening row. */
export const featureAt = (u: number) => Math.min(COUNT - 1, Math.floor(u - START));

/** Time inside feature i. The last one never closes. */
const own = (u: number, i: number) => (i === COUNT - 1 ? Math.min(u - START - i, CLOSE_FROM) : u - START - i);

export const isOnStage = (u: number, i: number) => own(u, i) > 0 && own(u, i) < CLOSE_END;
export const openAt = (u: number, i: number) => clamp(own(u, i) / OPEN_END);
export const closeAt = (u: number, i: number) => clamp((own(u, i) - 1) / OPEN_END);
/** Past the middle of its time: parts leave to the left instead of arriving from the right. */
export const isLeaving = (u: number, i: number) => own(u, i) > REST;
/** Texts and points: shown from `from`, gone just before the screen closes. */
export const shownAt = (u: number, i: number, from: number) => between(own(u, i), from, from + 0.16) * (1 - between(own(u, i), CLOSE_FROM - 0.06, CLOSE_FROM + 0.05));
