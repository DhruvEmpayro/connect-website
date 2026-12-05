"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function FloatingChip({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn(
        "absolute z-20 rounded-2xl border border-border/80 bg-surface/95 px-3 py-2 text-xs font-semibold text-navy shadow-[var(--shadow-lift)] backdrop-blur-xl",
        className,
      )}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.9 }}
      animate={
        reduce ? { opacity: 1 } : { opacity: 1, y: [0, -10, 0], scale: 1 }
      }
      transition={{
        opacity: { duration: 0.6, delay },
        y: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay },
        scale: { duration: 0.6, delay },
      }}
    >
      {children}
    </motion.div>
  );
}
