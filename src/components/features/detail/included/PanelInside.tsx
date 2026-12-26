"use client";

import { createElement, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import { cn } from "@/lib/utils";
import { BOUNCE, type InsideModule, type InsideProps } from "./insideKit";

/** Settings: a control panel. All its switches go on one after another, and you can flip them. */
export function PanelInside({ modules }: InsideProps) {
  const most = Math.max(...modules.map((module) => module.points.length));
  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.7fr]">
      {modules.map((module, i) => (
        <Panel key={module.id} module={module} index={i} wide={module.points.length === most} />
      ))}
    </div>
  );
}

function Panel({ module, index, wide }: { module: InsideModule; index: number; wide: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });
  const dark = wide;
  const columns = wide ? "sm:grid-cols-2 lg:grid-cols-3" : index ? "sm:grid-cols-2" : "";
  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 80, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ ...BOUNCE, stiffness: 130, delay: index * 0.08 }}
      className={cn("rounded-[2.25rem] p-5 sm:p-8", wide && "lg:col-span-2", dark ? "bg-[linear-gradient(120deg,#0f445a,#17607f_60%,#2b86aa)] text-[#fff] shadow-[0_50px_80px_-50px_rgba(5,40,55,0.95)]" : "bg-[#fff] text-navy shadow-[0_40px_70px_-55px_rgba(5,40,55,0.9)]")}
    >
      <div className="flex items-center gap-4">
        <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-2xl", dark ? "bg-[#fff] text-[#17607f]" : "bg-[#17607f] text-[#fff]")}>{createElement(MODULE_ICONS[module.id], { className: "h-7 w-7", "aria-hidden": true })}</span>
        <span>
          <h3 className="heading-display text-2xl leading-tight font-bold">{module.title}</h3>
          <p className={cn("mt-1 leading-snug", dark ? "text-[#fff]/80" : "text-muted")}>{module.summary}</p>
        </span>
      </div>
      <ul className={cn("mt-6 grid gap-2.5", columns, !wide && index > 0 && "sm:[&>li:last-child:nth-child(odd)]:col-span-2")}>
        {module.points.map((point, i) => (
          <Row key={point} point={point} on={seen} delay={0.35 + i * 0.13} dark={dark} />
        ))}
      </ul>
    </motion.section>
  );
}

function Row({ point, on, delay, dark }: { point: string; on: boolean; delay: number; dark: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const [touched, setTouched] = useState(false);
  const lit = on && !flipped;
  // Only the first time they wait for each other.
  const wait = touched ? 0 : delay;
  return (
    <li>
      <button
        type="button"
        role="switch"
        aria-checked={!flipped}
        onClick={() => {
          setTouched(true);
          setFlipped((off) => !off);
        }}
        className={cn("focus-ring flex min-h-16 w-full cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-3 text-left text-base leading-tight font-semibold transition-colors duration-300 sm:text-[17px]", dark ? "bg-[#fff]/10 hover:bg-[#fff]/18" : "bg-[#eaf3f6] hover:bg-[#dcebf0]")}
      >
        {createElement(iconFor(point), { className: cn("h-[1.35rem] w-[1.35rem] shrink-0", dark ? "text-[#a9dbf0]" : "text-[#17607f]"), "aria-hidden": true })}
        <span className="flex-1">{point}</span>
        <motion.span aria-hidden className="flex h-8 w-14 shrink-0 rounded-full p-1" initial={false} animate={{ backgroundColor: lit ? (dark ? "#8fcbe8" : "#17607f") : dark ? "rgba(255,255,255,0.22)" : "#c3d3d9" }} transition={{ duration: 0.25, delay: wait }}>
          <motion.span className="h-6 w-6 rounded-full bg-[#fff] shadow-[0_3px_6px_rgba(3,25,35,0.35)]" initial={false} animate={{ x: lit ? 24 : 0 }} transition={{ type: "spring", stiffness: 480, damping: 24, delay: wait }} />
        </motion.span>
      </button>
    </li>
  );
}
