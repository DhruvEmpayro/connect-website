"use client";

import { useRef, type ReactNode } from "react";

/**
 * Tracks the pointer over the footer and exposes it as CSS variables
 * (--fx / --fy) so the spotlight glow and the giant wordmark fill can follow it.
 */
export function FooterFx({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    cancelAnimationFrame(frame.current);
    const { clientX, clientY } = e;
    frame.current = requestAnimationFrame(() => {
      // The root and every [data-fx] child get coordinates relative to themselves
      const targets = [el, ...el.querySelectorAll<HTMLElement>("[data-fx]")];
      for (const t of targets) {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--fx", `${clientX - r.left}px`);
        t.style.setProperty("--fy", `${clientY - r.top}px`);
      }
      el.style.setProperty("--fo", "1");
    });
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={() => ref.current?.style.setProperty("--fo", "0")} className={className}>
      {children}
    </div>
  );
}
