"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { getLenis } from "@/components/motion/ScrollChrome";

/** Space under the floating navbar that the pinned frame must clear. */
const NAV_H = 96;
/** Scroll distance (in viewport heights) spent on each capability while pinned. */
const PER_CAP_VH = 0.55;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

type Layout = { top: number; frameH: number; travel: number };

/**
 * Scroll-scrubbed showcase: the frame sticks under the navbar and the page scroll picks the
 * active capability. Pins only when the whole frame fits in the viewport; otherwise the
 * caller falls back to the regular (autoplay) tabs.
 */
export function useCapabilityPin(count: number, enabled: boolean, onActive: (i: number) => void) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const raw = useMotionValue(0);
  const entryRaw = useMotionValue(0);
  const p = useSpring(raw, { stiffness: 150, damping: 30, mass: 0.45 });
  const entry = useSpring(entryRaw, { stiffness: 140, damping: 30, mass: 0.4 });
  const { scrollY } = useScroll();
  const lastActive = useRef(-1);

  const update = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap || !layout) return;
    const rect = wrap.getBoundingClientRect();
    const next = clamp((layout.top - rect.top) / layout.travel) * count;
    raw.set(next);
    entryRaw.set(clamp((window.innerHeight - rect.top) / (window.innerHeight - layout.top)));
    const index = Math.min(count - 1, Math.floor(next));
    if (index !== lastActive.current) {
      lastActive.current = index;
      onActive(index);
    }
  }, [count, entryRaw, layout, onActive, raw]);

  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    if (!enabled || !frame) {
      setLayout(null);
      return;
    }
    const measure = () => {
      const vh = window.innerHeight;
      const frameH = frame.offsetHeight;
      if (vh < frameH + NAV_H + 16) {
        setLayout(null);
        return;
      }
      const top = clamp((vh - frameH) / 2, NAV_H, NAV_H + 40);
      setLayout({ top, frameH, travel: Math.round(count * PER_CAP_VH * vh) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [count, enabled]);

  useEffect(update, [update]);
  useMotionValueEvent(scrollY, "change", update);

  const scrollToIndex = useCallback(
    (i: number) => {
      const wrap = wrapRef.current;
      if (!wrap || !layout) return;
      const y = window.scrollY + wrap.getBoundingClientRect().top - layout.top + ((i + 0.5) / count) * layout.travel;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, { duration: 1 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    },
    [count, layout],
  );

  return { wrapRef, frameRef, layout, pinned: Boolean(layout), p, entry, scrollToIndex };
}
