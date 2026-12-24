import { bodyOf, type Look } from "@/components/ui/jumperBody";
import { mixVec, REST, TURN } from "@/components/ui/jumperStory";
import type { Scene } from "./heroScenes";
import { DESK, desk, flat, mug, plant, wall, windowPane } from "./office";
import {
  add, ball, bar, clamp, colour, CORAL, during, grown, hex, LINE, mix, NAVY, out, pad, PALE, PAPER, PEOPLE, PETROL, pop, ramp, ROOM, shadow, SKY, slab, tick, turned,
  type Axes, type Piece, type Vec,
} from "./sceneKit";

const SIZE = 1.26;
const TOP = DESK * SIZE;
const SEAT = hex(0x4f7f96);
const STEEL = hex(0xb9c6cd);
const GREEN = hex(0x3aa57f);

/** Every place below is for the right side; `side` -1 mirrors it to the left. */
const PERSON = 113;
const MONITOR: Vec = [45, TOP + 34, -2];
/** The monitor is drawn at this size, from the desk up. */
const BIG = 1.2;

/** The two files of the story: who sends it, its colour, its row in the chat, and when it leaves and arrives. */
const FILES = [
  { from: -1, paint: CORAL, y: 7.5, leaves: 0.16, lands: 0.33 },
  { from: 1, paint: SKY, y: -9, leaves: 0.57, lands: 0.74 },
];
/** The chat is empty again at the end. */
const wipe = (k: number) => 1 - ramp(k, 0.94, 0.975);

/** Someone on an office chair, one hand on the keyboard and the other on the mouse. */
function atWork(side: number, look: Look, k: number, work: { type: number; click: number; follow: number; happy: number }): Piece[] {
  const { type, click, follow, happy } = work;
  const place: Vec = [side * PERSON, 0, 14];
  const yaw = -side * 1.3;
  const root = turned(ROOM, [0, yaw, 0]);
  const at = (v: Vec): Vec => add(place, out(root, v));
  const breath = Math.sin(k * TURN * 4 + side);
  const blink = Math.max(0, 1 - Math.abs(((k * 5 + (side > 0 ? 0.4 : 0)) % 1) - 0.5) / 0.016);
  const wave = Math.sin(k * TURN * 22);
  const keys: Vec = [-4.5, -7.6 + 1.3 * type * Math.max(0, Math.sin(k * TURN * 44 + side)), 20];
  const mouse: Vec = mixVec([3 + 1.2 * Math.sin(k * TURN * 6) * (1 - click), -7.4 - 0.9 * click, 20], [5, 11 + 2 * wave, 27], happy);
  return grown([
    // Office chair on five wheels.
    flat(at([0, 19.5, -3]), [27, 26, 6], 6, SEAT, root),
    slab(at([0, 43, -17.5]), [27, 36, 5.5], 9, SEAT, turned(root, [-0.12, 0, 0])),
    bar(at([0, 16, -13]), at([0, 32, -18.5]), 1.8, 1.8, NAVY),
    bar(at([0, 5, -3]), at([0, 15, -3]), 2, 2.4, STEEL, 0.4),
    ...[0, 1, 2, 3, 4].flatMap((i) => {
      const end = at([Math.sin(i * TURN * 0.2) * 13, 3.6, -3 + Math.cos(i * TURN * 0.2) * 13]);
      return [bar(at([0, 5.4, -3]), end, 1.7, 1.2, NAVY), ball(add(end, [0, -1.7, 0]), ROOM, [1.9, 1.9, 1.9], NAVY)];
    }),
    shadow(place[0], place[2], 30, 20, 0.4),
    ...bodyOf({
      ...REST,
      x: 0,
      yaw,
      hips: [0, -14, -4],
      chest: [0.04 + 0.008 * breath, 0, 0],
      // The eyes go up with the file that flies over.
      head: [0.08 - 0.3 * follow, side * (0.16 + 0.22 * happy), 0.05 * wave * happy],
      // The mouse is on our side of the keyboard.
      hands: side < 0 ? [mouse, keys] : [keys, mouse],
      feet: [[1, 0, 14], [1.5, 0, 9]],
      mood: mix(0.35 + 0.25 * follow, 0.84, happy),
      lids: Math.max(blink, 0.2 * type),
    }, look).map((piece) => ({ ...piece, at: add(piece.at, place) })),
  ], SIZE, place);
}

