"use client";

import type { ReactNode } from "react";
import { motion, type TargetAndTransition, type Transition } from "framer-motion";
import { EASE } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Key = string | number;

/**
 * Swaps between variants WITHOUT layout shift: every variant is laid out in the
 * same grid cell, so the box is always as tall as the tallest one, and only the
 * active one is visible (the rest are hidden from pointer, focus and screen
 * readers). Variants cross-fade instead of unmount/remount, so nothing below the
 * box jumps while switching.
 */
export function StableSwap({
  activeKey,
  items,
  className,
  itemClassName,
  on = { opacity: 1, y: 0, filter: "blur(0px)" },
  off = { opacity: 0, y: 10, filter: "blur(4px)" },
  transition,
}: {
  activeKey: Key;
  items: { key: Key; node: ReactNode }[];
  className?: string;
  itemClassName?: string;
  on?: TargetAndTransition;
  off?: TargetAndTransition;
  transition?: Transition;
}) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("grid", className)}>
      {items.map((item) => {
        const active = item.key === activeKey;
        return (
          <motion.div
            key={item.key}
            aria-hidden={active ? undefined : true}
            inert={!active}
            initial={false}
            animate={active ? on : reduce ? { opacity: 0 } : off}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.4, ease: EASE, delay: active ? 0.1 : 0, ...transition }
            }
            className={cn("min-w-0 [grid-area:1/1]", !active && "pointer-events-none", itemClassName)}
          >
            {item.node}
          </motion.div>
        );
      })}
    </div>
  );
}
