"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Aurora({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 soft-grid opacity-55" />
      <motion.div
        className="absolute -top-24 left-[18%] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(232,90,28,0.18),transparent_65%)] blur-3xl"
        animate={
          reduce
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.5, 0.85, 0.5] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -top-16 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,197,71,0.2),transparent_65%)] blur-3xl"
        animate={
          reduce ? undefined : { y: [0, 18, 0], opacity: [0.45, 0.8, 0.45] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-20 right-[-4%] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(59,155,232,0.2),transparent_65%)] blur-3xl"
        animate={
          reduce ? undefined : { x: [0, -28, 0], y: [0, 16, 0] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 left-[42%] h-[16rem] w-[16rem] rounded-full bg-[radial-gradient(circle,rgba(59,178,115,0.14),transparent_65%)] blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.2, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
