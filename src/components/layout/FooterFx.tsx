"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Tracks the pointer over the footer and exposes it as CSS variables
 * (--fx / --fy) so the spotlight glow can follow it. Its looping animations
 * wait while the footer is off the screen.
 */
export function FooterFx({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const seen = useInView(ref);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    cancelAnimationFrame(frame.current);
    const { clientX, clientY } = e;
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--fx", `${clientX - r.left}px`);
      el.style.setProperty("--fy", `${clientY - r.top}px`);
      el.style.setProperty("--fo", "1");
    });
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={() => ref.current?.style.setProperty("--fo", "0")} className={cn(className, !seen && "is-away")}>
      {children}
    </div>
  );
}
