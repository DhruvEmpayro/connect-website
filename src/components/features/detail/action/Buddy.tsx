"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export type Look = { skin: string; hair: string; top: string; style: "short" | "long" | "bun" | "curly" };

const HAIR = {
  short: <path d="M29 42c-3-20 8-29 22-29s24 9 20 29c-2-9-6-14-12-15-9 3-19 2-24-1-3 3-5 8-6 16Z" />,
  long: <path d="M27 72c-4-20-6-58 23-59 29 1 27 39 23 59-5 2-9 1-11-1V34c-8 1-17-1-22-6-1 5-2 8-2 12v31c-2 2-6 3-11 1Z" />,
  bun: <path d="M29 42c-3-17 5-25 14-28-3-9 17-9 14 0 9 3 17 11 14 28-3-9-9-14-21-14s-18 5-21 14Z" />,
  curly: <path d="M28 44c-7-5-5-14 1-16-1-8 6-13 12-11 4-6 14-6 18 0 7-2 13 3 12 11 6 2 8 11 1 16-1-7-4-12-8-14-9 3-20 3-28 0-4 2-7 7-8 14Z" />,
};

/** A teammate from the shoulders up. While `talking`, the mouth moves and the head nods a little. */
export function Buddy({ look, talking: speaks = false, className }: { look: Look; talking?: boolean; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  // Rests while nobody can see it.
  const seen = useInView(ref);
  const talking = speaks && seen;
  const loop = { repeat: Infinity, ease: "easeInOut" as const };
  return (
    <svg ref={ref} aria-hidden viewBox="0 0 100 100" className={className}>
      <path d="M12 100c0-18 14-27 38-27s38 9 38 27Z" fill={look.top} />
      <path d="M42 62h16v13c0 5-3 8-8 8s-8-3-8-8Z" fill={look.skin} />
      <path d="M42 66c4 5 12 5 16 0v5c-4 4-12 4-16 0Z" fill="#000" opacity={0.12} />
      <motion.g style={{ transformOrigin: "50px 66px" }} animate={talking ? { rotate: [-2.5, 2.5, -2.5], y: [0, -1, 0] } : { rotate: 0, y: 0 }} transition={talking ? { duration: 2.6, ...loop } : { duration: 0.3 }}>
        {look.style === "long" ? <g fill={look.hair}>{HAIR.long}</g> : null}
        <circle cx="29" cy="46" r="4.5" fill={look.skin} />
        <circle cx="71" cy="46" r="4.5" fill={look.skin} />
        <path d="M30 40c0-14 8-21 20-21s20 7 20 21c0 17-8 27-20 27S30 57 30 40Z" fill={look.skin} />
        {look.style === "long" ? <path d="M29 42c0-18 9-26 21-26s21 8 21 26c-4-6-6-9-8-12-9 2-19 0-26-4-2 6-4 10-8 16Z" fill={look.hair} /> : <g fill={look.hair}>{HAIR[look.style]}</g>}
        <motion.g fill="#1f1d1a" style={{ transformOrigin: "50px 45px" }} animate={talking ? { scaleY: [1, 1, 0.1, 1, 1] } : { scaleY: 1 }} transition={talking ? { duration: 3.4, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity } : undefined}>
          <circle cx="42.5" cy="45" r="2.3" />
          <circle cx="57.5" cy="45" r="2.3" />
        </motion.g>
        <g fill="#f0647c" opacity={0.28}>
          <circle cx="37.5" cy="52" r="3.4" />
          <circle cx="62.5" cy="52" r="3.4" />
        </g>
        <motion.path d="M44 54.5c3 5.5 9 5.5 12 0Z" fill="#8c2f3f" style={{ transformOrigin: "50px 54.5px" }} animate={talking ? { scaleY: [1, 0.35, 1.25, 0.5, 1] } : { scaleY: 0.8 }} transition={talking ? { duration: 0.8, ...loop } : undefined} />
      </motion.g>
    </svg>
  );
}
