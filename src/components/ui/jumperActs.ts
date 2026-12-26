import { add, aim, ball, hex, LOOK, minus, ROOM, turned, type Look, type Pose, type Vec } from "@/components/ui/jumperBody";
import { box, bubble, checkbox, clock, folder, knob, lever, PAINT, person, phone, plane, ringing, shadow, sized, tick } from "@/components/ui/jumperProps";
import { cheer, clamp, mix, mixVec, MOVES, ramp, REST, script, TURN, walk, type Step } from "@/components/ui/jumperStory";
import { HANG, holding, MATES, OUTSIDE, palmsOf, pop, start, step, wave, type StageAct } from "@/components/ui/jumperKit";
import type { FeatureDetailSlug } from "@/config/features";

/** Messaging: a paper plane is thrown, and lands as a chat message. An answer comes back. */
function messaging(): StageAct {
  const X = -78;
  const LAND: Vec = [58, 10, 0];
  const inHand = (palms: [Vec, Vec]) => plane(add(palms[1], [3, 3, 2]), [1, 0.3, 0.2], 0.75);
  const show: Vec = [6, 6, 20];
  const back: Vec = [10, 16, -14];
  const steps: Step[] = [
    holding(walk(OUTSIDE, X, 1.1, 1), () => ({ hands: [HANG, [4, -8, 18]], hold: inHand })),
    step(0.6, (k) => ({ x: X, yaw: 0.6, head: [0.12, 0.2, 0], hands: [HANG, mixVec([4, -8, 18], show, ramp(k, 0, 0.5))], hold: inHand, mood: 0.6 })),
    step(0.45, (k) => ({ x: X, yaw: 0.9, chest: [-0.12 * k, 0.5 * k, 0], hips: [-3 * k, -3 * k, 0], hands: [mixVec(HANG, [10, 0, 16], k), mixVec(show, back, ramp(k, 0, 1))], hold: inHand, mood: 0.4 })),
    step(0.16, (k) => ({ x: X, yaw: 0.9, chest: [-0.12 + 0.34 * k, 0.5 - 0.8 * k, 0], hips: [-3 + 6 * k, -3, 0], hands: [[10, 0, 16], mixVec(back, [2, 13, 28], k)], hold: inHand, mood: 0.4 })),
    step(1.15, (k) => ({ x: X, yaw: 0.9, chest: [0.22 * (1 - ramp(k, 0, 0.5)), -0.3 * (1 - k), 0], hips: [3 * (1 - k), -3 * (1 - k), 0], head: [-0.25 + 0.4 * k, 0, 0], hands: [mixVec([10, 0, 16], HANG, k), mixVec([2, 13, 28], [6, 2, 20], ramp(k, 0, 0.6))], mood: 0.3 })),
    cheer(X),
    step(1.1, (k) => ({ x: X, yaw: 0.7, head: [-0.1, 0, 0.1 * Math.sin(k * TURN)], mood: 0.8 })),
  ];
  const thrown = start(steps, 4);
  const FLY = 1.1;
  const landed = thrown + FLY;
  const from = add(add(palmsOf({ ...REST, x: X, ...steps[3].pose(1) })[1], [3, 3, 2]), [X, 0, 0]);
  const path = (k: number): Vec => [mix(from[0], LAND[0], k), mix(from[1], LAND[1], k * k) + 30 * Math.sin(Math.PI * k), mix(from[2], 0, k)];
  const act = script(steps, { x: X });
  const end = act.total - 0.35;
  return {
    ...act,
    scene(time) {
      if (time < thrown) return [];
      const k = (time - thrown) / FLY;
      if (k < 1) return plane(path(k), minus(path(k + 0.02), path(k)), 0.75 + 0.35 * Math.sin(k * TURN));
      const ours = pop(time, landed, end);
      const answer = pop(time, landed + 1.1, end);
      return [
        shadow(LAND[0], 32 * Math.min(1, ours), 0.4),
        ...sized(bubble([LAND[0], 3, 0], PAINT.white, PAINT.blue, [34, 24], true), [LAND[0] + 26, 0, 0], ours),
        ...sized(bubble([LAND[0] + 24, 39, -6], PAINT.yellow, PAINT.white, [30, 20], false), [LAND[0], 36, -6], answer),
      ];
    },
  };
}

