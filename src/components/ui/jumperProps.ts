import { add, ball, bar, bodyOf, cross, hex, minus, out, ROOM, times, turned, unit, type Axes, type Look, type Piece, type Pose, type Vec } from "@/components/ui/jumperBody";

/** The things the small 3D person plays with. Lengths are figure units: the person is about 100 tall. */

export const PAINT = {
  white: hex(0xffffff),
  paper: hex(0xf1f7fa),
  sky: hex(0x8fcbe8),
  blue: hex(0x2b86aa),
  deep: hex(0x135673),
  dark: hex(0x1b2a33),
  green: hex(0x2fa86f),
  red: hex(0xe0533d),
  orange: hex(0xee8a3c),
  yellow: hex(0xf5b93a),
  amber: hex(0xdb942a),
  grey: hex(0x9fb4be),
};

/** A box with round edges, standing on `base` (the middle of its underside). */
export function box(base: Vec, [w, h, d]: Vec, colour: Vec, axes: Axes = ROOM, round = 1.5, gloss = 0.12): Piece {
  const r = Math.min(round, w / 2, h / 2, d / 2);
  return { at: add(base, times(axes[1], r)), axes, scale: [1, 1, 1], shape: [r, r, h - 2 * r], colour, gloss, spread: [w / 2 - r, d / 2 - r] };
}

export const moved = (pieces: Piece[], by: Vec): Piece[] => pieces.map((piece) => ({ ...piece, at: add(piece.at, by) }));

/** Makes a thing smaller towards `pivot`; at 0 it is gone. */
export const sized = (pieces: Piece[], pivot: Vec, k: number): Piece[] =>
  k < 0.02 ? [] : pieces.map((piece) => ({ ...piece, at: add(pivot, times(minus(piece.at, pivot), k)), scale: times(piece.scale, k) }));

/** A soft shadow on the floor. */
export const shadow = (x: number, wide: number, shade = 0.45): Piece => ({ ...ball([x, 0.2, 0], ROOM, [wide, 0.1, wide], hex(0x06222f)), shade });

/** Another person on the stage. `pose.x` is in figure units here. */
export const person = (pose: Pose, look: Look, depth = 0): Piece[] => moved(bodyOf(pose, look), [pose.x, pose.lift, depth]);

/** A tick around `middle`, drawn as far as `k`. */
export function tick(middle: Vec, size: number, k: number, colour: Vec, axes: Axes = ROOM): Piece[] {
  const place = (x: number, y: number) => add(middle, out(axes, [x * size, y * size, 0]));
  const [a, b, c] = [place(-0.5, 0), place(-0.12, -0.38), place(0.55, 0.42)];
  const part = (from: Vec, to: Vec, share: number) => (share > 0.02 ? [bar(from, add(from, times(minus(to, from), Math.min(1, share))), size * 0.13, size * 0.13, colour)] : []);
  return [...part(a, b, k / 0.35), ...part(b, c, (k - 0.35) / 0.65)];
}

/** A chat message: lines of text, and two ticks when it is ours. */
export function bubble(base: Vec, colour: Vec, ink: Vec, lines: number[], ours: boolean): Piece[] {
  const [w, h] = [50, 13 + lines.length * 7.5];
  const at = (x: number, y: number, z = 4): Vec => add(base, [x, y, z]);
  const text = lines.map((long, i) => bar(at(-w / 2 + 7, h - 8 - i * 7.5), at(-w / 2 + 7 + long, h - 8 - i * 7.5), 1.5, 1.5, ink));
  const tail = bar(at(ours ? 18 : -18, 6, 0), at(ours ? 28 : -28, -1, 0), 5, 0.6, colour);
  return [box(base, [w, h, 7], colour, ROOM, 3.4), tail, ...text, ...(ours ? [...tick(at(13, 6), 6, 1, ink), ...tick(at(18, 6), 6, 1, ink)] : [])];
}

/** A folded paper plane with its middle at `at`, flying along `way`. */
export function plane(at: Vec, way: Vec, roll = 0): Piece[] {
  const nose = unit(way);
  const side = unit(cross(nose, [0, Math.cos(roll), Math.sin(roll)]));
  const up = cross(side, nose);
  const tail = add(at, times(nose, -11));
  const sheet = (right: Vec, colour: Vec, wide: number): Piece => ({ at: tail, axes: [right, nose, cross(right, nose)], scale: [wide, 1, 0.09], shape: [5, 0.6, 25], colour, gloss: 0.1 });
  const wing = (way: number) => {
    const flat = unit(add(times(side, way), times(up, 0.45)));
    const piece = sheet(flat, way > 0 ? PAINT.white : PAINT.paper, 1.25);
    return { ...piece, at: add(tail, times(flat, 5)) };
  };
  return [wing(1), wing(-1), { ...sheet(up, PAINT.sky, 0.8), at: add(tail, times(up, -3)) }];
}

