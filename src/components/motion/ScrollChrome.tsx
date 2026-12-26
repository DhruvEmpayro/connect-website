"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Space kept above a section when jumping to it (floating navbar + breathing room). */
export const ANCHOR_OFFSET = 110;

let lenisSingleton: { lenis: Lenis; raf: number } | null = null;
let lenisRefCount = 0;

/** The shared Lenis instance, if smooth scrolling is running. */
export function getLenis(): Lenis | null {
  return lenisSingleton?.lenis ?? null;
}

/**
 * In-page "#section" links glide instead of jumping. Lenis has an option for this, but it lets the
 * browser jump to the section first, so the glide is never seen.
 */
function glideToAnchor(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
  const section = link ? document.getElementById(decodeURIComponent(link.hash.slice(1))) : null;
  if (!link || !section) return;
  event.preventDefault();
  window.history.pushState(null, "", link.hash);
  // As the browser does: the keyboard goes on from the section, when it can hold the focus (the skip link needs this).
  section.focus({ preventScroll: true });
  smoothScrollTo(section);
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
      });
      const state = { lenis, raf: 0 };
      // Its own clock: when the page hangs for a moment, a glide goes on from where it was instead of leaping ahead.
      let clock = 0;
      let last = performance.now();
      const loop = (time: number) => {
        clock += Math.min(50, Math.max(0, time - last));
        last = time;
        lenis.raf(clock);
        state.raf = requestAnimationFrame(loop);
      };
      state.raf = requestAnimationFrame(loop);
      lenisSingleton = state;
      window.addEventListener("click", glideToAnchor);
    }

    return () => {
      lenisRefCount = Math.max(0, lenisRefCount - 1);
      if (lenisRefCount === 0 && lenisSingleton) {
        window.removeEventListener("click", glideToAnchor);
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
 * Smooth-scroll to an element or a Y position. Starts and ends gently, and takes longer for longer
 * ways. An element's own scroll margin decides the space above it. Without Lenis it falls back to
 * native scrolling (instant when the visitor prefers reduced motion).
 */
export function smoothScrollTo(target: HTMLElement | number) {
  const space = typeof target === "number" ? 0 : parseFloat(getComputedStyle(target).scrollMarginTop) || ANCHOR_OFFSET;
  const top = typeof target === "number" ? target : window.scrollY + target.getBoundingClientRect().top - space;
  if (lenisSingleton) {
    const screens = Math.abs(top - window.scrollY) / window.innerHeight;
    lenisSingleton.lenis.scrollTo(top, {
      duration: Math.min(3, 1.1 + screens * 0.3),
      easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2),
    });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: reduce ? "auto" : "smooth" });
}

/** Reading-progress bar: black ink running into the petrol / sky accent. */
const EMPAYRO_PROGRESS_GRADIENT = "linear-gradient(90deg, #1f1d1a 0%, #17607f 55%, #5fb0da 100%)";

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
