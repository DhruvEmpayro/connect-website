"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";

type Problem = Story["problems"][number];

/** Where each card lies in the mess: distance from the middle in vw and svh, and its tilt. */
const MESS = [
  { x: -27, y: -13, turn: -11 },
  { x: 25, y: -16, turn: 8 },
  { x: -23, y: 17, turn: 7 },
  { x: 28, y: 14, turn: -9 },
];
/** The pinned part opens with a look at the whole mess, then gives each card one unit of scroll. */
const LEAD = 0.35;

/** The feature's everyday problems. Each card turns over, and its back is how Connect fixes it. */
export function ProblemFlip({ problems }: { problems: Problem[] }) {
  const wide = useIsDesktop(1024);
  const reduce = useReducedMotion();
  return wide && !reduce ? <MessStory problems={problems} /> : <ProblemList problems={problems} still={!!reduce} />;
}

function Heading() {
  return (
    <div className="text-center">
      <Eyebrow icon={AlertTriangle} dark>
        Real problems, solved in real time
      </Eyebrow>
      <h2 className="heading-display mt-4 text-3xl font-bold sm:text-5xl lg:[@media(max-height:800px)]:text-4xl">
        The everyday mess — <span className="text-shimmer">and how Connect fixes it.</span>
      </h2>
    </div>
  );
}

