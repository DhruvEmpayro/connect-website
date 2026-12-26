"use client";

import { createElement, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import { cn } from "@/lib/utils";
import { BOUNCE, ONCE, useTurns, type InsideProps } from "./insideKit";

/** Messaging: an inbox. Every part of messaging is a chat, and what it can do comes in as messages. On phones the chats stand one below another. */
export function InboxInside({ modules }: InsideProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const [open, setOpen] = useTurns(ref, modules.length, 5200, held);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 8, transformPerspective: 1400, originY: 0 }} // Tilts from its top edge: from the middle, a tall one on a phone would start far below the screen.
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }} // On phones this is much taller than the screen, so a share of it would never be seen at once.
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="mt-10 lg:grid lg:h-[41rem] lg:grid-cols-[22rem_1fr] lg:overflow-hidden lg:rounded-[2.25rem] lg:border-[6px] lg:border-[#fff] lg:bg-[#fff] lg:shadow-[0_50px_90px_-50px_rgba(10,60,80,0.8)] xl:grid-cols-[25rem_1fr]"
    >
      <div className="hidden flex-col bg-[#0f445a] p-3 text-[#fff] lg:flex">
        <p aria-hidden className="mb-3 flex items-center gap-2.5 rounded-2xl bg-[#fff]/12 px-4 py-3 text-sm text-[#fff]/70">
          <Search className="h-4 w-4" /> Search
        </p>
        <div role="tablist" aria-label="Parts of messaging" aria-orientation="vertical" className="flex flex-1 flex-col justify-between">
          {modules.map((module, i) => {
            const live = i === open;
            return (
              <button
                key={module.id}
                type="button"
                role="tab"
                id={`inside-tab-${module.id}`}
                aria-controls={`inside-${module.id}`}
                aria-selected={live}
                onClick={() => {
                  setOpen(i);
                  setHeld(true);
                }}
                className={cn("focus-ring relative flex w-full cursor-pointer items-center gap-3.5 rounded-2xl px-3.5 py-4 text-left transition-colors duration-300", live ? "text-navy" : "hover:bg-[#fff]/8")}
              >
                {live ? <motion.span layoutId="inside-chat" className="absolute inset-0 rounded-2xl bg-[#fff]" transition={{ type: "spring", stiffness: 380, damping: 34 }} /> : null}
                <span className={cn("relative grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors duration-300", live ? "bg-[#17607f] text-[#fff]" : "bg-[#fff]/15")}>{createElement(MODULE_ICONS[module.id], { className: "h-5 w-5", "aria-hidden": true })}</span>
                <span className="relative min-w-0 flex-1">
                  <span className="block truncate text-[17px] font-bold">{module.shortTitle}</span>
                  <span className={cn("block truncate text-sm", live ? "text-muted" : "text-[#fff]/65")}>{module.points[0]}</span>
                </span>
                <span className={cn("relative grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs font-bold transition-colors duration-300", live ? "bg-[#17607f] text-[#fff]" : "bg-[#a9dbf0] text-[#0f445a]")}>{module.points.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 lg:bg-[#e4f0f4]">
        {modules.map((module, i) => {
          const live = i === open;
          return (
            <section
              key={module.id}
              id={`inside-${module.id}`}
              aria-label={module.title}
              className={cn("flex flex-col overflow-hidden rounded-3xl bg-[#e4f0f4] lg:rounded-none lg:[grid-area:1/1]", live ? "" : "lg:invisible")}
            >
              <header className="flex items-center gap-3.5 bg-[#fff] px-5 py-4 lg:px-8 lg:py-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#17607f] text-[#fff] lg:h-12 lg:w-12">{createElement(MODULE_ICONS[module.id], { className: "h-5 w-5", "aria-hidden": true })}</span>
                <span>
                  <h3 className="heading-display text-xl leading-tight font-bold text-navy lg:text-2xl">{module.title}</h3>
                  <p className="mt-0.5 text-sm text-muted lg:text-[15px]">{module.summary}</p>
                </span>
              </header>
              <Bubbles key={live ? "live" : "rest"} points={module.points} play={live} />
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}

/** Messages that pop up one after the other, from the left and from the right. */
function Bubbles({ points, play }: { points: string[]; play: boolean }) {
  return (
    <ul className="flex flex-1 flex-wrap gap-2.5 p-5 lg:gap-4 lg:p-7">
      {points.map((point, i) => {
        const mine = i % 3 === 1;
        return (
          <motion.li
            key={point}
            initial={{ opacity: 0, scale: 0.4, x: mine ? 60 : -60 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={ONCE}
            transition={{ ...BOUNCE, delay: play ? 0.1 + i * 0.09 : 0 }}
            className={cn("flex items-center gap-2.5 rounded-[1.35rem] px-4 py-3 text-[15px] leading-tight font-semibold shadow-[0_12px_24px_-18px_rgba(10,60,80,0.9)] lg:flex-[1_1_30%] lg:gap-4 lg:rounded-[1.75rem] lg:px-5 lg:text-lg", mine ? "origin-bottom-right rounded-br-md bg-[#17607f] text-[#fff]" : "origin-bottom-left rounded-bl-md bg-[#fff] text-navy")}
          >
            <span className={cn("grid shrink-0 place-items-center lg:h-12 lg:w-12 lg:rounded-full", mine ? "text-[#a9dbf0] lg:bg-[#fff]/15 lg:text-[#fff]" : "text-[#17607f] lg:bg-[#17607f]/12")}>{createElement(iconFor(point), { className: "h-5 w-5", "aria-hidden": true })}</span>
            {point}
          </motion.li>
        );
      })}
    </ul>
  );
}
