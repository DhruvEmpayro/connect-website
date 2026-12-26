import { add, aim, bar, LOOK, minus, times, type Pose, type Vec } from "@/components/ui/jumperBody";
import { HANG, holding, MATES, OUTSIDE, pop, start, step, wave, type StageAct } from "@/components/ui/jumperKit";
import { key, keyhole, KEY_WAY, padlock, person, shadow, sized, torch } from "@/components/ui/jumperProps";
import { cheer, clamp, mix, mixVec, ramp, script, TURN, walk, type Step } from "@/components/ui/jumperStory";

/** Scenes for the closing boxes of the plain pages, and for the page that is not there. */

/** Partner: two people shake hands, then a high five. */
function partner(): StageAct {
  const D = 23;
  const other = MATES[1];
  const meet = (side: 1 | -1): Step[] => {
    const x = side * D;
    const yaw = -side * 1.15;
    // The hand on our side of the picture, so that both can be seen.
    const near = side < 0 ? 0 : 1;
    const hands = (hand: Vec): [Vec, Vec] => (near ? [HANG, hand] : [hand, HANG]);
    const body = { yaw, hips: [0, 0, 0] as Vec, chest: [0.08, 0, 0] as Vec };
    const to = (y: number) => aim(body, near, [-x, y, 8]);
    return [
      step(0.35, (k) => ({ x, ...body, hands: hands(mixVec(HANG, to(60), ramp(k, 0, 1))), mood: 0.6 })),
      step(1.3, (k) => ({ x, ...body, head: [0.05 * Math.sin(k * 20), 0, 0], hands: hands(to(60 + 4 * Math.sin(k * TURN * 3))), mood: 0.7 })),
      step(0.4, (k) => ({ x, ...body, hips: [0, -9 * ramp(k, 0, 1), 0], hands: hands(mixVec(to(60), [8, -22, -12], ramp(k, 0, 1))), mood: 0.7 })),
      step(0.6, (k) => ({ x, ...body, lift: 16 * Math.sin(Math.PI * k), hips: [0, -9 * (1 - ramp(k, 0, 0.25)), 0], head: [-0.2, 0, 0], hands: hands(mixVec([8, -22, -12], to(93), ramp(k, 0, 0.45) - 0.5 * ramp(k, 0.7, 1))), feet: [[0, 6 * Math.sin(Math.PI * k), -6], [0, 2, 0]], mood: 1 })),
      step(0.35, (k) => ({ x, ...body, hips: [0, -4 * Math.sin(Math.PI * k), 0], mood: 0.9 })),
    ];
  };
  const steps = [walk(OUTSIDE, -D, 1.35, 1), ...meet(-1), wave(-D, 1.95, 0.7)];
  const mate = script([walk(-OUTSIDE, D, 1.35, 1), ...meet(1), wave(D, 0.7, -0.7), walk(D, -OUTSIDE, 1.2, 1)], { x: -OUTSIDE });
  return {
    ...script(steps, { x: -D, yaw: 0.3, mood: 0.7 }),
    scene(time) {
      const pose = mate.poseAt(time);
      return Math.abs(pose.x) > 163 ? [] : [shadow(pose.x, 24), ...person(pose, other)];
    },
  };
}

/** About: the team comes one after another, and everyone waves. */
function team(): StageAct {
  const PLACES = [-44, 44, -86, 86];
  const LAST = 1 + 4 * 0.5 + 1.1;
  const steps = [walk(OUTSIDE, 0, 1.3, 1), wave(0, LAST - 1.3 - 0.4), step(0.4, () => ({ x: 0, yaw: 0, mood: 0.7 })), cheer(0), wave(0, 1.3, 0)];
  const mates = PLACES.map((at, i) => {
    const side = Math.sign(at);
    const [from, begin] = [side * 165, 1 + i * 0.5];
    const time = Math.abs(from - at) / 118;
    return script(
      [step(begin, () => ({ x: from, yaw: -side })), walk(from, at, time, 1), step(LAST - begin - time, () => ({ x: at, yaw: -side * 0.4, mood: 0.6 })), cheer(at), wave(at, 1.3, 0, i * 1.7), walk(at, from, time, 1)],
      { x: from },
    );
  });
  const act = script([...steps, step(0.9, (k) => ({ x: 0, yaw: 0.1, head: [0, 0.5 * Math.sin(k * TURN), 0], mood: 0.7 }))], { x: 0, mood: 0.7 });
  return {
    ...act,
    scene: (time) =>
      mates.flatMap((mate, i) => {
        const pose = mate.poseAt(time);
        return Math.abs(pose.x) > 163 ? [] : [shadow(pose.x, 24), ...person(pose, MATES[i], i > 1 ? -24 : -12)];
      }),
  };
}

