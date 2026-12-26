"use client";

import { createElement, useRef } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import { cn } from "@/lib/utils";
import { BOUNCE, ONCE, useTurns, type InsideModule, type InsideProps } from "./insideKit";

/** Voice and video: a phone. What a call can do are its keys, and the call history is the list next to them. */
export function KeypadInside({ modules }: InsideProps) {
  const [calls, ...lists] = modules;
  return (
    <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.75fr_1fr]">
      <Keypad module={calls} />
      {lists.map((module) => (
        <Recents key={module.id} module={module} />
      ))}
    </div>
  );
}

const SPAN_SM = ["sm:col-span-3", "sm:col-span-2", ""];
const SPAN_XL = ["xl:col-span-4", "xl:col-span-3", "xl:col-span-2", "xl:col-span-1"];

function Keypad({ module }: { module: InsideModule }) {
  const ref = useRef<HTMLDivElement>(null);
  // One key after another is pressed.
  const [pressed] = useTurns(ref, module.points.length, 1100);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 70, rotate: -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={ONCE}
      transition={{ ...BOUNCE, stiffness: 120 }}
      className="flex flex-col rounded-[2.5rem] bg-[radial-gradient(90%_70%_at_50%_0%,#2b86aa,#17607f_60%,#0f445a)] p-5 text-[#fff] shadow-[0_50px_80px_-45px_rgba(5,40,55,0.95)] sm:p-9"
    >
      <Title module={module} dark />
      <ul className="mt-7 grid flex-1 auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
        {module.points.map((point, i) => {
          const down = i === pressed;
          return (
            <motion.li key={point} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={ONCE} transition={{ ...BOUNCE, delay: 0.25 + i * 0.05 }} className="relative">
              {down ? <motion.span key={pressed} aria-hidden className="absolute inset-0 rounded-[1.75rem] border-2 border-[#fff]" initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 1.18, opacity: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} /> : null}
              <span className={cn("flex h-full min-h-36 flex-col items-center justify-center gap-3 rounded-[1.75rem] px-3 py-4 text-center transition-[background-color,color,transform] duration-300", down ? "scale-95 bg-[#fff] text-navy" : "bg-[#fff]/14 hover:bg-[#fff]/24")}>
                <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-full transition-colors duration-300", down ? "bg-[#17607f] text-[#fff]" : "bg-[#fff] text-[#17607f]")}>{createElement(iconFor(point), { className: "h-6 w-6", "aria-hidden": true })}</span>
                <span className="text-[15px] leading-tight font-semibold text-balance sm:text-base">{point}</span>
              </span>
            </motion.li>
          );
        })}
        {/* The call button takes what is left of the last row. */}
        <li aria-hidden className={cn("hidden min-h-36 place-items-center rounded-[1.75rem] bg-[#fff] text-[#17607f] sm:grid", SPAN_SM[module.points.length % 3], SPAN_XL[module.points.length % 4])}>
          <motion.span animate={{ rotate: [0, -14, 14, -10, 10, 0] }} transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 1.8 }}>
            <Phone className="h-12 w-12 fill-current" strokeWidth={1.5} />
          </motion.span>
        </li>
      </ul>
    </motion.div>
  );
}

function Recents({ module }: { module: InsideModule }) {
  return (
    <motion.div initial={{ opacity: 0, y: 70, rotate: 3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={ONCE} transition={{ ...BOUNCE, stiffness: 120, delay: 0.15 }} className="flex flex-col rounded-[2.5rem] bg-[#fff] p-5 shadow-[0_50px_80px_-50px_rgba(5,40,55,0.8)] sm:p-9">
      <Title module={module} />
      <ul className="mt-5 flex flex-1 flex-col justify-around divide-y divide-line">
        {module.points.map((point, i) => (
          <motion.li key={point} initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ ...BOUNCE, delay: 0.1 + i * 0.06 }} className="group flex items-center gap-4 py-3.5 text-[17px] font-semibold text-navy">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#17607f]/12 text-[#17607f] transition-colors duration-300 group-hover:bg-[#17607f] group-hover:text-[#fff]">{createElement(iconFor(point), { className: "h-5 w-5", "aria-hidden": true })}</span>
            {point}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

function Title({ module, dark = false }: { module: InsideModule; dark?: boolean }) {
  return (
    <>
      <h3 className={cn("heading-display flex items-center gap-3 text-2xl leading-tight font-bold sm:text-3xl", !dark && "text-navy")}>
        {createElement(MODULE_ICONS[module.id], { className: cn("h-7 w-7 shrink-0", dark ? "text-[#a9dbf0]" : "text-[#17607f]"), "aria-hidden": true })}
        {module.title}
      </h3>
      <p className={cn("mt-2 max-w-2xl leading-snug", dark ? "text-[#fff]/80" : "text-muted")}>{module.summary}</p>
    </>
  );
}