/** A mobile phone. While it rings the picture shows two buttons; in a call, the other person. */
export function phone(base: Vec, axes: Axes, talking: boolean): Piece[] {
  const at = (x: number, y: number, z: number) => add(base, out(axes, [x, y, z]));
  return [
    box(base, [21, 38, 4], PAINT.dark, axes, 1.9, 0.4),
    box(at(0, 2.5, 1.2), [17.5, 33, 2.4], talking ? PAINT.sky : PAINT.blue, axes, 1, 0.3),
    ball(at(0, 24, 2.6), axes, [4.2, 4.6, 1.4], hex(0xf0c09a)),
    ball(at(0, 26.6, 2.5), axes, [4.8, 3.2, 1.3], hex(0x5a2f1d)),
    ball(at(0, 15.4, 2.4), axes, [6.6, 3.8, 1.2], talking ? PAINT.orange : PAINT.white),
    ...(talking ? [ball(at(0, 7, 2.6), axes, [2.7, 2.7, 1.2], PAINT.red)] : [ball(at(-4.4, 7, 2.6), axes, [2.7, 2.7, 1.2], PAINT.red), ball(at(4.4, 7, 2.6), axes, [2.7, 2.7, 1.2], PAINT.green)]),
  ];
}

/** Half rings on both sides of something that rings, `k` from 0 to 1 on their way out. */
export function ringing(middle: Vec, k: number): Piece[] {
  const [far, thick] = [17 + 13 * k, 1.5 * Math.sin(Math.PI * k)];
  if (thick < 0.1) return [];
  const spot = (side: number, a: number): Vec => add(middle, [side * Math.cos(a) * far, Math.sin(a) * far, 0]);
  return [-1, 1].flatMap((side) => [-0.6, -0.3, 0, 0.3].map((a) => bar(spot(side, a), spot(side, a + 0.3), thick, thick, PAINT.yellow)));
}

/** A clock on a stand. `turn` is the long hand in full turns; `done` puts a tick on it. */
export function clock(x: number, turn: number, done: number): Piece[] {
  const middle: Vec = [x, 58, -6];
  const at = (a: number, far: number, z: number): Vec => add(middle, [Math.sin(a) * far, Math.cos(a) * far, z]);
  const a = turn * Math.PI * 2;
  const rim = done > 0.5 ? PAINT.green : PAINT.orange;
  return [
    shadow(x, 26),
    box([x, 0, -6], [30, 4, 18], PAINT.deep, ROOM, 2),
    bar([x, 3, -6], [x, 40, -6], 2.4, 2.4, PAINT.deep),
    ball(middle, ROOM, [25, 25, 4], rim),
    ball(add(middle, [0, 0, 2.6]), ROOM, [21, 21, 3], PAINT.white),
    ...[0, 1, 2, 3].map((i) => ball(at((i * Math.PI) / 2, 16.5, 4.6), ROOM, [1.3, 1.3, 1], PAINT.grey)),
    ...(done > 0.02 ? tick(add(middle, [0, 0, 6.6]), 22, done, PAINT.green) : [bar(at(0, 0, 6), at(a, 14, 5.6), 1.4, 1, PAINT.dark), bar(at(0, 0, 6), at(a / 12 - 0.5, 9, 5.6), 1.7, 1.2, PAINT.dark), ball(add(middle, [0, 0, 6.4]), ROOM, [2, 2, 1.4], rim)]),
  ];
}

/** A folder full of papers. `shown` is how much of its height is still above `base`. */
export function folder(base: Vec, axes: Axes, shown = 1): Piece[] {
  const h = 32 * shown;
  if (h < 1) return [];
  const at = (x: number, y: number, z: number) => add(base, out(axes, [x, y, z]));
  return [
    box(at(0, 0, -3.4), [46, h, 3], PAINT.amber, axes, 1.4),
    box(at(-13, 0, -3.4), [17, h + 5 * shown, 3], PAINT.amber, axes, 1.4),
    box(at(1, 0, -0.6), [41, h + 1.5 * shown, 3], PAINT.white, axes, 1),
    box(at(0, 0, 2.6), [46, h * 0.86, 3], PAINT.yellow, axes, 1.4),
    ...(shown > 0.6 ? [bar(at(-15, h * 0.3, 4.4), at(2, h * 0.3, 4.4), 1.2, 1.2, PAINT.white)] : []),
  ];
}

