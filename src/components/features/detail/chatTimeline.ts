import { between, clamp } from "@/components/features/overview/tourTimeline";

/*
 * Time `u` counts modules. The chat window comes up before 0; module i is asked for and answered from i to i + 1.
 * `t` below is the time inside one module.
 */

export const LEAD = 0.75;
export const TAIL = 0.8;
export const lengthOf = (count: number) => LEAD + count - 1 + TAIL;
/** A module is fully answered here, so this is where its button lands. */
export const ANSWERED = 0.72;

/** The window: 0 lying down, 1 upright. */
export const standAt = (u: number) => between(u, -LEAD - 0.45, -0.2);
export const activeAt = (u: number, count: number) => Math.min(count - 1, Math.max(0, Math.floor(u + 0.1)));

/** Share of the question that is typed; nothing once it is sent. */
export const typedAt = (t: number) => (t < 0.12 ? clamp((t + 0.1) / 0.19) : 0);
/** The send button being pressed. */
export const pressAt = (t: number) => Math.sin(clamp((t - 0.09) / 0.06) * Math.PI);
/** The question: 0 in the message box, 1 in its place. */
export const sentAt = (t: number) => between(t, 0.12, 0.21);
/** "typing…": it grows, swells and bursts into the answers. */
export const dotsAt = (t: number) => ({ scale: between(t, 0.2, 0.25) + between(t, 0.31, 0.37) * 0.7, opacity: between(t, 0.2, 0.22) * (1 - between(t, 0.345, 0.375)) });
export const ringAt = (t: number) => clamp((t - 0.35) / 0.12);
/** Answer `order` of `total`: 0 in the typing bubble, 1 in its place, a little past it on the way. */
export const answerAt = (t: number, order: number, total: number) => {
  const k = clamp((t - 0.35 - (order / total) * 0.12) / 0.15);
  return k === 1 ? 1 : 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
};
export const reactionAt = (t: number, order: number) => {
  const k = clamp((t - 0.62 - order * 0.008) / 0.05);
  return k + Math.sin(k * Math.PI) * 0.45;
};
/** The conversation moves up and away before the next question. */
export const leaveAt = (t: number, order: number) => between(t, 0.85 + order * 0.007, 0.93 + order * 0.007);

/** 0 being asked, 1 Connect is typing, 2 answered. */
export const phaseAt = (t: number) => (t < 0.2 ? 0 : t < 0.36 ? 1 : 2);
