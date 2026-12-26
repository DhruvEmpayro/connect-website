import { bodyOf, hex, type Look, type Piece, type Pose, type Vec } from "@/components/ui/jumperBody";
import { clamp, mixVec, ramp, REST, type Script, type Step } from "@/components/ui/jumperStory";

/**
 * A short scene about the page, played before the jumps for the buttons.
 * `x` in the poses and all places in the scene are figure units from the middle of the stage. Nothing goes further out than `HALF`.
 */
export type StageAct = Script & { scene: (time: number) => Piece[] };

/** Half the width of the stage, and the place outside its soft edge where people come from. */
export const HALF = 200;
export const OUTSIDE = -165;

export const HANG = REST.hands[0];
export const step = (time: number, pose: Step["pose"]): Step => ({ time, pose });
/** Comes in at once and goes out again, with a small bounce on the way in. */
export const pop = (time: number, from: number, to: number) => {
  const k = clamp((time - from) / 0.4);
  return k * (1 + 0.9 * Math.sin(k * Math.PI) * (1 - k)) * (1 - ramp(time, to, to + 0.3));
};
export const palmsOf = (pose: Pose) => {
  let found: [Vec, Vec] = [[0, 0, 0], [0, 0, 0]];
  bodyOf({ ...pose, hold: (palms) => ((found = palms), []) });
  return found;
};
/** The same step with something in the hands. */
export const holding = (from: Step, extra: (k: number) => Partial<Pose>): Step => ({ time: from.time, pose: (k) => ({ ...from.pose(k), ...extra(k) }) });
export const start = (steps: Step[], index: number) => steps.slice(0, index).reduce((sum, { time }) => sum + time, 0);

/** The rest of the team. */
export const MATES: Look[] = [
  { top: hex(0xef7d57), trim: hex(0xc95d3a), hair: hex(0x5a2f1d), skin: hex(0xf0c09a), long: true },
  { top: hex(0xf3b63f), trim: hex(0xcf9222), hair: hex(0x1f1a18), skin: hex(0xb97a50), headset: true },
  { top: hex(0x2fa86f), trim: hex(0x1f7d50), hair: hex(0x2b2320), skin: hex(0xe7ae86) },
  { top: hex(0x8a63c9), trim: hex(0x6a47a5), hair: hex(0x33241c), skin: hex(0xd99a6c), long: true },
];

/** Stands and waves with one hand. */
export const wave = (x: number, time: number, yaw = 0.1, from = 0): Step =>
  step(time, (k) => {
    const up = ramp(k, 0, 0.2) - ramp(k, 0.8, 1);
    return { x, yaw, head: [-0.08, 0, 0.08 * Math.sin(k * 14 + from)], hands: [HANG, mixVec(HANG, [15 + 7 * Math.sin(k * time * 15 + from), 25, 5], up)], mood: 0.7 };
  });
