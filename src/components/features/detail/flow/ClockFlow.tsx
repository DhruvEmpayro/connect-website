"use client";

import { motion, useTransform } from "framer-motion";
import { BellRing, CalendarClock, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { FlowHeading, STAGE, StepWords, type FlowProps } from "./FlowStage";

const TICKS = Array.from({ length: 60 }, (_, i) => i);
const CHOOSE = 1;
const RING = 2;
const DONE = 3;

/** Productivity: a giant alarm clock. Its hand goes round from step to step, it rings on time, and the to-do on it gets done. */
export function ClockFlow({ title, steps, u, at, goTo }: FlowProps) {
  const turn = 360 / steps.length;
  const hand = useTransform(u, (v) => `rotate(${(v * turn).toFixed(2)}deg)`);
  const small = useTransform(u, (v) => `rotate(${(v * turn * 0.25 + 300).toFixed(2)}deg)`);
  const passed = useTransform(u, (v) => `conic-gradient(rgba(23,96,127,0.26) ${(v * turn).toFixed(2)}deg, transparent 0)`);
  const ringing = at === RING;
  return (
    <div className={STAGE}>
      <div className="absolute inset-0 grid items-center overflow-hidden rounded-[2.5rem] bg-[linear-gradient(105deg,#17607f_0_38cqw,#dcebf0_38.1cqw)]">
        {/* On narrower screens the clock gets smaller, so the words keep their room. */}
        <div className="h-[min(100cqh,50cqw)] [container-type:size]">
          <div className="flex h-full items-center gap-[4cqw] pr-[4cqw] pl-[calc(38cqw-41cqh)]">
          <motion.div className="relative mt-[7cqh] h-[82cqh] w-[82cqh] shrink-0" animate={ringing ? { rotate: [0, -2.5, 2.5, -2.5, 2.5, 0] } : { rotate: 0 }} transition={ringing ? { duration: 0.45, repeat: Infinity, repeatDelay: 0.9 } : { duration: 0.2 }}>
            {/* Bells, hammer and feet. */}
            <div aria-hidden>
              <span className="absolute -top-[4cqh] left-[9%] h-[15cqh] w-[24cqh] -rotate-[33deg] rounded-t-full bg-[#0f445a]" />
              <span className="absolute -top-[4cqh] right-[9%] h-[15cqh] w-[24cqh] rotate-[33deg] rounded-t-full bg-[#0f445a]" />
              <span className="absolute -top-[6cqh] left-1/2 h-[9cqh] w-[3cqh] -translate-x-1/2 rounded-full bg-[#0c3646]" />
              <span className="absolute -bottom-[2cqh] left-[15%] h-[12cqh] w-[4cqh] rotate-[32deg] rounded-full bg-[#0c3646]" />
              <span className="absolute right-[15%] -bottom-[2cqh] h-[12cqh] w-[4cqh] -rotate-[32deg] rounded-full bg-[#0c3646]" />
            </div>
            <div className="absolute inset-0 rounded-full border-[2.6cqh] border-[#0f445a] bg-[#fff] shadow-[0_40px_70px_-30px_rgba(3,30,42,0.8)]">
              <motion.span aria-hidden className="absolute inset-0 rounded-full" style={{ background: passed }} />
              <div aria-hidden>
                {TICKS.map((i) => (
                  <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 6}deg)` }}>
                    <span className={cn("absolute top-[1cqh] left-1/2 -translate-x-1/2 rounded-full bg-[#0f445a]", i % 5 ? "h-[1.2cqh] w-[2px] opacity-40" : "h-[2.4cqh] w-[4px]")} />
                  </span>
                ))}
                <motion.span className="absolute inset-0 will-change-transform" style={{ transform: small }}>
                  <span className="absolute bottom-1/2 left-1/2 h-[15cqh] w-[1.6cqh] -translate-x-1/2 rounded-full bg-[#7cafbd]" />
                </motion.span>
                <motion.span className="absolute inset-0 will-change-transform" style={{ transform: hand }}>
                  <span className="absolute bottom-1/2 left-1/2 h-[21cqh] w-[1.2cqh] -translate-x-1/2 rounded-full bg-[#17607f]" />
                </motion.span>
                <span className="absolute top-1/2 left-1/2 h-[4cqh] w-[4cqh] -translate-1/2 rounded-full border-[0.9cqh] border-[#17607f] bg-[#fff]" />
              </div>
              {steps.map((step, i) => {
                const angle = ((i * turn - 90) * Math.PI) / 180;
                const Icon = step.icon;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show step ${i + 1}: ${step.title}`}
                    className={cn("focus-ring absolute grid h-[12cqh] w-[12cqh] -translate-1/2 cursor-pointer place-items-center rounded-full transition-[background-color,color,scale] duration-500", i === at ? "scale-125 bg-[#17607f] text-[#fff] shadow-[0_14px_26px_-10px_rgba(10,60,80,0.9)]" : i < at ? "bg-[#7cafbd] text-[#fff]" : "bg-[#dcebf0] text-[#17607f]")}
                    style={{ left: `${(50 + Math.cos(angle) * 35.5).toFixed(2)}%`, top: `${(50 + Math.sin(angle) * 35.5).toFixed(2)}%` }}
                  >
                    <Icon className="h-1/2 w-1/2" aria-hidden />
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="relative flex min-w-0 flex-1 flex-col">
            <FlowHeading title={title} />
            <Todo at={at} />
            <StepWords steps={steps} at={at} className="mt-[4cqh] max-w-[38rem]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The same to-do through all the steps: written, timed, ringing, done. */
function Todo({ at }: { at: number }) {
  const done = at >= DONE;
  return (
    <motion.div
      aria-hidden
      className="mt-[5cqh] flex flex-wrap max-w-[34rem] items-center gap-4 rounded-3xl bg-[#fff] px-5 py-4 shadow-[0_24px_44px_-26px_rgba(10,60,80,0.8)] [@media(max-height:760px)]:py-3"
      animate={at === RING ? { x: [0, -5, 5, -4, 4, 0] } : { x: 0 }}
      transition={at === RING ? { duration: 0.45, repeat: Infinity, repeatDelay: 0.9 } : { duration: 0.2 }}
    >
      <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full border-[3px] border-[#17607f] text-[#fff] transition-colors duration-300", done && "bg-[#17607f]")}>
        <Check className={cn("h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.34,1.6,0.5,1)]", done ? "scale-100" : "scale-0")} strokeWidth={3.5} />
      </span>
      <span className="relative text-lg font-semibold whitespace-nowrap text-navy">
        Send the quote
        <span className={cn("absolute top-1/2 left-0 h-0.5 w-full origin-left bg-navy transition-transform duration-500", done ? "scale-x-100" : "scale-x-0")} />
      </span>
      <span className={cn("ml-auto flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-[opacity,scale,background-color,color] duration-500", at >= CHOOSE ? "scale-100 opacity-100" : "scale-50 opacity-0", at === RING ? "bg-[#17607f] text-[#fff]" : "bg-[#17607f]/12 text-[#17607f]")}>
        {done ? <Check className="h-4 w-4" /> : at === RING ? <BellRing className="h-4 w-4" /> : <CalendarClock className="h-4 w-4" />}
        {done ? "Completed" : at === RING ? "It's time" : "Today, 4:00 PM"}
      </span>
    </motion.div>
  );
}
