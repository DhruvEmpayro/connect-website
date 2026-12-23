import { GLYPHS } from "./secureStory";
import { glyphsAt } from "./secureTimeline";

/*
 * Thousands of code characters, drawn as WebGL points. The graphics card moves every one of them between
 * three shapes: the message, a tunnel, and a padlock. Lengths are in half screen heights, y up.
 */

/** Distance of the camera from the padlock. */
const CAMERA = 3;
/** The middle of the scene, as a share of the screen height from the top. */
export const MIDDLE = 0.46;

type Place = { x: number; y: number; z: number; scale: number };

/** Other companies' padlocks, behind yours. */
export const OTHERS = {
  wide: [
    { x: -1.75, y: 0.3, z: -1.2, scale: 0.55 },
    { x: 1.75, y: 0.3, z: -1.2, scale: 0.55 },
    { x: -3.6, y: -0.2, z: -3, scale: 0.6 },
    { x: 3.6, y: -0.2, z: -3, scale: 0.6 },
  ],
  narrow: [
    { x: -0.42, y: 0.86, z: -1.2, scale: 0.26 },
    { x: 0.42, y: 0.86, z: -1.2, scale: 0.26 },
  ],
} satisfies Record<string, Place[]>;

/** Where a padlock's lower edge shows up, from the middle of the scene (y down). */
export const under = ({ x, y, z, scale }: Place) => {
  const near = CAMERA / (CAMERA - z);
  return { x: x * near, y: (0.72 * scale - y) * near };
};
export const lockScale = (aspect: number) => Math.min(0.78, aspect * 0.8);

const VERTEX = `#version 300 es
layout(location=0) in vec2 word;
layout(location=1) in vec4 lock; // position, 1 for the shackle
layout(location=2) in vec4 seed;
uniform vec4 screen; // aspect, half height in pixels, word dot size, seconds
uniform vec4 stage;  // burst, gather, release, flight
uniform vec4 pose;   // shackle open, green, yaw, pitch
uniform vec4 place;  // position and size of the padlock
uniform float other; // 1 for another company's padlock
uniform float show;
out vec4 tint;
flat out float cell;
flat out float dot_;

const float CAMERA = ${CAMERA.toFixed(1)};
const float LENGTH = 16.0;

float turn(float k) { return smoothstep(0.0, 1.0, k * 1.5 - seed.w * 0.5); }

void main() {
  float time = screen.w;
  float burst = turn(stage.x), gather = turn(stage.y), release = turn(stage.z);
  if (other > 0.5) { burst = 1.0; gather = 1.0; release = 0.0; }

  // Tunnel: rings of characters rushing past the camera
  float angle = seed.x * 6.2832 + stage.w * 0.09 + time * 0.04;
  float z = mod(seed.y * LENGTH + stage.w + time * 0.5, LENGTH) - LENGTH + CAMERA - 0.25;
  float radius = 0.62 + pow(seed.z, 1.6) * 2.4;
  vec3 tunnel = vec3(cos(angle) * radius, sin(angle) * radius, z);
  float inTunnel = burst * (1.0 - gather);
  float ends = smoothstep(-13.0, -8.0, z) * (1.0 - smoothstep(1.6, 2.6, z));

  // Padlock: the shackle lifts and swings around its left leg
  vec3 q = lock.xyz;
  if (lock.w > 0.5) {
    float a = pose.x * -0.75;
    q.x += 0.32;
    q = vec3(q.x * cos(a) + q.z * sin(a), q.y + pose.x * 0.2, q.z * cos(a) - q.x * sin(a));
    q.x -= 0.32;
  }
  float c = cos(pose.z), s = sin(pose.z);
  q = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s);
  c = cos(pose.w); s = sin(pose.w);
  q = vec3(q.x, q.y * c - q.z * s, q.y * s + q.z * c);
  float facing = smoothstep(-0.32, 0.3, q.z);
  q = q * place.w + place.xyz;

  vec3 at = mix(mix(vec3(word, 0.0), tunnel, burst), q, gather);
  at = mix(at, vec3(word, 0.0), release);
  // On the way they swirl instead of flying straight
  float loose = sin(3.1416 * gather) + sin(3.1416 * release);
  at += loose * 0.4 * vec3(sin(seed.w * 40.0 + time), cos(seed.z * 40.0 + time), sin(seed.y * 30.0));

  float near = CAMERA / max(0.3, CAMERA - at.z);
  gl_Position = vec4(at.x * near / screen.x, at.y * near + ${((0.5 - MIDDLE) * 2).toFixed(3)}, 0.0, 1.0);

  float inWord = max(1.0 - burst, release);
  float inLock = gather * (1.0 - release);
  float size = mix(0.055 + seed.w * 0.03, 0.04, inLock) * mix(1.0, sqrt(place.w), inLock);
  size = mix(size * near * screen.y, screen.z, inWord);
  gl_PointSize = clamp(size, 1.5, screen.y * 0.28);
  dot_ = step(0.75, inWord);
  cell = floor(mod(seed.z * 311.0 + floor(time * (0.4 + seed.w * 2.0)), ${GLYPHS.length}.0));

  vec3 sky = mix(vec3(0.24, 0.58, 0.76), vec3(0.71, 0.87, 0.95), seed.w);
  vec3 colour = mix(sky, vec3(0.2, 0.83, 0.6), step(0.86, seed.z));
  vec3 metal = mix(sky, mix(vec3(0.06, 0.6, 0.42), vec3(0.6, 1.0, 0.82), seed.w), pose.y);
  colour = mix(colour, mix(metal, vec3(0.45, 0.55, 0.62), other), inLock);
  colour = mix(colour, vec3(1.0), inWord);
  float alpha = mix(1.0, ends, inTunnel) * mix(1.0, 0.12 + 0.88 * facing, inLock) * mix(1.0, 0.5, other) * show;
  alpha *= smoothstep(0.27, 0.5, gl_Position.y + 1.0); // clear of the words at the bottom
  tint = vec4(colour, alpha);
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
in vec4 tint;
flat in float cell;
flat in float dot_;
uniform sampler2D atlas;
out vec4 result;
void main() {
  vec2 cellAt = vec2(mod(cell, 8.0), floor(cell / 8.0));
  float ink = dot_ > 0.5
    ? 1.0 - smoothstep(0.3, 0.5, length(gl_PointCoord - 0.5))
    : texture(atlas, (cellAt + gl_PointCoord) / 8.0).a;
  float a = ink * tint.a;
  result = vec4(tint.rgb * a, a * 0.75); // a little light is added where they overlap
}`;

