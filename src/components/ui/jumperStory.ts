import type { Pose, Vec } from "@/components/ui/jumperBody";

/** Where the buttons are. `gap` is floor to button, in figure units. */
export type Spot = { demo: number; sales: number | null; gap: number; scale: number };

/** Something the person does. `poseAt` keeps the last pose, or keeps dancing, after `total`. */
export type Script = { total: number; poseAt: (time: number) => Pose };

type Step = { time: number; pose: (k: number) => Partial<Pose> };

/** How high the raised hand is while the feet are on the floor. */
export const REACH = 106;

const HANG: Vec = [3, -30, 3];
const REST: Omit<Pose, "x"> = {
  lift: 0,
  yaw: 0.35,
  hips: [0, 0, 0],
  chest: [0, 0, 0],
  head: [0, 0, 0],
  hands: [HANG, HANG],
  feet: [[0, 0, 0], [0, 0, 0]],
  mood: 0.25,
};

const TURN = Math.PI * 2;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (v: number, a: number, b: number) => {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const mixVec = (a: Vec, b: Vec, k: number): Vec => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

/** Between two poses; used so that no change of plan makes the person jerk. */
export function blend(a: Pose, b: Pose, k: number): Pose {
  if (k >= 1) return b;
  const e = ramp(k, 0, 1);
  // The short way round: a full spin ends where it began.
  const turn = Math.atan2(Math.sin(b.yaw - a.yaw), Math.cos(b.yaw - a.yaw));
  return {
    x: mix(a.x, b.x, e),
    lift: mix(a.lift, b.lift, e),
    yaw: a.yaw + turn * e,
    hips: mixVec(a.hips, b.hips, e),
    chest: mixVec(a.chest, b.chest, e),
    head: mixVec(a.head, b.head, e),
    hands: [mixVec(a.hands[0], b.hands[0], e), mixVec(a.hands[1], b.hands[1], e)],
    feet: [mixVec(a.feet[0], b.feet[0], e), mixVec(a.feet[1], b.feet[1], e)],
    mood: mix(a.mood, b.mood, e),
  };
}

/** Plays the steps one after another, each flowing into the next, then holds `rest`. */
function script(steps: Step[], rest: Pick<Pose, "x"> & Partial<Pose>): Script {
  const full = (part: Partial<Pose>): Pose => ({ ...REST, x: rest.x, ...part });
  return {
    total: steps.reduce((sum, step) => sum + step.time, 0) + 0.25,
    poseAt(time) {
      let left = Math.max(0, time);
      for (let i = 0; i < steps.length; i++) {
        const { time: long, pose } = steps[i];
        if (left < long) {
          const now = full(pose(left / long));
          return i ? blend(full(steps[i - 1].pose(1)), now, left / 0.2) : now;
        }
        left -= long;
      }
      return blend(full(steps[steps.length - 1].pose(1)), full(rest), left / 0.25);
    },
  };
}

const walk = (from: number, to: number, time: number, scale: number): Step => ({
  time,
  pose: (k) => {
    const phase = ((Math.abs(to - from) * k) / scale / 50) * TURN;
    const big = Math.min(1, k * 6, (1 - k) * 6);
    const swing = Math.cos(phase) * big;
    const foot = (turn: number): Vec => [-1.5 * big, Math.max(0, -Math.sin(phase + turn)) * 7 * big, Math.cos(phase + turn) * 13 * big];
    return {
      x: mix(from, to, k),
      yaw: to > from ? 1.15 : -1.15,
      hips: [0, big * (-2.4 + 1.2 * Math.abs(Math.sin(phase))), 0],
      chest: [0.09 * big, -0.2 * swing, 0],
      hands: [[3, -27, 4 - 13 * swing], [3, -27, 4 + 13 * swing]],
      feet: [foot(0), foot(Math.PI)],
    };
  },
});

/** Stands and looks up at the button (plus `look`) or down at the floor (minus). */
const wait = (x: number, time: number, look: number, mood = 0.25): Step => ({
  time,
  pose: (k) => ({
    x,
    head: [-0.42 * look, 0, look < 0 ? 0.12 * Math.sin(k * TURN) : 0],
    chest: [look < 0 ? 0.16 : -0.08 * look, 0, 0],
    hips: [0, look < 0 ? -1.5 : 0, 0],
    mood,
  }),
});

const AIR = [0.34, 0.8] as const;

/** Bends, jumps with one hand up, and lands. */
const jump = (x: number, height: number, time: number): Step => ({
  time,
  pose: (k) => {
    const air = clamp((k - AIR[0]) / (AIR[1] - AIR[0]));
    const up = ramp(k, 0.26, 0.42) - ramp(k, 0.68, 0.88);
    const ready = ramp(k, 0, 0.18) - ramp(k, 0.24, 0.36);
    const bend = ramp(k, 0, 0.22) - ramp(k, 0.25, AIR[0]) + 0.6 * (ramp(k, AIR[1] - 0.02, 0.88) - ramp(k, 0.88, 1));
    const tuck = Math.sin(air * Math.PI);
    const hand = (raised: Vec): Vec => mixVec(mixVec(HANG, [6, -25, -15], ready), raised, up);
    return {
      x,
      lift: height * 4 * air * (1 - air),
      yaw: 0.45,
      hips: [0, -12 * bend, -4 * bend],
      chest: [0.5 * bend - 0.05 * up, -0.15 * up, -0.1 * up],
      head: [-0.45 + 0.1 * bend, 0, 0],
      hands: [hand([15, -17, 2]), hand([-1, 32, 3])],
      feet: [[1, 9 * tuck, -9 * tuck], [0, 3 * tuck, 3 * tuck]],
      mood: 0.25,
    };
  },
});

/** Both fists up and two hops. */
const cheer = (x: number): Step => ({
  time: 1.4,
  pose: (k) => {
    const up = ramp(k, 0, 0.12) - ramp(k, 0.84, 1);
    const hop = Math.abs(Math.sin(k * TURN));
    const hand = mixVec(HANG, [11, 27 + 2 * hop, 4], up);
    return { x, yaw: 0.1, lift: hop * 13, hips: [0, -5 * (1 - hop) * up, 0], head: [-0.2 * up, 0, 0], hands: [hand, hand], feet: [[2, 5 * hop, -4 * hop], [2, 5 * hop, -4 * hop]], mood: 1 };
  },
});

/**
 * Two misses at the demo button, two at the sales button, then back for the jump that makes it.
 * Without `from` the person walks in from the left; with it the story starts where they stand.
 */
export function jumpStory({ demo, sales, gap, scale }: Spot, from?: number): Script & { tapAt: number } {
  const start = from ?? Math.max(24, demo - 190);
  const full = gap - REACH;
  const steps: Step[] = [
    ...(from === undefined ? [wait(start, 0.5, 0)] : []),
    ...(Math.abs(demo - start) > 4 ? [walk(start, demo, Math.max(0.4, Math.min(1.5, Math.abs(demo - start) / 125)), scale)] : []),
    wait(demo, 0.5, 1),
    jump(demo, full * 0.5, 0.95),
    wait(demo, 0.3, 1),
    jump(demo, full * 0.72, 0.95),
    wait(demo, 0.7, -1, -0.5),
  ];
  if (sales !== null) {
    steps.push(
      walk(demo, sales, 1.2, scale),
      wait(sales, 0.35, 1),
      jump(sales, full * 0.55, 0.95),
      wait(sales, 0.25, 1),
      jump(sales, full * 0.74, 0.95),
      wait(sales, 0.7, -1, -0.5),
      walk(sales, demo, 1.1, scale),
    );
  } else {
    // Only one button: a few steps back for a run-up.
    steps.push(walk(demo, demo - 70 * scale, 0.8, scale), walk(demo - 70 * scale, demo, 0.5, scale));
  }
  steps.push(wait(demo, 0.45, 1));
  const before = steps.reduce((sum, step) => sum + step.time, 0);
  const last = 1.15;
  steps.push(jump(demo, full + 2, last), cheer(demo));

  return {
    ...script(steps, { x: demo, yaw: 0.1, mood: 0.7 }),
    /** The moment the hand touches the demo button. */
    tapAt: before + last * ((AIR[0] + AIR[1]) / 2),
  };
}

const other = <T,>([a, b]: [T, T]): [T, T] => [b, a];

/** The dance, eight beats a move. Each knows its pose at any beat. */
const MOVES: ((beat: number) => Partial<Pose>)[] = [
  // Two-step: weight from side to side, the free foot lifts, bent arms pump.
  (b) => {
    const s = Math.sin(b * Math.PI);
    const pump = Math.cos(b * TURN);
    return {
      hips: [6 * s, -4 - 2.5 * pump, 0],
      chest: [0.08, 0.3 * s, 0.1 * s],
      head: [0.08 * pump, 0.2 * s, 0.14 * s],
      hands: [[7, -11 + 6 * s, 15], [7, -11 - 6 * s, 15]],
      feet: [[2 - 3 * Math.max(0, s), 6 * Math.max(0, s), 0], [2 - 3 * Math.max(0, -s), 6 * Math.max(0, -s), 0]],
    };
  },
  // Floss: straight arms swing to one side while the hips go to the other.
  (b) => {
    const s = Math.tanh(2.2 * Math.sin(b * Math.PI)) / 0.976;
    const front = Math.cos((b - 0.5) * (Math.PI / 2)) * 12;
    return {
      hips: [-6.5 * s, -4 - Math.cos(b * TURN), 0],
      chest: [0.04, 0, 0.13 * s],
      head: [0, 0, -0.08 * s],
      hands: [[-17 * s, -25, front], [17 * s, -25, -front]],
      feet: [[3, 0, 0], [3, 0, 0]],
    };
  },
  // Disco: one arm points high, then down across the body; the other hand stays on the hip. Halfway they swap.
  (b) => {
    const p = 0.5 + 0.5 * Math.cos(b * Math.PI);
    const point = mixVec([-15, -20, 15], [15, 27, 5], ramp(p, 0.1, 0.9));
    point[2] += 11 * Math.sin(p * Math.PI);
    const left = b % 8 >= 4;
    const way = left ? -1 : 1;
    const hands: Pose["hands"] = [[7, -20, 4], point];
    const feet: Pose["feet"] = [[4, 0, 0], [5, 3.5 * p, 2]];
    return {
      yaw: 0.25 * way * (p - 0.5),
      hips: [-way * mix(-4, 5, p), -3.5 - 1.5 * Math.cos(b * TURN), 0],
      chest: [0.06 - 0.1 * p, way * mix(-0.35, 0.2, p), -way * mix(-0.08, 0.14, p)],
      head: [mix(0.22, -0.28, p), way * mix(-0.35, 0.45, p), 0],
      hands: left ? other(hands) : hands,
      feet: left ? other(feet) : feet,
    };
  },
  // Raise the roof for five beats, then one full spin that ends with open arms.
  (b) => {
    const beat = b % 8;
    const push = 0.5 + 0.5 * Math.cos(b * TURN);
    const spin = ramp(beat, 5, 7);
    const wide = ramp(beat, 4.7, 5.3) - ramp(beat, 6.5, 7);
    const hand = mixVec([9, 14 + 15 * push, 6], [25, 4, 3], wide);
    return {
      yaw: spin * TURN,
      lift: 4 * push * (1 - wide),
      hips: [0, -7 * (1 - push) * (1 - wide) - 1, 0],
      head: [-0.18 * push * (1 - wide), 0, 0],
      hands: [hand, hand],
      feet: [[2, 5 * wide, -5 * wide], [2 - 5 * wide, 0, 0]],
    };
  },
];

const BEATS = 8;

/** Runs to the button at `to` and dances under it for as long as it is asked to. */
export function danceStory(from: number, to: number, scale: number): Script {
  const far = Math.abs(to - from);
  const run = far > 4 ? walk(from, to, Math.max(0.3, far / 230), scale) : null;
  const move = (index: number, beat: number): Pose => ({ ...REST, x: to, yaw: 0, mood: 1, ...MOVES[index % MOVES.length](beat) });
  const danceAt = (beat: number) => {
    const index = Math.floor(beat / BEATS);
    return blend(move(index, beat), move(index + 1, beat), (beat % BEATS) - (BEATS - 1));
  };
  return {
    total: Infinity,
    poseAt(time) {
      const start = run?.time ?? 0;
      if (run && time < start) return { ...REST, ...run.pose(time / start), x: mix(from, to, time / start), mood: 1 };
      const pose = danceAt((time - start) * 2.05);
      return run ? blend({ ...REST, ...run.pose(1), x: to, mood: 1 }, pose, (time - start) / 0.3) : pose;
    },
  };
}

/** Shoulders and head drop, and a slow shake of the head. */
export const sadStory = (x: number): Script => {
  const sad: Partial<Pose> = { yaw: 0.2, hips: [0, -3, 0], chest: [0.3, 0, 0], head: [0.5, 0, 0.06], hands: [[0, -31, 7], [0, -31, 7]], mood: -1 };
  return script([{ time: 2.2, pose: (k) => ({ ...sad, x, head: [0.5, 0.3 * Math.sin(k * TURN * 2) * ramp(k, 0.15, 0.3) * (1 - ramp(k, 0.8, 0.95)), 0.06] }) }], { ...sad, x });
};

export const cheerStory = (x: number): Script => script([cheer(x)], { x, yaw: 0.1, mood: 0.7 });
