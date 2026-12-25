"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { BellRing, Check, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Pop, type Person } from "../messaging/boardKit";

export const PAPER = "rounded-3xl bg-[#fff] shadow-[0_18px_40px_-20px_rgba(110,24,58,0.45)]";
export const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const;

/** The colours Connect gives a reminder: waiting, too late, done. */
const STATES = { wait: "bg-[#fff1cf] text-[#7a4a00]", late: "bg-[#fde0e2] text-[#b3202e]", done: "bg-[#d6f2e2] text-[#0d6b43]" };
export type State = keyof typeof STATES;

/** When a reminder comes, in the colour of its state. */
export function When({ state = "wait", className, children }: { state?: State; className?: string; children: ReactNode }) {
  const Icon = state === "done" ? Check : BellRing;
  return (
    <span className={cn("flex w-max items-center gap-2 rounded-full px-4 py-1.5 text-[18px] font-bold whitespace-nowrap transition-colors duration-500", STATES[state], className)}>
      <Icon className="h-5 w-5" strokeWidth={2.6} /> {children}
    </span>
  );
}

/** A to-do's box: empty, or ticked. */
export function Box({ done, size = 40 }: { done: boolean; size?: number }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-xl border-[3px] text-[#fff] transition-colors duration-300", done ? "border-[#1c9a62] bg-[#1c9a62]" : "border-(--tone) bg-[#fff]")} style={{ width: size, height: size }}>
      <Pop on={done}>
        <Check style={{ width: size * 0.7, height: size * 0.7 }} strokeWidth={3.6} />
      </Pop>
    </span>
  );
}

/** A button that dips while it is pressed. */
export function Press({ on, icon: Icon, tone = "solid", className, children }: { on: boolean; icon?: LucideIcon; tone?: "solid" | "soft"; className?: string; children?: ReactNode }) {
  return (
    <motion.span initial={false} animate={on ? { scale: [1, 0.9, 1.06] } : { scale: 1 }} transition={{ duration: 0.45 }} className={cn("flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[20px] font-bold whitespace-nowrap transition-[background-color,color,box-shadow] duration-200", tone === "solid" || on ? "bg-(--tone) text-[#fff]" : "bg-[#fbe6ee] text-(--tone)", on && "shadow-[0_0_0_7px_rgba(165,48,92,0.2)]", className)}>
      {Icon ? <Icon className="h-6 w-6" strokeWidth={2.4} /> : null}
      {children}
    </motion.span>
  );
}

export function Portrait({ who, size, talking = false }: { who: Person; size: number; talking?: boolean }) {
  return (
    <span className="block shrink-0 overflow-hidden rounded-full border-[8px] border-[#fff] shadow-lg" style={{ width: size, height: size, background: who.tint }}>
      <Buddy look={who.look} talking={talking} className="h-full w-full" />
    </span>
  );
}