/** An 8 × 8 sheet with one code character in each cell. */
function drawAtlas() {
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = 512;
  const ctx = sheet.getContext("2d");
  if (!ctx) return null;
  ctx.font = "700 50px ui-monospace, Consolas, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  Array.from(GLYPHS).forEach((char, i) => ctx.fillText(char, (i % 8) * 64 + 32, Math.floor(i / 8) * 64 + 34));
  return sheet;
}

const inKeyhole = (x: number, y: number) => Math.hypot(x, y + 0.24) < 0.1 || (Math.abs(x) < 0.045 && y > -0.5 && y < -0.24);

/** A random point on a padlock 1 wide and about 1.45 high. */
function lockPoint(): number[] {
  const r = Math.random;
  if (r() < 0.3) {
    // Shackle: two legs and a half ring
    const around = r() * Math.PI * 2;
    const tube = 0.075;
    const along = r() * 1.5;
    if (along < 0.5) {
      const side = along < 0.25 ? -1 : 1;
      return [side * 0.32 + Math.cos(around) * tube, 0.05 + r() * 0.28, Math.sin(around) * tube, 1];
    }
    const a = (along - 0.5) * Math.PI;
    const ring = 0.32 + Math.cos(around) * tube;
    return [Math.cos(a) * ring, 0.33 + Math.sin(a) * ring, Math.sin(around) * tube, 1];
  }
  const [w, h, d, middle] = [0.5, 0.39, 0.18, -0.3];
  for (;;) {
    let x = (r() * 2 - 1) * w;
    let y = (r() * 2 - 1) * h;
    let z = r() < 0.86 ? d : -d;
    const kind = r();
    if (kind < 0.3) {
      // Sides, so the body has thickness
      z = (r() * 2 - 1) * d;
      if (r() < w / (w + h)) y = Math.sign(y) * h;
      else x = Math.sign(x) * w;
    } else if (kind < 0.5) {
      // Edges of the front, so the outline is crisp
      z = d;
      if (r() < w / (w + h)) y = Math.sign(y) * h;
      else x = Math.sign(x) * w;
    } else if (kind < 0.56) {
      // Outline of the keyhole: a round top on a straight slot
      if (r() < 0.55) {
        const a = -1.1 + r() * (Math.PI + 2.2);
        return [Math.cos(a) * 0.1, -0.24 + Math.sin(a) * 0.1, d, 0];
      }
      const t = r() * 2.4;
      return t < 2 ? [t < 1 ? -0.045 : 0.045, -0.33 - (t % 1) * 0.17, d, 0] : [((t - 2) / 0.4 - 0.5) * 0.09, -0.5, d, 0];
    }
    // Rounded corners
    const [cx, cy] = [w - 0.1, h - 0.1];
    if (Math.abs(x) > cx && Math.abs(y) > cy) {
      const [dx, dy] = [Math.abs(x) - cx, Math.abs(y) - cy];
      const pull = Math.min(1, 0.1 / Math.hypot(dx, dy));
      x = Math.sign(x) * (cx + dx * pull);
      y = Math.sign(y) * (cy + dy * pull);
    }
    if (z === d && inKeyhole(x, y + middle)) continue;
    return [x, y + middle, z, 0];
  }
}

