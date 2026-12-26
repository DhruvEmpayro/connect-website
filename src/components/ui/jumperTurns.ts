import { LOOK, type Piece, type Vec } from "@/components/ui/jumperBody";
import { HANG, pop, step } from "@/components/ui/jumperKit";
import { bulb, freeSign, rocket, sized } from "@/components/ui/jumperProps";
import { cheer, clamp, jump, mix, mixVec, ramp, script, TURN, wait, walk, type Script, type Step } from "@/components/ui/jumperStory";

/** What the small person does in one go on a `Performer`. `x` is in figure units from the middle of the picture. */
export type Turn = Script & { scene?: (time: number) => Piece[] };

/** Climbs up from behind the edge they stand on, and waves. */
export const climb = (x = 0): Turn =>
  script(
    [
      step(0.9, (k) => ({ x, yaw: 0, lift: -104 * (1 - ramp(k, 0, 0.45) * 0.42 - ramp(k, 0.55, 1) * 0.58), hands: [mixVec([9, 20, 9], HANG, ramp(k, 0.55, 1)), mixVec([9, 20, 9], HANG, ramp(k, 0.55, 1))], mood: 0.6 })),
      step(1.6, (k) => ({ x, yaw: -0.1, head: [0, -0.1, 0.07 * Math.sin(k * TURN)], hands: [mixVec(HANG, [15 + 7 * Math.sin(k * 26), 25, 5], ramp(k, 0, 0.2) - ramp(k, 0.8, 1)), HANG], mood: 0.8 })),
    ],
    { x, yaw: -0.25, mood: 0.5 },
  );

/** Runs along the top of the cards, with a leap on a longer way. */
function run(from: number, to: number): Step[] {
  const far = Math.abs(to - from);
  if (far < 6) return [];
  const steps = walk(from, to, Math.min(1.2, Math.max(0.35, far / 330)), 1.3);
  return [{ time: steps.time, pose: (k) => ({ ...steps.pose(k), lift: far > 120 ? 22 * Math.sin(Math.PI * clamp((k - 0.3) / 0.4)) : 0, mood: 0.6 }) }];
}

/** Pricing: stands on a plan and points down at it. */
export function pointAt(from: number, to: number): Turn {
  const pose = (k: number) => {
    const poke = Math.abs(Math.sin(k * TURN * 1.5));
    return { x: to, yaw: 0.1, hips: [0, -3 - 2 * poke, -4] as Vec, chest: [0.3, 0, 0.06] as Vec, head: [0.35, 0, 0.1] as Vec, hands: [[10, -19, 0], [13, -25 - 3 * poke, 15]] as [Vec, Vec], mood: 0.85 };
  };
  return script([...run(from, to), step(1.4, pose)], pose(1));
}

/** Pricing: yearly billing was chosen, and the person jumps for the saving. */
export const reachSaving = (from: number, to: number): Turn => script([...run(from, to), wait(to, 0.25, 1, 0.6), jump(to, 34, 0.9), cheer(to)], { x: to, yaw: 0, mood: 0.8 });

/** Pricing: back to monthly billing. Oh well. */
export const shrug = (x: number): Turn =>
  script(
    [step(1.3, (k) => {
      const e = ramp(k, 0, 0.2) - ramp(k, 0.8, 1);
      return { x, yaw: 0, head: [0.05, 0, 0.2 * e], hands: [mixVec(HANG, [18, -12, 9], e), mixVec(HANG, [18, -12, 9], e)], mood: -0.3 };
    })],
    { x, yaw: 0.1, mood: 0.3 },
  );