/** Voice and video: a phone rings, is picked up, and a wave goes to the other side. */
function calling(): StageAct {
  const X = 4;
  const SPOT: Vec = [40, 0, 0];
  const low = { yaw: 1.1, hips: [0, -13, -6] as Vec, chest: [0.75, 0, 0] as Vec };
  const grab = aim(low, 1, [SPOT[0] - X - 9, 20, 4]);
  const up: Vec = [15, 5, 17];
  const facing = turned(ROOM, [-0.05, 0.12, -0.06]);
  const inHand = (k: number) => (palms: [Vec, Vec]) => phone(mixVec([SPOT[0] - X, 0, 0], add(palms[1], [3, -9, 3]), k), k > 0.5 ? facing : ROOM, k > 0.5);
  const steps: Step[] = [
    walk(OUTSIDE, -62, 0.95, 1),
    // The first ring makes them jump.
    step(0.55, (k) => ({ x: -62, yaw: 0.9, lift: 9 * Math.sin(Math.PI * clamp(k * 2)), hands: [mixVec([14, 0, 10], HANG, ramp(k, 0.6, 1)), mixVec([14, 0, 10], HANG, ramp(k, 0.6, 1))], mood: 0.7 })),
    walk(-62, X, 0.6, 1),
    step(0.4, (k) => ({ x: X, yaw: 1.1, hips: mixVec([0, 0, 0], low.hips, k), chest: mixVec([0, 0, 0], low.chest, k), head: [0.3 * k, 0, 0], hands: [mixVec(HANG, [8, -22, -8], k), mixVec(HANG, grab, ramp(k, 0, 1))] })),
    step(0.5, (k) => {
      const e = ramp(k, 0, 1);
      return { x: X, yaw: mix(1.1, 0.35, e), hips: mixVec(low.hips, [0, 0, 0], e), chest: mixVec(low.chest, [0, 0, 0], e), head: [0.3 * (1 - e), 0, 0], hands: [mixVec([8, -22, -8], HANG, e), mixVec(grab, up, e)], hold: inHand(e), mood: 0.5 };
    }),
    step(2.9, (k) => {
      const wave = ramp(k, 0, 0.12) - ramp(k, 0.62, 0.74);
      const speak = k < 0.92 ? Math.max(0, Math.sin(k * 48)) * (0.45 + 0.35 * Math.sin(k * 17)) : 0;
      return { x: X, yaw: 0.35, head: [-0.03 + 0.05 * Math.sin(k * 20), 0.3, 0.05 * Math.sin(k * 13)], hands: [mixVec(HANG, [14 + 7 * Math.sin(k * 40), 25, 6], wave), up], hold: inHand(1), mood: 0.5, speak };
    }),
    step(0.4, (k) => ({ x: X, yaw: 0.35, hands: [HANG, mixVec(up, HANG, ramp(k, 0.3, 1))], hold: (palms) => sized(phone(add(palms[1], [3, -9, 3]), facing, true), palms[1], 1 - ramp(k, 0, 0.6)), mood: 0.7 })),
  ];
  const picked = start(steps, 4);
  return {
    ...script(steps, { x: X, mood: 0.7 }),
    scene(time) {
      const here = pop(time, 0.3, 99);
      const shade = shadow(SPOT[0], 17 * Math.min(1, here), 0.45 * (1 - ramp(time, picked, picked + 0.3)) + 0.001);
      if (time >= picked) return [shade];
      const rings = time > 0.8 ? time - 0.8 : 0;
      const shake = rings ? 0.12 * Math.sin(rings * 46) * (rings % 0.9 < 0.6 ? 1 : 0) : 0;
      return [shade, ...sized(phone(SPOT, turned(ROOM, [0, 0, shake]), false), SPOT, here), ...(rings ? [...ringing([SPOT[0], 21, 0], (rings / 0.9) % 1), ...ringing([SPOT[0], 21, 0], (rings / 0.9 + 0.5) % 1)] : [])];
    },
  };
}

