"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const TONE = "#7a2fb0";
export const LIGHT = "#f1e6f9";
export const GREEN = "#12704a";
export const MINT = "#dff1e8";
export const RED = "#c5322a";
export const ROSE = "#fbe3e0";
export const AMBER = "#8a5200";
export const HONEY = "#fdeec8";
export const GREY = "#6b665d";

/** Every meeting board is laid out on this space, in the middle of its page. */
export const STAGE = "relative mx-auto h-full w-[1060px]";
export const SHEET = "rounded-3xl bg-[#fff] shadow-[0_18px_40px_-20px_rgba(70,20,110,0.5)]";
export const PRESS = { type: "spring", stiffness: 420, damping: 15 } as const;
export const GLIDE = { type: "spring", stiffness: 150, damping: 21 } as const;

/** Says in one line what is happening on the board now. */
export function Caption({ lines, step }: { lines: readonly string[]; step: number }) {
  const text = lines[step];
  return (
    <div className="absolute inset-x-0 top-7 flex h-14 items-center justify-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={text} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.3 }} className="text-[27px] font-bold whitespace-nowrap">
          {text}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/** A button of the app. It gives way while it is `down`. */
export function Key({ down = false, background = TONE, colour = "#fff", className, children }: { down?: boolean; background?: string; colour?: string; className?: string; children: ReactNode }) {
  return (
    <motion.span initial={false} animate={{ scale: down ? 0.9 : 1 }} transition={PRESS} className={cn("flex items-center justify-center gap-2.5 rounded-2xl text-[20px] font-bold whitespace-nowrap transition-colors duration-300", className)} style={{ background, color: colour }}>
      {children}
    </motion.span>
  );
}

/** The mouse of the person using Connect. `at`: where it points, on the board; without it, it is away. */
export function Mouse({ at, down = false }: { at?: readonly [number, number]; down?: boolean }) {
  return (
    <motion.span initial={{ left: 620, top: 660, opacity: 0 }} animate={at ? { left: at[0], top: at[1], opacity: 1, scale: down ? 0.8 : 1 } : { opacity: 0 }} transition={{ left: GLIDE, top: GLIDE, opacity: { duration: 0.25 }, scale: PRESS }} className="pointer-events-none absolute z-50 drop-shadow-[0_6px_8px_rgba(31,29,26,0.4)]">
      <MousePointer2 className="h-11 w-11 fill-[#1f1d1a] text-[#fff]" strokeWidth={1.6} />
    </motion.span>
  );
}

/** Text that is written letter by letter once it is `on`. */
export function Typed({ text, on }: { text: string; on: boolean }) {
  return (
    <span className="whitespace-pre">
      {[...text].map((letter, i) => (
        <motion.span key={i} initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.01, delay: on ? 0.25 + i * 0.05 : 0 }}>
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

export function Status({ background, colour, live = false, className, children }: { background: string; colour: string; live?: boolean; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[17px] font-bold whitespace-nowrap", className)} style={{ background, color: colour }}>
      {live ? <span className="h-3 w-3 animate-pulse rounded-full" style={{ background: colour }} /> : null}
      {children}
    </span>
  );
}
