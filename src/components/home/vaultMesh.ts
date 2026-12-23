/* Shapes of the safe. Its front face is 2 units wide, centred on 0,0,0 and facing +z. */

type Vec = [number, number, number];
/** Radius, depth, and optionally squareness: 2 (default) is a circle, 10 a rounded square. */
type Ring = [r: number, z: number, square?: number];
type Place = (x: number, y: number, z: number) => Vec;

export type Paint = { colour: Vec; rough: number; kind: number };
/** How the shader treats a surface. */
const [PAINTED, BRUSHED, POLISHED, LOCKERS] = [0, 1, 2, 3];
const BODY: Paint = { colour: [0.012, 0.034, 0.048], rough: 0.3, kind: PAINTED };
const PETROL: Paint = { colour: [0.008, 0.075, 0.125], rough: 0.25, kind: PAINTED };
const STEEL: Paint = { colour: [0.62, 0.66, 0.69], rough: 0.4, kind: BRUSHED };
const CHROME: Paint = { colour: [0.78, 0.81, 0.83], rough: 0.12, kind: POLISHED };
const BRASS: Paint = { colour: [0.86, 0.6, 0.25], rough: 0.2, kind: POLISHED };
const WALL: Paint = { colour: [0.5, 0.42, 0.3], rough: 0.5, kind: LOCKERS };

export const HINGE: Vec = [-0.83, 0, 0.12];
export const FLOATS = 11; // position 3, normal 3, colour 3, rough, kind

const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec): Vec => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const inPlace: Place = (x, y, z) => [x, y, z];

/** Skins a row of rings. Edges between rings stay crisp unless `smooth`. */
function loft(out: number[], rings: Ring[], paint: Paint, { place = inPlace, sides = 96, smooth = false } = {}) {
  const points = rings.map(([r, z, square = 2]) =>
    Array.from({ length: sides }, (_, i) => {
      const [c, s] = [Math.cos((i / sides) * Math.PI * 2), Math.sin((i / sides) * Math.PI * 2)];
      const reach = r / (Math.abs(c) ** square + Math.abs(s) ** square) ** (1 / square);
      return place(c * reach, s * reach, z);
    }),
  );
  const last = rings.length - 1;
  for (let j = 0; j < last; j++) {
    const wide = rings[j][0] > rings[j + 1][0] ? points[j] : points[j + 1];
    const normals = [j, j + 1].map((row) => {
      const [a, b] = smooth ? [Math.max(0, row - 1), Math.min(last, row + 1)] : [j, j + 1];
      return wide.map((_, i) => unit(cross(sub(wide[(i + 1) % sides], wide[(i + sides - 1) % sides]), sub(points[b][i], points[a][i]))));
    });
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      for (const [row, k] of [[0, i], [1, i], [1, next], [0, i], [1, next], [0, next]]) {
        const [p, n, c] = [points[j + row][k], normals[row][k], paint.colour];
        out.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], paint.rough, paint.kind);
      }
    }
  }
}

