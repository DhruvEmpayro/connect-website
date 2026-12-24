import { TURN } from "@/components/ui/jumperStory";
import { ball, bar, clamp, colour, CORAL, during, grown, hex, line, mix, pad, PAPER, PEOPLE, PETROL, pop, ramp, ROOM, SKY, slab, tick, type Piece, type Vec } from "./sceneKit";
import { DESK, desk, mug, plant, wall, windowPane, worker } from "./office";

const SIZE = 1.3;
const TOP = DESK * SIZE;
/** In front of the desks, so a message always passes before everything else. */
const FRONT = 46;
/** A laptop's screen, right (1) or left (-1), and where a message hangs above it. */
const laptop = (side: number): Vec => [side * 60, TOP + 19, FRONT];
const above = (side: number): Vec => [side * 39, 128, FRONT];

type What = "text" | "chart" | "heart";
/** What they send each other, by turns. He begins. */
const CHAT: What[] = ["text", "text", "chart", "text", "heart"];
/** One turn, in parts of the whole: typing, then the flight, then the other one reads it. */
const EACH = 0.194;
const TYPED = 0.05;
const LANDED = 0.112;
const READ = 0.19;

const breadth = (what: What) => (what === "heart" ? 34 : what === "chart" ? 58 : 66);
const height = (what: What) => (what === "text" ? 30 : what === "chart" ? 40 : 32);

/** The message itself, with its little tail towards the laptop it belongs to. */
function bubble(what: What, at: Vec, size: number, paint: Vec, tail: number): Piece[] {
  const [x, y, z] = at;
  const [w, h] = [breadth(what), height(what)];
  const face = z + 4;
  return grown([
    slab(at, [w, h, 7], 11, paint),
    ...(tail ? [bar([x + tail * (w / 2 - 14), y - h / 2 + 4, z], [x + tail * (w / 2 - 4), y - h / 2 - 7, z], 5, 1.2, paint)] : []),
    ...(what === "text" ? [line(x - w / 2 + 10, y + 5, face, w - 20, PAPER, 2), line(x - w / 2 + 10, y - 5.5, face, w - 36, colour(PAPER, paint, 0.3), 2)] : []),
    ...(what === "chart"
      ? [
          slab([x, y, z + 2.6], [w - 9, h - 9, 3], 6, PAPER),
          ...[8, 15, 11, 21].map((tall, i) => bar([x - 15 + i * 10, y - 8.5, z + 5], [x - 15 + i * 10, y - 11 + tall, z + 5], 3.1, 3.1, i === 3 ? CORAL : i % 2 ? PETROL : SKY, 0.05)),
        ]
      : []),
    ...(what === "heart" ? [-1, 1].map((side) => bar([x + side * 4, y + 3.4, z + 4], [x, y - 5.6, z + 4], 5.2, 1.6, hex(0xff6b5e))) : []),
  ], size, tail ? [x + tail * (w / 2 - 4), y - h / 2 - 7, z] : at);
}

/** One message's way: typed on one laptop, through the air in an arc, and into the other laptop, where it opens. */
function delivery(k: number, i: number): Piece[] {
  const t = k - i * EACH;
  if (t < 0 || t > EACH) return [];
  const what = CHAT[i];
  const from = i % 2 ? 1 : -1;
  const paint = from < 0 ? PETROL : CORAL;
  const start = laptop(from);
  const end = laptop(-from);

  if (t < TYPED) {
    const at: Vec = [from * 47, TOP + 47, FRONT];
    return grown([
      slab(at, [32, 18, 6], 8.6, PAPER),
      bar([at[0] + from * 6, at[1] - 6, at[2]], [at[0] + from * 11, at[1] - 13, at[2]], 3.6, 1, PAPER),
      ...[-1, 0, 1].map((dot) => ball([at[0] + dot * 7.5, at[1] + 2 * Math.max(0, Math.sin(k * TURN * 21 - dot * 0.9)), at[2] + 4], ROOM, [2.3, 2.3, 1.4], paint)),
    ], pop(t, 0, 0.012) * (1 - ramp(t, TYPED - 0.008, TYPED)), start);
  }

  if (t < LANDED) {
    const place = (v: number): Vec => [mix(start[0], end[0], v), mix(start[1], end[1], v) + 92 * Math.sin(v * Math.PI), FRONT];
    const v = ramp(t, TYPED, LANDED);
    // Small out of the one laptop, full size in the middle, small into the other.
    const size = clamp(0.12 + Math.sin(v * Math.PI) * 1.05);
    return [
      ...bubble(what, place(v), size, paint, 0),
      ...[1, 2, 3, 4].flatMap((n) => {
        const behind = v - 0.05 - n * 0.045;
        return behind > 0 ? [ball(place(behind), ROOM, [3.4 - n * 0.6, 3.4 - n * 0.6, 2], colour(paint, PAPER, n * 0.15))] : [];
      }),
    ];
  }

  // It is there: it opens above the other laptop, and the sender sees the tick.
  const badge: Vec = [start[0] - from * 6, TOP + 41, FRONT];
  const gone = 1 - ramp(t, READ - 0.012, READ);
  return [
    ...bubble(what, above(-from), pop(t, LANDED, 0.022) * gone, paint, -from),
    ...grown([ball(badge, ROOM, [8, 8, 2.6], PAPER), ...tick([badge[0], badge[1], badge[2] + 3], 8, hex(0x2fa36b))], pop(t, LANDED + 0.008, 0.02) * gone, badge),
  ];
}

/** At the office: two colleagues at their own desks. What one of them writes flies over and opens on the other one's laptop. */
export const messagingScene = {
  long: 15,
  still: 2 * EACH + 0.15,
  at(k: number): Piece[] {
    const turn = Math.min(CHAT.length - 1, Math.floor(k / EACH));
    const t = k - turn * EACH;
    const typing = (side: number) => ((turn % 2 ? 1 : -1) === side ? during(t, 0, 0.006, TYPED - 0.006, TYPED) : 0);
    return [
      pad(316, 132),
      wall(),
      ...windowPane(0, 138, 132, 84),
      ...plant(-126, 0, -44, 1.6, k),
      ...plant(126, 0, -44, 1.6, k),
      ...plant(0, 0, -20, 1.5, k),
      // A desk each.
      ...[-1, 1].flatMap((side) => desk(side * 60, 14, 80, 52, TOP)),
      ...worker([-108, 14], 1.24, SIZE, PEOPLE.aarav, k, { type: typing(-1), laptop: 1.68, shift: 0.4 }),
      ...worker([108, 14], -1.24, SIZE, PEOPLE.meera, k, { type: typing(1), laptop: -1.68, shift: 3.3 }),
      ...mug(-33, TOP, 24, CORAL),
      ...mug(30, TOP, 24, PETROL),
      ...CHAT.flatMap((_, i) => delivery(k, i)),
    ];
  },
};
