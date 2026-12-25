"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const TEAL = "#17607f";
export const PALE = "#e8f3f9";

/** A white sheet of the app, lying on the page. */
export const SHEET = "absolute rounded-[28px] bg-[#fff] shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_34px_64px_-30px_rgba(18,48,61,0.45)]";

/** A mouse pointer. It glides to its place and, while `tap`, presses once. */
export function Pointer({ x, y, show, tap = false }: { x: number; y: number; show: boolean; tap?: boolean }) {
  return (
    <motion.span initial={false} animate={{ x, y, opacity: show ? 1 : 0 }} transition={{ x: { type: "spring", stiffness: 90, damping: 18 }, y: { type: "spring", stiffness: 90, damping: 18 }, opacity: { duration: 0.25 } }} className="absolute top-0 left-0 z-30">
      {tap ? <motion.span initial={{ scale: 0.2, opacity: 0.7 }} animate={{ scale: 1.7, opacity: 0 }} transition={{ duration: 0.6 }} className="absolute -top-6 -left-6 h-12 w-12 rounded-full bg-[#8fcbe8]" /> : null}
      <motion.svg animate={{ scale: tap ? [1, 0.78, 1] : 1 }} transition={{ duration: 0.35 }} viewBox="0 0 24 24" className="relative h-9 w-9 origin-top-left drop-shadow-[0_4px_6px_rgba(6,32,45,0.4)]">
        <path d="M2 2v17l4.6-4.2 3 6.7 3.4-1.5-3-6.5h6.3Z" fill="#1f1d1a" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
      </motion.svg>
    </motion.span>
  );
}

/** A round green tick that springs in. */
export function Tick({ on, delay = 0, className }: { on: boolean; delay?: number; className?: string }) {
  return (
    <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={on ? { type: "spring", stiffness: 420, damping: 16, delay } : { duration: 0.15 }} className={cn("grid h-7 w-7 place-items-center rounded-full border-[3px] border-[#fff] bg-emerald-600 text-[#fff]", className)}>
      <Check className="h-4 w-4" strokeWidth={4} />
    </motion.span>
  );
}

/** Two texts in one place: the second takes over from the first. */
export function Swap({ on, before, after, className }: { on: boolean; before: ReactNode; after: ReactNode; className?: string }) {
  return (
    <span className={cn("grid", className)}>
      {[before, after].map((text, i) => {
        const live = on === (i === 1);
        return (
          <motion.span key={i} initial={false} animate={{ opacity: live ? 1 : 0, y: live ? 0 : i ? 14 : -14 }} transition={{ duration: 0.35, delay: live ? 0.12 : 0 }} className="[grid-area:1/1]">
            {text}
          </motion.span>
        );
      })}
    </span>
  );
}
