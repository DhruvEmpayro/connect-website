"use client";

import { useEffect, useState, type RefObject } from "react";
import { useInView } from "framer-motion";
import type { FeatureId } from "@/config/features";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type InsideModule = { id: FeatureId; title: string; shortTitle: string; summary: string; points: string[] };
export type InsideProps = { modules: InsideModule[] };

/** Moves something with a little too much energy, so it settles like a real thing. */
export const BOUNCE = { type: "spring", stiffness: 260, damping: 19 } as const;
/** Plays once, as soon as a small part of it is on the screen. */
export const ONCE = { once: true, amount: 0.2 } as const;

/** Counts 0 … count - 1 round and round while `ref` is on the screen. Stands still when `paused` and for reduced motion. */
export function useTurns(ref: RefObject<Element | null>, count: number, ms: number, paused = false) {
  const [turn, setTurn] = useState(0);
  const seen = useInView(ref, { amount: 0.2 });
  const still = useReducedMotion();
  useEffect(() => {
    if (!seen || still || paused) return;
    const timer = setInterval(() => setTurn((i) => (i + 1) % count), ms);
    return () => clearInterval(timer);
  }, [seen, still, paused, count, ms]);
  return [turn, setTurn] as const;
}
