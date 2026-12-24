import type { Piece } from "@/components/ui/jumperBody";

const VERTEX = `#version 300 es
layout(location=0) in vec3 ball;
layout(location=1) in float end;
uniform vec3 at, right, up, forward, scale, shape;
out vec3 normal;
/* We look from slightly above. */
const float TILT = 0.1;
void main() {
  vec3 p = (ball * mix(shape.x, shape.y, end) + vec3(0.0, end * shape.z, 0.0)) * scale;
  vec3 n = ball / scale;
  vec3 room = at + right * p.x + up * p.y + forward * p.z;
  normal = right * n.x + up * n.y + forward * n.z;
  float y = room.y * cos(TILT) - room.z * sin(TILT);
  float z = room.z * cos(TILT) + room.y * sin(TILT);
  gl_Position = vec4(room.x / 70.0, (y + 12.0) / 70.0 - 1.0, -z / 200.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 normal;
uniform vec3 colour;
uniform float gloss;
out vec4 result;
const vec3 LIGHT = normalize(vec3(-0.5, 0.75, 0.62));
const vec3 EYE = vec3(0.0, 0.0998, 0.995);
void main() {
  vec3 n = normalize(normal);
  float key = smoothstep(-0.35, 1.0, dot(n, LIGHT));
  float sky = 0.5 + 0.5 * n.y;
  float rim = pow(1.0 - max(dot(n, EYE), 0.0), 3.0);
  float shine = pow(max(dot(n, normalize(LIGHT + EYE)), 0.0), 34.0);
  vec3 light = mix(vec3(0.34, 0.31, 0.32), vec3(0.42, 0.47, 0.54), sky) + vec3(0.92, 0.87, 0.8) * key;
  vec3 lit = colour * colour * light + vec3(0.55, 0.75, 0.9) * rim * sky * 0.22 + shine * gloss;
  result = vec4(sqrt(min(lit, vec3(1.0))), 1.0);
}`;

/** The part of the figure's world that the canvas shows, in figure units: 140 square, with 12 below the floor. */
export const VIEW = { size: 140, floor: 12 };

/** A ball cut at its middle, so that one end can move away and make a bar. */
function ballMesh(around = 28, rings = 9) {
  const points: number[] = [];
  const faces: number[] = [];
  const rows = [...Array(rings + 1).keys()].map((i) => [(-Math.PI / 2) * (1 - i / rings), 0]).concat([...Array(rings + 1).keys()].map((i) => [((Math.PI / 2) * i) / rings, 1]));
  rows.forEach(([angle, end], row) => {
    for (let i = 0; i <= around; i++) {
      const turn = (i / around) * Math.PI * 2;
      points.push(Math.cos(angle) * Math.cos(turn), Math.sin(angle), Math.cos(angle) * Math.sin(turn), end);
      if (row && i) {
        const a = row * (around + 1) + i;
        const b = a - around - 1;
        faces.push(a, b, a - 1, b, b - 1, a - 1);
      }
    }
  });
  return { points: new Float32Array(points), faces: new Uint16Array(faces) };
}

export type FigureRenderer = { draw: (pieces: Piece[]) => void; dispose: () => void };

/** Draws the pieces on the canvas, or gives null where WebGL 2 is missing. */
export function createFigureRenderer(canvas: HTMLCanvasElement): FigureRenderer | null {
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

  const mesh = ballMesh();
  const vertices = gl.createVertexArray();
  const buffers = [gl.createBuffer(), gl.createBuffer()];
  gl.bindVertexArray(vertices);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffers[0]);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers[1]);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.faces, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12);
  gl.enable(gl.DEPTH_TEST);

  const place = Object.fromEntries(["at", "right", "up", "forward", "scale", "shape", "colour", "gloss"].map((name) => [name, gl.getUniformLocation(program, name)]));

  return {
    draw(pieces) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindVertexArray(vertices);
      for (const { at, axes, scale, shape, colour, gloss } of pieces) {
        gl.uniform3fv(place.at, at);
        gl.uniform3fv(place.right, axes[0]);
        gl.uniform3fv(place.up, axes[1]);
        gl.uniform3fv(place.forward, axes[2]);
        gl.uniform3fv(place.scale, scale);
        gl.uniform3fv(place.shape, shape);
        gl.uniform3fv(place.colour, colour);
        gl.uniform1f(place.gloss, gloss);
        gl.drawElements(gl.TRIANGLES, mesh.faces.length, gl.UNSIGNED_SHORT, 0);
      }
    },
    dispose() {
      gl.deleteProgram(program);
      gl.deleteVertexArray(vertices);
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
    },
  };
}
