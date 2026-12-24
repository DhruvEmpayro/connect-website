import { mixVec, TURN } from "@/components/ui/jumperStory";
import type { Scene } from "./heroScenes";
import {
  add, ball, bar, clamp, colour, CORAL, during, grown, HERO_VIEW, hex, line, mix, NAVY, out, pad, PALE, PAPER, PEOPLE, person, PETROL, pop, ramp, ROOM, shadow, SKY, slab, tick, turned,
  type Piece, type Vec,
} from "./sceneKit";
import { plant, wall } from "./office";

/** How big he is, and how far in front of the calendar he walks. */
const SIZE = 1.16;
const NEAR = 14;
/** The front of the calendar. */
const FACE = -32;

const DAYS = [-52, -12, 28, 68, 108];
const WEEKS = [144, 110, 76];
/** Meetings that are there already: day, week, colour. */
const OTHERS: [number, number, Vec][] = [[0, 0, SKY], [2, 0, CORAL], [4, 0, SKY], [0, 2, CORAL], [3, 2, SKY]];
/** He first puts his meeting on one day, then moves it to another. */
const FIRST: Vec = [DAYS[1], WEEKS[1], FACE + 4];
const MOVED: Vec = [DAYS[3], WEEKS[1], FACE + 4];
/** Where he stands: beside the calendar, at the first day, at the second day. */
const STOPS = [-114, -57, 23];

/** The same place in the picture, but at another depth: we look a little from above. */
const atDepth = ([x, y, z]: Vec, depth: number): Vec => [x, y + (depth - z) * Math.tan(HERO_VIEW.tilt), depth];

const round = (at: Vec, r: number, paint: Vec) => ball(at, ROOM, [r, r, 1.4], paint);

/** His meeting: a clock and the time, then the guests, and a tick once it is planned. */
function meetingCard(at: Vec, size: number, guests: [number, number], done: number, tilt: number): Piece[] {
  const axes = turned(ROOM, [0, 0, tilt]);
  const on = (v: Vec) => add(at, out(axes, v));
  const row = (x: number, y: number, long: number, paint: Vec) => bar(on([x, y, 3]), on([x + long, y, 3]), 1.5, 1.5, paint, 0.04);
  const badge = on([18, 13, 5]);
  return grown([
    slab(at, [40, 31, 6], 6.5, PETROL, axes),
    round(on([-11.5, 6, 3]), 5, PAPER),
    bar(on([-11.5, 6, 4.8]), on([-11.5, 9, 4.8]), 0.7, 0.7, NAVY),
    bar(on([-11.5, 6, 4.8]), on([-9.3, 6, 4.8]), 0.7, 0.7, NAVY),
    row(-2, 8, 14, PAPER),
    row(-2, 3, 9, SKY),
    ...[CORAL, SKY].flatMap((paint, i) => {
      const place = on([-11.5 + i * 9, -7.5, 3.4 + i * 0.6]);
      return grown([round(place, 4.6, PAPER), round(add(place, [0, 0, 0.9]), 3.7, paint)], guests[i], place);
    }),
    ...grown([round(badge, 7, PAPER), round(add(badge, [0, 0, 1]), 5.9, hex(0x3aa57f)), ...tick(add(badge, [0, 0, 3]), 6.4, PAPER)], done, badge),
  ], size, at);
}

/** A bell for the reminder, swinging from its top. */
function bell(at: Vec, size: number, swing: number): Piece[] {
  const axes = turned(ROOM, [0, 0, swing]);
  const on = (v: Vec) => add(at, out(axes, v));
  const gold = hex(0xf2b84b);
  return grown([
    ball(on([0, 0, 0]), axes, [2.6, 2.6, 2.6], gold, 0.4),
    bar(on([0, -7, 0]), on([0, -17, 0]), 6.6, 8.6, gold, 0.4),
    { ...bar(on([0, -20, 0]), on([0, -21, 0]), 11.4, 11.4, gold, 0.4), scale: [1, 0.2, 1] },
    ball(on([0, -24.5, 1]), axes, [3.2, 3.2, 3.2], NAVY, 0.3),
  ], size, at);
}

