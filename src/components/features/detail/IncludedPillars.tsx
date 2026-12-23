"use client";

import { createElement, useRef, useState } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import type { IncludedFeature } from "@/components/features/EverythingIncluded";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { EASE } from "@/components/motion/tokens";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { IncludedHeading } from "./IncludedHeading";

/** Units of one module: the pillars rise first, then each module is open for one unit. */
const LEAD = 0.7;

/** For pages with three modules or more: every module is a pillar that rises from the floor. The current one opens wide and its capabilities swing in. */
export function IncludedPillars({ features }: { features: IncludedFeature[] }) {
  const ref = useRef<HTMLElement>(null);
  const count = features.length;
  const total = LEAD + count - 0.2;
  const p = usePinnedProgress(ref);
  const u = useTransform(p, (v) => v * total - LEAD);
  /** -1 while the pillars are still rising. */
  const [active, setActive] = useState(-1);
  useMotionValueEvent(u, "change", (v) => setActive(v < -0.15 ? -1 : Math.min(count - 1, Math.max(0, Math.floor(v)))));

  const goTo = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + ((el.offsetHeight - window.innerHeight) * (LEAD + i + 0.45)) / total);
  };

  return (
    <section ref={ref} className="relative bg-zinc-950 text-white" style={{ height: `${100 + total * 70}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-6 pt-[6.25rem]">
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(60%_90%_at_50%_100%,rgba(63,140,181,0.4),transparent)]" />
        <IncludedHeading features={features} />

        <div className="[container-type:inline-size] relative mx-auto mt-6 w-full max-w-7xl flex-1">
          {/* --thin is a closed pillar, --wide the open one. */}
          <div className="flex h-full gap-3 [--thin:5.5rem]" style={{ "--count": count, "--wide": `calc(100cqw - ${count - 1} * (var(--thin) + 0.75rem))` } as React.CSSProperties}>
            {features.map((f, i) => (
              <Pillar key={f.id} feature={f} index={i} count={count} state={active < 0 ? "even" : i === active ? "open" : "closed"} u={u} onOpen={() => goTo(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const WIDTHS = { even: "calc((100cqw - (var(--count) - 1) * 0.75rem) / var(--count))", open: "var(--wide)", closed: "var(--thin)" };

function Pillar({ feature, index, count, state, u, onOpen }: { feature: IncludedFeature; index: number; count: number; state: keyof typeof WIDTHS; u: MotionValue<number>; onOpen: () => void }) {
  const open = state === "open";
  // They rise from the middle outwards, each a little lower than the one before it.
  const wait = Math.abs(index - (count - 1) / 2) / count;
  const transform = useTransform(u, (v) => {
    const away = 1 - between(v, -LEAD - 0.25 + wait * 0.3, -0.3 + wait * 0.3);
    return away === 0 ? "none" : `translateY(${(away * 85).toFixed(2)}%)`;
  });
  const progress = useTransform(u, (v) => clamp(v - index));

  return (
    <motion.article
      className="relative h-full shrink-0 overflow-hidden rounded-t-[2rem] border border-b-0 border-white/15 bg-[linear-gradient(180deg,#2c2723,#1b1815)] transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ transform, width: WIDTHS[state] }}
    >
      <span aria-hidden className={cn("absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(143,203,232,0.28),transparent)] transition-opacity duration-700", !open && "opacity-0")} />
      <motion.span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left bg-[#8fcbe8]" style={{ scaleX: progress }} />

      {/* Closed: the icon, and the name running up the pillar */}
      <button
        type="button"
        onClick={onOpen}
        tabIndex={open ? -1 : 0}
        aria-label={`Show ${feature.title}`}
        className={cn("focus-ring absolute inset-0 flex cursor-pointer flex-col items-center gap-5 pt-6 text-zinc-300 transition-opacity duration-300 hover:text-white", open && "pointer-events-none opacity-0")}
      >
        {createElement(MODULE_ICONS[feature.id], { className: "h-8 w-8 text-[#8fcbe8]", strokeWidth: 1.8, "aria-hidden": true })}
        <span className="heading-display text-xl font-bold whitespace-nowrap [writing-mode:vertical-rl]">{feature.shortTitle}</span>
      </button>

      {open ? <OpenPillar feature={feature} /> : null}
    </motion.article>
  );
}

function OpenPillar({ feature }: { feature: IncludedFeature }) {
  return (
    <div className="absolute inset-y-0 left-0 flex w-(--wide) flex-col px-8 pt-7 pb-8 xl:px-10">
      <motion.div className="flex items-center gap-5" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.15, ease: EASE }}>
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#8fcbe8] text-[#12222c] xl:h-[4.5rem] xl:w-[4.5rem]">
          {createElement(MODULE_ICONS[feature.id], { className: "h-1/2 w-1/2", strokeWidth: 1.8, "aria-hidden": true })}
        </span>
        <div>
          <h3 className="heading-display text-2xl font-bold xl:text-3xl">{feature.title}</h3>
          <p className="mt-1 text-[15px] text-zinc-300">{feature.summary}</p>
        </div>
      </motion.div>
      {/* One full-width row each, so any number of capabilities fills the pillar evenly */}
      <ul className="mt-6 flex min-h-0 flex-1 flex-col gap-[clamp(0.35rem,1.1svh,0.75rem)]">
        {feature.points.map((point, i) => (
          <motion.li
            key={point}
            className="flex min-h-0 flex-1 origin-top items-center gap-5 rounded-2xl border border-white/12 bg-white/[0.06] px-4 xl:px-5"
            initial={{ opacity: 0, transform: "perspective(900px) rotateX(-95deg)" }}
            animate={{ opacity: 1, transform: "perspective(900px) rotateX(0deg)", transitionEnd: { transform: "none" } }}
            transition={{ type: "spring", stiffness: 130, damping: 13, delay: 0.25 + i * 0.07 }}
          >
            {createElement(iconFor(point), { className: "h-[clamp(1.25rem,3.2svh,2rem)] w-[clamp(1.25rem,3.2svh,2rem)] shrink-0 text-[#8fcbe8]", strokeWidth: 1.9, "aria-hidden": true })}
            <span className="heading-display text-[clamp(1rem,2.7svh,1.6rem)] leading-tight font-bold">{point}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