export type Words = { lines: string[]; font: string; size: number };

/** Random points inside the letters of `lines`, centred on the middle of the scene. */
function wordPoints({ lines, font, size }: Words, count: number, half: number) {
  const out = new Float32Array(count * 2);
  const sheet = document.createElement("canvas");
  const ctx = sheet.getContext("2d", { willReadFrequently: true });
  if (!ctx) return out;
  const type = `600 ${size}px ${font}`;
  ctx.font = type;
  const row = size * 1.25;
  sheet.width = Math.ceil(Math.max(...lines.map((line) => ctx.measureText(line).width))) + 4;
  sheet.height = Math.ceil(row * lines.length);
  ctx.font = type;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, i) => ctx.fillText(line, sheet.width / 2, row * (i + 0.5)));
  const { data } = ctx.getImageData(0, 0, sheet.width, sheet.height);
  const inked: number[] = [];
  for (let i = 3; i < data.length; i += 4) if (data[i] > 120) inked.push(i >> 2);
  if (!inked.length) return out;
  for (let i = 0; i < count; i++) {
    const at = inked[Math.floor(Math.random() * inked.length)];
    out[i * 2] = ((at % sheet.width) + Math.random() - sheet.width / 2) / half;
    out[i * 2 + 1] = (sheet.height / 2 - Math.floor(at / sheet.width) - Math.random()) / half;
  }
  return out;
}

/** Gives null when WebGL 2 is not available. */
export function createGlyphs(canvas: HTMLCanvasElement, count: number) {
  const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: true });
  const atlas = drawAtlas();
  if (!gl || !atlas) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const attribute = (index: number, size: number, data: Float32Array | null) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    if (data) gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    else gl.bufferData(gl.ARRAY_BUFFER, count * size * 4, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, 0, 0);
    return buffer;
  };
  const words = attribute(0, 2, null);
  attribute(1, 4, new Float32Array(Array.from({ length: count }, lockPoint).flat()));
  attribute(2, 4, Float32Array.from({ length: count * 4 }, Math.random));

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const [screen, stage, pose, place, other, show] = ["screen", "stage", "pose", "place", "other", "show"].map(at);
  let aspect = 1;
  let half = 1;
  let dot = 2;

  return {
    resize(width: number, height: number, text: Words) {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      aspect = width / height;
      half = canvas.height / 2;
      dot = Math.max(1.8, text.size * 0.075) * dpr;
      gl.bindBuffer(gl.ARRAY_BUFFER, words);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, wordPoints(text, count, height / 2));
    },
    /** `lean` is the pointer, -1 to 1 from the middle of the screen. */
    draw(p: number, seconds: number, lean: { x: number; y: number }) {
      const now = glyphsAt(p);
      // An empty canvas still costs a full-screen layer, so it is taken away
      canvas.style.visibility = now.show > 0 ? "visible" : "hidden";
      if (now.show <= 0) return;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform4f(screen, aspect, half, dot, seconds);
      gl.uniform4f(stage, now.burst, now.gather, now.release, now.flight);
      if (now.others > 0) {
        gl.uniform1f(other, 1);
        gl.uniform1f(show, now.others);
        gl.uniform4f(pose, 0, 0, lean.x * 0.2, 0.1);
        for (const o of aspect > 1 ? OTHERS.wide : OTHERS.narrow) {
          gl.uniform4f(place, o.x, o.y, o.z, o.scale);
          gl.drawArrays(gl.POINTS, 0, count >> 2);
        }
      }
      gl.uniform1f(other, 0);
      gl.uniform1f(show, now.show);
      gl.uniform4f(pose, now.open, now.green, now.yaw + lean.x * 0.35 + Math.sin(seconds * 0.7) * 0.07, 0.12 + lean.y * 0.2);
      gl.uniform4f(place, 0, 0, 0, lockScale(aspect));
      gl.drawArrays(gl.POINTS, 0, count);
    },
    dispose() {
      gl.deleteProgram(program);
    },
  };
}
