"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { moreFeatures } from "@/config/moreFeatures";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HUES = ["#8fcbe8", "#c4a6f5", "#f2b872", "#86d9a8", "#f29bb0"];
const TOTAL = moreFeatures.reduce((sum, group) => sum + group.items.length, 0);

function Heading() {
  return (
    <div className="px-4 text-center">
      <h2 className="heading-display text-3xl font-bold sm:text-5xl lg:[@media(max-height:800px)]:text-4xl">
        And <span className="text-[#8fcbe8]">{TOTAL} more features</span> inside Connect
      </h2>
      <p className="mt-3 text-zinc-400 lg:[@media(max-height:800px)]:hidden">The small things that make a big difference, every single day.</p>
    </div>
  );
}

/** Every smaller feature on one dark wall of tiles. */
export function FeatureWall() {
  const wide = useIsDesktop(1024);
  const reduce = useReducedMotion();
  return wide && !reduce ? <PinnedWall /> : <SwipeWall wrap={wide} />;
}

/** The wall swings in from an angle; then its rows glide past each other until every tile has been on screen. */
function PinnedWall() {
  const ref = useRef<HTMLElement>(null);
  const arrive = useScroll({ target: ref, offset: ["start end", "start start"] }).scrollYProgress;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pan = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  const transform = useTransform(arrive, (v) => {
    const away = (1 - v) ** 1.4;
    return away < 0.001 ? "none" : `perspective(1400px) translateY(${away * 20}svh) rotateX(${away * 50}deg) rotateZ(${away * -16}deg) scale(${1 + away * 0.45})`;
  });

  return (
    <section ref={ref} className="relative h-[260svh] bg-zinc-950 text-white">
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-[clamp(1rem,3.5svh,2.5rem)] overflow-hidden pt-20 pb-4">
        <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
        <Heading />
        <motion.div className="group/wall relative space-y-2.5" style={{ transform }}>
          {moreFeatures.map((group, i) => (
            <WallRow key={group.group} group={group} index={i} pan={pan} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

type Group = (typeof moreFeatures)[number];

function WallRow({ group, index, pan }: { group: Group; index: number; pan: MotionValue<number> }) {
  // From one end of the row to the other; every second row runs the opposite way.
  const transform = useTransform(pan, (v) => `translateX(calc(${(index % 2 ? 1 - v : v).toFixed(5)} * (100vw - 100%)))`);
  return (
    <motion.ul aria-label={group.group} className="flex w-max gap-2.5 px-8 will-change-transform" style={{ transform }}>
      {group.items.map((item) => (
        <Tile
          key={item.title}
          item={item}
          hue={HUES[index]}
          className="h-[clamp(6.1rem,12.6svh,8.25rem)] w-[max(18.5rem,18vw)] duration-300 group-hover/wall:opacity-60 hover:z-10 hover:scale-[1.07] hover:!opacity-100"
        />
      ))}
    </motion.ul>
  );
}

/** Phones and tablets: each row is swiped by hand. Reduced motion on a wide screen: the rows wrap. */
function SwipeWall({ wrap }: { wrap: boolean }) {
  return (
    <section className="section-shell relative overflow-hidden bg-zinc-950 text-white">
      <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
      <div className="relative">
        <Heading />
        <div className="mt-10 space-y-8">
          {moreFeatures.map((group, i) => (
            <div key={group.group}>
              <p className="px-5 text-xs font-bold tracking-[0.14em] uppercase" style={{ color: HUES[i] }}>
                {group.group}
              </p>
              <ul className={cn("mt-3 flex gap-2.5 px-5", wrap ? "flex-wrap" : "snap-x scroll-px-5 overflow-x-auto pb-2 [scrollbar-width:none]")}>
                {group.items.map((item) => (
                  <Tile key={item.title} item={item} hue={HUES[i]} className="w-64 snap-start" />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({ item, hue, className }: { item: Group["items"][number]; hue: string; className: string }) {
  return (
    <li
      className={cn("relative shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#1f1c19] px-4 py-3 transition hover:border-(--hue) hover:bg-[#2a2621]", className)}
      style={{ "--hue": hue } as CSSProperties}
    >
      <p className="flex items-center gap-2 text-base leading-tight font-semibold">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-(--hue)" /> {item.title}
      </p>
      <p className="mt-1.5 text-sm leading-snug text-zinc-400">{item.text}</p>
    </li>
  );
}