/** A document that can be anywhere: a coloured badge, a folded corner and its text. */
function sheet(at: Vec, axes: Axes, size: number, paint: Vec): Piece[] {
  const on = (v: Vec) => add(at, out(axes, v));
  const row = (y: number, long: number) => bar(on([-10, y, 3.2]), on([-10 + long, y, 3.2]), 1.5, 1.5, LINE, 0.04);
  return grown([
    slab(at, [32, 41, 6], 5.5, PAPER, axes),
    slab(on([-5, 10.5, 2.8]), [13, 11, 4], 3.4, paint, axes),
    bar(on([7, 13, 3.2]), on([10, 13, 3.2]), 1.5, 1.5, LINE, 0.04),
    row(-1, 20),
    row(-7.5, 20),
    row(-14, 12),
  ], size, at);
}

/** The PC: screen, keyboard, mouse and, on the floor, its case. The screen shows the chat with the shared files. */
function computer(side: number, k: number): Piece[] {
  const middle: Vec = [side * MONITOR[0], MONITOR[1], MONITOR[2]];
  // Turned to the person, but far enough to us to be read.
  const axes = turned(ROOM, [0, side * 0.72, 0]);
  const on = (v: Vec) => add(middle, out(axes, v));
  // The light comes from the left, so the right screen gets brighter paint to look just as white.
  const lit = (paint: Vec): Vec => (side < 0 ? paint : [paint[0] * 1.3, paint[1] * 1.27, paint[2] * 1.22]);
  const row = (x: number, y: number, long: number, paint: Vec, thick = 1.1, z = 4) => bar(on([x, y, z]), on([x + long, y, z]), thick, thick, paint, 0.04);
  const chat = FILES.flatMap(({ from, paint, y, leaves, lands }) => {
    const mine = from === side;
    // The sender picks the file first; on the other side it is there when it has landed.
    const size = pop(k, mine ? leaves - 0.07 : lands - 0.005, 0.04) * wipe(k);
    const x = mine ? 9 : 1;
    const loaded = mine ? ramp(k, leaves, lands) : ramp(k, lands + 0.015, lands + 0.075);
    const done = pop(k, mine ? lands + 0.01 : lands + 0.08, 0.035);
    const badge = on([x + 14.5, y, 5]);
    return grown([
      slab(on([x, y, 2]), [39, 13.4, 3], 4, lit(mine ? hex(0xb9dcec) : PAPER), axes, 0.05),
      slab(on([x - 14, y, 3.6]), [7, 9, 2], 1.8, lit(paint === SKY ? PETROL : paint), axes),
      row(x - 8, y + 2.4, 15, NAVY),
      row(x - 8, y - 2.6, 15, LINE),
      ...(loaded > 0.02 ? [row(x - 8, y - 2.6, 15 * loaded, lit(GREEN), 1.25, 4.2)] : []),
      ...grown([ball(badge, axes, [3.7, 3.7, 1.2], lit(GREEN)), ...tick(add(badge, out(axes, [0, 0, 1.4])), 4.2, PAPER, axes)], done, badge),
    ], size, on([x, y, 2]));
  });
  const root = turned(ROOM, [0, -side * 1.3, 0]);
  const near = (v: Vec): Vec => add([side * PERSON, 0, 14], out(root, [v[0] * SIZE, 0, v[2] * SIZE]));
  const keyboard = add(near([side * -4, 0, 26]), [0, TOP + 2, 0]);
  const pointer = add(near([side * 14.5, 0, 27]), [0, TOP + 1.6, 0]);
  return [
    ...grown([
    // Foot and neck.
    flat([middle[0], TOP + 1.8, middle[2] - 5], [26, 17, 1.8], 5, STEEL, axes, 0.3),
    bar([middle[0], TOP + 1, middle[2] - 6], [middle[0], middle[1], middle[2] - 5], 2.6, 2.6, STEEL, 0.3),
    slab(middle, [72, 49, 4], 5, NAVY, axes, 0.3),
    slab(on([0, 0.4, 1.3]), [67, 43.5, 2], 3.2, lit(hex(0xdde9ef)), axes, 0),
    // Beside the chat: the people.
    slab(on([-28.3, 0.4, 1.9]), [10, 43, 2], 3, PETROL, axes, 0),
    ...[CORAL, SKY, PALE].map((paint, i) => ball(on([-28.3, 14 - i * 9.5, 3.2]), axes, [3, 3, 1], paint)),
    ball(on([-17, 17.4, 3]), axes, [2.4, 2.4, 1], side < 0 ? CORAL : PETROL),
    row(-12, 17.4, 18, NAVY, 1.2, 3),
    ...chat,
    ], BIG, [middle[0], TOP, middle[2]]),
    flat(keyboard, [36, 13, 2], 2.4, PAPER, root, 0.2),
    ...[-1, 0, 1].map((i) => flat(add(keyboard, out(root, [0, 0.6, i * 3.7])), [31, 2.5, 0.8], 1, LINE, root)),
    ball(pointer, root, [3.4, 2, 4.8], PAPER, 0.3),
    // The case under the desk.
    slab([side * 25, 18, -4], [17, 35, 30], 3, NAVY, ROOM, 0.25),
    slab([side * 25, 18, 11.4], [12, 28, 1.6], 2, hex(0x234a5b), ROOM, 0.2),
    ball([side * 25, 27, 12.6], ROOM, [1.8, 1.8, 1], hex(0x4fc3f7), 0.5),
  ];
}