/** The clock on the wall. Its hands run on while he works. */
function clock([x, y, z]: Vec, k: number): Piece[] {
  const hand = (turn: number, long: number, thick: number, paint: Vec) => bar([x, y, z + 5], [x + Math.sin(turn) * long, y + Math.cos(turn) * long, z + 5], thick, thick, paint);
  return [
    ball([x, y, z], ROOM, [21, 21, 3.4], PETROL),
    ball([x, y, z + 1.6], ROOM, [17.6, 17.6, 3], PAPER, 0),
    ...[0, 1, 2, 3].map((i) => round([x + Math.sin((i * TURN) / 4) * 13, y + Math.cos((i * TURN) / 4) * 13, z + 4], 1.3, NAVY)),
    hand((10 / 12 + k / 12) * TURN, 7.5, 1.3, NAVY),
    hand(k * TURN, 11, 0.95, CORAL),
  ];
}

/** He plans his own meeting: puts it on a day, the guests join, he moves it to a better day, and the reminder is set. */
export const meetingScene: Scene = {
  long: 13,
  still: 0.88,
  at(k) {
    const go = ramp(k, 0.07, 0.17);
    const drag = ramp(k, 0.43, 0.56);
    const back = ramp(k, 0.66, 0.8);
    const x = mix(mix(mix(STOPS[0], STOPS[1], go), STOPS[2], drag), STOPS[0], back);
    const walks = during(k, 0.07, 0.09, 0.15, 0.17) + during(k, 0.43, 0.455, 0.535, 0.56) + during(k, 0.67, 0.695, 0.765, 0.79);
    const present = during(k, 0.81, 0.85, 0.94, 0.985);
    // He faces the calendar, turns round to walk back, and then turns to us.
    const yaw = mix(mix(mix(1.12, -1.2, ramp(k, 0.63, 0.68)), 0.45, ramp(k, 0.78, 0.83)), 1.12, ramp(k, 0.94, 0.995));
    const phase = (Math.abs(x) / SIZE / 50) * TURN * (back > 0 ? 1 : -1);
    const foot = (turn: number): Vec => [-1.5 * walks, Math.max(0, -Math.sin(phase + turn)) * 7 * walks, Math.cos(phase + turn) * 13 * walks];
    const bob = Math.abs(Math.sin(phase)) * 1.4 * walks;

    // The card: in his hands, on the first day, taken along, on the second day.
    const root = turned(ROOM, [0, yaw, 0]);
    const inHands = add([x, 62 + bob, NEAR], out(root, [0, 0, 36]));
    const put = ramp(k, 0.17, 0.215);
    const lift = during(k, 0.4, 0.43, 0.56, 0.59);
    const spot = mixVec(FIRST, MOVED, drag);
    const taken = atDepth(add(spot, [0, 3 + bob, 0]), 6);
    const card = mixVec(inHands, mixVec(spot, taken, lift), put);
    const size = pop(k, 0.005, 0.045) * (1 - ramp(k, 0.95, 0.985));
    const planned = pop(k, 0.225, 0.035) * (1 - ramp(k, 0.39, 0.41)) + pop(k, 0.6, 0.035);

    // Each hand's way to a place in the room, from its own shoulder.
    const handTo = (target: Vec, side: number): Vec => {
      const way = add(target, [-x, 0, -NEAR]);
      const [right, up, forward] = root.map((axis) => (axis[0] * way[0] + axis[1] * way[1] + axis[2] * way[2]) / SIZE);
      return [side * right - 11.4, up - 64.4, forward];
    };
    const hold = (side: number) => handTo(add(card, out(root, [side * 13, -9, -7])), side);
    const touch = handTo(atDepth(add(card, [-19, -7, 0]), NEAR + 4), 1);
    const carrying = ramp(k, 0, 0.03) * (1 - ramp(k, 0.17, 0.2));
    const reaching = during(k, 0.155, 0.175, 0.235, 0.27) + during(k, 0.36, 0.4, 0.6, 0.635);
    const swing = (side: number): Vec => [3, -29, 3 + side * Math.cos(phase) * 11 * walks];
    const nod = during(k, 0.27, 0.29, 0.33, 0.36);
    const blink = Math.max(0, 1 - Math.abs(((k * 5) % 1) - 0.5) / 0.018);

    const near = (day: Vec) => clamp(1 - Math.abs(spot[0] - day[0]) / 22) * (k < 0.95 ? ramp(k, 0.15, 0.19) : 0);
    const days = WEEKS.flatMap((y, week) =>
      DAYS.map((left, day) => slab([left, y, FACE], [35, 28, 4], 5.5, colour(day === 4 ? hex(0xeaf2f6) : PALE, SKY, week === 1 ? near([left, y, 0]) : 0), ROOM, 0.05)),
    );
    const others = OTHERS.flatMap(([day, week, paint]) => {
      const [left, y] = [DAYS[day], WEEKS[week]];
      return [
        slab([left, y, FACE + 2.5], [29, 21, 4], 4.5, paint, ROOM, 0.05),
        line(left - 10.5, y + 3.6, FACE + 5, 20, PAPER, 1.3),
        line(left - 10.5, y - 3, FACE + 5, 13, PAPER, 1.3),
      ];
    });
    const rung = during(k, 0.82, 0.835, 0.9, 0.93);

    return [
      pad(316, 132),
      wall(),
      ...clock([-114, 160, -58], k),
      ...plant(-138, 0, -42, 1.3, k),
      // The calendar on its two feet.
      ...[-46, 102].flatMap((left) => [bar([left, 4, -42], [left, 60, -42], 3, 3, NAVY, 0.2), bar([left, 2.6, -56], [left, 2.6, -26], 2.6, 2.6, NAVY, 0.2)]),
      shadow(28, -38, 112, 20, 0.36),
      slab([28, 117, -42], [212, 138, 12], 14, PAPER),
      slab([28, 177, -41], [212, 26, 14], 12, PETROL),
      ...[-40, 28, 96].map((left) => bar([left, 183, -34], [left, 196, -34], 3.4, 3.4, SKY, 0.3)),
      line(-62, 174, -33.4, 42, PAPER, 2.2),
      // Buttons to the month before and after.
      ...[-1, 1].flatMap((way) => {
        const at: Vec = [110 + way * 9, 176.5, -33];
        const p = (dx: number, dy: number): Vec => [at[0] + way * dx, at[1] + dy, at[2] + 2.4];
        return [round(at, 6.4, hex(0x3b86a5)), bar(p(-1.2, 2.6), p(1.5, 0), 0.9, 0.9, PAPER), bar(p(1.5, 0), p(-1.2, -2.6), 0.9, 0.9, PAPER)];
      }),
      ...days,
      ...others,
      ...meetingCard(card, size, [pop(k, 0.27, 0.035), pop(k, 0.3, 0.035)], planned, 0.05 * Math.sin(k * TURN * 13) * lift),
      ...bell([134, 208, -22], pop(k, 0.81, 0.04) * (1 - ramp(k, 0.95, 0.985)), 0.42 * rung * Math.sin(k * TURN * 26)),
      ...person(x, NEAR, {
        yaw,
        hips: [0, -0.8 * walks + bob, 0],
        chest: [0.05 * walks + 0.03 * reaching, 0, 0],
        head: [0.12 * carrying * (1 - go) - 0.16 * reaching + 0.12 * Math.sin(k * TURN * 26) * nod - 0.05 * present, -0.3 * nod + 0.25 * present * Math.sin(k * TURN * 4), 0],
        hands: [mixVec(swing(-1), hold(-1), carrying), mixVec(mixVec(mixVec(swing(1), hold(1), carrying), touch, reaching), [17, 14, 8], present)],
        feet: [foot(0), foot(Math.PI)],
        mood: mix(0.4, 0.8, Math.max(nod, present)),
        lids: blink,
      }, PEOPLE.aarav, 0, SIZE),
    ];
  },
};