/** Security: a big lock is shut with a key, and gets a thumbs up. */
function lock(): StageAct {
  const X = 2;
  const LOCK = 56;
  const body = { yaw: 0.95, hips: [2, -9, -3] as Vec, chest: [0.5, 0, 0] as Vec };
  const hole = add(keyhole(LOCK), [-X, 0, 0]);
  const palmAt = (far: number) => minus(hole, times(KEY_WAY, far));
  const carry: Vec = [4, -10, 18];
  const inHand = (roll: number) => (palms: [Vec, Vec]) => key(add(palms[1], times(KEY_WAY, 2)), KEY_WAY, roll);
  const reach = (far: number) => aim(body, 1, palmAt(far));
  const came = walk(OUTSIDE, X, 1.6, 1);
  const thumb = (palms: [Vec, Vec]) => [bar(palms[1], add(palms[1], [0, 8.5, 1]), 1.9, 1.7, LOOK.skin)];
  const steps: Step[] = [
    holding(came, () => ({ hands: [HANG, carry], hold: inHand(0) })),
    step(0.5, (k) => ({ x: X, yaw: mix(1.15, body.yaw, k), hips: mixVec([0, 0, 0], body.hips, k), chest: mixVec([0, 0, 0], body.chest, k), head: [0.25 * k, 0, 0], hands: [HANG, mixVec(carry, reach(30), ramp(k, 0, 1))], hold: inHand(0) })),
    step(0.35, (k) => ({ x: X, ...body, head: [0.25, 0, 0], hands: [HANG, reach(30 - 13 * ramp(k, 0, 1))], hold: inHand(0) })),
    step(0.5, (k) => ({ x: X, ...body, chest: [0.5, 0, 0.12 * Math.sin(Math.PI * k)], head: [0.25, 0, 0.1 * Math.sin(Math.PI * k)], hands: [HANG, reach(17)], hold: inHand(1.6 * ramp(k, 0, 1)), mood: 0.3 })),
    step(0.5, (k) => ({ x: X, ...body, head: [0.1, 0, 0], hands: [HANG, reach(17 + 12 * ramp(k, 0, 1))], hold: (palms) => sized(inHand(1.6)(palms), palms[1], 1 - ramp(k, 0.5, 1)), mood: 0.6 })),
    step(1.9, (k) => {
      const e = ramp(k, 0, 0.16);
      return { x: X, yaw: 0.15, lift: 7 * Math.sin(Math.PI * clamp((k - 0.05) * 6)), head: [0, 0, 0.1 * Math.sin(k * 9)], hands: [mixVec(HANG, [9, -20, 0], e), mixVec(HANG, [9, -3, 21], e - ramp(k, 0.88, 1))], hold: k > 0.1 && k < 0.92 ? thumb : undefined, mood: 0.8 };
    }),
  ];
  const turned = start(steps, 3) + 0.25;
  const act = script(steps, { x: X, mood: 0.7 });
  return { ...act, scene: (time) => sized(padlock(LOCK, ramp(time, turned, turned + 0.3)), [LOCK, 0, 0], pop(time, 0.4, act.total - 0.35)) };
}

/** Not found: looks for the page with a torch, gives up, and shows the way home. */
function lost(): StageAct {
  const shine = (yaw: number, sweep = 0): Partial<Pose> => ({ hands: [HANG, [3, -6 + 5 * sweep, 21]], hold: (palms) => torch(palms[1], [Math.sin(yaw), -0.12 + 0.3 * sweep, Math.cos(yaw) * 0.4]) });
  const seek = (from: number, to: number, time: number) => holding(walk(from, to, time, 0.8), (k) => ({ ...shine(to > from ? 1.15 : -1.15, Math.sin(k * 9)), chest: [0.14, 0, 0], head: [0.1, 0.2 * Math.sin(k * 11), 0], mood: 0 }));
  const look = (x: number, side: 1 | -1) => step(0.9, (k) => ({ x, yaw: side * 1, chest: [0.25, 0, 0], hips: [0, -5, 0], head: [0.1, 0.35 * Math.sin(k * TURN), 0], ...shine(side, Math.sin(k * TURN)), mood: -0.1 }));
  const steps: Step[] = [
    seek(OUTSIDE, -72, 1.1),
    look(-72, -1),
    seek(-72, 52, 1.35),
    look(52, 1),
    seek(52, 0, 0.7),
    // Shrugs, with open hands.
    step(1.3, (k) => {
      const e = ramp(k, 0, 0.2) - ramp(k, 0.8, 1);
      return { x: 0, yaw: 0, hips: [0, -2 * e, 0], head: [0, 0, 0.22 * e], hands: [mixVec(HANG, [18, -12, 9], e), mixVec(HANG, [18, -12, 9], e)], mood: -0.5 };
    }),
    // That way!
    step(1.7, (k) => {
      const e = ramp(k, 0, 0.15) - ramp(k, 0.9, 1);
      const poke = 1.5 * Math.sin(k * 24);
      return { x: 0, yaw: -0.3 * e, lift: 8 * Math.sin(Math.PI * clamp(k * 5)), chest: [0, 0, -0.08 * e], head: [-0.3 * e, -0.35 * e, 0], hands: [mixVec(HANG, [19 + poke, 24 + poke, 8], e), mixVec(HANG, [9, -20, 0], e)], mood: 0.8 };
    }),
  ];
  return { ...script(steps, { x: 0, mood: 0.6 }), scene: () => [] };
}

export const SCENES = { partner, team, lock, lost };
export type SceneName = keyof typeof SCENES;
