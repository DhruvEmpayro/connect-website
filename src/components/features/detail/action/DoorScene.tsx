"use client";

import type { CSSProperties } from "react";
import { motion, useTransform } from "framer-motion";
import { clamp } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { CapIcon, FRAME, Points, SHADOW, type SceneProps } from "./ActionStage";
import { FilesBoard } from "./files/FilesBoard";

const ASPECT = 2;

/** Files: sliding doors across the whole page. Each capability is a door; the next one slides over the last, and its handle stays in reach. */
export function DoorScene(props: SceneProps) {
  const { caps } = props;
  return (
    <div
      className="absolute inset-x-6 top-[5.75rem] bottom-4 [container-type:inline-size] [--handle:3.75rem] [--head:7.25rem] [--open:calc(100cqw-var(--handle)*var(--count))] [--w:min(calc(var(--open)-4rem),calc((100svh-9.75rem-var(--head))*2))] [@media(max-height:760px)]:[--head:5.25rem] [@media(max-width:1500px)]:[--handle:3rem] [@media(min-height:761px)_and_(max-width:1500px)]:[--head:8.5rem]"
      style={{ "--count": caps.length } as CSSProperties}
    >
      <div className={cn("relative h-full overflow-hidden rounded-[2.25rem]", SHADOW)}>
        {caps.map((cap, i) => (
          <Door key={cap.title} {...props} index={i} />
        ))}
      </div>
    </div>
  );
}

function Door({ caps, index, pos, front, accent, playing, goTo }: SceneProps & { index: number }) {
  const cap = caps[index];
  const live = index === front;
  // 1 waiting on the right, 0 slid open. The first door has nothing to wait for.
  const transform = useTransform(pos, (v) => {
    const closed = index ? 1 - clamp(v - index + 1) : 0;
    return `translateX(calc(var(--open) * ${closed.toFixed(4)}))`;
  });
  // What a door covers moves along a little and gets darker, so the doors lie at different depths.
  const inside = useTransform(pos, (v) => `translateX(${(-clamp(v - index) * 14).toFixed(3)}%)`);
  const shade = useTransform(pos, (v) => clamp(v - index) * 0.45);
  const visibility = useTransform(pos, (v) => (Math.abs(v - index) < 0.999 ? "visible" : "hidden"));
  const depth = (index / Math.max(1, caps.length - 1)) * 34;
  return (
    <motion.div className="absolute inset-y-0 flex w-[calc(var(--handle)+var(--open))] will-change-transform" style={{ left: `calc(var(--handle) * ${index})`, transform }}>
      <button
        type="button"
        onClick={() => goTo(index)}
        aria-label={`Show ${cap.title}`}
        aria-current={live ? "step" : undefined}
        className="focus-ring relative z-10 flex w-(--handle) shrink-0 cursor-pointer flex-col items-center gap-4 py-5 text-[#fff] shadow-[-14px_0_26px_-14px_rgba(0,25,35,0.55)] transition-[filter] duration-300 hover:brightness-115"
        style={{ background: `color-mix(in srgb, ${accent} ${(100 - depth).toFixed(0)}%, #03202c)` }}
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors duration-500" style={live ? { background: "#fff", color: accent } : { background: "rgba(255,255,255,0.16)" }}>
          <CapIcon cap={cap} className="h-5 w-5" />
        </span>
        <span className={cn("rotate-180 text-[17px] font-semibold whitespace-nowrap transition-opacity duration-500 [writing-mode:vertical-rl] [@media(max-width:1500px)]:text-[15px]", live ? "" : "opacity-80")}>{cap.title}</span>
      </button>
      <div className="relative min-w-0 flex-1 overflow-hidden" style={{ background: `color-mix(in srgb, ${accent} 11%, #fff)` }}>
        <motion.div inert={!live} className="absolute inset-0 flex flex-col items-center justify-center will-change-transform" style={{ transform: inside, visibility }}>
          <div className="flex h-(--head) w-(--w) shrink-0 items-start justify-between gap-6 [@media(max-width:1500px)]:flex-col [@media(max-width:1500px)]:gap-2.5">
            <div className="min-w-0">
              <h3 className="heading-display text-4xl leading-tight font-bold text-navy [@media(max-height:760px)]:text-2xl">{cap.title}</h3>
              <p className="mt-1 max-w-3xl text-pretty text-ink-2 [@media(max-height:760px)]:mt-0 [@media(max-height:760px)]:text-sm">{cap.text}</p>
            </div>
            <div className="shrink-0 [@media(max-height:760px)]:hidden [@media(min-width:1501px)]:[&_ul]:flex-col [@media(min-width:1501px)]:[&_ul]:items-end [@media(min-width:1501px)]:[&_ul]:gap-1">
              <Points bullets={cap.bullets} accent={accent} live={live} row />
            </div>
          </div>
          <div className="relative w-(--w) shrink-0" style={{ aspectRatio: ASPECT }}>
            <div className={cn(FRAME, SHADOW, "rounded-3xl border-[6px] border-[#fff]")}>
              <FilesBoard id={cap.demo} playing={playing === index} />
            </div>
          </div>
        </motion.div>
        <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-[#03202c]" style={{ opacity: shade }} />
      </div>
    </motion.div>
  );
}
