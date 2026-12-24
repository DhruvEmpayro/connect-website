import { TURN } from "@/components/ui/jumperStory";
import type { Scene } from "./heroScenes";
import { callButtons, caller, DESK, desk, flat, mug, plant, syllable, windowPane, worker } from "./office";
import { add, ball, bar, CORAL, during, hex, LINE, NAVY, out, PAPER, PEOPLE, PETROL, ROOM, shadow, SKY, slab, turned, type Piece, type Vec } from "./sceneKit";

const WALL = hex(0xd9e6ed);
/** Brighter than white: this wall is turned away from the light. */
const SIDE: Vec = [1.06, 1.16, 1.2];
const FLOOR = hex(0xe6d3ba);
const RUG = hex(0xa9cfe2);

const SIZE = 1.22;
const TOP = DESK * SIZE;
/** The room: half its width, and where its back wall stands. */
const HALF = 122;
const BACK = -62;
/** The middle of the screen on the wall. */
const SCREEN: Vec = [38, 116, BACK + 8];

/** Turns pieces around the middle of the floor, then moves them. */
function spun(pieces: Piece[], yaw: number, move: Vec = [0, 0, 0]): Piece[] {
  const axes = turned(ROOM, [0, yaw, 0]);
  return pieces.map((piece) => ({ ...piece, at: add(out(axes, piece.at), move), axes: [out(axes, piece.axes[0]), out(axes, piece.axes[1]), out(axes, piece.axes[2])] }));
}

/** Presses pieces flat against the screen, as in a picture. */
const pressed = (pieces: Piece[], z: number, depth: number): Piece[] => {
  const thin = (v: Vec): Vec => [v[0], v[1], v[2] * depth];
  return pieces.map((piece) => ({ ...piece, at: [piece.at[0], piece.at[1], z + (piece.at[2] - z) * depth], axes: [thin(piece.axes[0]), thin(piece.axes[1]), thin(piece.axes[2])] }));
};

/** A soft shadow on the back wall. */
const onWall = (x: number, y: number, w: number, h: number, dark: number): Piece => ({ ...ball([x, y, BACK + 3.8], turned(ROOM, [Math.PI / 2, 0, 0]), [w, 0.4, h], NAVY), shade: dark });

/** A corner of the office, on a video call: he talks at his desk, she answers from the screen on the wall. While they speak only the mouth moves. */
export const callScene: Scene = {
  long: 10,
  still: 0.2,
  view: { width: 350, height: 280, floor: 72, tilt: 0.31, lens: 1 / 700 },
  at(k) {
    const he = during(k, 0.05, 0.07, 0.45, 0.47);
    const she = during(k, 0.52, 0.54, 0.94, 0.96);
    const voice = he * syllable(k) + she * syllable(k, 1);
    const waves = [...Array(5).keys()].map((i) => {
      const h = 0.8 + 5 * voice * (0.45 + 0.55 * Math.abs(Math.sin(k * TURN * 13 + i * 1.3)));
      const at = SCREEN[0] - 50 + i * 5;
      return bar([at, 74 - h, BACK + 25], [at, 74 + h, BACK + 25], 1.3, 1.3, SKY, 0.1);
    });
    const [sx, sy, sz] = SCREEN;
    const room: Piece[] = [
      // The floor, the two walls and their skirting.
      flat([0, 0, 4], [HALF * 2 + 6, 142, 9], 5, FLOOR, ROOM, 0.05),
      flat([6, 1, 16], [176, 92, 2], 14, RUG, ROOM, 0),
      slab([0, 88, BACK], [HALF * 2 + 6, 178, 7], 4, WALL, ROOM, 0),
      slab([-HALF, 88, 4], [138, 178, 7], 4, SIDE, turned(ROOM, [0, Math.PI / 2, 0]), 0),
      slab([0, 5, BACK + 4.4], [HALF * 2, 9, 3], 1.4, PAPER),
      slab([-HALF + 4.4, 5, 4], [134, 9, 3], 1.4, PAPER, turned(ROOM, [0, Math.PI / 2, 0])),
      // The window is in the side wall.
      ...spun(windowPane(-14, 118, 74, 78), Math.PI / 2, [-HALF + 63, 0, 0]).map((piece) => ({ ...piece, colour: piece.colour.map((v) => v * 1.32) as Vec })),
      // The screen on the wall.
      onWall(sx, sy - 14, 88, 68, 0.5),
      slab([sx, sy - 3, sz], [140, 108, 9], 7, NAVY, ROOM, 0.35),
      ...pressed(caller([sx, sy + 5, sz + 4], [130, 86], PEOPLE.zoya, SKY, k, { talk: 0, speak: she, shift: 1, headset: true, zoom: 1.2 }), sz + 4, 0.4),
      slab([sx, 74, BACK + 21], [130, 15, 5], 5, NAVY, ROOM, 0.1),
      ...waves,
      ...callButtons(sx + 2, 74, BACK + 24, 0.9),
      bar([sx - 5, sy + 53, sz + 4], [sx + 5, sy + 53, sz + 4], 2.6, 2.6, NAVY, 0.3),
      ball([sx, sy + 53, sz + 7], ROOM, [1.5, 1.5, 0.8], hex(0x4fc3f7), 0.6),
      // A low cabinet under it.
      onWall(sx + 28, 24, 62, 34, 0.35),
      shadow(sx + 28, BACK + 26, 62, 17, 0.4, 1),
      slab([sx + 28, 24, BACK + 17], [96, 40, 26], 4, PAPER),
      ...[-1, 1].flatMap((side) => [slab([sx + 28 + side * 23, 24, BACK + 29.5], [42, 32, 4], 3, hex(0xf3f7f9)), bar([sx + 28 + side * 5, 28, BACK + 33], [sx + 28 + side * 5, 21, BACK + 33], 1, 1, NAVY)]),
      ...plant(sx + 66, 44, BACK + 17, 0.8, k),
      ...plant(-HALF + 20, 1, BACK + 21, 1.5, k),
      shadow(-HALF + 20, BACK + 21, 20, 14, 0.4, 1),
      // His desk.
      ...desk(8, 24, 112, 58, TOP),
      ...worker([-66, 24], 1.36, SIZE, PEOPLE.aarav, k, { speak: he, headset: true }),
      shadow(-28, 24, 26, 22, 0.35, TOP + 0.5),
      ...mug(22, TOP, 38, CORAL),
      shadow(22, 38, 7, 5.5, 0.45, TOP + 0.5),
      flat([44, TOP + 2.4, 34], [22, 16, 2.4], 1.6, PETROL, turned(ROOM, [0, 0.25, 0])),
      flat([44, TOP + 3, 34], [19, 13, 1], 1, LINE, turned(ROOM, [0, 0.25, 0])),
      shadow(44, 34, 17, 12, 0.4, TOP + 0.5),
      ...plant(50, TOP, 8, 0.6, k),
      shadow(50, 8, 9, 7, 0.4, TOP + 0.5),
    ];
    // We walk slowly to and fro past the corner, so near and far things move apart.
    return spun(room, -0.4 + 0.11 * Math.sin(k * TURN));
  },
};
