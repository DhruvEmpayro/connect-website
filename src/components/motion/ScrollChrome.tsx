"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";

/** Space kept above a section when jumping to it (floating navbar + breathing room). */
export const ANCHOR_OFFSET = 110;

let lenisSingleton: { lenis: Lenis; raf: number } | null = null;
let lenisRefCount = 0;

/** The shared Lenis instance, if smooth scrolling is running. */
export function getLenis(): Lenis | null {
  return lenisSingleton?.lenis ?? null;
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lenisRefCount += 1;
    if (!lenisSingleton) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        // Smoothly glide to any in-page "#section" link instead of jumping
        anchors: { offset: -ANCHOR_OFFSET },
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

/**
 * Every route change starts at the top of the new page. Next.js keeps the
 * previous scroll position when the new page is still in view, and Lenis keeps
 * its own copy of it, so both are reset here. Links to "#section" anchors are
 * left alone so in-page jumps still work.
 */
export function ScrollToTopOnNavigate() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    const toTop = () => {
      lenisSingleton?.lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    toTop();
    // Run again after the new page has painted, in case Next restored a position.
    const raf = requestAnimationFrame(toTop);
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}

/**
 * Smooth-scroll to an element or a Y position. Uses Lenis when it is running so
 * the motion matches wheel scrolling; falls back to native (instant when the
 * visitor prefers reduced motion).
 */
export function smoothScrollTo(target: HTMLElement | number) {
  if (lenisSingleton) {
    lenisSingleton.lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : -ANCHOR_OFFSET });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top =
    typeof target === "number" ? target : window.scrollY + target.getBoundingClientRect().top - ANCHOR_OFFSET;
  window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: reduce ? "auto" : "smooth" });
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
