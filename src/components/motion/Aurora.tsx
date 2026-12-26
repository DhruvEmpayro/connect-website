"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Hero atmosphere for the paper theme: faint architectural column lines and
 * two slow, warm lights. Quiet on purpose, so the page reads like paper.
 */
export function Aurora({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        maskImage: "linear-gradient(180deg, black 55%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(180deg, black 55%, transparent 100%)",
      }}
    >
      {/* Column guides: thin vertical rules, fading top and bottom */}
      <div
        className="absolute inset-0 mx-auto hidden w-[min(100%-2rem,1600px)] opacity-70 md:block"
        style={{
          backgroundImage:
            "linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "calc(100% / 6) 100%",
          backgroundPosition: "0 0",
          borderRight: "1px solid var(--line)",
          maskImage: "linear-gradient(180deg, transparent 0%, black 18%, black 55%, transparent 92%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 18%, black 55%, transparent 92%)",
        }}
      />
      <motion.div
        className="absolute -top-32 left-[12%] h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(120,186,222,0.22), transparent 65%)",
        }}
        animate={reduce ? undefined : { scale: [1, 1.1, 1], opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-10 right-[6%] h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(240,190,160,0.28), transparent 65%)",
        }}
        animate={reduce ? undefined : { x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
