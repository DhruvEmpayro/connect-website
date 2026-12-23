import { FLOATS, HINGE, PARTS } from "@/components/home/vaultMesh";

/* Draws the safe with WebGL: a few meshes lit by a made-up photo studio, so the metal has something to reflect. */

const VERTEX = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 colour;
layout(location=3) in vec2 surface;
uniform mat4 model;
uniform vec4 lens; // distance, half width, half height
out vec3 at; out vec3 local; out vec3 n; out vec3 tint;
flat out vec2 look;
out vec3 around;
void main() {
  vec4 p = model * vec4(position, 1.0);
  at = p.xyz; local = position; tint = colour; look = surface;
  n = mat3(model) * normal;
  around = mat3(model) * vec3(-position.y, position.x, 0.0);
  float w = lens.x - p.z;
  gl_Position = vec4(p.x * lens.x / lens.y, p.y * lens.x / lens.z, (w - 5.0) * 1.2, w);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 at; in vec3 local; in vec3 n; in vec3 tint;
flat in vec2 look;
in vec3 around;
uniform vec4 lens;
uniform float glow;
out vec4 result;

const vec3 KEY = normalize(vec3(-0.5, 0.75, 0.65));

float panel(float v, float a, float b, float soft) { return smoothstep(a - soft, a + soft, v) * (1.0 - smoothstep(b - soft, b + soft, v)); }

// Bright ceiling, dark floor, two tall lights and a warm bounce.
vec3 studio(vec3 d, float rough) {
  float s = 0.05 + rough * 0.6;
  vec3 c = mix(vec3(0.07, 0.085, 0.1), vec3(0.62, 0.66, 0.7), smoothstep(-0.35 - s, 0.75 + s, d.y));
  c += vec3(1.5, 1.45, 1.35) * panel(d.x, -0.75, -0.32, s) * panel(d.y, -0.45, 0.8, s) * step(0.0, d.z + s);
  c += vec3(0.75, 0.85, 0.95) * panel(d.x, 0.5, 0.72, s) * panel(d.y, -0.6, 0.7, s);
  c += vec3(0.28, 0.2, 0.1) * smoothstep(0.1, -0.9, d.y);
  return c;
}

void main() {
  vec3 v = normalize(vec3(0.0, 0.0, lens.x) - at);
  vec3 normal = normalize(n);
  if (dot(normal, v) < 0.0) normal = -normal;
  float rough = look.x;
  vec3 c;

  if (look.y > 2.5) {
    // Rows of deposit boxes, lit by a warm lamp in the ceiling of the room.
    vec2 p = abs(local.z + 1.1) < 0.01 ? local.xy : abs(local.x) > abs(local.y) ? local.zy : local.xz;
    vec2 cell = p * vec2(3.6, 5.4) + vec2(0.5, 0.5);
    vec2 q = abs(fract(cell) - 0.5);
    float gap = smoothstep(0.42, 0.47, max(q.x, q.y));
    float rim = smoothstep(0.33, 0.36, max(q.x * 0.95, q.y)) * (1.0 - gap);
    vec2 k = (fract(cell) - 0.5) / vec2(3.6, 5.4);
    float knob = 1.0 - smoothstep(0.016, 0.022, length(k));
    float tone = 0.85 + 0.3 * fract(sin(dot(floor(cell), vec2(12.9, 78.2))) * 43758.5);
    vec3 lamp = vec3(0.0, 0.55, -0.55) - local;
    float light = 0.5 / (0.18 + dot(lamp, lamp));
    c = tint * tone * (1.0 + rim * 0.9) * (1.0 - gap * 0.85) + vec3(0.9, 0.65, 0.3) * knob * 0.6;
    c *= vec3(1.0, 0.8, 0.52) * light * (0.55 + glow * 0.75);
    c *= smoothstep(-0.2, -0.62, local.z) * 0.85 + 0.15;
  } else {
    vec3 seen = studio(reflect(-v, normal), rough);
    float edge = pow(1.0 - max(0.0, dot(normal, v)), 5.0);
    float lit = max(0.0, dot(normal, KEY));
    if (look.y < 0.5) {
      // Enamel, a little lighter towards the lamp at the top left
      c = tint * (0.35 + 1.5 * lit) * (1.15 + 0.4 * dot(local.xy, vec2(-0.5, 0.75))) + seen * (0.035 + 0.6 * edge);
      float r = length(local.xy + vec2(-0.025, 0.04));
      if (glow < 0.0) c *= 1.0 - 0.6 * (1.0 - smoothstep(0.02, 0.075, abs(r - 0.4)));
      else if (local.z > -0.03) c *= mix(0.4, 1.0, smoothstep(0.8, 0.9, r));
    } else {
      c = seen * mix(tint, vec3(1.0), edge);
      if (look.y < 1.5 && length(local.xy) > 0.02) {
        // Brushed in circles: streaks of light fan out from the middle, over fine lines.
        vec3 t = normalize(around);
        float fan = pow(1.0 - pow(dot(t, normalize(KEY + v * 0.35)), 2.0), 7.0);
        float lines = fract(sin(floor(length(local.xy) * 260.0) * 91.7) * 4375.5) - 0.5;
        c = c * (0.72 + fan * 1.7) * (1.0 + lines * 0.07) + tint * 0.05;
      }
    }
    // Light does not reach deep into the opening.
    float inside = 1.0 - smoothstep(0.7, 0.72, length(local.xy));
    if (glow >= 0.0) c *= mix(1.0, smoothstep(-0.42, 0.06, local.z), inside * 0.8);
  }
  c = c / (1.0 + c * 0.22);
  result = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}`;

/** Canvas size, in widths of the safe. */
export const VIEW = { width: 2.7, height: 1.6 };
const DISTANCE = 6;

type Mat = number[]; // 4×4, column by column

const multiply = (a: Mat, b: Mat): Mat =>
  Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].reduce((sum, k) => sum + a[k * 4 + (i % 4)] * b[(i >> 2) * 4 + k], 0));
const move = (x: number, y: number, z: number): Mat => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const turnX = (a: number): Mat => [1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1];
const turnY = (a: number): Mat => [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1];
const turnZ = (a: number): Mat => [Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

export type Pose = {
  /** 0 open, 1 shut. */
  door: number;
  /** Turn of the handle, in radians. */
  wheel: number;
  /** The four locking bars, clockwise from the top left: 0 drawn back, 1 across the door. */
  bars: number[];
};

const stand = (door: number) => multiply(turnX(0.09), turnY((1 - door) * -0.42));

/** Where a point of the safe shows up, in safe widths from the middle of the canvas (y down). */
export function project(door: number, x: number, y: number, z: number) {
  const m = stand(door);
  const [px, py, pz] = [0, 1, 2].map((k) => m[k] * x + m[4 + k] * y + m[8 + k] * z);
  const near = DISTANCE / (DISTANCE - pz) / 2;
  return { x: px * near, y: -py * near };
}

const pause = (ms = 0) => new Promise((done) => setTimeout(done, ms));

/** Built in small steps so scrolling never waits for it. Gives null when WebGL 2 is not available. */
export async function createVault(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: true });
  if (!gl) return null;
  await pause();

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  // Asking for the result too early would block the page until the driver is done.
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  while (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) await pause(30);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.enable(gl.DEPTH_TEST);

  const load = (mesh: number[]) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW);
    [3, 3, 3, 2].forEach((size, i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, size, gl.FLOAT, false, FLOATS * 4, i * 12);
    });
    return { vao, count: mesh.length / FLOATS };
  };
  const parts: ReturnType<typeof load>[] = [];
  for (const build of PARTS) {
    await pause(16);
    parts.push(load(build()));
  }
  const [shell, fittings, doorFront, doorBack, wheel, bar] = parts;
  gl.useProgram(program);
  const modelAt = gl.getUniformLocation(program, "model");
  const glowAt = gl.getUniformLocation(program, "glow");
  gl.uniform4f(gl.getUniformLocation(program, "lens"), DISTANCE, VIEW.width, VIEW.height, 0);

  const paint = (mesh: typeof shell, model: Mat, glow = -1) => {
    gl.uniformMatrix4fv(modelAt, false, model);
    gl.uniform1f(glowAt, glow);
    gl.bindVertexArray(mesh.vao);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
  };

  return function draw(pose: Pose) {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const base = stand(pose.door);
    const [hx, hy, hz] = HINGE;
    const swing = multiply(multiply(move(hx, hy, hz), turnY((1 - pose.door) * -1.95)), move(-hx, -hy, -hz));
    const leaf = multiply(base, swing);
    paint(shell, base, 1);
    paint(fittings, base, 1);
    paint(doorFront, leaf);
    paint(doorBack, leaf);
    paint(wheel, multiply(leaf, turnZ(pose.wheel)));
    pose.bars.forEach((k, i) => {
      paint(bar, multiply(multiply(base, turnZ(((3 - i * 2) * Math.PI) / 4)), move(-0.2 * k, 0, 0)));
    });
  };
}