/** Group calls: a wave, and two teammates walk in to join. */
function group(): StageAct {
  const talk = (x: number, time: number, yaw: number, on: (k: number) => boolean): Step => step(time, (k) => ({ x, yaw, head: [0.04 * Math.sin(k * 24), 0, 0], hands: [[8, -10, 14 + 4 * Math.sin(k * 15)], HANG], mood: 0.5, speak: on(k) ? Math.max(0, Math.sin(k * 60)) * 0.6 : 0 }));
  const steps: Step[] = [
    walk(OUTSIDE, 0, 1.5, 1),
    wave(0, 1.3),
    step(0.5, () => ({ x: 0, yaw: 0, mood: 0.7 })),
    talk(0, 0.8, 0.1, () => true),
    step(0.9, (k) => ({ x: 0, yaw: 0.1, head: [0.08 * Math.sin(k * 14), 0.3 * Math.sin(k * 6), 0], mood: 0.6 })),
    cheer(0),
    wave(0, 1.1, 0.1),
  ];
  const mates = [-1, 1].map((side) => {
    const [out, at] = [side * 165, side * 48];
    return script(
      [
        step(1.9 + (side > 0 ? 0.25 : 0), () => ({ x: out, yaw: -side })),
        walk(out, at, 1.15, 1),
        step(side > 0 ? 0.55 : 0.8, () => ({ x: at, yaw: -side * 0.6, mood: 0.6 })),
        talk(at, 1.15, -side * 0.6, (k) => (side < 0 ? k < 0.45 : k > 0.5)),
        cheer(at),
        walk(at, out, 1.2, 1),
      ],
      { x: out },
    );
  });
  return {
    ...script(steps, { x: 0, mood: 0.7 }),
    scene: (time) =>
      mates.flatMap((mate, i) => {
        const pose = mate.poseAt(time);
        return Math.abs(pose.x) > 163 ? [] : [shadow(pose.x, 24, 0.45), ...person(pose, MATES[i], -12)];
      }),
  };
}

/** Meetings: a look at the watch, a run, and there just in time. */
function meetings(): StageAct {
  const X = -70;
  const GOAL = 42;
  const CLOCK = 86;
  const wrist: Vec = [-9, -3, 17];
  const watch = (palms: [Vec, Vec]) => [box(add(palms[0], [-5, -4, 1]), [7, 8, 7], PAINT.dark, ROOM, 3), box(add(palms[0], [-5, -2.5, 5]), [5, 5, 2], PAINT.sky, ROOM, 0.9, 0.5)];
  const fast = walk(X, GOAL, 0.75, 1.35);
  const steps: Step[] = [
    walk(OUTSIDE, X, 1.2, 1),
    step(1, (k) => {
      const e = ramp(k, 0, 0.3);
      return { x: X, yaw: 0.35, chest: [0.06 * e, 0, 0], head: [0.42 * e, -0.15 * e, 0], hands: [mixVec(HANG, wrist, e), HANG], hold: e > 0.4 ? watch : undefined, lids: 0.25 * e };
    }),
    // Late!
    step(0.5, (k) => ({ x: X, yaw: 0.6, lift: 12 * Math.sin(Math.PI * clamp(k * 1.7)), head: [-0.15, 0, 0], hands: [[17, 13, 6], [17, 13, 6]], mood: -0.6, speak: 0.8 })),
    holding(fast, (k) => {
      const pose = fast.pose(k);
      const swing = Math.cos((((GOAL - X) * k) / 1.35 / 50) * TURN);
      return { chest: [0.32, -0.25 * swing, 0], lift: 4 * Math.abs(swing), hands: [[7, -10, 6 - 17 * swing], [7, -10, 6 + 17 * swing]], feet: pose.feet?.map(([a, b, c]): Vec => [a, b * 1.7, c * 1.35]) as [Vec, Vec], mood: 0 };
    }),
    cheer(GOAL),
    step(0.9, (k) => ({ x: GOAL, yaw: 0.2, head: [0.1, 0, 0], hips: [0, -1.5 * Math.abs(Math.sin(k * 9)), 0], hands: [HANG, mixVec(HANG, aim({ yaw: 0.2, hips: [0, 0, 0], chest: [0, 0, 0] }, 1, [12 + 5 * Math.sin(k * 9), 97, 13]), ramp(k, 0, 0.3) - ramp(k, 0.75, 1))], mood: 0.6 })),
  ];
  const [run, there] = [start(steps, 3), start(steps, 4)];
  const act = script(steps, { x: GOAL, mood: 0.7 });
  return {
    ...act,
    scene: (time) => sized(clock(CLOCK, 0.72 + 0.03 * time + 0.2 * ramp(time, run, there), ramp(time, there, there + 0.45)), [CLOCK, 0, 0], pop(time, 0.5, act.total - 0.35)),
  };
}

