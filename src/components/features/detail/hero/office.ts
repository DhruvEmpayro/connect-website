import { bodyOf, type Look } from "@/components/ui/jumperBody";
import { mixVec, REST, TURN } from "@/components/ui/jumperStory";
import { add, ball, bar, grown, hex, mix, NAVY, out, PAPER, PETROL, ROOM, shadow, slab, turned, type Axes, type Piece, type Vec } from "./sceneKit";

/** The office furniture and the people who work there. A desk's top is `DESK` high for a person of size 1. */
export const DESK = 39;

const WALL = hex(0xe3edf2);
const WOOD = hex(0xe9d3b8);
const SEAT = hex(0x4f7f96);
const STEEL = hex(0xb9c6cd);
const LEAF = hex(0x4f9a7c);
const GLOW = hex(0xbfe6f7);

/** A board that lies flat, its top at `at`. */
export const flat = ([x, y, z]: Vec, [w, d, thick]: Vec, radius: number, paint: Vec, axes: Axes = ROOM, gloss = 0.1) =>
  slab([x, y - thick / 2, z], [w, d, thick], radius, paint, turned(axes, [Math.PI / 2, 0, 0]), gloss);

export const wall = (): Piece => slab([0, 98, -64], [306, 200, 6], 16, WALL, ROOM, 0);

/** A window with a view of the sky. */
export const windowPane = (x: number, y: number, w: number, h: number): Piece[] => [
  slab([x, y, -60], [w, h, 5], 5, PAPER),
  ...[-1, 1].map((side) => slab([x + side * (w / 4 - 1), y, -58], [w / 2 - 7, h - 9, 5], 3, hex(0xa9d8f0), ROOM, 0.3)),
  slab([x, y - h / 2 - 1, -56], [w + 8, 5, 9], 2.4, PAPER),
];

export const desk = (x: number, z: number, w: number, d: number, top: number): Piece[] => [
  flat([x, top, z], [w, d, 4.5], 4, WOOD),
  ...[-1, 1].flatMap((side) => [-1, 1].map((deep) => bar([x + side * (w / 2 - 7), 0.5, z + deep * (d / 2 - 6)], [x + side * (w / 2 - 7), top - 4, z + deep * (d / 2 - 6)], 1.7, 2.1, STEEL, 0.3))),
  shadow(x, z, w * 0.62, d * 0.75, 0.32),
];

export const plant = (x: number, y: number, z: number, size: number, k: number): Piece[] => {
  const sway = 0.6 * Math.sin(k * TURN * 2);
  const leaves = [[-9, 22, 2], [9, 23, 1], [-4, 31, -2], [5, 30, 3], [0, 25, 6]];
  return grown([
    bar([x, y + 2, z], [x, y + 11, z], 5.4, 7, PAPER, 0.15),
    ...leaves.map(([dx, dy, dz]) => bar([x + dx * 0.25, y + 12, z], [x + dx + sway, y + dy, z + dz], 1.4, 4, LEAF, 0.15)),
  ], size, [x, y, z]);
};

export const mug = (x: number, y: number, z: number, paint: Vec): Piece[] => [
  bar([x, y + 1.6, z], [x, y + 6.4, z], 2.9, 3, paint, 0.25),
  bar([x + 3, y + 5.6, z], [x + 5, y + 4, z], 0.8, 0.8, paint),
  bar([x + 5, y + 4, z], [x + 3, y + 2.2, z], 0.8, 0.8, paint),
];

export type Work = {
  /** 0 to 1: speaks, types on the laptop, raises a hand. */
  talk?: number;
  /** Speaks with the mouth only: the hands and the head stay still. */
  speak?: number;
  type?: number;
  ask?: number;
  /** Head turn, from where the body looks. */
  turn?: number;
  headset?: boolean;
  /** The laptop's own direction, if it is not the person's. */
  laptop?: number;
  /** Makes everyone move at their own time. */
  shift?: number;
};

/** How far a speaking mouth is open: quick syllables, some bigger than others. */
export const syllable = (k: number, shift = 0) => Math.abs(Math.sin(k * TURN * 19 + shift)) * (0.62 + 0.38 * Math.sin(k * TURN * 11 + shift * 2));

