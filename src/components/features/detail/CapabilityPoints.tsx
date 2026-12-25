"use client";

import { createElement, useEffect, useState } from "react";
import { motion, type TargetAndTransition, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { clamp } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { type Move, pointIcon } from "./storyPointIcons";

/** How long each point is in the light, in ms. */
const TURN_MS = 2400;

/** Beside the app on wide screens, in turns on the left and on the right. On its lower edge otherwise. */
const SPOTS = [
  { side: -1, place: "xl:right-[calc(100%+3.5rem)] xl:top-[13%]" },
  { side: 1, place: "xl:left-[calc(100%+3.5rem)] xl:top-[24%]" },
  { side: -1, place: "xl:right-[calc(100%+3.5rem)] xl:top-[57%]" },
];

export const MOVES: Record<Move, TargetAndTransition> = {
  ring: { rotate: [0, -22, 20, -15, 10, 0] },
  fly: { x: [0, 34, -34, 0], y: [0, -34, 34, 0], opacity: [1, 0, 0, 1] },
  turn: { rotate: [0, 360] },
  press: { scale: [1, 0.68, 1.22, 1] },
  wave: { rotate: [0, 24, -14, 24, 0] },
  draw: { x: [0, 6, -5, 6, 0], y: [0, -5, 1, 5, 0] },
  hop: { y: [0, -9, 0, -4, 0] },
};

type Shown = (u: number, delay?: number) => number;
type Props = { bullets: string[]; accent: string; live: boolean; u: MotionValue<number>; shownAt: Shown; next?: { title: string; go: () => void } };

/** What a capability gives you. The points swing out of the app like doors, then take turns in the light, each wired to the app. */
export function CapabilityPoints({ bullets, accent, live, u, shownAt, next }: Props) {
  const visibility = useTransform(u, (v) => (shownAt(v) > 0 ? "visible" : "hidden"));
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (!live) return;
    const timer = setInterval(() => setLit((i) => (i + 1) % bullets.length), TURN_MS);
    return () => clearInterval(timer);
  }, [live, bullets.length]);

  return (
    <motion.ul className="absolute inset-x-0 -bottom-4 z-30 flex justify-center gap-2 xl:inset-0 xl:z-0 xl:block" style={{ visibility }}>
      {bullets.map((bullet, i) => (
        <Door key={bullet} order={i} place={SPOTS[i].place} side={SPOTS[i].side} u={u} shownAt={shownAt}>
          <Point bullet={bullet} side={SPOTS[i].side} accent={accent} on={live && i === lit} />
        </Door>
      ))}
      {next ? (
        <Door order={3} place="max-xl:hidden xl:left-[calc(100%+3.5rem)] xl:top-[68%]" side={1} u={u} shownAt={shownAt}>
          <button type="button" onClick={next.go} className="focus-ring group w-full cursor-pointer rounded-3xl border-2 border-dashed p-5 text-left transition-colors hover:bg-[#fff]" style={{ borderColor: `${accent}66` }}>
            <span className="flex items-center gap-1.5 text-sm font-bold" style={{ color: accent }}>
              Next <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" aria-hidden />
            </span>
            <span className="mt-1 block text-lg leading-snug font-semibold text-navy">{next.title}</span>
          </button>
        </Door>
      ) : null}
    </motion.ul>
  );
}

/** Hinged on the side of the app: closed it stands on edge, then it swings open a little too far and settles. */
function Door({ order, place, side, u, shownAt, children }: { order: number; place: string; side: number; u: MotionValue<number>; shownAt: Shown; children: React.ReactNode }) {
  const shown = useTransform(u, (v) => shownAt(v, order * 0.06));
  const opacity = useTransform(shown, (v) => clamp(v * 3));
  const transform = useTransform(shown, (v) => {
    if (v === 1) return "none";
    const open = 1 + 2.7 * (v - 1) ** 3 + 1.7 * (v - 1) ** 2;
    return `perspective(900px) translateX(${(-side * (1 - v) * 5).toFixed(2)}rem) rotateY(${(side * (1 - open) * 100).toFixed(2)}deg)`;
  });
  return (
    <motion.li className={cn("xl:absolute xl:w-56", side < 0 ? "origin-right" : "origin-left", place)} style={{ opacity, transform }}>
      {children}
    </motion.li>
  );
}

function Point({ bullet, side, accent, on }: { bullet: string; side: number; accent: string; on: boolean }) {
  const [icon, move] = pointIcon(bullet);
  return (
    <div className="relative">
      <Wire side={side} accent={accent} on={on} />
      <div
        className={cn(
          "relative flex items-center gap-2 overflow-hidden rounded-full border py-1.5 pr-4 pl-2 text-sm font-semibold transition-[scale,background-color,color,border-color,box-shadow] duration-500 xl:flex-col xl:items-start xl:gap-3 xl:rounded-3xl xl:p-5 xl:text-lg xl:leading-snug",
          on ? "border-transparent text-[#fff] xl:scale-107" : "border-border bg-[#fff] text-navy shadow-[0_24px_50px_-26px_rgba(31,29,26,0.6)]",
        )}
        style={on ? { background: accent, boxShadow: `0 30px 60px -24px ${accent}` } : undefined}
      >
        <span className="grid h-6 w-6 shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-500 xl:h-12 xl:w-12 xl:rounded-2xl" style={on ? { background: "#fff", color: accent } : { background: `${accent}1f`, color: accent }}>
          <motion.span key={on ? "on" : "off"} animate={on ? MOVES[move] : undefined} transition={{ duration: 0.9, delay: 0.25, repeat: 1, repeatDelay: 0.25, ease: "easeInOut" }}>
            {createElement(icon, { className: "h-3.5 w-3.5 xl:h-6 xl:w-6", "aria-hidden": true })}
          </motion.span>
        </span>
        {bullet}
        {on ? <motion.span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left bg-[#fff]/60 max-xl:hidden" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: TURN_MS / 1000, ease: "linear" }} /> : null}
      </div>
    </div>
  );
}

/** From the point to the edge of the app. While the point is lit, light runs along it and lands on the app. */
function Wire({ side, accent, on }: { side: number; accent: string; on: boolean }) {
  return (
    <span aria-hidden className={cn("absolute top-1/2 h-0.5 w-14 max-xl:hidden", side < 0 ? "left-full" : "right-full -scale-x-100")} style={{ background: `${accent}33` }}>
      <span className={cn("absolute inset-0 -top-px h-1 origin-left rounded-full transition-[scale] duration-500", on ? "scale-x-100" : "scale-x-0")} style={{ background: accent }} />
      <span className="absolute -right-1.5 -top-[5px] h-3 w-3 rounded-full border-2 bg-[#fff]" style={{ borderColor: accent }} />
      {on ? (
        <>
          <motion.span className="absolute -top-[5px] left-0 h-3 w-3 rounded-full bg-[#fff] ring-3" style={{ "--tw-ring-color": accent } as React.CSSProperties} initial={{ x: 0, opacity: 0 }} animate={{ x: [0, 50], opacity: [0, 1, 1, 0] }} transition={{ duration: 0.8, delay: 0.3, repeat: 1, repeatDelay: 0.35, ease: "easeIn" }} />
          <motion.span className="absolute -right-5 -top-[19px] h-10 w-10 rounded-full border-2" style={{ borderColor: accent }} initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0.2, 1.5], opacity: [0.9, 0] }} transition={{ duration: 0.7, delay: 1.05, repeat: 1, repeatDelay: 0.45 }} />
        </>
      ) : null}
    </span>
  );
}