/** Files: a heavy folder is carried in and dropped into the app. */
function files(): StageAct {
  const X = -22;
  const DROP: Vec = [22, 0, 6];
  const carry: [Vec, Vec] = [[4, -13, 21], [4, -13, 21]];
  const facing = turned(ROOM, [0, 0.3, 0]);
  const inArms = (lean = 0) => (palms: [Vec, Vec]) => folder(add(mixVec(palms[0], palms[1], 0.5), [9, -13, 6]), turned(ROOM, [0, 0.3, lean]));
  const slow = walk(OUTSIDE, X, 1.9, 0.8);
  const steps: Step[] = [
    holding(slow, (k) => ({ yaw: 0.95, chest: [-0.16, 0, 0.05 * Math.sin(k * 26)], hands: carry, hold: inArms(0.05 * Math.sin(k * 26)), mood: -0.1 })),
    step(0.5, (k) => ({ x: X, yaw: 0.95, chest: [-0.16 - 0.08 * Math.sin(Math.PI * k), 0, 0], hips: [0, -4 * Math.sin(Math.PI * k), 0], hands: [mixVec(carry[0], [4, -6, 23], k), mixVec(carry[1], [4, -6, 23], k)], hold: inArms(), mood: 0.2 })),
    step(1.5, (k) => ({ x: X, yaw: 0.95, chest: [0.2 * ramp(k, 0, 0.15) - 0.1 * ramp(k, 0.5, 0.8), 0, 0], head: [0.4 - 0.3 * ramp(k, 0.6, 0.9), 0, 0], hands: [mixVec([12, -4, 22], HANG, ramp(k, 0.15, 0.7)), mixVec([12, -4, 22], HANG, ramp(k, 0.15, 0.7))], mood: 0.4 })),
    // Dusts off the hands.
    step(1.1, (k) => {
      const clap = Math.sin(k * TURN * 3);
      const e = ramp(k, 0, 0.2) - ramp(k, 0.85, 1);
      return { x: X, yaw: 0.25, hands: [mixVec(HANG, [-7 - 0.5 * clap, -9 + 4 * clap, 18], e), mixVec(HANG, [-7 - 0.5 * clap, -9 - 4 * clap, 18], e)], head: [0.08, 0, 0], mood: 0.8 };
    }),
    cheer(X),
  ];
  const dropped = start(steps, 2);
  const before = { ...REST, x: X, ...steps[1].pose(1) } as Pose;
  const palms = palmsOf(before);
  const from = add(add(mixVec(palms[0], palms[1], 0.5), [9, -13, 6]), [X, 0, 0]);
  const act = script(steps, { x: X, mood: 0.7 });
  return {
    ...act,
    scene(time) {
      if (time < dropped) return [];
      const t = time - dropped;
      const fall = clamp(t / 0.3) ** 2;
      const sink = ramp(t, 0.5, 1.1);
      const sent = pop(t, 1.15, act.total - dropped - 0.35);
      return [
        ...(sink < 1 ? [shadow(DROP[0], 30 * (1 - 0.7 * sink), 0.45 * fall + 0.001)] : []),
        ...folder(mixVec(from, DROP, fall), facing, 1 - sink),
        ...sized([ball([DROP[0], 22, 0], ROOM, [16, 16, 4], PAINT.green), ...tick([DROP[0], 22, 5], 17, clamp((t - 1.3) / 0.4), PAINT.white)], [DROP[0], 0, 0], sent),
      ];
    },
  };
}


