"use client";

import { createElement, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { iconFor } from "@/components/features/capabilityIcons";
import { cn } from "@/lib/utils";
import { BOUNCE, useTurns, type InsideProps } from "./insideKit";

/** How wide each tile wants to be, in rem. Tiles share what is left of their row, so every row is full. */
const WIDTHS = [22, 15, 18, 14, 17, 20, 15, 16];

/** Files: find it like you would in Connect. The search types by itself until you use it, and the tiles that match light up. */
export function SearchInside({ modules }: InsideProps) {
  const ref = useRef<HTMLDivElement>(null);
  const points = modules.flatMap((module) => module.points);
  const [query, setQuery] = useState("");
  const [used, setUsed] = useState(false);
  const [turn] = useTurns(ref, points.length, 2300, used);
  const wanted = query.trim().toLowerCase();
  const matches = (point: string) => point.toLowerCase().includes(wanted);
  const found = wanted ? points.filter(matches).length : 0;
  return (
    <div ref={ref} className="mt-9">
      <div className="mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 0, scaleX: 0.25 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="relative flex h-16 items-center gap-3.5 rounded-full border-2 border-[#17607f] bg-[#fff] px-6 text-lg shadow-[0_26px_50px_-30px_rgba(10,60,80,0.9)]">
          <Search aria-hidden className="h-6 w-6 shrink-0 text-[#17607f]" strokeWidth={2.4} />
          <span className="relative min-w-0 flex-1">
            {used ? null : (
              <span key={turn} aria-hidden className="pointer-events-none absolute inset-0 flex items-center truncate font-semibold text-navy">
                {points[turn].split("").map((letter, i) => (
                  <motion.span key={i} className="whitespace-pre" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.01, delay: i * 0.03 }}>
                    {letter}
                  </motion.span>
                ))}
              </span>
            )}
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onFocus={() => setUsed(true)}
              aria-label="Search what files can do"
              placeholder={used ? "Try “PDF” or “ZIP”" : ""}
              className="relative w-full bg-transparent font-semibold text-navy outline-none placeholder:font-normal placeholder:text-muted"
            />
          </span>
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear the search" className="focus-ring grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[#17607f]/12 text-[#17607f]">
              <X className="h-4 w-4" strokeWidth={3} />
            </button>
          ) : null}
        </motion.div>
        <p aria-live="polite" className="mt-3 h-6 text-center text-[15px] text-muted">
          {wanted ? (found ? `${found} found` : "Nothing found. Try another word.") : null}
        </p>
      </div>

      <ul className="mt-4 flex flex-wrap gap-3.5 [perspective:1400px]">
        {points.map((point, i) => {
          const lit = used ? Boolean(wanted) && matches(point) : i === turn;
          const dim = Boolean(wanted) && !lit;
          return (
            <motion.li
              key={point}
              initial={{ opacity: 0, rotateX: -95, y: 50 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ ...BOUNCE, stiffness: 150, delay: (i % 4) * 0.08 }}
              className="min-w-full flex-1 origin-top sm:min-w-0"
              style={{ flexBasis: `${WIDTHS[i % WIDTHS.length]}rem` }}
            >
              <div className={cn("flex h-full min-h-24 items-center gap-4 rounded-[1.75rem] px-6 py-5 text-lg leading-tight font-semibold transition-[background-color,color,transform,opacity,box-shadow] duration-500 sm:min-h-32", lit ? "-translate-y-1.5 bg-[#17607f] text-[#fff] shadow-[0_30px_50px_-26px_rgba(10,60,80,0.95)]" : i % 3 === 1 ? "bg-[#d5e6ea] text-navy" : "bg-[#fff] text-navy shadow-[0_18px_40px_-32px_rgba(10,60,80,0.8)]", dim && "opacity-35")}>
                <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-[background-color,color,rotate] duration-500", lit ? "-rotate-8 bg-[#fff] text-[#17607f]" : "bg-[#17607f]/12 text-[#17607f]")}>{createElement(iconFor(point), { className: "h-7 w-7", strokeWidth: 1.8, "aria-hidden": true })}</span>
                {point}
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
