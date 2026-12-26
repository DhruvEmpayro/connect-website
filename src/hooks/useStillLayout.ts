"use client";

import { useMediaQuery } from "./useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * True when a section should show its plain layout instead of the one pinned to the screen while scrolling:
 * the visitor asked for less motion, or a phone lies on its side and is too low to hold a whole pinned scene.
 */
export function useStillLayout() {
  const reduce = useReducedMotion();
  const low = useMediaQuery("(max-height: 500px) and (orientation: landscape)");
  return !!reduce || low;
}