/** The launch offer: comes up with a board that says FREE, swings it, and holds it up. */
export function showFree(): Turn {
  const X = -14;
  const up: Vec = [11, 16, 9];
  const swing = (time: number, k: number) => 0.16 * Math.sin(time * 5) * (1 - k);
  const sway = (k: number) => ({
    x: X, yaw: 0, lift: 5 * Math.abs(Math.sin(k * TURN * 2)) * (1 - ramp(k, 0.8, 1)), chest: [0, 0, swing(k * 4, ramp(k, 0.75, 1)) * 0.5] as Vec, head: [-0.05, 0, swing(k * 4, ramp(k, 0.75, 1))] as Vec,
    hands: [mixVec([9, -20, 0], [15 + 6 * Math.sin(k * 40), 24, 5], ramp(k, 0.1, 0.2) - ramp(k, 0.5, 0.6)), up] as [Vec, Vec],
    hold: (palms: [Vec, Vec]) => freeSign(palms[1], swing(k * 4, ramp(k, 0.75, 1))), mood: 0.9,
  });
  return script(
    [step(0.9, (k) => ({ x: X, yaw: 0, lift: -130 * (1 - ramp(k, 0, 1)), hands: [[9, -20, 0], up], hold: (palms) => freeSign(palms[1], 0), mood: 0.8 })), step(4, sway)],
    { ...sway(1), mood: 0.7 },
  );
}

/** FAQ: thinks while the answer is being typed, then a light goes on. */
export function idea(): Turn {
  const chin: Vec = [-5, 3, 14];
  const act = script(
    [
      step(1.05, (k) => {
        const e = ramp(k, 0, 0.25);
        return { x: 0, yaw: 0.25, chest: [0.04, 0, 0.05 * e], head: [-0.16 * e, 0.3 * Math.sin(k * 7), 0.14 * e], hands: [mixVec(HANG, [-8, -12, 15], e), mixVec(HANG, chin, e)], mood: 0 };
      }),
      step(0.5, (k) => ({ x: 0, yaw: 0.1, lift: 10 * Math.sin(Math.PI * k), head: [-0.1, 0, 0], hands: [mixVec([-8, -12, 15], HANG, k), mixVec(chin, [13, 23, 6], ramp(k, 0, 0.6))], mood: 1 })),
      step(1.9, (k) => ({ x: 0, yaw: 0.1, head: [0.05 * Math.sin(k * 20), 0, 0], hands: [HANG, mixVec([13, 23, 6], HANG, ramp(k, 0.55, 0.8))], mood: 0.8 })),
    ],
    { x: 0, yaw: 0.2, mood: 0.5 },
  );
  return { ...act, scene: (time) => sized(bulb([0, 119, 0], 0.5 + 0.5 * Math.sin(time * 9)), [0, 106, 0], pop(time, 1.05, act.total - 0.4)) };
}

/** Back to top: up in a rocket, arms in the air. */
export function ride(): Turn {
  const rider = { ...LOOK, bust: true };
  const pose = (k: number) => ({ x: 0, yaw: 0.15 * Math.sin(k * 14), head: [-0.2, 0, 0.06 * Math.sin(k * 30)] as Vec, hands: [mixVec([8, 0, 14], [13, 27, 4], ramp(k, 0, 0.2)), mixVec([8, 0, 14], [13, 27, 4], ramp(k, 0, 0.2))] as [Vec, Vec], mood: 1, look: rider });
  return { ...script([step(2.4, pose)], pose(1)), scene: rocket };
}

/** The menu on phones: looks over the edge and waves, then keeps an eye on things. */
export function peek(): Turn {
  const pose = (k: number) => {
    const up = ramp(k, 0, 0.2) + 0.06 * Math.sin(Math.PI * clamp(k * 3.2));
    const hello = ramp(k, 0.2, 0.3) - ramp(k, 0.75, 0.85);
    return { x: 0, yaw: -0.15, lift: mix(-110, -46, up), head: [0, -0.15, 0.1 * Math.sin(k * 13) * hello] as Vec, chest: [0, 0, -0.06] as Vec, hands: [mixVec([8, -14, 12], [14 + 7 * Math.sin(k * 40), 25, 5], hello), [8, -14, 12]] as [Vec, Vec], mood: mix(0.6, 0.85, hello) };
  };
  return script([step(2.6, pose)], pose(1));
}