/** Productivity: a jump ticks the big box, and that calls for a dance. */
function productivity(): StageAct {
  const X = 2;
  const BOX = 50;
  const BEATS = 5;
  const steps: Step[] = [
    walk(OUTSIDE, X, 1.5, 1),
    step(0.6, (k) => ({ x: X, yaw: 0.9, head: [0.1 * Math.sin(k * 9), 0, 0], hands: [HANG, [-4, 6, 15]] })),
    step(0.35, (k) => ({ x: X, yaw: 0.9, hips: [0, -9 * k, 0], chest: [0.3 * k, 0.4 * k, 0], hands: [mixVec(HANG, [9, -12, 12], k), mixVec([-4, 6, 15], [9, 4, -14], k)], mood: 0.3 })),
    step(0.75, (k) => ({ x: X, yaw: 0.95, lift: 15 * Math.sin(Math.PI * clamp(k * 1.35)), chest: [0.2, -0.35 + 0.35 * k, 0], hands: [[9, -12, 6], mixVec(mixVec([9, 4, -14], [2, -10, 29], ramp(k, 0, 0.3)), [2, 9, 30], ramp(k, 0.35, 0.75))], feet: [[1, 7 * Math.sin(Math.PI * clamp(k * 1.35)), -7 * Math.sin(Math.PI * clamp(k * 1.35))], [0, 0, 0]], mood: 0.5 })),
    step(BEATS / 2.2, (k) => ({ x: X, yaw: 0, mood: 1, ...MOVES[0](k * BEATS) })),
  ];
  const hit = start(steps, 3) + 0.2;
  const act = script(steps, { x: X, yaw: 0.2, mood: 0.8 });
  return {
    ...act,
    scene(time) {
      const jolt = Math.max(0, 1 - Math.abs(time - hit - 0.25) / 0.25) * 0.06;
      return sized(checkbox(BOX, clamp((time - hit) / 0.4)), [BOX, 0, 0], pop(time, 0.4, act.total - 0.35) * (1 + jolt));
    },
  };
}

/** Settings: every pull of the lever gives the hoodie another colour. */
function settings(): StageAct {
  const X = -6;
  const LEVER = 48;
  const PULL = 0.95;
  const STAND = { yaw: 1.05, chest: [0.18, 0, 0] as Vec };
  const colours: [Vec, Vec][] = [[LOOK.top, LOOK.trim], [hex(0xe8743b), hex(0xbd5524)], [hex(0x2fa86f), hex(0x1f7d50)], [LOOK.top, LOOK.trim]];
  const wear = (i: number, k = 1): Look => ({ ...LOOK, top: mixVec(colours[i][0], colours[i + 1][0], k), trim: mixVec(colours[i][1], colours[i + 1][1], k) });
  /** The lever goes down in the first half of a pull, and swings back by itself. */
  const down = (k: number) => ramp(k, 0.12, 0.45) - ramp(k, 0.62, 0.9);
  const pull = (i: number): Step => step(PULL, (k) => {
    const d = down(k);
    const body = { ...STAND, chest: [0.18 - 0.4 * d, 0, 0] as Vec, hips: [-5 * d, -5 * d, 0] as Vec };
    const [x, y] = knob(LEVER, d);
    const at: Vec = [x - X - 1, y, 3];
    return { x: X, ...body, head: [0.1 - 0.2 * d, 0, 0], hands: [aim(body, 0, add(at, [0, -5, -5])), aim(body, 1, at)], look: wear(i, ramp(k, 0.4, 0.58)), mood: 0.3 + 0.5 * d };
  });
  const admire = (i: number, time: number): Step => step(time, (k) => {
    const e = Math.sin(Math.PI * k);
    return { x: X, yaw: mix(1.05, 0.05, ramp(k, 0, 0.3) - ramp(k, 0.75, 1)), head: [0.45 * e, 0.25 * Math.sin(k * TURN), 0], hands: [mixVec(HANG, [13, -20, 8], e), mixVec(HANG, [13, -20, 8], e)], look: wear(i), mood: 0.8 };
  });
  const steps: Step[] = [walk(OUTSIDE, X, 1.5, 1), pull(0), admire(0, 0.9), pull(1), admire(1, 0.9), pull(2), cheer(X)];
  const pulls = [1, 3, 5].map((i) => start(steps, i));
  const act = script(steps, { x: X, yaw: 0.2, mood: 0.7 });
  return {
    ...act,
    scene(time) {
      const done = pulls.filter((from) => time > from + PULL * 0.45).length;
      const now = pulls.findLast((from) => time >= from) ?? Infinity;
      const k = clamp((time - now) / PULL);
      return sized(lever(LEVER, time < now ? 0 : down(k), colours[done][0]), [LEVER, 0, 0], pop(time, 0.4, act.total - 0.35));
    },
  };
}

export const ACTS: Record<FeatureDetailSlug, () => StageAct> = {
  messaging,
  "voice-video": calling,
  "group-calls": group,
  meetings,
  "file-sharing": files,
  productivity,
  settings,
};
