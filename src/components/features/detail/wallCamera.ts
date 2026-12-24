import { between, clamp } from "@/components/features/overview/tourTimeline";

/*
 * Timeline, in units of one capability:
 *   -LEAD → 0        the whole wall is asleep; the full stop of the title jumps to the first screen and the camera dives in
 *   i → i + TURN     capability i fills the stage
 *   i + TURN → i + 1 the camera pulls back, the dot wakes the next screen, the camera dives in there
 *   count - TURN →   the camera pulls all the way back: every screen is live, and the dot returns to the title
 */
export const LEAD = 1;
export const TURN = 0.5;
export const totalFor = (count: number) => LEAD + count + 0.35;

/** Sizes in px. `dot` is the title's full stop, from the middle of the app. */
export type Stage = { vw: number; w: number; h: number; top: number; room: number; dot: Point };
type Point = { x: number; y: number };

/** Where the dot lands on a sleeping screen, as a fraction of its height. */
export const SOCKET_Y = 0.68;
/** Where the "Live" tag's dot sits on a screen. */
const TAG = { x: 0.9, y: 0 };
/** How far the camera pulls back between two capabilities. */
const MIDWAY = 0.5;

const GAP_X = 1.1;
const GAP_Y = 1.16;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const rowsFor = (count: number) => (count <= 4 ? 1 : 2);
const colsFor = (count: number) => Math.ceil(count / rowsFor(count));

/** A screen's place on the wall. The second row runs backwards, so the next screen is always a neighbour. */
function placeOf(i: number, count: number, s: Stage): Point {
  const cols = colsFor(count);
  const first = i < cols;
  const col = first ? i - (cols - 1) / 2 : (count - cols - 1) / 2 - (i - cols);
  const row = rowsFor(count) === 1 ? 0 : first ? -0.5 : 0.5;
  return { x: col * s.w * GAP_X, y: row * s.h * GAP_Y };
}

/** `focus` is the screen the camera belongs to, `pull` how far it is away from it: 0 → 1. */
export type View = { at: Point; zoom: number; shiftY: number; pull: number; focus: number };

export function viewAt(u: number, count: number, s: Stage): View {
  const last = count - 1;
  const wide = 1 - between(u, -0.42, -0.02) + between(u, last + TURN, last + TURN + 0.42);
  if (u < 0 || u > last + TURN) {
    // The whole wall fits between the title and the bottom of the page.
    const all = Math.min((s.vw * 0.88) / (colsFor(count) * GAP_X * s.w), s.room / (rowsFor(count) * GAP_Y * s.h));
    const focus = u < 0 ? 0 : last;
    const place = placeOf(focus, count, s);
    const zoom = all ** wide;
    // The screen moves straight to the middle while it grows.
    const away = (all * wide) / zoom;
    return { at: { x: place.x * (1 - away), y: place.y * (1 - away) }, zoom, shiftY: (s.top + s.room / 2 - s.h / 2) * wide, pull: wide, focus };
  }
  const i = Math.min(last, Math.floor(u));
  const k = i === last ? 0 : clamp((u - i - TURN) / (1 - TURN));
  const pull = between(k, 0, 0.36) * (1 - between(k, 0.64, 1));
  const from = placeOf(i, count, s);
  const to = placeOf(Math.min(last, i + 1), count, s);
  const pan = between(k, 0.2, 0.8);
  return { at: { x: mix(from.x, to.x, pan), y: mix(from.y, to.y, pan) }, zoom: MIDWAY ** pull, shiftY: 0, pull, focus: k < 0.5 ? i : i + 1 };
}

/** A point of screen i, given as fractions of its size, in px from the middle of the app. */
function pointOn(i: number, fx: number, fy: number, view: View, count: number, s: Stage): Point {
  const place = placeOf(i, count, s);
  return { x: (place.x + (fx - 0.5) * s.w - view.at.x) * view.zoom, y: (place.y + (fy - 0.5) * s.h - view.at.y) * view.zoom + view.shiftY };
}

/** The wall is curved: seen from afar, its outer screens turn towards you. */
export function screenTransform(i: number, u: number, count: number, s: Stage) {
  const view = viewAt(u, count, s);
  if (view.pull === 0 && view.focus === i) return "none";
  const { x, y } = pointOn(i, 0.5, 0.5, view, count, s);
  const side = Math.max(-1.5, Math.min(1.5, x / (s.vw / 2))) * view.pull;
  // A screen gives way a little when the dot lands on it.
  const hit = u - wokenAt(i);
  const dip = hit > 0 && hit < 0.12 ? Math.sin((hit / 0.12) * Math.PI) * 0.06 : 0;
  return `perspective(1600px) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${(side * side * 70).toFixed(2)}px) rotateY(${(side * -24).toFixed(2)}deg) scale(${(view.zoom * (1 - dip)).toFixed(4)})`;
}

/** The moment the dot lands on screen i. */
export const wokenAt = (i: number) => (i === 0 ? -0.48 : i - 0.24);
/** 0 asleep → 1 live. */
export const awakeAt = (u: number, i: number) => between(u, wokenAt(i), wokenAt(i) + 0.2);

const FLIGHT = 0.18;
/** The first jump is longer, and so is the last one, back into the title. */
const flights = (count: number) =>
  Array.from({ length: count + 1 }, (_, i) => (i === 0 ? { from: wokenAt(0) - 0.34, to: wokenAt(0) } : i === count ? { from: count - 0.2, to: count + 0.14 } : { from: wokenAt(i) - FLIGHT, to: wokenAt(i) }));

/** The dot on its way, in px from the middle of the app. `lag` puts its tail behind it. */
export function dotAt(u: number, count: number, s: Stage, lag = 0) {
  const all = flights(count);
  const home = { ...s.dot, size: 1, opacity: lag ? 0 : 1 };
  if (u <= all[0].from || u >= all[count].to) return home;
  const n = all.findIndex((f) => u > f.from && u < f.to + 0.07);
  if (n < 0) return { x: 0, y: 0, size: 1, opacity: 0 };
  const { from, to } = all[n];
  const raw = clamp((u - from) / (to - from) - lag);
  if (lag && (raw === 0 || u >= to)) return { ...home, opacity: 0 };
  const view = viewAt(u, count, s);
  const start = n === 0 ? s.dot : pointOn(n - 1, TAG.x, TAG.y, view, count, s);
  const end = n === count ? s.dot : pointOn(n, 0.5, SOCKET_Y, view, count, s);
  const t = raw * raw * (3 - 2 * raw);
  const lift = Math.min(170, 70 + Math.abs(end.x - start.x) * 0.2) * 4 * t * (1 - t);
  const landed = n < count ? clamp((u - to) / 0.07) : 0;
  const size = 1 + Math.sin(Math.PI * t) * 0.9 + (n < count ? t * 0.8 : 0) + landed * 2;
  return { x: mix(start.x, end.x, t), y: mix(start.y, end.y, t) - lift, size, opacity: (1 - landed) * (1 - lag * 2.6) };
}

/** The title: there at the start, back at the end. */
export const titleAt = (u: number, count: number) => 1 - between(u, -0.4, -0.2) + between(u, count - 0.32, count - 0.1);
