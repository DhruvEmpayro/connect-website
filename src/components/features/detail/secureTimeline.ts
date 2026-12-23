import { between, clamp } from "@/components/features/overview/tourTimeline";

/* The dive, over the section's scroll, 0 → 1. */

/** When each step starts, and where its button lands. */
export const STARTS = [0, 0.2, 0.46, 0.75];
export const LANDINGS = [0.05, 0.36, 0.67, 1];

/** 0 daylight, 1 inside the wire. */
export const nightAt = (p: number) => between(p, 0.13, 0.2) * (1 - between(p, 0.86, 0.92));

/** Priya's phone: the camera goes through it. */
export const diveAt = (p: number) => between(p, 0.11, 0.2);
/** The words at the bottom step aside while a device passes over them. */
export const captionAt = (p: number) => 1 - between(p, 0.11, 0.14) * (1 - between(p, 0.19, 0.21)) - between(p, 0.84, 0.86) * (1 - between(p, 0.915, 0.94));
/** Rahul's laptop coming up from below. */
export const riseAt = (p: number) => between(p, 0.84, 0.93);

/*
 * Both screens play the app's own story, where sending is at 0.2 to 0.28, arriving at 0.34 to 0.42,
 * and Rahul's answer at 0.65 to 0.75. The story waits while the message is on its way.
 */
export const storyAt = (p: number) => {
  if (p < 0.5) return 0.1 + clamp(p / 0.1) * 0.19;
  return 0.33 + between(p, 0.92, 0.95) * 0.1 + between(p, 0.95, 1) * 0.35;
};

/** The bubble: 0 in the phone, 1 in the middle of the screen. */
export const liftAt = (p: number) => between(p, 0.09, 0.18);
/** 0 readable, 1 scrambled. */
export const codeAt = (p: number) => between(p, 0.2, 0.27) * (1 - between(p, 0.6, 0.7));
/** The bubble going into the lock. */
export const storeAt = (p: number) => between(p, 0.48, 0.565);
/** The bubble going from the middle of the screen into Rahul's chat. */
export const landAt = (p: number) => between(p, 0.89, 0.945);
export const bubbleAt = (p: number) =>
  p < 0.7 ? between(p, 0.085, 0.105) * (1 - between(p, 0.545, 0.565)) : between(p, 0.845, 0.87) * (1 - between(p, 0.935, 0.955));

/** 0 → 1 as the lock snaps shut and the ring of light runs outwards. */
export const shockAt = (p: number) => clamp((p - 0.605) / 0.08);
export const othersAt = (p: number) => between(p, 0.52, 0.6) * (1 - between(p, 0.73, 0.78));
export const lockedAt = (p: number) => between(p, 0.595, 0.625) * (1 - between(p, 0.72, 0.75));

/** What the letters are doing. */
export const glyphsAt = (p: number) => ({
  show: between(p, 0.205, 0.225) * (1 - between(p, 0.85, 0.875)),
  burst: clamp((p - 0.215) / 0.1),
  gather: clamp((p - 0.44) / 0.13),
  release: clamp((p - 0.74) / 0.09),
  flight: between(p, 0.2, 0.5) * 17,
  open: 1 - between(p, 0.575, 0.605) + between(p, 0.72, 0.75),
  green: lockedAt(p),
  yaw: -1.5 + between(p, 0.46, 0.605) * 1.15 + between(p, 0.61, 0.76) * 0.7,
  others: othersAt(p),
});
