export const EASE = [0.16, 1, 0.3, 1] as const;

export const OFFSETS = {
  up: { y: 48 },
  down: { y: -48 },
  left: { x: -64 },
  right: { x: 64 },
  scale: { y: 28, scale: 0.92 },
  none: {},
} as const;

export type MotionDirection = keyof typeof OFFSETS;
