/** Draws a photographic Earth with WebGL: one full-canvas quad, with the sphere worked out per pixel. */

const VERTEX = `#version 300 es
in vec2 at;
void main() { gl_Position = vec4(at, 0.0, 1.0); }`;

/** Paints a world map of clouds once: noise on the sphere, stirred, and thicker along the storm belts. */
const CLOUDS = `#version 300 es
precision highp float;
uniform vec2 size;
out vec4 colour;
const float PI = 3.14159265;
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float layers(vec3 p) {
  float sum = 0.0, a = 0.5;
  for (int i = 0; i < 7; i++) { sum += a * noise(p); p = p * 2.07 + 3.1; a *= 0.52; }
  return sum;
}
void main() {
  vec2 uv = gl_FragCoord.xy / size;
  float lon = (uv.x - 0.5) * 2.0 * PI, lat = (0.5 - uv.y) * PI;
  vec3 p = vec3(cos(lat) * sin(lon), sin(lat), cos(lat) * cos(lon));
  vec3 q = p * vec3(2.6, 4.2, 2.6);
  vec3 stir = vec3(layers(q + 1.7), layers(q + 9.2), layers(q + 5.3)) - 0.5;
  float c = layers(q * 1.3 + stir * 3.4);
  float belt = 0.07 * cos(lat * 6.0) - 0.05 * exp(-pow((abs(lat) - 0.42) / 0.16, 2.0));
  float cover = smoothstep(0.54, 0.8, c + belt);
  colour = vec4(cover * (0.55 + 0.45 * layers(q * 9.0 + stir * 6.0) * 1.6));
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D map;
uniform sampler2D clouds;
uniform vec2 centre;
uniform float radius;
uniform vec4 spin; // sin/cos of longitude, sin/cos of latitude
uniform float loaded;
uniform float cover; // how thick the clouds are
uniform float drift;
out vec4 colour;

const float PI = 3.14159265;
const vec3 SUN = normalize(vec3(-0.5, 0.62, 0.62));

void main() {
  vec2 q = (gl_FragCoord.xy - centre) / radius;
  float r = length(q);
  // Beyond the air there is only sky.
  if (r > 1.25) { colour = vec4(0.0); return; }
  float z = sqrt(max(0.0, 1.0 - r * r));

  // Turn the visible point back to its place on the globe.
  float y = q.y * spin.w + z * spin.z;
  float d = z * spin.w - q.y * spin.z;
  float lon = atan(q.x * spin.y + d * spin.x, d * spin.y - q.x * spin.x);
  vec2 uv = vec2(lon / (2.0 * PI) + 0.5, 0.5 - asin(clamp(y, -1.0, 1.0)) / PI);
  // Measured on a shifted copy too, so no seam shows where longitude wraps around.
  vec2 near = vec2(fract(uv.x + 0.5), uv.y);
  bool wraps = fwidth(uv.x) > fwidth(near.x);
  vec2 dx = wraps ? dFdx(near) : dFdx(uv);
  vec2 dy = wraps ? dFdy(near) : dFdy(uv);

  vec3 normal = vec3(q, z);
  float facing = dot(normal, SUN);
  float day = smoothstep(-0.22, 0.6, facing);

  // The photo, crisped by the difference to a softer copy of itself.
  vec3 photo = textureGrad(map, uv, dx, dy).rgb;
  vec3 soft = textureLod(map, uv, 2.6).rgb;
  photo = clamp(photo + (photo - soft) * 0.45, 0.0, 1.0);
  float water = smoothstep(0.03, 0.14, photo.b - photo.r);
  float grey = dot(photo, vec3(0.3, 0.55, 0.15));
  vec3 sea = mix(vec3(grey), photo, 0.72) * vec3(0.55, 0.78, 0.82) + vec3(0.006, 0.028, 0.06);
  vec3 land = mix(vec3(grey), photo, 0.88) * 1.12 + vec3(0.015, 0.018, 0.02);
  vec3 ground = mix(vec3(0.02, 0.08, 0.17), mix(land, sea, water), loaded);

  vec2 shift = vec2(drift, 0.0);
  float shade = textureGrad(clouds, uv + shift + vec2(-0.0022, -0.0018), dx, dy).r * cover;
  float cloud = textureGrad(clouds, uv + shift, dx, dy).r * cover;
  ground *= 1.0 - shade * 0.45;

  float glint = pow(max(0.0, dot(normal, normalize(SUN + vec3(0.0, 0.0, 1.0)))), 60.0) * water * 0.35;
  vec3 lit = mix(ground, vec3(0.95, 0.97, 1.0), cloud * 0.92) * (0.025 + day * 1.12) + glint * (1.0 - cloud) * vec3(1.0, 0.95, 0.85);

  // Air: a thin veil over the ground, thick and bright towards the edge, then fading into space.
  float sunny = smoothstep(-0.35, 0.55, facing);
  float veil = pow(1.0 - z, 3.0);
  lit = mix(lit, vec3(0.36, 0.62, 0.98), (0.05 + veil * 0.8) * sunny);
  lit += vec3(0.65, 0.85, 1.0) * pow(1.0 - z, 9.0) * sunny * 0.6;

  float height = max(0.0, r - 1.0);
  float rimSun = smoothstep(-0.55, 0.65, dot(q / max(r, 0.001), normalize(SUN.xy)));
  float inner = exp(-height * 95.0), outer = exp(-height * 24.0);
  vec3 air = vec3(0.62, 0.85, 1.0) * inner + vec3(0.09, 0.3, 0.95) * outer * 0.75;
  float inside = 1.0 - smoothstep(1.0 - 0.8 / radius, 1.0 + 0.8 / radius, r);
  air *= rimSun * smoothstep(1.25, 1.1, r);
  float alpha = max(inside, max(air.b, air.g));
  colour = vec4(mix(air, lit, inside), alpha);
}`;