/** A big tick box. */
export function checkbox(x: number, k: number): Piece[] {
  const done = k > 0.35;
  return [
    shadow(x, 34),
    box([x, 0, -5], [48, 48, 8], done ? PAINT.green : PAINT.sky, ROOM, 3.9),
    ...(done ? [] : [box([x, 5, -1.8], [38, 38, 4], PAINT.white, ROOM, 1.9)]),
    ...tick([x, 24, 1.6], 30, k, done ? PAINT.white : PAINT.green),
  ];
}

/** Where the knob of the lever is when it is pulled by `k`: 0 leans away, 1 leans to the person on its left. */
export const knob = (x: number, k: number): Vec => {
  const lean = 0.5 - k * 1.05;
  return [x + Math.sin(lean) * 44, 9 + Math.cos(lean) * 44, 0];
};

/** A lever on a box, with a lamp in the colour it has chosen. */
export function lever(x: number, k: number, lamp: Vec): Piece[] {
  const top = knob(x, k);
  return [
    shadow(x, 28),
    box([x, 0, 0], [36, 12, 20], PAINT.paper, ROOM, 3),
    box([x, 11, 0], [20, 2, 6], PAINT.dark, ROOM, 1),
    ball([x + 11, 6, 10], ROOM, [2.8, 2.8, 1.4], lamp, 0.5),
    ball([x - 11, 6, 10], ROOM, [2.8, 2.8, 1.4], lamp, 0.5),
    bar([x, 9, 0], top, 2, 1.8, PAINT.grey, 0.4),
    ball(top, turned(ROOM, [0, 0, 0]), [5.4, 5.4, 5.4], PAINT.red, 0.5),
  ];
}

/** A torch in the hand at `palm`, shining along `way`, with a soft light in front of it. */
export function torch(palm: Vec, way: Vec): Piece[] {
  const along = unit(way);
  const on = (far: number) => add(palm, times(along, far));
  const glow = (far: number, long: number, wide: number, shade: number): Piece => ({ ...ball(on(far), [along, [0, 0, 1], cross(along, [0, 0, 1])], [long, 0.1, wide], hex(0xffd35c)), shade });
  return [bar(on(-5), on(7), 2.3, 2.3, PAINT.dark, 0.3), bar(on(7), on(11), 2.6, 4, PAINT.orange, 0.3), ball(on(12.5), ROOM, [3.2, 3.2, 3.2], hex(0xfff0b8)), glow(34, 30, 17, 0.75), glow(22, 16, 9, 0.8)];
}

/** Where the key goes in, seen from the middle of the lock's underside. */
const LOCK_AXES = turned(ROOM, [0, -0.7, 0]);
export const KEY_WAY: Vec = times(LOCK_AXES[2], -1);
export const keyhole = (x: number): Vec => add([x, 0, 0], out(LOCK_AXES, [0, 21, 9]));

/** A big padlock. `shut` pushes the bow in, and turns the lock green. */
export function padlock(x: number, shut: number): Piece[] {
  const colour = shut > 0.9 ? PAINT.green : PAINT.yellow;
  const at = (a: number, b: number, c: number): Vec => add([x, 0, 0], out(LOCK_AXES, [a, b, c]));
  const up = 11 * (1 - shut);
  const bow = (a: number) => at(Math.cos(a) * 13, 45 + up + Math.sin(a) * 13, 0);
  const arc = [...Array(8).keys()].map((i) => bar(bow((i / 8) * Math.PI), bow(((i + 1) / 8) * Math.PI), 3.2, 3.2, PAINT.grey, 0.5));
  return [
    shadow(x, 34),
    box([x, 0, 0], [46, 40, 18], colour, LOCK_AXES, 4.5, 0.3),
    ...arc,
    // The long side of the bow stays in the lock; the other one comes out.
    bar(at(13, 36, 0), at(13, 45 + up, 0), 3.2, 3.2, PAINT.grey, 0.5),
    bar(at(-13, 36 + up, 0), at(-13, 45 + up, 0), 3.2, 3.2, PAINT.grey, 0.5),
    ball(at(0, 23, 8.8), LOCK_AXES, [4.2, 4.2, 1], PAINT.dark),
    bar(at(0, 21, 8.8), at(0, 14, 8.8), 1.6, 2.4, PAINT.dark),
  ];
}

