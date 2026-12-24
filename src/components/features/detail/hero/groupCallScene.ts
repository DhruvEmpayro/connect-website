import { add, ball, bar, colour, CORAL, during, hex, line, NAVY, pad, PALE, PAPER, PEOPLE, PETROL, ramp, ROOM, SKY, slab, type Piece, type Vec } from "./sceneKit";
import { callButtons, caller, DESK, desk, mug, plant, wall, worker } from "./office";

const SIZE = 1.08;
const TOP = DESK * SIZE;

/** The TV on the wall: its middle, and how far its face is from ours. */
const TV_Y = 135;
const FACE = -50;
const GLASS = hex(0x0d2630);
const LIVE = hex(0xe0483e);
const TILE: [number, number] = [60, 42];

/** Five people in the call: three above, two below, as a video call lays them out. */
const CALLERS = [
  { x: -63.5, y: 24.5, look: PEOPLE.dev, room: SKY },
  { x: 0, y: 24.5, look: { ...PEOPLE.zoya, top: PETROL, trim: NAVY, hair: hex(0x4a3226) }, room: PALE },
  { x: 63.5, y: 24.5, look: { ...PEOPLE.kabir, top: CORAL, trim: hex(0xc4634a) }, room: colour(SKY, PAPER, 0.3) },
  { x: -31.75, y: -25, look: PEOPLE.meera, room: hex(0xf3dccb) },
  { x: 31.75, y: -25, look: PEOPLE.zoya, room: hex(0xb9dccf) },
];

/** We look from above, so what stands nearer is seen lower. This lifts it back to where it belongs on the TV. */
const near = (y: number, forward: number) => y + forward * 0.245;

/** One person's picture, with their name and microphone along the bottom. */
function tile({ x, y, look, room }: (typeof CALLERS)[number], k: number, i: number, talk: number, ask: number): Piece[] {
  const [w, h] = TILE;
  const at: Vec = [x, TV_Y + y, FACE];
  const strip: Vec = [x, near(at[1] - h / 2 + 3.6, 34), FACE + 34];
  const mic: Vec = add(strip, [-w / 2 + 6.5, 0, 3]);
  return [
    ...caller(at, TILE, look, room, k, { talk, ask, speak: talk, shift: i * 1.3, zoom: 0.6 }),
    // The TV's own dark below the picture, so that nobody hangs out of it.
    slab([x, near(at[1] - h / 2 - 3.6, 32), FACE + 32], [w, 6.4, 4], 1, GLASS, ROOM, 0),
    slab(strip, [w, 8.6, 5], 3.4, NAVY, ROOM, 0.05),
    // The microphone is lit while they speak.
    bar(add(mic, [0, -1, 0]), add(mic, [0, 1.4, 0]), 1.3, 1.3, colour(hex(0x86a3b0), hex(0x4fc3f7), talk), 0.1),
    line(x - w / 2 + 11, strip[1], strip[2] + 2.6, [22, 26, 20, 24, 18][i], PAPER, 1.1),
    // The raised hand's badge.
    ...(ask > 0.05 ? [ball([x + w / 2 - 6, near(at[1] + h / 2 - 6, 34), FACE + 34], ROOM, [4.4 * ask, 4.4 * ask, 2], hex(0xf5b50f))] : []),
  ];
}

/** A meeting room: two people at the table with their laptops, five more in the video call on the wall TV. They speak by turns. */
export const groupCallScene = {
  long: 12,
  still: 0.36,
  at(k: number): Piece[] {
    // Who speaks, in this order: a caller, the left end of the table, another caller, a third caller.
    const speaks = (turn: number) => {
      const v = (k * 4 - turn + 4) % 4;
      return ramp(v, 0.04, 0.14) - ramp(v, 0.9, 1);
    };
    const [first, left, second, third] = [0, 1, 2, 3].map(speaks);
    const screen = first + second + third;
    const talks = [first, 0, third, 0, second];
    const asks = [0, during(k, 0.3, 0.33, 0.44, 0.47), 0, during(k, 0.8, 0.83, 0.93, 0.96), 0];
    const head = TV_Y + 54;
    const foot = near(TV_Y - 55.5, 38);
    return [
      pad(316, 132),
      wall(),
      // The TV.
      slab([0, TV_Y, -58], [204, 126, 8], 9, NAVY, ROOM, 0.25),
      slab([0, TV_Y, -55], [198, 120, 5], 6, GLASS, ROOM, 0.05),
      // Above the pictures: the red "live" dot, the meeting's name, and who is there.
      ball([-88, head, FACE - 2], ROOM, [2.4 + 0.5 * Math.sin(k * 75), 2.4 + 0.5 * Math.sin(k * 75), 1.4], LIVE),
      line(-82, head, FACE - 2, 46, PAPER, 1.3),
      line(-31, head, FACE - 2, 20, hex(0x5f7f8d), 1.1),
      ...CALLERS.map(({ look }, i) => ball([92 - i * 6, head, FACE - 2 - i * 0.3], ROOM, [3.6, 3.6, 1.4], look.top)),
      ...CALLERS.flatMap((person, i) => tile(person, k, i, talks[i], asks[i])),
      // The call's buttons.
      ...callButtons(0, foot, FACE + 38, 0.95),
      ...[-1, 1].map((side) => slab([side * 36, foot, FACE + 38], [10.5, 7.6, 4], 3.8, side < 0 ? hex(0x2f9e6e) : hex(0x4a6b7b))),
      ...plant(-126, 0, -44, 1.5, k),
      ...plant(126, 0, -44, 1.5, k),
      ...desk(0, 20, 190, 48, TOP),
      // While someone on the TV speaks, both look up at it.
      ...worker([-112, 20], 1.2, SIZE, PEOPLE.aarav, k, { talk: left, speak: left, type: 1 - left - 0.8 * screen, turn: 0.4 * screen, laptop: 1.65, shift: 0.4 }),
      ...worker([112, 20], -1.2, SIZE, PEOPLE.kabir, k, { type: 1 - left - 0.8 * screen, ask: during(k, 0.55, 0.58, 0.68, 0.71), turn: -0.4 * screen, laptop: -1.65, shift: 3.3 }),
      // The conference microphone, two mugs and a notebook.
      bar([0, TOP + 0.6, 26], [0, TOP + 2.4, 26], 7, 5, NAVY, 0.3),
      ball([0, TOP + 5.6, 26], ROOM, [1.8, 1.2, 1.8], colour(SKY, hex(0x4fc3f7), 0.5), 0.5),
      ...mug(-34, TOP, 32, CORAL),
      ...mug(36, TOP, 32, PETROL),
    ];
  },
};
