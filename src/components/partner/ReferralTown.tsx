"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { BadgeIndianRupee, UserRound } from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";
import { PaperPlane } from "./PaperPlane";
import { ProductTile } from "./ProductTile";
import { heightOf, TownBuilding } from "./TownBuilding";
import { BUSINESSES, NARROW, WIDE } from "./townMap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** One referral: you ask, the plane flies, the business wakes up, the coin flies back, it lands. */
const STAY = [1500, 1000, 2000, 900, 1100];
const [FLY, AWAKE, COIN, PAID] = [1, 2, 3, 4];
const STAGES = [
  { label: "You refer", from: 0 },
  { label: "We set it up", from: AWAKE },
  { label: "You earn", from: COIN },
];

/** A sleeping town. Every business you refer wakes up with an EMPAYRO product, and a commission comes back to you. */
export function ReferralTown() {
  const reduce = !!useReducedMotion();
  const wide = useIsDesktop(768);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.3 });
  const map = wide ? WIDE : NARROW;
  const town = BUSINESSES.flatMap((business) => {
    const spot = wide ? business.wide : business.narrow;
    return spot ? [{ ...business, ...spot }] : [];
  });
  const count = town.length;
  const [{ active, stage, done }, setAt] = useState<{ active: number; stage: number; done: number[] }>({ active: 0, stage: 0, done: [] });
  const now = active % count;
  const target = town[now];

  useEffect(() => {
    if (reduce || !seen) return;
    const timer = window.setTimeout(() => {
      if (stage < PAID) return setAt({ active: now, stage: stage + 1, done });
      const all = [...done, now];
      const next = Array.from({ length: count }, (_, k) => (now + 1 + k) % count).find((i) => !all.includes(i));
      // The whole town is awake: it goes back to sleep, and the round starts again.
      setAt(next === undefined ? { active: 0, stage: 0, done: [] } : { active: next, stage: 0, done: all });
    }, STAY[stage]);
    return () => window.clearTimeout(timer);
  }, [now, stage, done, count, seen, reduce]);

  const isLit = (i: number) => reduce || done.includes(i) || (i === now && stage >= AWAKE);
  const coins = reduce ? count : done.filter((i) => i < count).length + (stage === PAID ? 1 : 0);
  const at = (x: number, y: number) => ({ left: `${(x / map.width) * 100}%`, top: `${(y / map.height) * 100}%` });
  const { you } = map;
  const message = stage < AWAKE ? target.ask : stage === AWAKE ? `We run the demo and set up ${target.product.name}.` : "Your commission is on its way.";

  return (
    <div ref={ref}>
      <div className="relative w-full" style={{ aspectRatio: `${map.width} / ${map.height}` }}>
        <svg aria-hidden viewBox={`0 0 ${map.width} ${map.height}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none">
          {town.map(({ name, x, y, colour }, i) => {
            const road = `M${you.x} ${you.y}Q${(you.x + x) / 2} ${Math.max(you.y, y) + 12} ${x} ${y + 20}`;
            return (
              <g key={name} strokeLinecap="round">
                <path d={road} stroke="#12222c" strokeOpacity="0.09" strokeWidth="16" />
                <motion.path d={road} stroke={colour} strokeWidth="5" initial={false} animate={{ pathLength: isLit(i) || (i === now && stage === FLY) ? 1 : 0, opacity: isLit(i) || (i === now && stage === FLY) ? 0.75 : 0 }} transition={{ duration: 0.9 }} />
              </g>
            );
          })}
          <ellipse cx={you.x} cy={you.y + 14} rx="92" ry="42" fill="#fff" stroke="#17607f" strokeOpacity="0.25" strokeWidth="2" />
          {[...town.keys()]
            .sort((a, b) => town[a].y - town[b].y)
            .map((i) => (
              <TownBuilding key={town[i].name} business={town[i]} x={town[i].x} y={town[i].y} lit={isLit(i)} order={i} />
            ))}
          {!reduce && stage === FLY ? (
            <Flight key={`plane-${now}`} from={{ x: you.x, y: you.y - 30 }} to={{ x: target.x, y: target.y - heightOf(target.floors) }}>
              <g transform={`scale(1.5) ${target.x < you.x ? "scale(-1 1)" : ""} rotate(-14)`}>
                <PaperPlane />
              </g>
            </Flight>
          ) : null}
          {!reduce && stage === COIN ? (
            <Flight key={`coin-${now}`} from={{ x: target.x, y: target.y - heightOf(target.floors) }} to={{ x: you.x, y: you.y - 20 }}>
              <motion.g animate={{ scaleX: [1, 0.1, 1, 0.1, 1, 0.1, 1] }} transition={{ duration: 0.9, ease: "linear" }}>
                <circle r="25" fill="#f2c81f" stroke="#b98d00" strokeWidth="4" />
                <path d="M-9-11H9M-9-4H9M-9-11C8-13 8 4-9 3L5 14" stroke="#171512" strokeWidth="3.5" strokeLinecap="round" />
              </motion.g>
            </Flight>
          ) : null}
        </svg>

        {town.map((business, i) => (
          <div key={business.name}>
            <motion.span
              aria-hidden
              className="pointer-events-none absolute -mt-9 -ml-5 sm:-mt-12 sm:-ml-6"
              style={at(business.x, business.y - heightOf(business.floors))}
              initial={false}
              animate={isLit(i) ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : { opacity: 0, y: -70, scale: 0.4, rotate: -40 }}
              transition={isLit(i) ? { type: "spring", stiffness: 240, damping: 13, delay: 0.25 } : { duration: 0.3 }}
            >
              <ProductTile product={business.product} className="h-10 w-10 ring-3 ring-[#fff] sm:h-12 sm:w-12" />
            </motion.span>
            <button
              type="button"
              onClick={() => setAt({ active: i, stage: 0, done: done.filter((k) => k !== i) })}
              aria-label={`Refer a business: ${business.name}`}
              className={cn(
                "focus-ring absolute -translate-x-1/2 cursor-pointer rounded-full border px-3 py-1 text-xs font-bold whitespace-nowrap shadow-sm transition-colors duration-500 sm:text-sm",
                i === now && !reduce ? "border-transparent bg-navy text-[#fff]" : "border-border bg-[#fff] text-navy hover:border-[#17607f]",
              )}
              style={at(business.x, business.y + 46)}
            >
              {business.name}
            </button>
          </div>
        ))}

        <div className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={at(you.x, you.y)}>
          <div aria-hidden className="absolute flex w-76 justify-center max-md:top-full max-md:mt-2 md:bottom-full md:mb-3">
            <AnimatePresence mode="wait" initial={false}>
              {reduce ? null : (
                <motion.p
                  key={message}
                  className={cn("rounded-2xl px-4 py-2 text-center text-sm font-semibold text-balance shadow-[0_16px_30px_-16px_rgba(18,34,44,0.7)] sm:text-base", stage < AWAKE ? "bg-[#17607f] text-[#fff]" : stage === AWAKE ? "bg-[#fff] text-navy" : "bg-[#f2c81f] text-[#171512]")}
                  initial={{ opacity: 0, y: 16, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.12 } }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                >
                  {message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <motion.span key={coins} className="grid h-14 w-14 place-items-center rounded-full border-4 border-[#fff] bg-[#17607f] text-[#fff] shadow-lg sm:h-16 sm:w-16" initial={reduce || !coins ? false : { scale: 1.3 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 10 }}>
            <UserRound className="h-7 w-7" aria-hidden />
          </motion.span>
          <span className="mt-1 flex h-7 items-center gap-1.5 text-sm font-bold text-navy">
            You
            <span aria-hidden className="flex">
              {Array.from({ length: coins }, (_, i) => (
                <motion.span key={i} className="-ml-2 grid h-6 w-6 place-items-center rounded-full bg-[#f2c81f] text-[#171512] ring-2 ring-[#fff] first:ml-0" initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }}>
                  <BadgeIndianRupee className="h-4 w-4" />
                </motion.span>
              ))}
            </span>
          </span>
        </div>
      </div>

      <ol className="mx-auto mt-5 grid max-w-xl grid-cols-3 gap-3 text-center">
        {STAGES.map(({ label, from }) => {
          const on = reduce || stage >= from;
          return (
            <li key={label} className={cn("text-sm font-bold transition-colors duration-500", on ? "text-navy" : "text-muted")}>
              <span aria-hidden className="mb-2 block h-1.5 overflow-hidden rounded-full bg-ink/10">
                <span className={cn("block h-full origin-left rounded-full bg-[#17607f] transition-[scale] duration-700", on ? "scale-x-100" : "scale-x-0")} />
              </span>
              {label}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Thrown from one point to the other: even speed sideways, up and down like a ball. */
function Flight({ from, to, children }: { from: { x: number; y: number }; to: { x: number; y: number }; children: React.ReactNode }) {
  const duration = 0.9;
  return (
    <motion.g initial={{ x: from.x, y: from.y }} animate={{ x: to.x, y: [from.y, Math.min(from.y, to.y) - 70, to.y] }} transition={{ x: { duration, ease: "linear" }, y: { duration, ease: ["easeOut", "easeIn"] } }}>
      {children}
    </motion.g>
  );
}