/** A round bar from `a` to `b` with bevelled ends. */
function rod(out: number[], a: Vec, b: Vec, r: number, paint: Paint) {
  const along = sub(b, a);
  const length = Math.hypot(...along);
  const w = unit(along);
  const u = unit(cross(w, Math.abs(w[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]));
  const v = cross(w, u);
  const place: Place = (x, y, z) => [0, 1, 2].map((k) => a[k] + u[k] * x + v[k] * y + w[k] * z) as Vec;
  const e = r * 0.25;
  loft(out, [[0, 0], [r - e, 0], [r, e], [r, length - e], [r - e, length], [0, length]], paint, { place, sides: 18 });
}

function torus(out: number[], R: number, r: number, z: number, paint: Paint) {
  const rings = Array.from({ length: 13 }, (_, i): Ring => {
    const t = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return [R + Math.cos(t) * r, z + Math.sin(t) * r];
  });
  loft(out, rings, paint, { smooth: true });
}

function dome(out: number[], x: number, y: number, z: number, r: number, paint: Paint, height = r) {
  const rings = Array.from({ length: 5 }, (_, i): Ring => [r * Math.cos((i / 8) * Math.PI), height * Math.sin((i / 8) * Math.PI)]);
  loft(out, rings, paint, { smooth: true, sides: 14, place: (a, b, c) => [x + a, y + b, z + c] });
}

/** A block with rounded corners, `hx`, `hy` and `hz` from its middle to its sides. */
function block(out: number[], [x, y, z]: Vec, [hx, hy, hz]: Vec, paint: Paint) {
  const place: Place = (a, b, c) => [x + a * hx, y + b * hy, z + c * hz];
  loft(out, [[0, -1], [0.92, -1, 10], [1, -0.85, 10], [1, 0.85, 10], [0.92, 1, 10], [0, 1, 10]], paint, { place, sides: 36 });
}

const spin = (count: number, offset = 0) => Array.from({ length: count }, (_, i) => ((i + offset) / count) * Math.PI * 2);
const polar = (r: number, a: number, z: number): Vec => [r * Math.cos(a), r * Math.sin(a), z];

function buildShell() {
  const out: number[] = [];
  loft(out, [[0, -1.2, 10], [0.94, -1.2, 10], [1, -1.14, 10], [1, -0.05, 10], [0.95, 0, 10], [0.915, 0, 10], [0.9, -0.018, 10], [0.89, -0.018, 10], [0.875, 0, 10], [0.8, 0]], BODY, { sides: 144 });
  // Steel collar round the opening, then the steps the door closes against
  loft(out, [[0.8, 0], [0.8, 0.045], [0.775, 0.07], [0.735, 0.07], [0.715, 0.05], [0.715, -0.12], [0.655, -0.12], [0.655, -0.24], [0.63, -0.26], [0.63, -0.34]], STEEL);
  // The room inside
  loft(out, [[0.63, -0.34], [0.86, -0.34, 10], [0.86, -1.1, 10], [0, -1.1, 10]], WALL, { sides: 96 });
  return out;
}

function buildFittings() {
  const out: number[] = [];
  for (const a of spin(24, 0.5)) dome(out, ...polar(0.755, a, 0.07), 0.011, CHROME);
  for (const y of [0.34, -0.34]) {
    block(out, [-0.87, y, 0.04], [0.075, 0.13, 0.05], STEEL);
    rod(out, [HINGE[0], y - 0.17, HINGE[2]], [HINGE[0], y + 0.17, HINGE[2]], 0.045, CHROME);
  }
  for (const [x, y] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
    loft(out, [[0.15, 0], [0.15, 0.06], [0.13, 0.085], [0, 0.085]], STEEL, { sides: 48, place: (a, b, c) => [x * 0.765 + a, y * 0.765 + b, c] });
  }
  for (const x of [-0.7, 0.7]) for (const z of [-0.2, -1]) block(out, [x, -1.05, z], [0.13, 0.07, 0.13], BODY);
  return out;
}

function buildDoorFront() {
  const out: number[] = [];
  // Front: steel rim, petrol enamel, raised centre
  loft(out, [[0.7, -0.1], [0.7, 0.075], [0.675, 0.1], [0.56, 0.1], [0.545, 0.075]], STEEL);
  loft(out, [[0.545, 0.075], [0.3, 0.075]], PETROL);
  loft(out, [[0.3, 0.075], [0.3, 0.12], [0.28, 0.14], [0.12, 0.14], [0.12, 0.27], [0, 0.27]], STEEL);
  torus(out, 0.545, 0.012, 0.085, BRASS);
  for (const a of spin(16)) dome(out, ...polar(0.618, a, 0.1), 0.022, CHROME, 0.014);
  for (const y of [0.34, -0.34]) block(out, [-0.68, y, 0.12], [0.17, 0.07, 0.035], STEEL);
  return out;
}

/** The plug that fills the opening, with its locking rods. */
function buildDoorBack() {
  const out: number[] = [];
  loft(out, [[0.7, -0.1], [0.64, -0.1], [0.64, -0.3], [0.61, -0.33], [0.53, -0.33], [0.515, -0.31]], STEEL);
  loft(out, [[0.515, -0.31], [0, -0.31]], PETROL);
  loft(out, [[0.19, -0.31], [0.19, -0.39], [0.17, -0.41], [0.09, -0.41], [0.08, -0.45], [0, -0.45]], STEEL);
  torus(out, 0.19, 0.016, -0.4, BRASS);
  for (const a of spin(8, 0.5)) {
    rod(out, polar(0.17, a, -0.355), polar(0.5, a, -0.355), 0.026, CHROME);
    rod(out, polar(0.33, a, -0.355), polar(0.4, a, -0.355), 0.044, BRASS);
    rod(out, polar(0.6, a, -0.2), polar(0.69, a, -0.2), 0.042, CHROME);
  }
  for (const a of spin(16)) dome(out, ...polar(0.57, a, -0.33), 0.016, CHROME, -0.012);
  return out;
}

function buildWheel() {
  const out: number[] = [];
  torus(out, 0.4, 0.027, 0.27, BRASS);
  for (const a of spin(5, 0.25)) {
    rod(out, polar(0.08, a, 0.25), polar(0.47, a, 0.27), 0.022, CHROME);
    dome(out, ...polar(0.47, a, 0.262), 0.042, BRASS);
  }
  loft(out, [[0.15, 0.2], [0.15, 0.29], [0.135, 0.31], [0, 0.31]], STEEL);
  return out;
}

/** A locking bar on the frame, pointing right; it is turned to each corner. */
function buildBar() {
  const out: number[] = [];
  rod(out, [0.83, 0, 0.15], [1.06, 0, 0.15], 0.048, CHROME);
  loft(out, [[0.062, 0], [0.062, 0.03]], BRASS, { sides: 24, place: (x, y, z) => [0.87 + z, x, 0.15 + y] });
  return out;
}

/** Small builders, so they can run one at a time. */
export const PARTS = [buildShell, buildFittings, buildDoorFront, buildDoorBack, buildWheel, buildBar];