/** A shelf with folders. */
const shelf = (x: number, paints: Vec[]): Piece[] => [
  slab([x, 146, -52], [70, 5, 18], 2.4, PAPER),
  ...paints.flatMap((paint, i) => {
    const left = x - 25 + i * 11;
    return [slab([left, 164, -50], [9.4, 31, 13], 2, paint), slab([left, 169, -43.8], [5, 10, 1.6], 1.2, PAPER, ROOM, 0)];
  }),
];

/** Two colleagues at their PCs: he sends a file from his screen to hers, she opens it and sends one back. */
export const fileScene: Scene = {
  long: 12,
  still: 0.24,
  at(k) {
    const flying = FILES.flatMap(({ from, paint, leaves, lands }) => {
      const go = clamp((k - leaves) / (lands - leaves));
      if (go <= 0 || k > lands + 0.03) return [];
      const eased = ramp(go, 0, 1);
      const path = (v: number): Vec => [from * mix(MONITOR[0], -MONITOR[0], v), TOP + 34 * BIG + 270 * v * (1 - v), 28];
      const trail = [...Array(15).keys()].flatMap((i) => {
        const v = (i + 1) / 16;
        const size = 1.9 * clamp((eased - v) * 14) * (1 - ramp(k, lands - 0.02, lands + 0.025));
        return size > 0.1 ? [ball(add(path(v), [0, 0, -8]), ROOM, [size, size, size], colour(paint, PAPER, 0.25))] : [];
      });
      const size = go >= 1 ? 0 : 1.2 * Math.min(ramp(go, -0.12, 0.22), 1 - 0.75 * ramp(go, 0.8, 1));
      return [...trail, ...sheet(path(eased), turned(ROOM, [0, -from * 0.45 * Math.cos(eased * Math.PI), from * 0.22 * Math.cos(eased * Math.PI)]), size, paint === SKY ? PETROL : paint)];
    });
    const person = (side: number) => {
      const [sent, got] = [FILES.find((file) => file.from === side)!, FILES.find((file) => file.from !== side)!];
      const click = Math.max(0, 1 - Math.abs(k - sent.leaves + 0.075) / 0.012) + Math.max(0, 1 - Math.abs(k - sent.leaves) / 0.012);
      const follow = Math.max(during(k, sent.leaves, sent.leaves + 0.05, sent.lands - 0.06, sent.lands), during(k, got.leaves + 0.03, got.leaves + 0.08, got.lands - 0.04, got.lands));
      const happy = during(k, got.lands + 0.09, got.lands + 0.12, got.lands + 0.16, got.lands + 0.195);
      const picking = during(k, sent.leaves - 0.1, sent.leaves - 0.08, sent.leaves, sent.leaves + 0.02);
      return atWork(side, side < 0 ? PEOPLE.kabir : PEOPLE.meera, k, { type: 1 - Math.max(follow, happy, picking), click, follow, happy });
    };
    return [
      pad(316, 132),
      wall(),
      ...windowPane(0, 158, 92, 66),
      ...shelf(-104, [PETROL, SKY, CORAL, PETROL, SKY]),
      ...shelf(104, [CORAL, PETROL, PETROL, SKY]),
      ...plant(127, 148.5, -51, 0.75, k),
      ...[-1, 1].flatMap((side) => [...desk(side * 54, 6, 94, 62, TOP), ...computer(side, k), ...person(side)]),
      ...mug(-22, TOP, 26, CORAL),
      ...mug(24, TOP, 26, PETROL),
      ...flying,
    ];
  },
};
