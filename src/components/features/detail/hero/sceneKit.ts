import { add, bar, ball, bodyOf, hex, LOOK, out, ROOM, turned, type Axes, type Look, type Piece, type Pose, type Vec } from "@/components/ui/jumperBody";
import type { View } from "@/components/ui/jumperRenderer";
import { clamp, mix, ramp, REST } from "@/components/ui/jumperStory";

/** What the hero's canvas shows. A person is about 100 tall; x runs from -160 to 160. */
export const HERO_VIEW: View = { width: 320, height: 256, floor: 38, tilt: 0.24 };

export const PETROL = hex(0x17607f);
export const SKY = hex(0x8fcbe8);
export const PALE = hex(0xdcebf2);
export const PAPER = hex(0xffffff);
export const LINE = hex(0xc9d6dc);
export const CORAL = hex(0xe07f63);
export const NAVY = hex(0x12303d);

/** The cast. */
export const PEOPLE: Record<"aarav" | "meera" | "kabir" | "zoya" | "dev", Look> = {
  aarav: LOOK,
  meera: { top: hex(0xdd7a5f), trim: hex(0xc4634a), hair: hex(0x3a241c), skin: hex(0xd99c74), long: true },
  kabir: { top: hex(0x7cbcdc), trim: hex(0x5a9fc2), hair: hex(0x1d1b1d), skin: hex(0xb97a54) },
  zoya: { top: hex(0xf0ede6), trim: hex(0xd8d2c5), hair: hex(0x2a1d1b), skin: hex(0xe9b48e), long: true },
  dev: { top: hex(0x31516a), trim: hex(0x243f54), hair: hex(0x4a3226), skin: hex(0xe0a67e) },
};

export const colour = (a: Vec, b: Vec, k: number): Vec => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

/** 0 → 1 → 0: rises from `a` to `b`, falls from `c` to `d`. */
export const during = (k: number, a: number, b: number, c: number, d: number) => ramp(k, a, b) - ramp(k, c, d);

/** Grows from nothing a little too far, then settles. */
export const pop = (k: number, from: number, long = 0.06) => {
  const v = clamp((k - from) / long);
  return v === 0 ? 0 : 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2;
};

/** Makes pieces bigger or smaller around a point. */
export const grown = (pieces: Piece[], size: number, [x, y, z]: Vec): Piece[] =>
  size <= 0.01
    ? []
    : pieces.map((piece) => ({
        ...piece,
        at: [x + (piece.at[0] - x) * size, y + (piece.at[1] - y) * size, z + (piece.at[2] - z) * size],
        shape: [piece.shape[0] * size, piece.shape[1] * size, piece.shape[2] * size],
        spread: piece.spread && [piece.spread[0] * size, piece.spread[1] * size],
      }));

/** A rounded board with its middle at `at`. */
export function slab(at: Vec, [w, h, d]: Vec, radius: number, paint: Vec, axes: Axes = ROOM, gloss = 0.12): Piece {
  const r = Math.min(radius, w / 2, h / 2);
  return { at: add(at, out(axes, [0, r - h / 2, 0])), axes, scale: [1, 1, d / (2 * r)], shape: [r, r, h - 2 * r], spread: [w / 2 - r, 0], colour: paint, gloss };
}

export const shadow = (x: number, z: number, width: number, depth: number, dark = 0.34, y = 0.8): Piece => ({ ...ball([x, y, z], ROOM, [width, 0.4, depth], NAVY), shade: dark });

/** The soft pad that everything stands on. */
export const pad = (w: number, d: number): Piece => ({ at: [0, -5, 0], axes: ROOM, scale: [1, 0.12, 1], shape: [42, 42, 0], spread: [w / 2 - 42, d / 2 - 42], colour: hex(0xb3c5cf), gloss: 0 });

/** A person standing at x, z; `floor` lifts the ground under them. */
export function person(x: number, z: number, pose: Partial<Pose>, look: Look, floor = 0, size = 1): Piece[] {
  const full: Pose = { ...REST, x: 0, ...pose };
  const pieces = bodyOf(full, look).map((piece) => ({ ...piece, at: add(piece.at, [x, floor + full.lift, z]) }));
  const high = Math.max(0.35, 1 - full.lift / 60);
  return [...grown(pieces, size, [x, floor, z]), ...(size > 0.01 ? [shadow(x, z + 2, 25 * size * high, 14 * size * high, 0.4 * high, floor + 0.8)] : [])];
}

/** A tick, `size` wide, on a board's face. */
export const tick = (at: Vec, size: number, paint: Vec, axes: Axes = ROOM): Piece[] => {
  if (size <= 0.2) return [];
  const p = (x: number, y: number) => add(at, out(axes, [x * size, y * size, 0]));
  return [bar(p(-0.5, 0), p(-0.12, -0.36), size * 0.13, size * 0.13, paint), bar(p(-0.12, -0.36), p(0.55, 0.42), size * 0.13, size * 0.13, paint)];
};

/** A line of "text" on a board. */
export const line = (x: number, y: number, z: number, width: number, paint: Vec, thick = 2.4): Piece => bar([x + thick, y, z], [x + width - thick, y, z], thick, thick, paint, 0.04);

export { add, ball, bar, clamp, hex, mix, out, ramp, ROOM, turned };
export type { Axes, Piece, Pose, Vec };
