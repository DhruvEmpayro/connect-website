/** Turns a pose into the solid pieces of the 3D person. Lengths are figure units: the person is about 100 tall. */

export type Vec = [number, number, number];

/** `sides` hold the left of the picture first, seen when the person faces us. */
export type Pose = {
  /** Feet, in px from the left of the box. */
  x: number;
  /** Height above the floor. */
  lift: number;
  /** 0 faces us, plus turns to the right of the picture. In radians, as every angle here. */
  yaw: number;
  /** Where the hips are, from standing straight. */
  hips: Vec;
  /** The chest: forward bend, turn, and sideways lean. */
  chest: Vec;
  /** The head: down, turn to the side, and sideways tilt. */
  head: Vec;
  /** Each hand from its own shoulder: outwards, up, forward. */
  hands: [Vec, Vec];
  /** Each foot from where it stands: outwards, up, forward. */
  feet: [Vec, Vec];
  /** -1 sad, 0 calm, 1 a wide open smile. */
  mood: number;
  /** How far the eyelids are down, as when reading: 0 open, 1 shut. */
  lids?: number;
  /** How far the mouth is open while speaking, 0 to 1. */
  speak?: number;
  /** What they wear, when it is not the usual. */
  look?: Look;
  /** Things in their hands, placed from the two palms. */
  hold?: (palms: [Vec, Vec]) => Piece[];
};

/** One smooth piece: a ball stretched from its place upwards, with its own width at both ends. */
export type Piece = {
  at: Vec;
  /** Its own right, up, and forward. */
  axes: [Vec, Vec, Vec];
  scale: Vec;
  /** Width at the bottom, width at the top, and the length between. */
  shape: Vec;
  colour: Vec;
  gloss: number;
  /** Pulls the ball apart sideways and in depth, which makes a rounded box. */
  spread?: [number, number];
  /** Set only for a soft shadow: how dark it is. */
  shade?: number;
};

/** What one person looks like. */
export type Look = { top: Vec; trim: Vec; hair: Vec; skin: Vec; long?: boolean; headset?: boolean; /** Only from the hips up, as on a video call. */ bust?: boolean };

export const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const times = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k, a[2] * k];
export const minus = (a: Vec, b: Vec): Vec => add(a, times(b, -1));
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = (a: Vec) => times(a, 1 / (Math.hypot(...a) || 1));

export type Axes = Piece["axes"];

/** From a piece's own directions to the room. */
export const out = ([right, up, forward]: Axes, v: Vec): Vec => add(add(times(right, v[0]), times(up, v[1])), times(forward, v[2]));

/** Bend forward, turn, lean: applied inside `base`. */
export function turned(base: Axes, [bend, turn, lean]: Vec): Axes {
  const [cb, sb, ct, st, cl, sl] = [Math.cos(bend), Math.sin(bend), Math.cos(turn), Math.sin(turn), Math.cos(lean), Math.sin(lean)];
  const spin = ([x, y, z]: Vec): Vec => {
    const [x1, y1] = [x * cl + y * sl, y * cl - x * sl];
    const [y2, z2] = [y1 * cb - z * sb, z * cb + y1 * sb];
    return [x1 * ct + z2 * st, y2, z2 * ct - x1 * st];
  };
  return [out(base, spin([1, 0, 0])), out(base, spin([0, 1, 0])), out(base, spin([0, 0, 1]))];
}

