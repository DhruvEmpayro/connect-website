"use client";

import { motion } from "framer-motion";
import type { Business, Roof } from "./townMap";

/** Half the width of a building, the depth of its front corner, and the height of a floor. */
const A = 74;
const D = 37;
const FLOOR = 32;
export const heightOf = (floors: number) => floors * FLOOR + 14;

/** A point on the left (side -1) or right (side 1) wall: `u` goes from the outer edge to the front corner. */
const onWall = (side: number, u: number, up: number) => `${(side * A * (1 - u)).toFixed(1)} ${(D * u - up).toFixed(1)}`;
const pane = (side: number, from: number, to: number, low: number, high: number) => `M${onWall(side, from, low)}L${onWall(side, to, low)}L${onWall(side, to, high)}L${onWall(side, from, high)}Z`;
const windowsOf = (floor: number) => [-1, 1].flatMap((side) => [0.12, 0.41, 0.7].map((u) => pane(side, u, u + 0.19, floor * FLOOR + 11, floor * FLOOR + 28))).join("");

/** Drawn around its own ground point. Grey until EMPAYRO moves in; then the lights go on, floor by floor. */
export function TownBuilding({ business: { colour, floors, roof }, x, y, lit, order }: { business: Business; x: number; y: number; lit: boolean; order: number }) {
  const h = heightOf(floors);
  const paint = (share: number, shade: string, off: string) => ({ fill: lit ? `color-mix(in srgb, ${colour} ${share}%, ${shade})` : off, transition: "fill 0.6s" });
  const left = paint(78, "#fff", "#cbd3d5");
  const right = paint(88, "#12222c", "#b4bfc3");
  const top = paint(38, "#fff", "#e4e9ea");
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="6" rx={A * 1.25} ry={D * 1.3} style={{ fill: lit ? colour : "#12222c", opacity: lit ? 0.2 : 0.07, transition: "all 0.6s" }} />
      <motion.g
        style={{ originX: 0.5, originY: 1 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: lit ? [1, 0.78, 1.14, 0.97, 1] : 1 }}
        transition={lit ? { duration: 0.75 } : { type: "spring", stiffness: 170, damping: 13, delay: 0.25 + order * 0.08 }}
      >
        <path d={`M${-A} 0L0 ${D}V${D - h}L${-A} ${-h}Z`} style={left} />
        <path d={`M${A} 0L0 ${D}V${D - h}L${A} ${-h}Z`} style={right} />
        <path d={`M${-A} ${-h}L0 ${D - h}L${A} ${-h}L0 ${-D - h}Z`} style={top} />
        {Array.from({ length: floors }, (_, floor) => (
          <path key={floor} d={windowsOf(floor)} style={{ fill: lit ? "#ffe9a3" : "#93a2a8", transition: `fill 0.25s ${lit ? 0.35 + floor * 0.13 : 0}s` }} />
        ))}
        <RoofPart roof={roof} h={h} left={left} right={right} />
      </motion.g>
    </g>
  );
}

function RoofPart({ roof, h, left, right }: { roof: Roof; h: number; left: object; right: object }) {
  if (roof === "chimney")
    return [-34, 34].map((x) => (
      <g key={x} transform={`translate(${x} ${-h})`}>
        <path d="M-9 0 0 5V-38L-9-42Z" style={left} />
        <path d="M9 0 0 5V-38L9-42Z" style={right} />
      </g>
    ));
  if (roof === "antenna") return <path d={`M-40 ${-h}v-34m-9 6h18m-14 8h10`} stroke="#7d8d94" strokeWidth="3" fill="none" />;
  if (roof === "cross") return <path d={`M${onWall(1, 0.5, h - 22)}m-6 0h12v9h9v12h-9v9h-12v-9h-9v-12h9z`} fill="#fff" stroke="#17607f" strokeWidth="2" />;
  if (roof === "awning")
    return [-1, 1].map((side) => <path key={side} d={`M${onWall(side, 0, 34)}L${onWall(side, 1, 34)}l0 14L${side * (A + 9)} -22Z`} fill={side < 0 ? "#fff" : "#e6f0f3"} stroke="#17607f" strokeWidth="1.5" />);
  return null;
}
