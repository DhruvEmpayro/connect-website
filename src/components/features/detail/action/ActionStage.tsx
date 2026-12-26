"use client";

import { createElement, startTransition, useDeferredValue, useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { motion, useInView, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { MonitorPlay } from "lucide-react";
import { MOVES } from "@/components/features/detail/CapabilityPoints";
import { FittedDemo } from "@/components/features/detail/FittedDemo";
import { pointIcon } from "@/components/features/detail/storyPointIcons";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";

export type Cap = Story["capabilities"][number];

export type SceneProps = {
  caps: Cap[];
  accent: string;
  /** The open capability; between two whole numbers one is changing into the next. Rests on every whole number. */
  pos: MotionValue<number>;
  /** `pos`, rounded. */
  front: number;
  goTo: (i: number) => void;
  /** The capability whose screen may move now; -1 while the section is out of sight. */
  playing: number;
  /** The live screen of capability i. */
  screen: (i: number, aspect: number) => React.ReactNode;
};

/** How far to scroll for each capability, in svh. */
const STEP = 90;
/** With many capabilities each one takes less scrolling, so the section does not become endless. */
const SHORT_STEP = 64;
const MANY = 8;
/** The part of its time a capability rests before the next one starts coming. */
const HOLD = 0.42;
/** The page counts as resting after this long without scrolling. */
const QUIET_MS = 180;

/** Holds a page's own scene on the screen and lets scrolling lead through the capabilities. */
export function ActionStage({ caps, accent, Scene }: { caps: Cap[]; accent: string; Scene: ComponentType<SceneProps> }) {
  const track = useRef<HTMLDivElement>(null);
  const count = caps.length;
  const total = count - 1 + HOLD;
  const progress = usePinnedProgress(track);
  const pos = useTransform(progress, (v) => {
    const u = clamp(v) * total;
    const i = Math.min(count - 1, Math.floor(u));
    return i === count - 1 ? i : i + between(u - i, HOLD, 1);
  });
  const [front, setFront] = useState(0);
  // A demo starts playing only once its screen has fully opened, so nothing heavy runs during a change.
  const [open, setOpen] = useState(0);
  useMotionValueEvent(pos, "change", (v) => {
    const closest = Math.round(v);
    setFront(closest);
    if (Math.abs(v - closest) < 0.02) startTransition(() => setOpen(closest));
  });

  const playing = useDeferredValue(open);
  const near = useDeferredValue(front);
  const seen = useInView(track);
  const coming = useInView(track, { margin: "400% 0px", once: true });
  // Making a screen is slow, so they are made one by one, ahead of time and only while the page is not being scrolled.
  const [made, setMade] = useState(0);
  useEffect(() => {
    if (!coming || made >= count) return;
    let timer = 0;
    const make = () => startTransition(() => setMade(made + 1));
    const wait = () => {
      clearTimeout(timer);
      timer = window.setTimeout(make, QUIET_MS);
    };
    wait();
    window.addEventListener("scroll", wait, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", wait);
    };
  }, [coming, made, count]);

  const goTo = (i: number) => {
    const el = track.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + ((el.offsetHeight - window.innerHeight) * (i + HOLD / 2)) / total);
  };
  const screen = (i: number, aspect: number) =>
    i < made || (coming && Math.abs(i - near) < 2) ? <FittedDemo id={caps[i].demo} still={!seen || i !== playing} aspect={aspect} /> : null;

  return (
    <section className="relative">
      <div className="px-6 pt-16 text-center">
        <Eyebrow icon={MonitorPlay}>See it in action</Eyebrow>
        <h2 className="heading-display mt-3 text-[2.6rem] leading-tight font-bold text-navy">Every capability, live.</h2>
      </div>
      <div ref={track} className="relative" style={{ height: `${100 + total * (count >= MANY ? SHORT_STEP : STEP)}svh` }}>
        <div className={cn("sticky top-0 h-svh overflow-hidden", !seen && "is-away")}>
          <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(60% 55% at 50% 55%, ${accent}1f, transparent 70%)` }} />
          <div className="calm calm-stage">
            <Scene caps={caps} accent={accent} pos={pos} front={front} goTo={goTo} playing={seen ? playing : -1} screen={screen} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** The frame every live screen sits in. */
export const FRAME = "absolute inset-0 overflow-hidden bg-[#fff] will-change-[transform,opacity]";
export const SHADOW = "shadow-[0_40px_80px_-40px_rgba(31,29,26,0.5)]";

/** How far capability i has come: 0 not yet, 1 open, 2 replaced by the next one. */
export const useCome = (pos: MotionValue<number>, i: number) => useTransform(pos, (v) => clamp((v - i + 1) / 2) * 2);
/**
 * When a screen shows. The ones next to the open one are only see-through, not hidden: the browser then
 * has them painted before they are needed, and opening one does not make the scroll stutter.
 */
export function useShow(pos: MotionValue<number>, i: number) {
  const visibility = useTransform(pos, (v) => (Math.abs(v - i) < 1.01 ? "visible" : "hidden"));
  const opacity = useTransform(pos, (v) => (Math.abs(v - i) < 0.999 ? 1 : 0));
  return { visibility, opacity };
}

/** All the texts share one cell, so nothing around them moves when they change places. */
export function Copy({ caps, accent, front, row = false, title = true, className }: { caps: Cap[]; accent: string; front: number; row?: boolean; title?: boolean; className?: string }) {
  return (
    <div className={cn("grid", className)}>
      {caps.map((cap, i) => {
        const live = i === front;
        const step = (n: number): CSSProperties => ({
          opacity: live ? 1 : 0,
          transform: live ? "none" : `translateY(${i < front ? -22 : 22}px)`,
          transition: live ? `opacity 500ms ${160 + n * 70}ms ease-out, transform 700ms ${160 + n * 70}ms cubic-bezier(0.16,1,0.3,1)` : "opacity 180ms, transform 180ms",
        });
        return (
          <div key={cap.title} inert={!live} className={cn("[grid-area:1/1]", row && "text-center")}>
            {title ? (
              <h3 className="heading-display text-3xl leading-tight font-bold text-balance text-navy" style={step(0)}>
                {cap.title}
              </h3>
            ) : null}
            <p className={cn("text-pretty text-muted", title && "mt-2")} style={step(1)}>
              {cap.text}
            </p>
            <div className="mt-3.5" style={step(2)}>
              <Points bullets={cap.bullets} accent={accent} live={live} row={row} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** What the capability gives you. The points take turns in the light, and each icon moves the way the real thing would. */
export function Points({ bullets, accent, live, row = false }: { bullets: string[]; accent: string; live: boolean; row?: boolean }) {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (!live) return;
    const timer = setInterval(() => setLit((i) => (i + 1) % bullets.length), 2000);
    return () => clearInterval(timer);
  }, [live, bullets.length]);
  return (
    <ul className={cn("flex gap-2", row ? "flex-wrap justify-center" : "flex-col items-start")}>
      {bullets.map((bullet, i) => {
        const [icon, move] = pointIcon(bullet);
        const on = live && i === lit;
        return (
          <li key={bullet} className="flex items-center gap-2 rounded-full py-1 pr-3.5 pl-1 text-[13px] font-semibold text-navy transition-colors duration-500" style={{ background: on ? `${accent}30` : `${accent}12` }}>
            <span className="grid h-6 w-6 shrink-0 place-items-center overflow-hidden rounded-full text-[#fff]" style={{ background: accent }}>
              <motion.span key={String(on)} animate={on ? MOVES[move] : undefined} transition={{ duration: 0.8, ease: "easeInOut" }}>
                {createElement(icon, { className: "h-3.5 w-3.5", "aria-hidden": true })}
              </motion.span>
            </span>
            {bullet}
          </li>
        );
      })}
    </ul>
  );
}

export const CapIcon = ({ cap, className }: { cap: Cap; className?: string }) => createElement(pointIcon(cap.bullets[0])[0], { className, "aria-hidden": true });

/** A sheet of colour behind the screen. It rocks to the other side with every capability, so the scene is never quite flat. */
export function Backdrop({ pos, colour }: { pos: MotionValue<number>; colour: string }) {
  const transform = useTransform(pos, (v) => `rotate(${(-2.6 * Math.cos(Math.PI * v)).toFixed(3)}deg) scale(1.025)`);
  return (
    <motion.div aria-hidden className="absolute inset-0 rounded-[2.5rem] will-change-transform transition-colors duration-700" style={{ transform, backgroundColor: colour, backgroundImage: "radial-gradient(45% 55% at 10% 0%, rgba(255,255,255,0.35), transparent), radial-gradient(45% 55% at 95% 100%, rgba(255,255,255,0.4), transparent)" }} />
  );
}