export const hex = (value: number): Vec => [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
export const LOOK: Look = { top: hex(0x1b7096), trim: hex(0x135673), hair: hex(0x2b2320), skin: hex(0xe3a981) };
const TROUSERS = hex(0x22323d);
const SHOE = hex(0xf6f6f2);
const SOLE = hex(0x8fcbe8);
const DARK = hex(0x1b1a1c);
const WHITE = hex(0xffffff);
const MOUTH = hex(0x7a2a2a);

export const ROOM: Axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const ONE: Vec = [1, 1, 1];

/** A round bar from `a` to `b`. */
export function bar(a: Vec, b: Vec, ra: number, rb: number, colour: Vec, gloss = 0.08): Piece {
  const along = minus(b, a);
  const up = unit(along);
  const right = unit(cross(up, Math.abs(up[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
  return { at: a, axes: [right, up, cross(right, up)], scale: ONE, shape: [ra, rb, Math.hypot(...along)], colour, gloss };
}

export const ball = (at: Vec, axes: Axes, scale: Vec, colour: Vec, gloss = 0.08): Piece => ({ at, axes, scale, shape: [1, 1, 0], colour, gloss });

/** The joint and the end of a two-bone limb that reaches for `goal`, bending towards `pole`. */
function reach(from: Vec, goal: Vec, bone: number, pole: Vec): [Vec, Vec] {
  const way = minus(goal, from);
  const length = Math.min(Math.hypot(...way), bone * 2 - 0.05);
  const along = unit(way);
  const side = unit(minus(pole, times(along, dot(pole, along))));
  const joint = add(add(from, times(along, length / 2)), times(side, Math.sqrt(bone * bone - (length * length) / 4)));
  return [joint, add(from, times(along, length))];
}

/** The value for `pose.hands[i]` that puts the palm on `target`, a place measured from between the feet. */
export function aim(pose: Pick<Pose, "yaw" | "hips" | "chest">, i: 0 | 1, target: Vec): Vec {
  const side = i ? 1 : -1;
  const root = turned(ROOM, [0, pose.yaw, 0]);
  const chest = turned(root, pose.chest);
  const shoulder = add(out(root, add([0, 41, 0], pose.hips)), out(chest, [side * 11.4, 23.4, 0]));
  const way = minus(target, shoulder);
  const far = Math.hypot(...way) || 1;
  // The palm lies a little past the wrist.
  const goal = times(way, Math.max(0, far - 6) / far);
  return [side * dot(goal, chest[0]), dot(goal, chest[1]), dot(goal, chest[2])];
}

export function bodyOf(pose: Pose, look = pose.look ?? LOOK): Piece[] {
  const { top: TOP, trim: TRIM, hair: HAIR, skin: SKIN } = look;
  const pieces: Piece[] = [];
  const root = turned(ROOM, [0, pose.yaw, 0]);
  const hips = out(root, add([0, 41, 0], pose.hips));
  const chest = turned(root, pose.chest);
  const onChest = (v: Vec) => add(hips, out(chest, v));
  const pelvis = turned(root, [pose.chest[0] * 0.3, pose.chest[1] * 0.3, -pose.chest[2] * 0.5]);

  // Hips and hoodie.
  if (!look.bust) pieces.push({ at: add(hips, out(pelvis, [0, -1, 0])), axes: pelvis, scale: [1.18, 0.9, 0.95], shape: [8.2, 8.4, 3], colour: TROUSERS, gloss: 0.05 });
  pieces.push({ at: onChest([0, 5, 0]), axes: chest, scale: [1.2, 1, 0.92], shape: [9.2, 9.6, 14], colour: TOP, gloss: 0.06 });
  pieces.push({ at: onChest([0, 0.8, 0]), axes: chest, scale: [1.2, 0.36, 0.95], shape: [9, 9, 2], colour: TRIM, gloss: 0.05 });
  // The hood lies around the neck; two white strings hang from it.
  pieces.push(ball(onChest([0, 27.5, -4.2]), chest, [9.6, 4.6, 7], TRIM));
  pieces.push(ball(onChest([0, 27, 1.5]), chest, [7.6, 3, 6.6], TRIM));
  for (const side of [-1, 1]) pieces.push(bar(onChest([side * 2.6, 24.6, 8]), onChest([side * 3, 17.5, 9.4]), 0.75, 0.75, WHITE));

  const palms: Vec[] = [];
  [-1, 1].forEach((side, i) => {
    // Arm.
    const [hx, hy, hz] = pose.hands[i];
    const shoulder = onChest([side * 11.4, 23.4 + Math.max(0, hy) * 0.09, 0]);
    const goal = add(shoulder, out(chest, [side * hx, hy, hz]));
    const [elbow, wrist] = reach(shoulder, goal, 16, out(chest, [side * 0.7, -0.45, -0.75]));
    pieces.push(bar(shoulder, elbow, 5, 4.4, TOP), bar(elbow, wrist, 4.4, 3.9, TOP));
    const forearm = unit(minus(wrist, elbow));
    pieces.push(bar(add(wrist, times(forearm, -1)), add(wrist, times(forearm, 0.8)), 4.1, 4.1, TRIM));
    const palm = add(wrist, times(forearm, 5));
    palms.push(palm);
    pieces.push(bar(palm, add(palm, times(forearm, 1.6)), 3.7, 3.3, SKIN));
    const thumb = unit(add(out(chest, [-side * 0.6, 0, 0.8]), times(forearm, 0.5)));
    pieces.push(bar(palm, add(palm, times(thumb, 4)), 1.6, 1.3, SKIN));

    if (look.bust) return;

    // Leg and shoe.
    const [fx, fy, fz] = pose.feet[i];
    const socket = add(hips, out(pelvis, [side * 5.4, -2, 0]));
    const ankleGoal = out(root, [side * (6.2 + fx), 5.5 + fy, fz]);
    const [knee, ankle] = reach(socket, ankleGoal, 17.2, out(root, [side * 0.25, 0, 1]));
    pieces.push(bar(socket, knee, 6.6, 5.4, TROUSERS, 0.05), bar(knee, ankle, 5.4, 4.6, TROUSERS, 0.05));
    // The toes hang down while the foot is in the air behind.
    const shoe = turned(root, [Math.min(0.9, fy * 0.05) + Math.min(0, fz) * -0.012 * Math.min(1, fy), side * 0.22, 0]);
    pieces.push(ball(add(ankle, out(shoe, [0, -1.6, 3])), shoe, [4.7, 4, 7.6], SHOE, 0.25));
    pieces.push(ball(add(ankle, out(shoe, [0, -3.9, 3.2])), shoe, [4.9, 1.7, 8], SOLE, 0.15));
  });

  // Neck and head. The head turns by itself, not with the chest.
  const neck = onChest([0, 27, 0.5]);
  const head = turned(root, pose.head);
  const skull = add(neck, out(head, [0, 16, 1]));
  const face = (v: Vec) => add(skull, out(head, v));
  pieces.push(bar(neck, add(skull, out(head, [0, -8, -1])), 4.4, 4.2, SKIN));
  pieces.push(ball(skull, head, [12.2, 13.2, 12], SKIN));
  // Hair: a cap set back from the forehead, and a wave on top.
  pieces.push(ball(face([0, 3.6, -2.6]), head, [13, 12.8, 12.6], HAIR, 0.3));
  pieces.push(ball(face([3.4, 12, 4.4]), turned(head, [0.15, 0, 0.25]), [9.6, 4.6, 8], HAIR, 0.3));
  pieces.push(ball(face([-5.4, 11, 4.8]), turned(head, [0.2, 0, -0.4]), [6.4, 4.2, 6.6], HAIR, 0.3));
  for (const side of [-1, 1]) {
    pieces.push(ball(face([side * 12, -1.5, -0.5]), head, [2, 3.2, 2.4], SKIN));
    if (pose.mood > 0.85) {
      // Eyes shut from laughing.
      const lid = (x: number): Vec => face([side * 4.6 + x, 1.3 - x * x * 0.42, 11.5 - Math.abs(side * 4.6 + x) * 0.12]);
      for (let x = -2.1; x < 2; x += 0.7) pieces.push(bar(lid(x), lid(x + 0.7), 0.75, 0.75, DARK));
    } else {
      const seen = 1 - 0.85 * (pose.lids ?? 0);
      pieces.push(ball(face([side * 4.5, 0.3 * seen - 0.3, 10.9]), head, [1.75, 2.5 * seen, 1.1], DARK, 0.6));
      if (seen > 0.8) pieces.push(ball(face([side * 4.5 + 0.6, 0.9, 11.9]), head, [0.6, 0.75, 0.4], WHITE));
    }
    const sad = Math.max(0, -pose.mood) * 1.5;
    const raise = Math.max(0, pose.mood) * 0.9;
    pieces.push(bar(face([side * 2.9, 5.7 + sad + raise, 11]), face([side * 6.6, 5 - sad + raise, 9.8]), 0.65, 0.5, HAIR));
  }
  if (look.long) {
    // Hair down to the shoulders, behind the neck.
    pieces.push(bar(face([-7, 0, -6]), face([-7.5, -17, -6]), 7, 5, HAIR, 0.3), bar(face([7, 0, -6]), face([7.5, -17, -6]), 7, 5, HAIR, 0.3), bar(face([0, 0, -8]), face([0, -18, -8]), 8, 6, HAIR, 0.3));
  }
  if (look.headset) {
    const arc = (a: number): Vec => face([Math.cos(a) * 14.6, Math.sin(a) * 17 + 0.5, -1]);
    for (let i = 0; i < 10; i++) pieces.push(bar(arc((i / 10) * Math.PI), arc(((i + 1) / 10) * Math.PI), 1.5, 1.5, WHITE, 0.3));
    for (const side of [-1, 1]) pieces.push(ball(face([side * 14, -1, -0.5]), head, [3.2, 5.4, 4.8], DARK, 0.3));
    pieces.push(bar(face([-13.6, -4, 2]), face([-7, -10.5, 11]), 0.9, 0.9, DARK), ball(face([-5.6, -10.8, 11.8]), head, [2.2, 1.7, 1.7], DARK));
  }
  pieces.push(ball(face([0, -2.8, 12.4]), head, [1.6, 1.4, 1.5], SKIN));
  const lip = (x: number): Vec => face([x, -6.8 + pose.mood * (x * x * 0.12 - 0.9), 11 - x * x * 0.07]);
  const speak = pose.speak ?? 0;
  // The lips come closer together sideways as the mouth opens.
  const wide = 4.5 - 1.1 * speak;
  for (let i = 0; i < 6; i++) pieces.push(bar(lip(wide * (i / 3 - 1)), lip(wide * ((i + 1) / 3 - 1)), 0.62, 0.62, MOUTH));
  if (speak > 0.04) {
    pieces.push(ball(face([0, -7 - 2.7 * speak, 10.3]), head, [wide * 0.98, 3.7 * speak, 1.6], MOUTH));
    pieces.push(ball(face([0, -6.9 - 0.9 * speak, 11.1]), head, [wide * 0.66, 1 * speak, 0.9], WHITE));
  }
  const open = Math.max(0, pose.mood - 0.55) / 0.45;
  if (open > 0) {
    pieces.push(ball(face([0, -7, 10]), head, [4.6, 3 * open, 1.6], MOUTH));
    pieces.push(ball(face([0, -6, 10.7]), head, [3.3, 0.9 * open, 1.1], WHITE));
  }
  if (pose.hold) pieces.push(...pose.hold([palms[0], palms[1]]));
  return pieces;
}
