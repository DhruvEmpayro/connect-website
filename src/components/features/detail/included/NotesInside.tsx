"use client";

import { createElement } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import { cn } from "@/lib/utils";
import { BOUNCE, type InsideModule, type InsideProps } from "./insideKit";

const TILT = [-3, 2, -1.5, 3, -2.5, 1.5];
const PAPER = ["#ffffff", "#cfe6ef", "#e9f4f8", "#b9dbe8"];

/** Productivity: a board with notes on it. They swing on their pins as they come, and each one gets its tick. */
export function NotesInside({ modules }: InsideProps) {
  return (
    <div className="mt-10 grid gap-6 rounded-[2.5rem] bg-[#17607f] bg-[radial-gradient(rgba(255,255,255,0.13)_1.5px,transparent_1.6px)] bg-[size:22px_22px] p-4 shadow-[inset_0_0_0_10px_#0f445a,0_50px_80px_-50px_rgba(5,40,55,0.95)] sm:p-10">
      {modules.map((module) => (
        <Board key={module.id} module={module} />
      ))}
    </div>
  );
}

function Board({ module }: { module: InsideModule }) {
  return (
    <section className="p-3 sm:p-0">
      <motion.div initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={BOUNCE} className="flex items-center gap-4 pt-3 text-[#fff]">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#fff] text-[#17607f]">{createElement(MODULE_ICONS[module.id], { className: "h-7 w-7", "aria-hidden": true })}</span>
        <span>
          <h3 className="heading-display text-2xl leading-tight font-bold sm:text-3xl">{module.title}</h3>
          <p className="mt-0.5 text-[#fff]/80">{module.summary}</p>
        </span>
      </motion.div>
      <ul className={cn("mt-7 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:gap-x-6", module.points.length % 6 ? "lg:grid-cols-5" : "xl:grid-cols-6")}>
        {module.points.map((point, i) => {
          const tilt = TILT[i % TILT.length];
          return (
            <motion.li key={point} className="group origin-[50%_0]" initial={{ opacity: 0, rotate: tilt * 9, y: -40 }} whileInView={{ opacity: 1, rotate: tilt, y: 0 }} whileHover={{ rotate: 0, scale: 1.05 }} viewport={{ once: true, amount: 0.2 }} transition={{ type: "spring", stiffness: 90, damping: 6, mass: 0.8, delay: (i % 5) * 0.08, opacity: { duration: 0.25, delay: (i % 5) * 0.08 } }}>
              <div className="relative flex h-full min-h-44 flex-col rounded-md rounded-br-[2.25rem] p-4 pt-7 text-navy shadow-[0_22px_26px_-16px_rgba(3,25,35,0.75)] sm:p-5 sm:pt-8" style={{ background: PAPER[i % PAPER.length] }}>
                <span aria-hidden className="absolute -top-2.5 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#8fcbe8,#0f445a_70%)] shadow-[0_7px_6px_-2px_rgba(3,25,35,0.6)]" />
                {createElement(iconFor(point), { className: "h-8 w-8 text-[#17607f]", strokeWidth: 1.8, "aria-hidden": true })}
                <span className="mt-3 flex-1 text-base leading-snug font-bold sm:text-lg">{point}</span>
                <motion.span aria-hidden initial={{ scale: 0, rotate: -60 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true, margin: "0px 0px -22% 0px" }} transition={{ ...BOUNCE, delay: 0.25 + (i % 5) * 0.12 }} className="mt-2 grid h-8 w-8 place-items-center rounded-full bg-[#17607f] text-[#fff]">
                  <Check className="h-4 w-4" strokeWidth={3.5} />
                </motion.span>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
