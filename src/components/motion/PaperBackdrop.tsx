"use client";

import { useEffect, useRef } from "react";

/**
 * The page ground behind every route: light paper, fine grain and two soft
 * lights, sky blue and peach. The lights drift with reading position (--page goes 0 → 1 down the
 * page), the same idea as the EXALRON background, in Connect's own tones.
 */
export function PaperBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const page = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.setProperty("--page", page.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="paper-backdrop">
      <div className="paper-backdrop__glow paper-backdrop__glow--a" />
      <div className="paper-backdrop__glow paper-backdrop__glow--b" />
    </div>
  );
}
