import type { FeatureDetailSlug } from "@/config/features";
import type { View } from "@/components/ui/jumperRenderer";
import { mixVec, TURN } from "@/components/ui/jumperStory";
import {
  add, ball, bar, clamp, colour, during, grown, hex, line, LINE, mix, NAVY, pad, PALE, PAPER, PEOPLE, person, PETROL, pop, ramp, ROOM, shadow, SKY, slab, tick,
  type Piece, type Vec,
} from "./sceneKit";
import { callScene } from "./callScene";
import { fileScene } from "./fileScene";
import { groupCallScene } from "./groupCallScene";
import { meetingScene } from "./meetingScene";
import { messagingScene } from "./messagingScene";

/** A scene that repeats: its length in seconds, the moment that explains it best, and its pieces at any moment from 0 to 1. */
export type Scene = { long: number; still: number; at: (k: number) => Piece[]; /** Where it is seen from, if not as the others. */ view?: Partial<View> };

const HANG: Vec = [3, -30, 3];

/** Four jobs on a big list are ticked off, the last one with a jump. */
const productivity: Scene = {
  long: 7.4,
  still: 0.62,
  at(k) {
    const rows = [40, 68, 96, 124];
    const hits = [0.12, 0.28, 0.44, 0.61];
    const reach: Vec[] = [[-3, -24, 21], [-3, 1, 31], [-3, 25, 19], [-3, 29, 14]];
    const lifts = [0, 0, 3, 25];
    const wipe = 1 - ramp(k, 0.94, 0.99);
    let hand: Vec = HANG;
    let lift = 0;
    let dip = 0;
    hits.forEach((hit, i) => {
      const now = during(k, hit - 0.07, hit - 0.01, hit + 0.015, hit + 0.07);
      hand = mixVec(hand, reach[i], now);
      lift += lifts[i] * (i === 3 ? Math.max(0, 1 - ((k - hit) / 0.05) ** 2) : now);
      if (i === 3) dip = during(k, hit - 0.12, hit - 0.07, hit - 0.065, hit - 0.04) + 0.6 * during(k, hit + 0.045, hit + 0.06, hit + 0.06, hit + 0.1);
    });
    const joy = during(k, 0.72, 0.76, 0.88, 0.93);
    const hop = Math.abs(Math.sin((k - 0.72) * TURN * 6)) * joy;
    const list = rows.flatMap((y, i) => {
      const done = pop(k, hits[i], 0.05) * wipe;
      const at: Vec = [-16, y, -14];
      return [
        slab(at, [21, 21, 6], 6, PALE),
        ...grown([slab(add(at, [0, 0, 3]), [23, 23, 8], 7, PETROL), ...tick(add(at, [0, 0, 9]), 12, PAPER)], done, at),
        line(6, y + 4, -14, [84, 66, 90, 72][i], colour(NAVY, LINE, 0.35 + 0.65 * clamp(done)), 2.8),
        line(6, y - 6, -14, [48, 58, 40, 52][i], LINE, 2),
      ];
    });
    return [
      pad(306, 116),
      slab([40, 82, -24], [148, 150, 12], 18, PAPER),
      slab([40, 157, -20], [50, 17, 14], 8, SKY),
      ...list,
      shadow(40, -12, 84, 20, 0.3),
      ...person(-64, 14, {
        lift: lift + 15 * hop,
        yaw: mix(1, 0.25, joy),
        hips: [0, -12 * dip, 0],
        chest: [0.35 * dip, 0, 0],
        head: [-0.12 - 0.012 * lift, 0, 0],
        hands: [mixVec(HANG, [11, 28, 4], joy), mixVec(hand, [11, 28, 4], joy)],
        feet: [[1, 8 * Math.min(1, lift / 20 + hop), -7 * Math.min(1, lift / 20 + hop)], [0, 3 * hop, 0]],
        mood: mix(0.4, 1, joy),
      }, PEOPLE.meera),
    ];
  },
};

