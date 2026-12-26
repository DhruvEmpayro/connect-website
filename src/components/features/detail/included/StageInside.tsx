"use client";

import { createElement, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Hand, MessageSquareText, Mic, MonitorUp, PhoneOff, Video } from "lucide-react";
import { iconFor } from "@/components/features/capabilityIcons";
import { cn } from "@/lib/utils";
import { BOUNCE, ONCE, useTurns, type InsideProps } from "./insideKit";

const BAR = [Mic, Video, MonitorUp, Hand, MessageSquareText];

/** Group calls: the call itself. Every capability has its own tile, and they take turns speaking. */
export function StageInside({ modules }: InsideProps) {
  const ref = useRef<HTMLDivElement>(null);
  const points = modules.flatMap((module) => module.points);
  const seen = useInView(ref);
  const [speaking, speak] = useTurns(ref, points.length, 1500);
  return (
    <motion.div ref={ref} initial={{ opacity: 0, scale: 0.86 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="mt-10 rounded-[2.25rem] bg-[#0a2f3e] p-3 text-[#fff] shadow-[0_60px_90px_-50px_rgba(5,40,55,0.95)] sm:p-5">
      <p className="flex flex-wrap items-center justify-between gap-2 px-3 pt-1 pb-4 text-base sm:pb-5">
        <b className="text-lg">{modules[0].title}</b>
        <span className="text-[#fff]/70">{points.length} in this call</span>
      </p>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4">
        {points.map((point, i) => {
          const live = i === speaking;
          return (
            <motion.li
              key={point}
              onMouseEnter={() => speak(i)}
              initial={{ opacity: 0, scale: 0.3, rotate: i % 2 ? 8 : -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={ONCE}
              transition={{ ...BOUNCE, delay: 0.1 + (i % 4) * 0.08 }}
              className={cn("relative flex min-h-40 flex-col items-center justify-between gap-3 rounded-3xl p-2.5 pt-6 transition-[background-color,box-shadow] duration-500 sm:min-h-48", live ? "bg-[#2b86aa] shadow-[0_0_0_4px_#fff]" : "bg-[#17607f]")}
            >
              <span className="relative grid h-16 w-16 place-items-center sm:h-20 sm:w-20">
                {live && seen ? [0, 0.5].map((delay) => <motion.span key={delay} aria-hidden className="absolute inset-0 rounded-full bg-[#fff]/35" initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 1.7, opacity: 0 }} transition={{ duration: 1.2, delay, repeat: Infinity, ease: "easeOut" }} />) : null}
                <span className="relative grid h-full w-full place-items-center rounded-full bg-[#fff] text-[#17607f]">{createElement(iconFor(point), { className: "h-2/5 w-2/5", "aria-hidden": true })}</span>
              </span>
              <span className="relative flex w-full items-center justify-between gap-2 rounded-2xl bg-[#062430]/60 px-3 py-2 text-left text-sm leading-tight font-semibold sm:text-base">
                {point}
                <Voice on={live && seen} />
              </span>
            </motion.li>
          );
        })}
      </ul>
      <div aria-hidden className="flex items-center justify-center gap-2.5 pt-4 pb-1 sm:gap-3 sm:pt-5">
        {BAR.map((Icon, i) => (
          <span key={i} className="grid h-11 w-11 place-items-center rounded-full bg-[#fff]/14 sm:h-12 sm:w-12">
            <Icon className="h-5 w-5" />
          </span>
        ))}
        <span className="grid h-11 w-16 place-items-center rounded-full bg-[#d93a3a] sm:h-12">
          <PhoneOff className="h-5 w-5" />
        </span>
      </div>
    </motion.div>
  );
}

const Voice = ({ on }: { on: boolean }) => (
  <span aria-hidden className={cn("flex h-4 shrink-0 items-center gap-0.5 transition-opacity", on ? "opacity-100" : "opacity-0")}>
    {[0, 0.15, 0.3].map((delay) => (
      <motion.span key={delay} className="h-full w-1 rounded-full bg-[#fff]" animate={on ? { scaleY: [0.3, 1, 0.45, 0.85, 0.3] } : { scaleY: 0.3 }} transition={on ? { duration: 0.9, delay, repeat: Infinity } : undefined} />
    ))}
  </span>
);
