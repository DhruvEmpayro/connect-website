"use client";

import { createElement, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { iconFor } from "@/components/features/capabilityIcons";
import { meetingPhases } from "@/config/features";
import { cn } from "@/lib/utils";
import { BOUNCE } from "./insideKit";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Where the line of the time is on the screen, from the top. What it has passed is done. */
const NOW = 0.62;

/** Meetings: a calendar with one column for before, during, and after the meeting. The red line of the time runs down as you scroll, and ticks things off. */
export function AgendaInside() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${NOW * 100}%`, `end ${NOW * 100}%`] });
  const top = useTransform(scrollYProgress, (v) => `${(v * 100).toFixed(3)}%`);
  return (
    <div className="mt-10 overflow-hidden rounded-[2.25rem] border border-line-2 bg-[#fff] shadow-[0_50px_90px_-55px_rgba(10,60,80,0.8)]">
      <div className="hidden grid-cols-3 lg:grid">
        {meetingPhases.map((phase, i) => (
          <PhaseTitle key={phase.title} phase={phase} index={i} />
        ))}
      </div>
      <div ref={ref} className="relative grid bg-[linear-gradient(#17607f1f_1px,transparent_1px)] bg-[size:100%_4.5rem] lg:grid-cols-3">
        {meetingPhases.map((phase, i) => (
          <div key={phase.title} className={cn(i && "border-line-2 lg:border-l")}>
            <div className="lg:hidden">
              <PhaseTitle phase={phase} index={i} />
            </div>
            <ul className={cn("relative z-10 flex flex-col gap-3.5 p-4 sm:p-6", ["lg:pt-6", "lg:pt-14", "lg:pt-24"][i])}>
              {phase.points.map((point, k) => (
                <Entry key={point} point={point} column={i} order={k} />
              ))}
              {i === meetingPhases.length - 1 ? <PastMeeting /> : null}
            </ul>
          </div>
        ))}
        {still ? null : (
          <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 h-0.5 bg-[#e5484d]" style={{ top }}>
            <span className="absolute -top-[7px] left-0 h-4 w-4 rounded-full bg-[#e5484d]" />
          </motion.div>
        )}
      </div>
    </div>
  );
}

/** A meeting that is over, with its chat still there to read. */
function PastMeeting() {
  return (
    <motion.li aria-hidden initial={{ opacity: 0, y: 60, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={BOUNCE} className="mt-3 overflow-hidden rounded-3xl bg-[#fff] shadow-[0_30px_60px_-34px_rgba(10,60,80,0.9)] ring-1 ring-line-2">
      <div className="flex items-center justify-between gap-3 bg-[#0f445a] px-5 py-4 text-[#fff]">
        <span>
          <b className="block text-lg leading-tight">Project review</b>
          <span className="text-sm text-[#fff]/75">11:00 to 11:42</span>
        </span>
        <span className="rounded-full bg-[#fff]/18 px-3 py-1 text-sm font-semibold">Ended</span>
      </div>
      <div className="flex flex-col gap-3 bg-[#e4f0f4] p-5 text-base font-medium">
        {CHAT.map(([text, mine], i) => (
          <motion.span key={text} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ ...BOUNCE, delay: 0.35 + i * 0.3 }} className={cn("max-w-[85%] rounded-2xl px-4 py-2.5", mine ? "origin-right self-end rounded-br-md bg-[#17607f] text-[#fff]" : "origin-left self-start rounded-bl-md bg-[#fff] text-navy")}>
            {text}
          </motion.span>
        ))}
      </div>
    </motion.li>
  );
}
const CHAT: [string, boolean][] = [
  ["We go with the second design", false],
  ["I will send it to the client", true],
  ["Great, thank you all!", false],
];

function PhaseTitle({ phase, index }: { phase: (typeof meetingPhases)[number]; index: number }) {
  return (
    <div className={cn("bg-[#17607f] px-6 py-5 text-[#fff]", index && "border-[#fff]/25 lg:border-l")}>
      <h3 className="heading-display text-2xl font-bold">{phase.title}</h3>
      <p className="mt-0.5 text-base text-[#fff]/75">{phase.text}</p>
    </div>
  );
}

function Entry({ point, column, order }: { point: string; column: number; order: number }) {
  return (
    <motion.li initial={{ opacity: 0, y: -70, rotate: column === 1 ? 0 : column ? 5 : -5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ ...BOUNCE, delay: column * 0.1 }}>
      <motion.div initial="todo" whileInView="done" viewport={{ margin: `1000000px 0px -${Math.round((1 - NOW) * 100)}% 0px`, amount: 0.5 }} className="relative overflow-hidden rounded-2xl border-l-[6px] border-[#17607f] bg-[#dcebf0]" style={{ minHeight: order % 3 === 1 ? "5.75rem" : "4.5rem" }}>
        <motion.span aria-hidden className="absolute inset-0 origin-left bg-[#17607f]" variants={{ todo: { scaleX: 0 }, done: { scaleX: 1 } }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} />
        <motion.span className="absolute inset-0 flex items-center gap-3.5 px-4 text-lg leading-tight font-semibold" variants={{ todo: { color: "#1f1d1a" }, done: { color: "#ffffff" } }} transition={{ duration: 0.3 }}>
          {createElement(iconFor(point), { className: "h-[1.35rem] w-[1.35rem] shrink-0", "aria-hidden": true })}
          <span className="flex-1">{point}</span>
          <motion.span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#fff] text-[#17607f]" variants={{ todo: { scale: 0 }, done: { scale: 1 } }} transition={{ ...BOUNCE, delay: 0.2 }}>
            <Check className="h-4 w-4" strokeWidth={3.5} />
          </motion.span>
        </motion.span>
      </motion.div>
    </motion.li>
  );
}
