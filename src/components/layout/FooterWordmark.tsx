"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { startWordmark } from "@/components/layout/wordmarkLiquid";

/** Giant "CONNECT": letters drop in and fill with liquid in the logo's colours. Moving over them makes waves, a click makes a splash. */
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
      {/* Taller than the word, so letters and drops have room above it. */}
      <canvas ref={canvas} className="pointer-events-none absolute inset-x-0 bottom-0 h-[230%] w-full [mask-image:linear-gradient(transparent,#000_35%)]" />
    </div>
  );
}
