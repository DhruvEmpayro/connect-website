/** Geometry for the globe. Longitude/latitude in degrees; the sphere has radius 1. */

export type Vec = [number, number, number];

const RAD = Math.PI / 180;

export const toVec = (lat: number, lon: number): Vec => [
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
];

/** Points of an arc that lifts off the surface between two places. */
export function arc(a: Vec, b: Vec, steps = 36): Vec[] {
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const lift = 1 + Math.sin(Math.PI * t) * angle * 0.1;
    const p = (Math.sin((1 - t) * angle) / Math.sin(angle)) * lift;
    const q = (Math.sin(t * angle) / Math.sin(angle)) * lift;
    return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q];
  });
}

/** Turns the globe so that `lon`/`lat` faces the viewer. Returns screen x, y (up) and depth. */
export function turn(lon: number, lat: number) {
  const [sl, cl] = [Math.sin(lon * RAD), Math.cos(lon * RAD)];
  const [st, ct] = [Math.sin(lat * RAD), Math.cos(lat * RAD)];
  return ([x, y, z]: Vec): Vec => {
    const x1 = x * cl - z * sl;
    const z1 = x * sl + z * cl;
    return [x1, y * ct - z1 * st, y * st + z1 * ct];
  };
}