/** Someone on an office chair with a laptop on the desk in front of them. */
export function worker([x, z]: [number, number], yaw: number, size: number, look: Look, k: number, work: Work): Piece[] {
  const { talk = 0, speak = 0, type = 0, ask = 0, turn = 0, headset, laptop = yaw, shift = 0 } = work;
  const root = turned(ROOM, [0, yaw, 0]);
  const at = (v: Vec): Vec => add([x, 0, z], out(root, v));
  const wave = Math.sin(k * TURN * 7 + shift);
  const beat = Math.abs(Math.sin(k * TURN * 15 + shift));
  const breath = Math.sin(k * TURN * 3 + shift);
  const blink = Math.max(0, 1 - Math.abs(((k * 4 + shift * 0.37) % 1) - 0.5) / 0.015);
  // The hands lie on the keyboard; the fingers go up and down by turns.
  const key = (side: number): Vec => [-5.2, -7.4 + 1.3 * type * Math.max(0, Math.sin(k * TURN * 34 + side * 1.5 + shift)), 17.5];
  const screen = turned(ROOM, [0, laptop, 0]);
  const base = at([0, DESK, 28]);
  const on = (v: Vec) => add(base, out(screen, v));
  const lid = turned(screen, [0.26, 0, 0]);
  const middle = on([0, 9.6, 11.6]);
  return grown([
    // Office chair on five wheels.
    flat(at([0, 19.5, -3]), [27, 26, 6], 6, SEAT, root),
    slab(at([0, 42, -17.5]), [26, 34, 5.5], 8, SEAT, turned(root, [-0.12, 0, 0])),
    bar(at([0, 16, -13]), at([0, 32, -18.5]), 1.8, 1.8, NAVY),
    bar(at([0, 5, -3]), at([0, 15, -3]), 2, 2.4, STEEL, 0.4),
    ...[0, 1, 2, 3, 4].flatMap((i) => {
      const end = at([Math.sin(i * TURN * 0.2) * 13, 3.6, -3 + Math.cos(i * TURN * 0.2) * 13]);
      return [bar(at([0, 5.4, -3]), end, 1.7, 1.2, NAVY), ball(add(end, [0, -1.7, 0]), ROOM, [1.9, 1.9, 1.9], NAVY)];
    }),
    shadow(x, z, 30, 20, 0.4),
    ...bodyOf({
      ...REST,
      x: 0,
      yaw,
      hips: [0, -14, -4],
      chest: [0.05 + 0.008 * breath, 0, 0],
      head: [0.15 * (1 - talk) * (1 - speak) - 0.05 * talk * beat, turn, 0.05 * wave * talk],
      hands: [
        mixVec(key(-1), [4, -6 + 4 * wave, 19], talk * 0.9),
        mixVec(mixVec(key(1), [6, -3 - 5 * wave, 18], talk), [11, 28, -5], ask),
      ],
      feet: [[1, 0, 14], [1.5, 0, 10]],
      mood: mix(0.35 + 0.2 * ask, 0.45 + 0.35 * beat, talk),
      lids: Math.max(blink, 0.25 * (1 - talk) * type),
      speak: speak * syllable(k, shift),
    }, { ...look, headset }).map((piece) => ({ ...piece, at: add(piece.at, [x, 0, z]) })),
    // Laptop: keyboard, lid, lit screen towards the person, and a mark on the back.
    flat(on([0, 1.8, 0]), [30, 20, 1.8], 2, STEEL, screen, 0.3),
    flat(on([0, 2.2, 2.5]), [25, 9, 0.8], 1.2, hex(0x5b7280), screen),
    slab(middle, [30, 20, 1.7], 2, STEEL, lid, 0.3),
    slab(add(middle, out(lid, [0, 0, -0.8])), [27.6, 17.6, 1], 1.2, GLOW, lid, 0),
    ball(add(middle, out(lid, [0, 0.5, 0.9])), lid, [2.3, 2.3, 0.5], PETROL),
  ], size, [x, 0, z]);
}

/** Someone on the other side of a video call: a picture in a frame, lit while they speak. */
export function caller([x, y, z]: Vec, [w, h]: [number, number], look: Look, room: Vec, k: number, work: { talk: number; speak?: number; ask?: number; shift?: number; headset?: boolean; zoom: number }): Piece[] {
  const { talk, speak = 0, ask = 0, shift = 0, headset, zoom } = work;
  const wave = Math.sin(k * TURN * 7 + shift);
  const beat = Math.abs(Math.sin(k * TURN * 15 + shift));
  const low = y - h / 2;
  const floor = low - 40 * zoom;
  const rest: Vec = [-7, -15, 13];
  return [
    ...(talk > 0.02 ? [slab([x, y, z - 2], [w + 6 * talk, h + 6 * talk, 6], 9, hex(0x4fc3f7), ROOM, 0.2)] : []),
    slab([x, y, z], [w, h, 6], 7, room, ROOM, 0.03),
    ...grown(bodyOf({
      ...REST,
      x: 0,
      yaw: 0.1 * Math.sin(shift * 2),
      head: [0.03 * wave - 0.05 * talk * beat, 0.1 * Math.sin(k * TURN * 2 + shift), 0.05 * wave * talk],
      hands: [mixVec(rest, [8, -8 + 4 * wave, 19], talk), mixVec(mixVec(rest, [8, -9 - 4 * wave, 18], talk), [10, 24, 5], ask)],
      mood: mix(0.4 + 0.3 * ask, 0.42 + 0.4 * beat, talk),
      speak: speak * syllable(k, shift),
    }, { ...look, headset, bust: true }).map((piece) => ({ ...piece, at: add(piece.at, [x, floor, z + 15]) })), zoom, [x, floor, z + 15]),
  ];
}

/** The round buttons under a call: microphone, hang up, camera. */
export const callButtons = (x: number, y: number, z: number, size: number): Piece[] =>
  [-1, 0, 1].map((i) => slab([x + i * 20 * size, y, z], [(i ? 11 : 18) * size, 8 * size, 4], 4 * size, i ? hex(0x4a6b7b) : hex(0xe0483e)));

