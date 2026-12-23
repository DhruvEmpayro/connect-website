"use client";

import type { RefObject } from "react";
import { useScroll, useSpring } from "framer-motion";

/** How far a pinned section has been scrolled through, 0 → 1, following the wheel softly. */
export function usePinnedProgress(ref: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
}
