/*
 * Camera of the Live product tour. Timeline, in units of one stop:
 *   0 → OPEN     the tilted deck of tiles fans out into a wall
 *   then per tile: MOVE (fly to it) and a pause to read it
 *   last         pull back until the whole wall is in view again
 */
export const STOPS = 6;
export const OPEN = 1;
const MOVE = 0.5;
export const TOTAL = OPEN + STOPS + 1;

export type Rect = { x: number; y: number; w: number; h: number };
export type Stage = { vw: number; vh: number; wall: { w: number; h: number }; tiles: Rect[] };
type Shot = { x: number; y: number; scale: number; screenY: number };

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** 1 while the tiles are a closed deck, 0 once they are laid out as a wall. */
export const deckAt = (u: number) => 1 - smooth(clamp((u - 0.12) / (OPEN - 0.22)));

/** Which shot the camera is on: 0 the wall, 1–6 the tiles, 7 the wall again. Decimals are flights between two. */
export function shotAt(u: number) {
  const f = Math.min(Math.max(0, u - OPEN), STOPS + 0.999);
  const i = Math.floor(f);
  return i + smooth(clamp((f - i) / MOVE));
}

/** How close the camera is: 0 on the whole wall, 1 on a tile. */
export const zoomAt = (shot: number) => clamp(Math.min(shot, STOPS + 1 - shot));

function shotFor(i: number, { vw, vh, wall, tiles }: Stage): Shot {
  const tile = tiles[i - 1];
  if (!tile) {
    const top = Math.min(240, vh * 0.34); // room for the navbar and the heading
    const room = vh - top - 28;
    return { x: wall.w / 2, y: wall.h / 2, scale: Math.min((vw * 0.9) / wall.w, room / wall.h), screenY: top + room / 2 };
  }
  const top = 108;
  const room = vh - top - 64;
  return {
    x: tile.x + tile.w / 2,
    y: tile.y + tile.h / 2,
    scale: Math.min((vw * 0.92) / tile.w, room / tile.h, 1),
    screenY: top + room / 2,
  };
}

export function cameraTransform(u: number, stage: Stage) {
  const shot = shotAt(u);
  const deck = deckAt(u);

  // Parked: a plain 2D transform on whole pixels, so the browser draws the text sharp.
  if (Number.isInteger(shot) && deck === 0) {
    const at = shotFor(shot, stage);
    return `translate(${Math.round(stage.vw / 2 - at.x * at.scale)}px, ${Math.round(at.screenY - at.y * at.scale)}px) scale(${at.scale})`;
  }

  const i = Math.floor(shot);
  const t = shot - i;
  const a = shotFor(i, stage);
  const b = shotFor(i + 1, stage);

  const arc = Math.sin(Math.PI * t); // mid-flight: lift off and bank towards the next tile
  const lift = i > 0 && i < STOPS ? arc * 0.3 : 0;

  const scale = Math.exp(mix(Math.log(a.scale), Math.log(b.scale), t)) * (1 - lift) * (1 - deck * 0.3);
  const bankY = Math.max(-1, Math.min(1, (b.x - a.x) / 600)) * arc * 16;
  const bankX = Math.max(-1, Math.min(1, (b.y - a.y) / 450)) * arc * -12;

  return [
    `translate3d(${stage.vw / 2}px, ${mix(a.screenY, b.screenY, t)}px, 0)`,
    `rotateX(${deck * 56 + bankX}deg) rotateY(${bankY}deg) rotateZ(${deck * -38}deg)`,
    `scale3d(${scale}, ${scale}, ${scale})`,
    `translate3d(${-mix(a.x, b.x, t)}px, ${-mix(a.y, b.y, t)}px, 0)`,
  ].join(" ");
}