/** Pinned: the cards lie scattered. One by one they come to the middle, turn over, and take their place in a tidy grid. */
function MessStory({ problems }: { problems: Problem[] }) {
  const ref = useRef<HTMLElement>(null);
  const total = LEAD + problems.length + 0.3;
  const arrive = useScroll({ target: ref, offset: ["start end", "start start"] }).scrollYProgress;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const eased = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  const u = useTransform(eased, (v) => v * total - LEAD);
  const [solved, setSolved] = useState(0);
  useMotionValueEvent(u, "change", (v) => setSolved(Math.min(problems.length, Math.max(0, Math.floor(v + 0.5)))));

  return (
    <section ref={ref} className="relative bg-zinc-950 text-white" style={{ height: `${100 + total * 85}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden [--ch:clamp(10.5rem,23svh,13.5rem)] [--cw:clamp(23rem,29vw,31rem)]">
        <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
        <div className="absolute inset-x-0 top-[6.75rem] px-4">
          <Heading />
        </div>
        <ul className="absolute top-[calc(50%+5rem)] left-1/2">
          {problems.map((problem, i) => (
            <MessCard key={problem.issue} problem={problem} index={i} u={u} arrive={arrive} />
          ))}
        </ul>
        <p aria-hidden className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 text-sm font-semibold text-zinc-300 [@media(max-height:760px)]:hidden">
          {problems.map((problem, i) => (
            <span key={problem.issue} className={cn("h-1.5 w-9 rounded-full transition-colors duration-500", i < solved ? "bg-emerald-400" : "bg-red-400/50")} />
          ))}
          <span className="ml-2 tabular-nums">
            {solved} of {problems.length} fixed
          </span>
        </p>
      </div>
    </section>
  );
}

function MessCard({ problem, index, u, arrive }: { problem: Problem; index: number; u: MotionValue<number>; arrive: MotionValue<number> }) {
  const mess = MESS[index % MESS.length];
  const [column, row] = [index % 2 ? 1 : -1, index < 2 ? -1 : 1];
  const turned = (v: number) => between(v - index, 0.3, 0.62);

  const transform = useTransform(() => {
    const t = u.get() - index;
    const fall = 1 - between(arrive.get(), 0.35 + index * 0.08, 0.76 + index * 0.08);
    const come = between(t, 0, 0.28);
    const settle = between(t, 0.72, 1);
    if (settle === 1) return `translate(calc(-50% + ${column} * (var(--cw) / 2 + 0.6rem)), calc(-50% + ${row} * (var(--ch) / 2 + 0.6rem))) rotateY(180deg)`;
    const out = 1 - come;
    const x = `${(mess.x * out).toFixed(3)}vw + ${(column * settle).toFixed(4)} * (var(--cw) / 2 + 0.6rem)`;
    const y = `${(mess.y * out - fall * 90).toFixed(3)}svh + ${(row * settle).toFixed(4)} * (var(--ch) / 2 + 0.6rem)`;
    const lean = Math.sin(Math.PI * turned(u.get())) * 14;
    return `translate(calc(-50% + ${x}), calc(-50% + ${y})) perspective(1300px) rotateX(${lean.toFixed(2)}deg) rotateY(${(turned(u.get()) * 180).toFixed(2)}deg) rotateZ(${(mess.turn * out + fall * (index % 2 ? 160 : -160)).toFixed(2)}deg) scale(${(1 + 0.32 * come * (1 - settle)).toFixed(4)})`;
  });
  // The rest step back while one card is in the middle.
  const opacity = useTransform(u, (v) => {
    const inFront = clamp(Math.min(v, 4 - v) * 5);
    const own = v - index;
    return own > -0.02 && own < 1 ? 1 : 1 - 0.55 * inFront;
  });
  const zIndex = useTransform(u, (v) => (v - index > 0 && v - index < 1 ? 10 : index));

  return (
    // Opacity stays off the turning element: it would flatten it and show the front mirrored.
    <motion.li className="absolute" style={{ opacity, zIndex }}>
      <motion.div className="absolute h-(--ch) w-(--cw) [transform-style:preserve-3d]" style={{ transform }}>
        <Front problem={problem} className="absolute inset-0" />
        <Back problem={problem} className="absolute inset-0" />
      </motion.div>
    </motion.li>
  );
}

const FACE = "flex flex-col justify-center overflow-hidden rounded-3xl border p-6 [backface-visibility:hidden]";

function Front({ problem, className }: { problem: Problem; className?: string }) {
  return (
    <div className={cn(FACE, "border-red-400/35 bg-[#2a1614] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]", className)}>
      <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-red-300 uppercase">
        <XCircle className="h-4 w-4" /> The problem
      </p>
      <p className="heading-display mt-3 text-xl leading-snug font-bold">{problem.issue}</p>
      <p className="mt-2 text-sm text-red-100/70">{problem.impact}</p>
    </div>
  );
}

function Back({ problem, className }: { problem: Problem; className?: string }) {
  return (
    <div className={cn(FACE, "[transform:rotateY(180deg)] border-emerald-400/40 bg-[#10291f] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]", className)}>
      <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-emerald-300 uppercase">
        <CheckCircle2 className="h-4 w-4" /> With Connect
      </p>
      <p className="heading-display mt-3 text-lg leading-snug font-bold">{problem.fix}</p>
      <p className="mt-2 text-sm text-emerald-100/50 line-through decoration-red-400/70">{problem.issue}</p>
    </div>
  );
}

/** Phones: every card turns over as it reaches the middle of the screen. Reduced motion: both sides, one after the other. */
function ProblemList({ problems, still }: { problems: Problem[]; still: boolean }) {
  return (
    <section className="section-shell relative overflow-hidden bg-zinc-950 text-white">
      <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
      <Container className="relative max-w-3xl">
        <Heading />
        <ul className="mt-10 space-y-4">
          {problems.map((problem) =>
            still ? (
              <li key={problem.issue} className="grid gap-2 sm:grid-cols-2">
                <Front problem={problem} />
                <Back problem={problem} className="[transform:none]" />
              </li>
            ) : (
              <TurningCard key={problem.issue} problem={problem} />
            ),
          )}
        </ul>
      </Container>
    </section>
  );
}

function TurningCard({ problem }: { problem: Problem }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["center 0.72", "center 0.45"] });
  const transform = useTransform(scrollYProgress, (v) => `perspective(1000px) rotateY(${between(v, 0, 1) * 180}deg)`);
  return (
    <li ref={ref}>
      {/* Both faces share one cell, so the card is as tall as the longer one. */}
      <motion.div className="grid [transform-style:preserve-3d]" style={{ transform }}>
        <Front problem={problem} className="[grid-area:1/1]" />
        <Back problem={problem} className="[grid-area:1/1]" />
      </motion.div>
    </li>
  );
}
