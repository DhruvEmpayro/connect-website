"use client";

import { motion } from "framer-motion";

function Row({ items, reverse, still }: { items: string[]; reverse: boolean; still: boolean }) {
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <motion.div
        className="flex w-max shrink-0 gap-3 pr-3"
        animate={still ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 70, ease: "linear", repeat: Infinity }}
      >
        {[...items, ...items].map((label, i) => (
          <span key={`${label}-${i}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium whitespace-nowrap text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            {label}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Two counter-scrolling rails of every capability name. */
export function CapabilityMarquee({ items, still }: { items: string[]; still: boolean }) {
  return (
    <div aria-hidden className="mt-10 space-y-3">
      <Row items={items.filter((_, i) => i % 2 === 0)} reverse={false} still={still} />
      <Row items={items.filter((_, i) => i % 2 === 1)} reverse still={still} />
    </div>
  );
}
