"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { Flag } from "lucide-react";
import { clamp } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { Buddy, type Look } from "../action/Buddy";
import { FlowHeading, STAGE, type FlowProps, type FlowStep } from "./FlowStage";

const HOST: Look = { skin: "#f2c6a0", hair: "#3b2a20", top: "#3d93c2", style: "bun" };
/** The first stair and how much higher each next one is, in cqh. */
const FIRST = 41;
const RISE = 7.2;
const heightOf = (i: number) => FIRST + i * RISE;

/** Meetings: a flight of stairs from the idea to the finished meeting. The host hops up one stair with every step. */
export function StairsFlow({ title, steps, u, at, goTo }: FlowProps) {
  const last = steps.length - 1;
  const wide = 100 / steps.length;
  const hop = useTransform(u, (v) => {
    const i = Math.floor(v);
    const k = v - i;
    const jump = Math.sin(Math.PI * k) * 11;
    return `translate(${((v + 0.5) * wide).toFixed(3)}cqw, ${(-(heightOf(v) + jump)).toFixed(3)}cqh) translateX(-50%) rotate(${(Math.sin(2 * Math.PI * k) * 9).toFixed(2)}deg)`;
  });
  return (
    <div className={cn(STAGE, "bottom-0 mb-0")}>
      <FlowHeading title={title} className="absolute top-[5cqh] left-[1.5cqw] max-w-[44cqw]" />
      <ol className="absolute inset-0 flex items-end">
        {steps.map((step, i) => (
          <Stair key={step.title} step={step} index={i} u={u} on={i <= at} live={i === at} end={i === last} onPick={() => goTo(i)} />
        ))}
      </ol>
      <motion.div aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-[19cqh] w-[19cqh] will-change-transform" style={{ transform: hop }}>
        <Buddy look={HOST} talking className="h-full w-full drop-shadow-[0_10px_10px_rgba(10,60,80,0.3)]" />
      </motion.div>
    </div>
  );
}

function Stair({ step, index, u, on, live, end, onPick }: { step: FlowStep; index: number; u: MotionValue<number>; on: boolean; live: boolean; end: boolean; onPick: () => void }) {
  // The colour rises in the stair while the host is on the way to it.
  const fill = useTransform(u, (v) => `scaleY(${(index ? clamp((v - index + 1) * 1.15) : 1).toFixed(4)})`);
  const Icon = step.icon;
  return (
    <li className="relative min-w-0 flex-1" style={{ height: `${heightOf(index)}cqh` }}>
      {end ? <Flag aria-hidden className={cn("absolute right-[8%] bottom-full h-[11cqh] w-[11cqh] origin-bottom-left text-[#17607f] transition-transform duration-700 ease-[cubic-bezier(0.34,1.5,0.5,1)]", on ? "rotate-0 fill-[#17607f]" : "rotate-12 opacity-50")} strokeWidth={1.6} /> : null}
      <button type="button" onClick={onPick} className="focus-ring absolute inset-0 cursor-pointer overflow-hidden rounded-t-[1.5rem] border-r-2 border-[#fff]/40 bg-[#d5e6ea] text-left shadow-[-18px_0_30px_-22px_rgba(10,60,80,0.7)]">
        <motion.span aria-hidden className="absolute inset-0 origin-bottom will-change-transform" style={{ transform: fill, background: `linear-gradient(color-mix(in srgb, #17607f ${100 - index * 4}%, #3d93c2), #0f445a)` }} />
        <span className={cn("relative flex h-full flex-col px-[1.3cqw] pt-[3cqh] transition-colors duration-500", on ? "text-[#fff]" : "text-navy/65")}>
          <span className="flex items-center justify-between">
            <span className={cn("grid h-14 w-14 place-items-center rounded-2xl transition-[background-color,color,transform] duration-500 [@media(max-height:760px)]:h-9 [@media(max-height:760px)]:w-9 [@media(max-height:760px)]:rounded-xl", live ? "scale-110 bg-[#fff] text-[#17607f]" : on ? "bg-[#fff]/20" : "bg-[#fff]/60 text-[#17607f]")}>
              <Icon className="h-1/2 w-1/2" aria-hidden />
            </span>
            <span aria-hidden className="heading-display text-5xl leading-none font-extrabold opacity-30 [@media(max-height:760px)]:text-3xl">
              {index + 1}
            </span>
          </span>
          <span className="heading-display mt-4 text-2xl leading-tight font-bold text-balance [@media(max-height:760px)]:mt-2.5 [@media(max-height:760px)]:text-[1.05rem] [@media(max-width:1500px)]:text-xl">{step.title}</span>
          <span className={cn("mt-2 text-lg leading-snug text-pretty [@media(max-width:1500px)]:text-base [@media(max-height:760px)]:mt-1 [@media(max-height:760px)]:text-[13px]", on && "text-[#fff]/90")}>{step.text}</span>
        </span>
      </button>
    </li>
  );
}
