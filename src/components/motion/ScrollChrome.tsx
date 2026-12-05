"use client";

import { useEffect } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";

let lenisSingleton: { lenis: Lenis; raf: number } | null = null;
let lenisRefCount = 0;

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lenisRefCount += 1;
    if (!lenisSingleton) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      const state = { lenis, raf: 0 };
      const loop = (time: number) => {
        lenis.raf(time);
        state.raf = requestAnimationFrame(loop);
      };
      state.raf = requestAnimationFrame(loop);
      lenisSingleton = state;
    }

    return () => {
      lenisRefCount = Math.max(0, lenisRefCount - 1);
      if (lenisRefCount === 0 && lenisSingleton) {
        cancelAnimationFrame(lenisSingleton.raf);
        lenisSingleton.lenis.destroy();
        lenisSingleton = null;
      }
    };
  }, []);

  return null;
}

/** Same Empayro Home Page scroll bar (orange → gold → green → blue). */
const EMPAYRO_PROGRESS_GRADIENT =
  "linear-gradient(90deg, #E85A1C 0%, #F28C28 16%, #E8C547 34%, #3BB273 52%, #3B9BE8 74%, #1E5BB8 100%)";

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[120] h-[2.5px] origin-left"
      style={{
        scaleX,
        background: EMPAYRO_PROGRESS_GRADIENT,
      }}
    />
  );
}
