"use client";

import { createElement, useRef } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import type { IncludedFeature } from "@/components/features/EverythingIncluded";
import { between } from "@/components/features/overview/tourTimeline";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { IncludedHeading } from "./IncludedHeading";

const PER_ROW = 5;
/** Scroll progress while the cards are dealt, and while a light runs over them afterwards. */
const DEAL = [0.08, 0.72];
const LIGHT = [0.76, 0.98];

type Spot = { point: string; back: LucideIcon; order: number; col: number; row: number; inRow: number; group: number };

/** Splits every module into centred rows that are as even as possible, so no row is left with a single card. */
function layOut(features: IncludedFeature[]) {
  let order = 0;
  let row = 0;
  return features.map((feature, group) => {
    const rowCount = Math.ceil(feature.points.length / PER_ROW);
    const size = Math.ceil(feature.points.length / rowCount);
    const rows = Array.from({ length: rowCount }, (_, r) => {
      const points = feature.points.slice(r * size, (r + 1) * size);
      const spots = points.map((point, col): Spot => ({ point, back: MODULE_ICONS[feature.id], order: order++, col, row, inRow: points.length, group }));
      row++;
      return spots;
    });
    return { feature, rows };
  });
}

/** For pages with one or two modules: the capabilities start as a fan of cards and are dealt to their places. */
export function IncludedCards({ features }: { features: IncludedFeature[] }) {
  const ref = useRef<HTMLElement>(null);
  const p = usePinnedProgress(ref);
  const groups = layOut(features);
  const rowCount = groups.reduce((sum, g) => sum + g.rows.length, 0);
  const count = features.reduce((sum, f) => sum + f.points.length, 0);

  return (
    <section ref={ref} className="relative h-[330svh] bg-zinc-950 text-white">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-6 pt-[6.25rem] pb-6">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_62%,rgba(63,140,181,0.38),transparent)]" />
        <IncludedHeading features={features} />
        <div className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col justify-center gap-3">
          {groups.map(({ feature, rows }) => (
            <div key={feature.id} className="flex flex-col gap-3">
              {groups.length > 1 ? <GroupTitle feature={feature} from={rows[0][0].order / count} p={p} /> : null}
              {rows.map((spots) => (
                <ul key={spots[0].point} className="flex justify-center gap-3">
                  {spots.map((spot) => (
                    <Card key={spot.point} spot={spot} count={count} rowCount={rowCount} groupCount={groups.length} p={p} />
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GroupTitle({ feature, from, p }: { feature: IncludedFeature; from: number; p: MotionValue<number> }) {
  const start = DEAL[0] + from * (DEAL[1] - DEAL[0]);
  const opacity = useTransform(p, (v) => between(v, start, start + 0.12));
  return (
    <motion.h3 className="mt-1 flex h-7 items-center justify-center gap-2.5 text-lg font-semibold" style={{ opacity }}>
      {createElement(MODULE_ICONS[feature.id], { className: "h-5 w-5 text-[#8fcbe8]", "aria-hidden": true })}
      {feature.title}
    </motion.h3>
  );
}

function Card({ spot, count, rowCount, groupCount, p }: { spot: Spot; count: number; rowCount: number; groupCount: number; p: MotionValue<number> }) {
  const { point, back, order, col, row, inRow, group } = spot;
  // Each card needs about a third of the dealing time, so several are in the air at once.
  const span = DEAL[1] - DEAL[0];
  const start = DEAL[0] + (order / count) * span * 0.68;
  const end = start + span * 0.32;
  // From this place back to the middle of the board, in cards.
  const toMiddleX = (inRow - 1) / 2 - col;
  const toMiddleY = (rowCount - 1) / 2 - row;
  const titles = ((groupCount - 1) / 2 - group) * 2.5;
  const fan = order - (count - 1) / 2;

  const transform = useTransform(p, (v) => {
    const away = 1 - between(v, start, end);
    if (away === 0) return "none";
    const lift = Math.sin(Math.PI * away) * 260;
    const x = `calc((100% + 0.75rem) * ${(toMiddleX * away).toFixed(4)} + ${(fan * 34 * away).toFixed(1)}px)`;
    const y = `calc((100% + 0.75rem) * ${(toMiddleY * away).toFixed(4)} + ${(titles * away).toFixed(3)}rem + ${(fan * fan * 2.6 * away).toFixed(1)}px)`;
    return `perspective(1400px) translate3d(${x}, ${y}, ${lift.toFixed(1)}px) rotateZ(${(fan * 5 * away).toFixed(2)}deg) rotateY(${(180 * away).toFixed(2)}deg)`;
  });
  // The fan overlaps from left to right; a card in the air is above the rest.
  const zIndex = useTransform(p, (v) => (v <= start ? order + 1 : v < end ? 50 + order : 0));
  const light = useTransform(p, (v) => {
    const at = LIGHT[0] + ((order + 0.5) / count) * (LIGHT[1] - LIGHT[0]);
    return Math.max(0, 1 - Math.abs(v - at) / 0.035);
  });

  return (
    <motion.li
      className="group relative w-[calc((100%-3rem)/5)] transform-3d"
      style={{ transform, zIndex, height: rowCount > 2 ? "min(15.5svh, 9rem)" : "min(23svh, 11rem)" }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(0.4rem,1.4svh,0.9rem)] overflow-hidden rounded-3xl border border-white/15 bg-[linear-gradient(160deg,#2b3a43,#1d2327)] px-4 text-center backface-hidden transition-colors duration-300 group-hover:border-[#8fcbe8]">
        <motion.span aria-hidden className="absolute inset-0 rounded-3xl border-2 border-[#8fcbe8] bg-[radial-gradient(80%_90%_at_50%_0%,rgba(143,203,232,0.5),transparent)]" style={{ opacity: light }} />
        <span className="relative grid h-[clamp(2.4rem,6svh,3.25rem)] w-[clamp(2.4rem,6svh,3.25rem)] shrink-0 place-items-center rounded-2xl bg-[#8fcbe8] text-[#12222c] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
          {createElement(iconFor(point), { className: "h-1/2 w-1/2", strokeWidth: 2, "aria-hidden": true })}
        </span>
        <span className="relative text-[15px] leading-tight font-semibold text-balance xl:text-base">{point}</span>
      </div>
      {/* Back of the card, seen while it is in the fan */}
      <div aria-hidden className="absolute inset-0 grid rotate-y-180 place-items-center rounded-3xl border-2 border-[#d5ecf8] bg-[linear-gradient(145deg,#8fcbe8,#3f8cb5_60%,#17607f)] text-[#fff] shadow-[-10px_10px_24px_-10px_rgba(0,0,0,0.6)] backface-hidden">
        {createElement(back, { className: "h-1/3 w-1/3", strokeWidth: 1.6 })}
      </div>
    </motion.li>
  );
}