/** Three rules are switched on, one by one, and the lock closes. */
const settings: Scene = {
  long: 7,
  still: 0.6,
  at(k) {
    const rows = [46, 82, 118];
    const hits = [0.13, 0.29, 0.45];
    const reach: Vec[] = [[-3, -20, 25], [-3, 12, 29], [-3, 29, 14]];
    const off = 1 - ramp(k, 0.92, 0.97);
    let hand: Vec = HANG;
    let lift = 0;
    hits.forEach((hit, i) => {
      const now = during(k, hit - 0.08, hit - 0.01, hit + 0.02, hit + 0.08);
      hand = mixVec(hand, reach[i], now);
      lift += (i === 2 ? 7 : 0) * now;
    });
    const locked = ramp(k, 0.54, 0.6) * off;
    const joy = during(k, 0.64, 0.68, 0.82, 0.88);
    const hop = Math.abs(Math.sin((k - 0.64) * TURN * 5)) * joy;
    const switches = rows.flatMap((y, i) => {
      const on = ramp(k, hits[i] - 0.01, hits[i] + 0.03) * off;
      return [
        slab([-25, y, -16], [46, 25, 6], 12.4, colour(hex(0xb4c3cb), hex(0x12506b), on), ROOM, 0),
        slab([-25, y + 0.4, -14.4], [42, 21, 5], 10.4, colour(LINE, PETROL, on), ROOM, 0),
        // The knob is a flat disc; it sits a little higher because we look from above.
        ball([-35.5 + 21 * on, y + 1.4, -11], ROOM, [8, 8, 2.6], PAPER, 0.1),
        line(6, y + 4, -15, [50, 40, 54][i], NAVY, 2.6),
        line(6, y - 6, -15, [34, 44, 30][i], LINE, 2),
      ];
    });
    // The lock. Open: the bow is up and turned a little, its long leg still in the body. Closed: both legs are in.
    const cx = 114;
    const open = 1 - locked;
    const bowY = 69 + 18 * open - 1.5 * during(k, 0.58, 0.6, 0.6, 0.64);
    const swing = 0.32 * open;
    const leg = (away: number, y: number): Vec => [cx - 14.5 + away * Math.cos(swing), y, 16 + away * Math.sin(swing)];
    const bow = (a: number) => leg(14.5 + Math.cos(a) * 14.5, bowY + Math.sin(a) * 15.5);
    const steel = hex(0xb7c4cb);
    const lock: Piece[] = [
      ...[...Array(24).keys()].map((i) => bar(bow((i / 24) * Math.PI), bow(((i + 1) / 24) * Math.PI), 4.3, 4.3, steel, 0.15)),
      bar(leg(0, 52), bow(Math.PI), 4.3, 4.3, steel, 0.15),
      bar(leg(29, bowY - 15), bow(0), 4.3, 4.3, steel, 0.15),
      // The two holes on top of the body.
      ...[-14.5, 14.5].map((side) => ball([cx + side, 58.6, 16], ROOM, [6.6, 1.5, 6.6], NAVY)),
      slab([cx, 32, 16], [64, 53, 28], 9, colour(SKY, PETROL, locked)),
      ball([cx, 38, 29.6], ROOM, [5.8, 5.8, 1.6], NAVY),
      bar([cx, 35, 30], [cx, 25, 30], 2.5, 3, NAVY),
      shadow(cx, 18, 44, 21, 0.42),
    ];
    return [
      pad(306, 116),
      slab([12, 82, -24], [134, 144, 12], 18, PAPER),
      ...switches,
      shadow(12, -12, 78, 20, 0.3),
      ...lock,
      ...person(-69, 14, {
        lift: lift + 11 * hop,
        yaw: mix(1, 0.3, joy),
        head: [-0.1, 0.35 * during(k, 0.52, 0.56, 0.62, 0.66), 0],
        hands: [mixVec(HANG, [11, 28, 4], joy), mixVec(hand, [11, 28, 4], joy)],
        feet: [[1, 5 * hop, -4 * hop], [1, 5 * hop, -4 * hop]],
        mood: mix(0.4, 1, joy),
      }, PEOPLE.dev),
    ];
  },
};

export const heroScenes: Record<FeatureDetailSlug, Scene> = {
  messaging: messagingScene,
  "voice-video": callScene,
  "group-calls": groupCallScene,
  meetings: meetingScene,
  "file-sharing": fileScene,
  productivity,
  settings,
};
