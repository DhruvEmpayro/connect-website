"use client";

import { motion, useTransform } from "framer-motion";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { FRAME, Points, SHADOW, type SceneProps } from "./ActionStage";
import { ProductivityBoard } from "./productivity/ProductivityBoard";

const ASPECT = 1.6;
/** How many cards peek out under the open one. */
const PEEK = 2;

/** To-dos: a list that ticks itself off. Every tick sends the top card flying and brings up the one below. */
export function ChecklistScene(props: SceneProps) {
  const { caps } = props;
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-12 px-8 pt-[4.5rem] pb-8 [--w:min(calc(100vw-30rem),calc((100svh-12rem)*1.6),74rem)]">
      <ol className="w-[22rem] shrink-0 space-y-1">
        {caps.map((cap, i) => (
          <Todo key={cap.title} {...props} index={i} />
        ))}
      </ol>
      <div className="relative w-(--w) shrink-0" style={{ aspectRatio: ASPECT }}>
        {caps.map((cap, i) => (
          <Card key={cap.title} {...props} index={i} />
        ))}
      </div>
    </div>
  );
}

function Todo({ caps, index, pos, front, accent, goTo }: SceneProps & { index: number }) {
  const cap = caps[index];
  const live = index === front;
  // The tick is drawn first, then the line goes through the words. The last one stays open.
  const tick = useTransform(pos, (v) => between(v - index, 0.02, 0.3));
  const strike = useTransform(pos, (v) => `scaleX(${between(v - index, 0.15, 0.5).toFixed(3)})`);
  return (
    <li className={cn("rounded-3xl border px-5 transition-[background-color,border-color,box-shadow,padding] duration-500", live ? "border-line bg-[#fff] py-4 shadow-[var(--shadow-lift)] [@media(max-height:46rem)]:py-3" : "border-transparent py-2.5 [@media(max-height:46rem)]:py-1")}>
      <button type="button" onClick={() => goTo(index)} aria-current={live ? "step" : undefined} className="focus-ring flex w-full cursor-pointer items-center gap-3.5 rounded-xl text-left">
        <span className="relative grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-xl border-2" style={{ borderColor: accent }}>
          <motion.span aria-hidden className="absolute inset-0" style={{ opacity: tick, background: accent }} />
          <svg aria-hidden viewBox="0 0 24 24" className="relative h-5 w-5" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
            <motion.path d="M5 12.5 10 17.5 19.5 7" style={{ pathLength: tick, opacity: tick }} />
          </svg>
        </span>
        <h3 className={cn("heading-display relative text-xl leading-snug font-bold transition-colors duration-500", live ? "text-navy" : "text-muted")}>
          {cap.title}
          <motion.span aria-hidden className="absolute top-1/2 -right-1 -left-1 h-[3px] origin-left rounded-full" style={{ transform: strike, background: accent }} />
        </h3>
      </button>
      <div inert={!live} className={cn("grid transition-[grid-template-rows,opacity] duration-700 ease-(--ease-out)", live ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
        <div className="overflow-hidden">
          <p className="pt-3 text-[15px] text-pretty text-muted">{cap.text}</p>
          <div className="mt-3">
            <Points bullets={cap.bullets} accent={accent} live={live} />
          </div>
        </div>
      </div>
    </li>
  );
}

function Card({ caps, index, pos, front, playing }: SceneProps & { index: number }) {
  const transform = useTransform(pos, (v) => {
    const gone = clamp(v - index);
    const below = Math.min(PEEK, Math.max(0, index - v));
    if (gone) return `translate(${(gone * 85).toFixed(2)}%, ${(gone * gone * -45).toFixed(2)}%) rotate(${(gone * 24).toFixed(2)}deg)`;
    return below ? `translateY(${(below * 6).toFixed(3)}%) scale(${(1 - below * 0.06).toFixed(4)})` : "none";
  });
  // A card further down the pile fades in as it becomes one of the cards that peek out.
  const opacity = useTransform(pos, (v) => (v > index ? 1 - between(v - index, 0.55, 1) : clamp(PEEK + 1 - (index - v))));
  const visibility = useTransform(opacity, (v) => (v > 0 ? "visible" : "hidden"));
  const shade = useTransform(pos, (v) => clamp(index - v) * 0.12);
  return (
    <motion.div inert={index !== front} className={cn(FRAME, SHADOW, "origin-bottom rounded-3xl border border-line-2")} style={{ transform, opacity, visibility, zIndex: caps.length - index }}>
      <ProductivityBoard id={caps[index].demo} playing={playing === index} />
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-[#1f1d1a]" style={{ opacity: shade }} />
    </motion.div>
  );
}
