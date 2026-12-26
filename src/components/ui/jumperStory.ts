import type { Pose, Vec } from "@/components/ui/jumperBody";

/** Where the buttons are. `gap` is floor to button, in figure units. */
export type Spot = { demo: number; sales: number | null; gap: number; scale: number };

/** Something the person does. `poseAt` keeps the last pose, or keeps dancing, after `total`. */
export type Script = { total: number; poseAt: (time: number) => Pose };

export type Step = { time: number; pose: (k: number) => Partial<Pose> };

/** How high the raised hand is while the feet are on the floor. */
export const REACH = 106;

const HANG: Vec = [3, -30, 3];
export const REST: Omit<Pose, "x"> = {
  lift: 0,
  yaw: 0.35,
  hips: [0, 0, 0],
  chest: [0, 0, 0],
  head: [0, 0, 0],
  hands: [HANG, HANG],
  feet: [[0, 0, 0], [0, 0, 0]],
  mood: 0.25,
};

export const TURN = Math.PI * 2;
export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const ramp = (v: number, a: number, b: number) => {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const mixVec = (a: Vec, b: Vec, k: number): Vec => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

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
    lids: mix(a.lids ?? 0, b.lids ?? 0, e),
    speak: mix(a.speak ?? 0, b.speak ?? 0, e),
    look: b.look,
    hold: b.hold,
  };
}

