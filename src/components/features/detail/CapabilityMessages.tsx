"use client";

import { startTransition, useDeferredValue, useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { CheckCheck, MonitorPlay } from "lucide-react";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { CapabilityPoints } from "./CapabilityPoints";
import { FittedDemo } from "./FittedDemo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";

type Cap = Story["capabilities"][number];

/*
 * Timeline, in units of one capability: LEAD for the heading while the first screen comes up,
 * then each one plays, and from TURN to 1 the next one arrives as a message and opens.
 */
const LEAD = 0.6;
const TURN = 0.5;
/** Where the buttons land. */
const REST = 0.3;

/** The screen that is open, with the way to the next one as a fraction. */
const frontAt = (u: number, count: number) => {
  const i = Math.min(count - 1, Math.max(0, Math.floor(u)));
  return i === count - 1 ? i : i + between(u - i, TURN, 1);
};

/** Every capability is sent into the app as a message, and the message opens into its screen. */
export function CapabilityMessages({ caps, accent }: { caps: Cap[]; accent: string }) {
  const ref = useRef<HTMLElement>(null);
  const count = caps.length;
  const total = LEAD + count - 0.25;
  const p = usePinnedProgress(ref);
  const u = useTransform(p, (v) => v * total - LEAD);
  const [front, setFront] = useState(0);
  useMotionValueEvent(u, "change", (v) => setFront(Math.max(0, Math.round(frontAt(v, count)))));

  // Preparing a screen is slow, so they are made one by one while the section is still on its way.
  const playing = useDeferredValue(front);
  const coming = useInView(ref, { margin: "400% 0px", once: true });
  const [made, setMade] = useState(0);
  useEffect(() => {
    if (!coming || made >= count) return;
    const id = setTimeout(() => startTransition(() => setMade(made + 1)), 200);
    return () => clearTimeout(id);
  }, [coming, made, count]);

  const headingOpacity = useTransform(u, (v) => 1 - between(v, -0.35, -0.12));
  const headingTransform = useTransform(u, (v) => `translateY(${(between(v, -0.35, -0.12) * -30).toFixed(1)}px)`);
  // The heading needs more room than a capability's title, so the app starts lower.
  const stage = useTransform(u, (v) => {
    const away = 1 - between(v, -LEAD, -0.05);
    // While the next capability opens, the app turns a little towards the side it comes from.
    const front = frontAt(v, count);
    const turn = Math.sin(Math.PI * (front % 1));
    if (away === 0 && turn < 0.001) return "none";
    return `perspective(1600px) translateY(${(away * 7).toFixed(3)}rem) scale(${(1 - away * 0.08 - turn * 0.05).toFixed(4)}) rotateY(${(turn * -9).toFixed(2)}deg) rotateX(${(away * 10 + turn * 4).toFixed(2)}deg)`;
  });

  const goTo = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + ((el.offsetHeight - window.innerHeight) * (LEAD + i + REST)) / total);
  };

  return (
    <section ref={ref} className="relative" style={{ height: `${100 + total * 80}svh` }}>
      {/* --h and --w are the size of the app; wide screens keep room beside it for the points. */}
      <div className="sticky top-0 h-svh overflow-hidden [--h:min(calc(100svh-15.75rem),calc((100vw-8rem)/1.4035))] [--w:calc(var(--h)*1.4035)] xl:[--h:min(calc(100svh-15.75rem),calc((100vw-38rem)/1.4035))]">
        <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(60% 55% at 50% 60%, ${accent}33, transparent 70%)` }} />

        <motion.div className="absolute inset-x-0 top-[6.5rem] px-4 text-center" style={{ opacity: headingOpacity, transform: headingTransform }}>
          <Eyebrow icon={MonitorPlay}>See it in action</Eyebrow>
          <h2 className="heading-display mt-3 text-5xl font-bold text-navy xl:text-6xl">Every capability, live.</h2>
          <p className="mt-2 text-muted">{count} things your team will use every day, each one working in the real app.</p>
        </motion.div>

        <div className="absolute inset-x-0 top-[6.25rem] grid px-6">
          {caps.map((cap, i) => (
            <CapText key={cap.title} cap={cap} index={i} last={i === count - 1} u={u} />
          ))}
        </div>

        <motion.div className="absolute top-[12.25rem] left-1/2 -ml-[calc(var(--w)/2)] h-(--h) w-(--w) origin-top" style={{ transform: stage }}>
          {caps.map((cap, i) => (
            <CapabilityPoints
              key={cap.title}
              bullets={cap.bullets}
              accent={accent}
              live={i === front}
              u={u}
              shownAt={(v, delay) => shownAt(v, i, i === count - 1, delay)}
              next={i < count - 1 ? { title: caps[i + 1].title, go: () => goTo(i + 1) } : undefined}
            />
          ))}
          <div aria-hidden className="absolute inset-0 rounded-[18px] shadow-[0_40px_90px_-40px_rgba(31,29,26,0.6)]" />
          {caps.map((cap, i) => (
            <Screen key={cap.title} cap={cap} index={i} count={count} accent={accent} live={i === front} ready={i < made || Math.abs(i - playing) < 2} still={i !== playing} u={u} />
          ))}
        </motion.div>

        <nav aria-label="Capabilities" className="absolute inset-x-0 bottom-1.5 z-30 mx-auto flex w-max gap-1.5">
          {caps.map((cap, i) => (
            <button key={cap.title} type="button" onClick={() => goTo(i)} aria-label={`Show ${cap.title}`} aria-current={i === front ? "step" : undefined} className="focus-ring flex h-6 cursor-pointer items-center rounded-full">
              <span className={cn("h-1.5 rounded-full transition-all duration-500", i === front ? "w-12" : "w-6 opacity-40 hover:opacity-80")} style={{ background: accent }} />
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

/** The message, in % of the app: at the lower right, where a message you send appears. */
const BUBBLE = { top: 80, right: 4, bottom: 7, left: 48 };
/** The first part of the way, in which the message pops up; in the rest it opens. */
const POP = 0.34;

/** One capability's screen. It lies on top of the last one and shows only its message at first. */
function Screen({ cap, index, count, accent, live, ready, still, u }: { cap: Cap; index: number; count: number; accent: string; live: boolean; ready: boolean; still: boolean; u: MotionValue<number> }) {
  // 0 before it is sent, 1 when it is open, up to 2 while the next one covers it.
  const come = useTransform(u, (v) => clamp((frontAt(v, count) - index + 1) / 2) * 2);
  const visibility = useTransform(come, (v) => (v > 0.005 && v < 1.995 ? "visible" : "hidden"));
  const transform = useTransform(come, (v) => {
    const pop = clamp(v / POP);
    // Goes a little past its size and settles.
    return pop === 1 ? "none" : `scale(${(1 - (1 - pop) ** 2 * (1 - pop * 2.2)).toFixed(4)})`;
  });
  const clipPath = useTransform(come, (v) => {
    const shut = 1 - between(v, POP, 1);
    if (shut === 0) return "none";
    const { top, right, bottom, left } = BUBBLE;
    return `inset(${[top, right, bottom, left].map((side) => `${(side * shut).toFixed(3)}%`).join(" ")} round ${(18 + shut * 6).toFixed(1)}px)`;
  });
  const cover = useTransform(come, (v) => 1 - between(v, POP + 0.1, 0.85));
  const words = useTransform(come, (v) => 1 - between(v, POP, POP + 0.22));
  const shade = useTransform(come, (v) => Math.max(0, v - 1) * 0.45);

  return (
    <motion.article inert={!live} className="absolute inset-0 overflow-hidden rounded-[18px] bg-[#fff] will-change-transform" style={{ transform, clipPath, visibility, zIndex: 10 + index, transformOrigin: `${100 - BUBBLE.right}% ${100 - BUBBLE.bottom}%` }}>
      {ready ? <FittedDemo id={cap.demo} still={still} /> : null}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: cover, background: accent }}>
        <motion.span
          className="absolute flex items-center justify-center gap-[0.5em] text-[calc(var(--w)*0.0225)] font-bold whitespace-nowrap text-[#fff]"
          style={{ opacity: words, top: `${BUBBLE.top}%`, right: `${BUBBLE.right}%`, bottom: `${BUBBLE.bottom}%`, left: `${BUBBLE.left}%` }}
        >
          {cap.title} <CheckCheck className="h-[1.1em] w-[1.1em] shrink-0" />
        </motion.span>
      </motion.div>
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-[#0b1420]" style={{ opacity: shade }} />
    </motion.article>
  );
}

/** 0 before a capability, 1 while it is in front, 0 after it. */
const shownAt = (u: number, index: number, last: boolean, delay = 0) => between(u - index, -0.12 + delay, 0.04 + delay) * (last ? 1 : 1 - between(u - index, TURN, TURN + 0.12));

function CapText({ cap, index, last, u }: { cap: Cap; index: number; last: boolean; u: MotionValue<number> }) {
  const opacity = useTransform(u, (v) => shownAt(v, index, last));
  const visibility = useTransform(opacity, (v) => (v > 0 ? "visible" : "hidden"));
  const transform = useTransform(u, (v) => {
    const away = 1 - shownAt(v, index, last);
    return away === 0 ? "none" : `translateY(${(away * (v < index + 0.3 ? 26 : -26)).toFixed(2)}px)`;
  });
  return (
    <motion.div className="text-center [grid-area:1/1]" style={{ opacity, visibility, transform }}>
      <h3 className="heading-display text-4xl leading-[1.1] font-bold text-navy xl:text-5xl lg:[@media(max-height:800px)]:text-4xl">{cap.title}</h3>
      <p className="mx-auto mt-1.5 max-w-6xl text-base leading-snug text-balance text-muted">{cap.text}</p>
    </motion.div>
  );
}
