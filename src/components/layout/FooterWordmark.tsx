"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { startWordmark } from "@/components/layout/wordmarkNetwork";

/** Giant "CONNECT": scattered dots connect into the letters. The pointer pushes them apart, a click scatters them. */
export function FooterWordmark() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = !!useReducedMotion();

  useEffect(() => {
    if (box.current && canvas.current) return startWordmark(box.current, canvas.current, still);
  }, [still]);

  return (
    <div ref={box} aria-hidden className="relative flex justify-center select-none">
      {/* Gives the size and the letter positions; the canvas draws what is seen. */}
      <span className="footer-wordmark flex">
        {[..."CONNECT"].map((letter, i) => (
          <span key={i} data-letter>
            {letter}
          </span>
        ))}
      </span>
      {/* Taller than the word, so the dots have room above it. */}
      <canvas ref={canvas} className="pointer-events-none absolute inset-x-0 bottom-0 h-[230%] w-full" />
    </div>
  );
}
