"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/components/motion/tokens";
import { avatarInitial } from "@/lib/avatar";

/* Shared pieces for the Why Connect scenes. Each scene mounts fresh, so its story replays every time. */

export type SceneProps = { still: boolean };

const FACE: Record<string, string> = { Riya: "#be185d", Aman: "#1d4ed8", Neha: "#15803d", Client: "#7c2d12" };

export function Face({ name }: { name: string }) {
  return (
    <span
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-[#fff]"
      style={{ background: FACE[name] ?? "#475569" }}
    >
      {avatarInitial(name)}
    </span>
  );
}

/** Appears after `delay` seconds; shown at once for reduced motion. */
export function Pop({ delay = 0, still, className, children }: { delay?: number; still: boolean; className?: string; children: ReactNode }) {
  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE, delay: still ? 0 : delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Counts 0 → max, one step every `ms`; starts finished for reduced motion. */
export function useSteps(max: number, ms: number, still: boolean) {
  const [n, setN] = useState(still ? max : 0);
  useEffect(() => {
    if (still || n >= max) return;
    const t = setTimeout(() => setN(n + 1), ms);
    return () => clearTimeout(t);
  }, [n, max, ms, still]);
  return n;
}