const RAD = Math.PI / 180;

export type Earth = ReturnType<typeof createEarth>;

/** Returns null when WebGL 2 is not available. */
export function createEarth(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return null;

  const link = (fragment: string) => {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "at");
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
  };
  const program = link(FRAGMENT);
  const painter = link(CLOUDS);
  if (!program || !painter) return null;

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // Clouds, on texture unit 1
  const [cw, ch] = [2048, 1024];
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, cw, ch, 0, gl.RED, gl.UNSIGNED_BYTE, null);
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, gl.getParameter(gl.TEXTURE_BINDING_2D), 0);
  gl.useProgram(painter);
  gl.uniform2f(gl.getUniformLocation(painter, "size"), cw, ch);
  gl.viewport(0, 0, cw, ch);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(target);
  gl.deleteProgram(painter);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.activeTexture(gl.TEXTURE0);
  gl.useProgram(program);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const [centre, radiusAt, spin, loaded, coverAt, driftAt] = ["centre", "radius", "spin", "loaded", "cover", "drift"].map(uniform);
  gl.uniform1i(uniform("clouds"), 1);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([13, 41, 82, 255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  let loadedAt = 0;

  return {
    /** Downloads and decodes the photo off the main thread. */
    async load(url: string) {
      const photo = await createImageBitmap(await (await fetch(url)).blob());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, photo);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
      if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      photo.close();
      loadedAt = performance.now();
    },
    /** Position and size in canvas pixels, y measured from the top; `lon`/`lat` faces the viewer; `cover` thins the clouds. */
    draw(x: number, y: number, radius: number, lon: number, lat: number, cover: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(centre, x, canvas.height - y);
      gl.uniform1f(radiusAt, radius);
      gl.uniform4f(spin, Math.sin(lon * RAD), Math.cos(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD));
      gl.uniform1f(loaded, loadedAt ? Math.min(1, (performance.now() - loadedAt) / 500) : 0);
      gl.uniform1f(coverAt, cover);
      gl.uniform1f(driftAt, performance.now() * 0.0000012);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