/** A key held at its ring. `roll` turns it in the lock. */
export function key(palm: Vec, way: Vec, roll = 0): Piece[] {
  const along = unit(way);
  const side = unit(cross(along, [0, 1, 0]));
  const down = add(times([0, -1, 0], Math.cos(roll)), times(side, Math.sin(roll)));
  const on = (far: number, low = 0) => add(add(palm, times(along, far)), times(down, low));
  return [ball(on(0), [along, down, cross(along, down)], [6, 6, 1.8], PAINT.amber, 0.5), bar(on(4), on(20), 1.7, 1.7, PAINT.amber, 0.5), bar(on(15), on(15, 5), 1.4, 1.4, PAINT.amber, 0.5), bar(on(19), on(19, 6), 1.4, 1.4, PAINT.amber, 0.5)];
}

const STROKES: Record<string, [number, number, number, number][]> = {
  F: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.52, 0.8, 0.52]],
  R: [[0, 0, 0, 1], [0, 1, 0.8, 1], [0.8, 1, 0.95, 0.75], [0.95, 0.75, 0.8, 0.5], [0.8, 0.5, 0, 0.5], [0.4, 0.5, 1, 0]],
  E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.52, 0.8, 0.52], [0, 0, 1, 0]],
};

/** A board on a stick that says FREE, held at `palm`. */
export function freeSign(palm: Vec, lean: number): Piece[] {
  const axes = turned(ROOM, [0, 0, lean]);
  const at = (x: number, y: number, z = 0) => add(palm, out(axes, [x, y > 0 ? y + 7 : y, z]));
  const letters = [..."FREE"].flatMap((letter, i) =>
    STROKES[letter].map(([x1, y1, x2, y2]) => bar(at(-23 + i * 12.6 + x1 * 8, 19.5 + y1 * 13, 3.4), at(-23 + i * 12.6 + x2 * 8, 19.5 + y2 * 13, 3.4), 1.35, 1.35, PAINT.white)));
  return [bar(at(0, -12), at(0, 16), 1.7, 1.7, PAINT.amber), box(at(0, 12, 0), [62, 28, 3], PAINT.white, axes, 1.4), box(at(0, 14, 1), [58, 24, 3], PAINT.green, axes, 1.4), ...letters];
}

/** An idea: a light bulb with rays, `k` is how brightly it shines. */
export function bulb([x, y, z]: Vec, k: number): Piece[] {
  const ray = (a: number) => bar([x + Math.sin(a) * 12, y + Math.cos(a) * 12, z], [x + Math.sin(a) * (12 + 5 * k), y + Math.cos(a) * (12 + 5 * k), z], 1.1, 1.1, PAINT.orange);
  return [ball([x, y, z], ROOM, [8, 8, 8], PAINT.yellow, 0.6), bar([x, y - 6, z], [x, y - 9, z], 5, 4, PAINT.yellow, 0.5), bar([x, y - 11, z], [x, y - 13, z], 3.8, 3.2, PAINT.grey, 0.5), ...(k > 0.05 ? [-1.9, -1.15, -0.4, 0.4, 1.15, 1.9].map(ray) : [])];
}

/** A small rocket, open at the top, for someone to sit in. */
export function rocket(time: number): Piece[] {
  const flame = 1 + 0.25 * Math.sin(time * 60) + 0.15 * Math.sin(time * 37);
  return [
    bar([0, -6, 0], [0, -6 - 24 * flame, 0], 10, 1.5, PAINT.orange, 0),
    bar([0, -5, 6], [0, -5 - 14 * flame, 6], 6.5, 1, PAINT.yellow, 0),
    bar([0, 0, 0], [0, 6, 0], 12, 15, PAINT.dark, 0.3),
    bar([0, 10, 0], [0, 36, 0], 18, 20, PAINT.white, 0.4),
    bar([0, 36, 0], [0, 40, 0], 20.6, 20.6, PAINT.red, 0.4),
    ball([0, 22, 17.5], ROOM, [7.5, 7.5, 3], PAINT.deep, 0.4),
    ball([0, 22, 19], ROOM, [5.4, 5.4, 2.4], PAINT.sky, 0.7),
    ...[-1, 1].map((side) => bar([side * 17, 16, 0], [side * 27, -5, 0], 5, 3, PAINT.red, 0.3)),
  ];
}
