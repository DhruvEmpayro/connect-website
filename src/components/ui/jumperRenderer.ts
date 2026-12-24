import type { Piece } from "@/components/ui/jumperBody";

const VERTEX = `#version 300 es
layout(location=0) in vec3 ball;
layout(location=1) in float end;
layout(location=2) in vec2 corner;
/* One set for each piece. */
layout(location=3) in vec3 at;
layout(location=4) in vec3 right;
layout(location=5) in vec3 up;
layout(location=6) in vec3 forward;
layout(location=7) in vec3 scale;
layout(location=8) in vec3 shape;
layout(location=9) in vec3 paint;
layout(location=10) in vec2 spread;
layout(location=11) in vec2 finish;
/* Half the width, half the height, the floor's height, and how far we look from above. */
uniform vec4 view;
/* How much nearer things grow; 0 for none. */
uniform float lens;
out vec3 normal;
out vec3 local;
flat out vec3 colour;
flat out float gloss;
flat out float shade;
void main() {
  colour = paint;
  gloss = finish.x;
  shade = finish.y;
  vec3 p = (ball * mix(shape.x, shape.y, end) + vec3(corner.x * spread.x, end * shape.z, corner.y * spread.y)) * scale;
  local = ball;
  vec3 n = ball / scale;
  vec3 room = at + right * p.x + up * p.y + forward * p.z;
  normal = right * n.x + up * n.y + forward * n.z;
  float y = room.y * cos(view.w) - room.z * sin(view.w);
  float z = room.z * cos(view.w) + room.y * sin(view.w);
  float away = 1.0 - z * lens;
  /* The depth, from the farthest place that is drawn to the nearest. */
  vec2 ends = view.w * 60.0 + vec2(-130.0, 130.0);
  vec2 w = 1.0 - ends * lens;
  float depth = w.x - (z - ends.x) * (w.x + w.y) / 260.0;
  gl_Position = vec4(room.x / view.x, (y + view.z) / view.y - 1.0, depth, away);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 local;
flat in vec3 colour;
flat in float gloss;
/* Above 0 for a soft shadow: its darkness in the middle. */
flat in float shade;
out vec4 result;
const vec3 LIGHT = normalize(vec3(-0.5, 0.75, 0.62));
const vec3 EYE = vec3(0.0, 0.0998, 0.995);
void main() {
  if (shade > 0.0) {
    float near = 1.0 - min(1.0, length(local.xz));
    float dark = shade * near * near * (3.0 - 2.0 * near);
    result = vec4(colour * dark, dark);
    return;
  }
  vec3 n = normalize(normal);
  float key = smoothstep(-0.35, 1.0, dot(n, LIGHT));
  float sky = 0.5 + 0.5 * n.y;
  float rim = pow(1.0 - max(dot(n, EYE), 0.0), 3.0);
  float shine = pow(max(dot(n, normalize(LIGHT + EYE)), 0.0), 34.0);
  vec3 light = mix(vec3(0.34, 0.31, 0.32), vec3(0.42, 0.47, 0.54), sky) + vec3(0.92, 0.87, 0.8) * key;
  vec3 lit = colour * colour * light + vec3(0.55, 0.75, 0.9) * rim * sky * 0.22 + shine * gloss;
  result = vec4(sqrt(min(lit, vec3(1.0))), 1.0);
}`;

/** The part of the figure's world that the canvas shows, in figure units; `floor` is what lies below the floor. */
export type View = { width: number; height: number; floor: number; /** How far we look from above, in radians. */ tilt: number; /** Perspective: how much nearer things grow, per unit. */ lens?: number };

export const VIEW: View = { width: 140, height: 140, floor: 12, tilt: 0.1 };

