/* Helpers for pencil ink drawn in percentages of the shared screen (an SVG with viewBox 0 0 100 100). */

export const ease = (x) => x * x * (3 - 2 * x);
export const span = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const lerp = (a, b, k) => a + (b - a) * k;

export const toPath = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");

export const arc = (cx, cy, rx, ry, from, to, n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });

export const quad = ([x0, y0], [x1, y1], [x2, y2], n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2];
  });

/** Point a fraction `f` (0–1) of the way along a polyline of evenly spaced samples. */
export const pointAt = (pts, f) => {
  const k = f * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(k));
  const r = k - i;
  return [lerp(pts[i][0], pts[i + 1][0], r), lerp(pts[i][1], pts[i + 1][1], r)];
};

/** The first fraction `f` of a polyline, as a path. */
export const drawnPath = (pts, f) => (f <= 0 ? "" : toPath([...pts.slice(0, Math.floor(f * (pts.length - 1)) + 1), pointAt(pts, f)]));

/** Where a pen is at time `v`: gliding from `start` to each stroke's first point, then at the head of the line being drawn. */
export const penAt = (v, strokes, start = strokes[0].pts[0]) => {
  let at = start;
  let since = 0;
  for (const { pts, from, to } of strokes) {
    if (v < from) {
      const k = ease(span(v, since, from));
      return [lerp(at[0], pts[0][0], k), lerp(at[1], pts[0][1], k)];
    }
    if (v < to) return pointAt(pts, ease(span(v, from, to)));
    at = pts[pts.length - 1];
    since = to;
  }
  return at;
};
