import { arc, type Vec } from "@/components/home/globe";

/* Messages as comets: each flies along its route with a glowing tail, lands with a ripple, then a reply flies back. */

type Point = { x: number; y: number; seen: boolean };
export type Camera = { view: (p: Vec) => Vec; cx: number; cy: number; radius: number };

/** The colours of the Connect logo. */
const COLOURS = ["#ff6a3d", "#ffc93c", "#3ddc84", "#38bdf8"];
const STEPS = 72;
const CYCLE = 3600; // ms from one take-off to the next
const FLIGHT = 0.7; // share of the cycle spent flying; the rest is the tail catching up and the ripple
const TAIL = 0.42; // tail length as a share of the route
const PIECES = 26;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

export function createMessages(cities: Vec[], pairs: number[][]) {
  const routes = pairs.map(([a, b]) => ({ path: arc(cities[a], cities[b], STEPS), ends: [cities[a], cities[b]] }));

  return function drawMessages(ctx: CanvasRenderingContext2D, { view, cx, cy, radius }: Camera, now: number) {
    // Grows with the globe, but slower, so lines stay fine when the camera is close.
    const unit = Math.max(1, Math.sqrt(radius / 530) * 1.25);
    const place = (p: Vec): Point => {
      const [x, y, z] = view(p);
      // In front of the globe, or lifted clear of its edge.
      return { x: cx + x * radius, y: cy - y * radius, seen: z > 0 || x * x + y * y > 1 };
    };

    routes.forEach(({ path, ends }, r) => {
      const colour = COLOURS[r % COLOURS.length];
      const points = path.map(place);
      const clock = now / CYCLE + r * 0.37;
      const back = Math.floor(clock) % 2 === 1;
      const flown = (clock % 1) / FLIGHT;
      const head = smooth(clamp(flown));
      const tail = smooth(clamp(flown - TAIL));

      const at = (t: number): Point => {
        const f = (back ? 1 - t : t) * STEPS;
        const i = Math.min(STEPS - 1, Math.floor(f));
        const [a, b] = [points[i], points[i + 1]];
        return { x: a.x + (b.x - a.x) * (f - i), y: a.y + (b.y - a.y) * (f - i), seen: a.seen && b.seen };
      };

      thread(ctx, points, colour, unit);
      comet(ctx, at, tail, head, colour, unit);
      if (flown < 1) {
        const tip = at(head);
        // Pops up on take-off and shrinks into the city on landing.
        if (tip.seen) bubble(ctx, tip, unit * 7.5 * clamp(Math.min(flown, 1 - flown) * 9), colour);
      } else {
        const city = ends[back ? 0 : 1];
        // Fades out near the edge of the globe, where rings would stand on end.
        const facing = clamp(view(city)[2] * 5 - 0.7);
        if (facing) ripple(ctx, city, place, (flown - 1) / (1 / FLIGHT - 1), colour, unit, facing);
      }
    });
    ctx.globalAlpha = 1;
  };
}

/** The route itself, as a hairline. */
function thread(ctx: CanvasRenderingContext2D, points: Point[], colour: string, unit: number) {
  ctx.strokeStyle = colour;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = unit * 0.7;
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i && p.seen && points[i - 1].seen) ctx.lineTo(p.x, p.y);
    else ctx.moveTo(p.x, p.y);
  });
  ctx.stroke();
}

/** A tail that widens and brightens towards the head: soft glow, colour, then a white-hot core. */
function comet(ctx: CanvasRenderingContext2D, at: (t: number) => Point, tail: number, head: number, colour: string, unit: number) {
  if (head - tail < 0.002) return;
  const trail = Array.from({ length: PIECES + 1 }, (_, i) => at(tail + ((head - tail) * i) / PIECES));
  for (const [width, strength, stroke] of [
    [6, 0.22, colour],
    [2.4, 0.95, colour],
    [0.9, 0.9, "#fff"],
  ] as const) {
    ctx.strokeStyle = stroke;
    for (let i = 1; i <= PIECES; i++) {
      const [a, b] = [trail[i - 1], trail[i]];
      if (!a.seen || !b.seen) continue;
      const k = i / PIECES;
      ctx.globalAlpha = k * k * strength;
      ctx.lineWidth = unit * width * (0.2 + k * 0.8);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }
}

/** A chat bubble with three dots, `size` from its middle to its side. */
function bubble(ctx: CanvasRenderingContext2D, { x, y }: Point, size: number, colour: string) {
  if (size < 0.5) return;
  const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 2.8);
  glow.addColorStop(0, colour);
  glow.addColorStop(1, `${colour}00`);
  ctx.fillStyle = glow;
  ctx.globalAlpha = 0.75;
  ctx.fillRect(x - size * 2.8, y - size * 2.8, size * 5.6, size * 5.6);

  ctx.globalAlpha = 1;
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(x - size, y - size * 0.8, size * 2, size * 1.5, size * 0.55);
  ctx.moveTo(x - size * 0.55, y + size * 0.6);
  ctx.lineTo(x - size * 0.6, y + size * 1.2);
  ctx.lineTo(x + size * 0.15, y + size * 0.6);
  ctx.fill();

  ctx.fillStyle = "#0f445a";
  for (const dx of [-0.48, 0, 0.48]) {
    ctx.beginPath();
    ctx.arc(x + dx * size, y - size * 0.05, size * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Three rings that spread over the ground around `city`; `t` runs 0 → 1. */
function ripple(ctx: CanvasRenderingContext2D, city: Vec, place: (p: Vec) => Point, t: number, colour: string, unit: number, strength: number) {
  const [x, y, z] = city;
  const flat = Math.hypot(x, z);
  const east: Vec = [z / flat, 0, -x / flat];
  const north: Vec = [(-x * y) / flat, flat, (-z * y) / flat];
  ctx.strokeStyle = colour;
  for (const delay of [0, 0.18, 0.36]) {
    const k = clamp((t - delay) / (1 - 0.36));
    if (k === 0 || k === 1) continue;
    const spread = 0.075 * (1 - (1 - k) * (1 - k));
    ctx.globalAlpha = (1 - k) * strength;
    ctx.lineWidth = unit * (1.8 - k);
    ctx.beginPath();
    for (let i = 0; i <= 36; i++) {
      const c = Math.cos((i / 18) * Math.PI) * spread;
      const s = Math.sin((i / 18) * Math.PI) * spread;
      const p = place([x + east[0] * c + north[0] * s, y + east[1] * c + north[1] * s, z + east[2] * c + north[2] * s]);
      if (i) ctx.lineTo(p.x, p.y);
      else ctx.moveTo(p.x, p.y);
    }
    ctx.stroke();
  }
}