/** A ball cut into eight, so that its parts can move away from each other and make a bar or a rounded box. */
function ballMesh(around: number, rings = 9) {
  const steps = Math.round(around / 4);
  const columns = 4 * (steps + 1);
  const points: number[] = [];
  const faces: number[] = [];
  const rows = [...Array(rings + 1).keys()].map((i) => [(-Math.PI / 2) * (1 - i / rings), 0]).concat([...Array(rings + 1).keys()].map((i) => [((Math.PI / 2) * i) / rings, 1]));
  rows.forEach(([angle, end], row) => {
    for (let i = 0; i < columns; i++) {
      const quarter = Math.floor(i / (steps + 1));
      const turn = (quarter + (i % (steps + 1)) / steps) * (Math.PI / 2);
      points.push(Math.cos(angle) * Math.cos(turn), Math.sin(angle), Math.cos(angle) * Math.sin(turn), end, quarter % 3 ? -1 : 1, quarter < 2 ? 1 : -1);
      if (row) {
        const a = row * columns + i;
        const before = row * columns + ((i + columns - 1) % columns);
        faces.push(a, a - columns, before, a - columns, before - columns, before);
      }
    }
  });
  // The flat bottom and top of a box, between its four corners.
  for (const first of [0, (rows.length - 1) * columns]) {
    const [a, b, c, d] = [0, 1, 2, 3].map((quarter) => first + quarter * (steps + 1));
    faces.push(a, b, c, a, c, d);
  }
  // Every triangle turns the same way round, so that the far side of each piece can be left out.
  const corner = (i: number) => [0, 1, 2].map((axis) => points[i * 6 + axis] + [points[i * 6 + 4], points[i * 6 + 3] * 2, points[i * 6 + 5]][axis]);
  for (let i = 0; i < faces.length; i += 3) {
    const [a, b, c] = [corner(faces[i]), corner(faces[i + 1]), corner(faces[i + 2])];
    const [u, v] = [b.map((n, axis) => n - a[axis]), c.map((n, axis) => n - a[axis])];
    const facing = [0, 1, 2].reduce((sum, axis) => {
      const [y, z] = [(axis + 1) % 3, (axis + 2) % 3];
      const middle = [0, 1, 2].reduce((total, k) => total + points[faces[i + k] * 6 + axis], 0);
      return sum + (u[y] * v[z] - u[z] * v[y]) * middle;
    }, 0);
    if (facing < 0) [faces[i + 1], faces[i + 2]] = [faces[i + 2], faces[i + 1]];
  }
  return { points: new Float32Array(points), faces: new Uint16Array(faces) };
}

/** How far a piece's front reaches towards us. */
const nearness = ({ at, axes, scale, shape }: Piece) => at[2] + Math.max(0, axes[1][2] * shape[2] * scale[1]) + Math.min(...scale) * Math.max(shape[0], shape[1]);

/** Numbers for each piece, and how they are shared out over the shader's inputs 3 to 11. */
const PARTS = [3, 3, 3, 3, 3, 3, 3, 2, 2];
const EACH = PARTS.reduce((sum, n) => sum + n, 0);

export type FigureRenderer = { draw: (pieces: Piece[]) => void; dispose: () => void };

/** Draws the pieces on the canvas, or gives null where WebGL 2 is missing. */
export function createFigureRenderer(canvas: HTMLCanvasElement, view = VIEW, around = 28): FigureRenderer | null {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const mesh = ballMesh(around);
  const vertices = gl.createVertexArray();
  const buffers = [gl.createBuffer(), gl.createBuffer(), gl.createBuffer()];
  gl.bindVertexArray(vertices);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffers[0]);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers[1]);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.faces, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 24, 12);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 24, 16);
  PARTS.forEach((_, i) => {
    gl.enableVertexAttribArray(3 + i);
    gl.vertexAttribDivisor(3 + i, 1);
  });
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const viewPlace = gl.getUniformLocation(program, "view");
  const lensPlace = gl.getUniformLocation(program, "lens");
  let data = new Float32Array(EACH * 256);

  /** Draws `count` pieces from the list, beginning with `first`, in one go. */
  const drawSome = (first: number, count: number) => {
    let offset = first * EACH * 4;
    PARTS.forEach((size, i) => {
      gl.vertexAttribPointer(3 + i, size, gl.FLOAT, false, EACH * 4, offset);
      offset += size * 4;
    });
    gl.drawElementsInstanced(gl.TRIANGLES, mesh.faces.length, gl.UNSIGNED_SHORT, 0, count);
  };

  return {
    draw(pieces) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.depthMask(true);
      gl.enable(gl.CULL_FACE);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindVertexArray(vertices);
      gl.uniform4f(viewPlace, view.width / 2, view.height / 2, view.floor, view.tilt);
      gl.uniform1f(lensPlace, view.lens ?? 0);
      // Shadows last: they are see-through.
      const shadows = pieces.filter((piece) => piece.shade);
      // Farthest first: the picture stays right even where the depth buffer is coarse or fails for a moment.
      const solid = pieces
        .filter((piece) => !piece.shade)
        .map((piece) => ({ piece, near: nearness(piece) }))
        .sort((a, b) => a.near - b.near)
        .map(({ piece }) => piece);
      const all = [...solid, ...shadows];
      if (data.length < all.length * EACH) data = new Float32Array(all.length * EACH * 2);
      all.forEach(({ at, axes, scale, shape, colour, gloss, spread = [0, 0], shade = 0 }, i) => {
        let n = i * EACH;
        for (const part of [at, axes[0], axes[1], axes[2], scale, shape, colour, spread]) for (const value of part) data[n++] = value;
        data[n++] = gloss;
        data[n] = shade;
      });
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[2]);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, all.length * EACH), gl.DYNAMIC_DRAW);
      gl.disable(gl.BLEND);
      drawSome(0, solid.length);
      if (!shadows.length) return;
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      drawSome(solid.length, shadows.length);
      gl.depthMask(true);
    },
    dispose() {
      gl.deleteProgram(program);
      gl.deleteVertexArray(vertices);
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
    },
  };
}
