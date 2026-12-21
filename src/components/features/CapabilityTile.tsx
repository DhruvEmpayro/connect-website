"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { Check } from "lucide-react";
import { createElement, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { iconFor } from "./capabilityIcons";

const SPRING = { type: "spring", stiffness: 170, damping: 15 } as const;

/** Tiles burst in from below with a small alternating tilt, then settle. */
const tileVariants = (index: number): Variants => ({
  hidden: { opacity: 0, y: 70, scale: 0.55, rotate: index % 2 ? 7 : -7, transition: { duration: 0.18 } },
  show: { opacity: 1, y: 0, scale: 1, rotate: 0, transition: SPRING },
});

const badgeVariants: Variants = {
  hidden: { scale: 0, rotate: -120 },
  show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 14, delay: 0.35 } },
};

/** One capability: springs in, tilts toward the cursor and lights up under it. */
export function CapabilityTile({ point, index, wide, still }: { point: string; index: number; wide: boolean; still: boolean }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [9, -9]), { stiffness: 220, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 220, damping: 18 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(170px circle at ${gx} ${gy}, rgba(249,115,22,0.38), transparent 70%)`;

  const track = (e: PointerEvent<HTMLLIElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.li
      variants={still ? {} : tileVariants(index)}
      style={still ? undefined : { transformPerspective: 700, rotateX, rotateY }}
      onPointerMove={track}
      onPointerLeave={reset}
      className={cn(
        "group/tile relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 pr-10 backdrop-blur-sm transition-colors duration-300",
        "hover:border-orange-400/50 hover:bg-white/[0.08]",
        wide && "sm:col-span-2",
      )}
    >
      <motion.span
        aria-hidden
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100"
      />
      <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-300 ring-1 ring-orange-400/25 transition-all duration-300 group-hover/tile:rotate-[-8deg] group-hover/tile:scale-110 group-hover/tile:bg-orange-500 group-hover/tile:text-white motion-reduce:group-hover/tile:rotate-0">
        {createElement(iconFor(point), { className: "h-[18px] w-[18px]", "aria-hidden": true })}
      </span>
      <span className="relative text-sm leading-snug font-medium text-zinc-100">{point}</span>
      <motion.span
        aria-hidden
        variants={still ? {} : badgeVariants}
        className="absolute top-1/2 right-3 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30"
      >
        <Check className="h-3 w-3" strokeWidth={3} />
      </motion.span>
    </motion.li>
  );
}