/** Plays the steps one after another, each flowing into the next, then holds `rest`. */
export function script(steps: Step[], rest: Pick<Pose, "x"> & Partial<Pose>): Script {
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

export const walk = (from: number, to: number, time: number, scale: number): Step => ({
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
export const wait = (x: number, time: number, look: number, mood = 0.25): Step => ({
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
export const jump = (x: number, height: number, time: number): Step => ({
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
export const cheer = (x: number): Step => ({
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

/** 0 on the beat, 1 between two beats: feet land on the music. */
const hopAt = (beat: number) => Math.abs(Math.sin(beat * Math.PI));

/** Puts what one side does on the left or the right, by turns, a beat each. */
const byTurns = (beat: number, busy: Vec, calm: Vec): [Vec, Vec] => (Math.floor(beat) % 2 ? [calm, busy] : [busy, calm]);

/** The dance, eight beats a move. Arms stay clear of the body so that every move reads at a small size. */
export const MOVES: ((beat: number) => Partial<Pose>)[] = [
  // Bhangra: arms high, hopping from foot to foot with the other knee up.
  (b) => {
    const hop = hopAt(b);
    const way = Math.floor(b) % 2 ? 1 : -1;
    const hand: Vec = [15 - 4 * hop, 23 + 7 * hop, 4];
    return {
      lift: 11 * hop,
      yaw: -0.3 * way * hop,
      hips: [-3 * way * hop, -7 * (1 - hop), 0],
      chest: [0.05, 0, -0.16 * way * hop],
      head: [-0.12, 0, 0.2 * way * hop],
      hands: [hand, hand],
      feet: byTurns(b, [6 * hop, 17 * hop, 7 * hop], [0, 0, 0]),
    };
  },
  // Star jumps: arms and legs wide, then both arms straight up.
  (b) => {
    const hop = hopAt(b);
    const tall = 0.5 - 0.5 * Math.cos(b * Math.PI);
    const hand = mixVec([30, 1, 4], [9, 31, 2], tall);
    // Straight arms all the way, in an arc.
    hand[0] += 8 * Math.sin(tall * Math.PI);
    const foot: Vec = [mix(9, 0, tall), 3 * hop, 0];
    return { lift: 14 * hop, hips: [0, -7 * (1 - hop), 0], head: [-0.22 * tall, 0, 0], hands: [hand, hand], feet: [foot, foot] };
  },
  // Big waves: both arms sweep overhead from side to side, the free leg swings out.
  (b) => {
    const s = Math.sin(b * Math.PI);
    const free = (way: number): Vec => [1 + 13 * Math.max(0, way * s), 9 * Math.max(0, way * s), 0];
    return {
      lift: 3 * hopAt(b),
      hips: [5 * s, -5 + 3 * Math.abs(s), 0],
      chest: [0, 0.15 * s, 0.26 * s],
      head: [-0.1, 0.2 * s, 0.22 * s],
      hands: [[11 - 6 * s, 28, 2], [11 + 6 * s, 28, 2]],
      feet: [free(1), free(-1)],
    };
  },
  // Kicks with a fist in the air, then a high jump with a full turn that lands with open arms.
  (b) => {
    const beat = b % 8;
    if (beat < 5) {
      const hop = hopAt(b);
      const way = Math.floor(b) % 2 ? -1 : 1;
      return {
        lift: 7 * hop,
        yaw: 0.65 * way * hop,
        hips: [0, -6 * (1 - hop), 0],
        chest: [-0.12 * hop, 0, 0],
        head: [-0.15, -0.3 * way * hop, 0],
        hands: byTurns(b, mixVec([13, -3, 13], [17, 2, 6], hop), mixVec([13, -3, 13], [7, 31, 4], hop)),
        feet: byTurns(b, [3 * hop, 15 * hop, 21 * hop], [0, 0, 0]),
      };
    }
    const air = clamp((beat - 5.5) / 1.3);
    const dip = ramp(beat, 5, 5.35) - ramp(beat, 5.4, 5.6) + ramp(beat, 6.75, 6.95) - ramp(beat, 7.1, 7.6);
    const up = ramp(beat, 5.4, 5.8) - ramp(beat, 6.5, 6.9);
    const hand = mixVec(mixVec([13, -3, 13], [26, 14, 5], ramp(beat, 6.4, 6.9)), [5, 31, 3], up);
    return {
      lift: 34 * 4 * air * (1 - air),
      yaw: TURN * ramp(air, 0, 1),
      hips: [0, -12 * dip, 0],
      chest: [0.25 * dip, 0, 0],
      head: [-0.2, 0, 0],
      hands: [hand, hand],
      feet: [[3, 9 * Math.sin(air * Math.PI), -8 * Math.sin(air * Math.PI)], [3, 4 * Math.sin(air * Math.PI), 0]],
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
    return blend(move(index, beat), move(index + 1, beat), ((beat % BEATS) - (BEATS - 0.6)) / 0.6);
  };
  return {
    total: Infinity,
    poseAt(time) {
      const start = run?.time ?? 0;
      if (run && time < start) return { ...REST, ...run.pose(time / start), x: mix(from, to, time / start), mood: 1 };
      const pose = danceAt((time - start) * 2.2);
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

/** Between two small gestures, and how long one takes, in seconds. */
const PAUSE = 1.7;
const GESTURE = 2.1;

/** What someone does who has nothing to do. `k` runs from 0 to 1, `e` comes and goes with it. */
const GESTURES: ((rest: Pose, k: number, e: number) => Partial<Pose>)[] = [
  // Looks to one side, then to the other.
  (rest, k, e) => ({ yaw: rest.yaw + 0.35 * Math.sin(k * TURN) * e, head: [rest.head[0] - 0.06 * e, rest.head[1] + 0.6 * Math.sin(k * TURN) * e, rest.head[2]] }),
  // Waves with the hand that is never in use.
  (rest, k, e) => ({ yaw: mix(rest.yaw, 0, e), head: [rest.head[0], rest.head[1], rest.head[2] - 0.1 * e], hands: [mixVec(rest.hands[0], [15 + 7 * Math.sin(k * 30), 25, 5], e), rest.hands[1]], mood: mix(rest.mood, 0.8, e) }),
  // A few steps to the side and back.
  (rest, k, e) => {
    const phase = k * TURN * 3;
    const way = 1 - 2 * ramp(k, 0.42, 0.58);
    const foot = (turn: number): Vec => [-1.5 * e, Math.max(0, -Math.sin(phase + turn)) * 7 * e, Math.cos(phase + turn) * 11 * e];
    const swing = 10 * Math.cos(phase) * e;
    // Turns round in the middle, where they stand still for a moment.
    const turn = 1.1 * (ramp(k, 0, 0.12) - 2 * ramp(k, 0.44, 0.56) + ramp(k, 0.88, 1));
    return {
      x: rest.x + 24 * (ramp(k, 0.05, 0.48) - ramp(k, 0.52, 0.95)),
      yaw: rest.yaw * (1 - e) + turn,
      head: [rest.head[0] * (1 - e), rest.head[1] * (1 - e), rest.head[2]],
      hands: [[rest.hands[0][0], rest.hands[0][1], rest.hands[0][2] - swing * way], rest.hold ? rest.hands[1] : [rest.hands[1][0], rest.hands[1][1], rest.hands[1][2] + swing * way]],
      feet: [foot(0), foot(Math.PI)],
      mood: mix(rest.mood, 0.6, e),
    };
  },
  // Two happy hops.
  (rest, k, e) => {
    const hop = Math.abs(Math.sin(k * TURN)) * e;
    return { lift: rest.lift + 9 * hop, hips: [rest.hips[0], rest.hips[1] - 4 * (e - hop), rest.hips[2]], feet: [[1.5 * hop, 3 * hop, -3 * hop], [1.5 * hop, 3 * hop, -3 * hop]], mood: mix(rest.mood, 0.8, e) };
  },
  // Stretches.
  (rest, k, e) => {
    const lean = 0.16 * Math.sin(k * TURN) * e;
    const up: Vec = [6, 31, -2];
    return { chest: [rest.chest[0] - 0.12 * e, rest.chest[1], rest.chest[2] + lean], head: [rest.head[0] - 0.25 * e, rest.head[1], rest.head[2] + lean], hands: [mixVec(rest.hands[0], up, e), rest.hold ? rest.hands[1] : mixVec(rest.hands[1], up, e)], lids: Math.max(rest.lids ?? 0, 0.9 * e) };
  },
];

/**
 * Keeps someone alive who has finished what they were doing, `time` seconds ago: they breathe, blink and shift their weight.
 * With `gestures` they also do something small every few seconds. At 0 it is exactly the pose they ended in.
 */
export function idle(rest: Pose, time: number, gestures = true): Pose {
  const on = ramp(time, 0, 0.8);
  const breath = Math.sin(time * 2.3) * on;
  const sway = Math.sin(time * 1.3) * on;
  const round = time % (PAUSE + GESTURE);
  const k = (round - PAUSE) / GESTURE;
  const busy = gestures && k > 0;
  const base = busy ? { ...rest, ...GESTURES[Math.floor(time / (PAUSE + GESTURE)) % GESTURES.length](rest, k, ramp(k, 0, 0.18) - ramp(k, 0.82, 1)) } : rest;
  const blink = Math.max(0, 1 - Math.abs((time % 2.9) - 2.7) / 0.09);
  const [left, right] = base.hands;
  return {
    ...base,
    hips: add3(base.hips, [3 * sway, -0.8 * on + 0.8 * breath, 0]),
    chest: add3(base.chest, [0.035 * breath, 0.08 * sway, 0.07 * sway]),
    head: add3(base.head, [-0.02 * breath, 0.22 * Math.sin(time * 0.7) * on, -0.07 * sway]),
    hands: [add3(left, [0.8 * breath, 0.5 * breath, 1.6 * sway]), add3(right, [0.8 * breath, 0.5 * breath, -1.6 * sway])],
    lids: Math.max(base.lids ?? 0, blink),
  };
}
const add3 = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
