"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { between } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import type { FeatureDetailSlug } from "@/config/features";
import { problemScenes, type ProblemScene } from "@/config/problemScenes";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { ProblemScreen, ScreenSide } from "./ProblemScreen";

type Problem = Story["problems"][number] & { scene: ProblemScene };

/*
 * Time `u` counts problems. Inside one (t goes 0 → 1): time to read the problem, Connect's mark
 * passes over the screen, time to read the fix, and the next screen comes up.
 */
const LEAD = 0.1;
const WIPE = [0.2, 0.6] as const;
const SOLVED = 0.42;
/** Where the buttons land: the problem solved, before the screen leaves. */
const LANDING = 0.68;

/** The feature's everyday problems as small screens. Connect passes over each one, and it is solved. */
export function ProblemSolver({ slug, problems }: { slug: FeatureDetailSlug; problems: Story["problems"] }) {
  const wide = useIsDesktop(1024);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const list = problems.map((problem, i) => ({ ...problem, scene: problemScenes[slug][i] }));
  return wide && !reduce ? <PinnedStory problems={list} /> : <ProblemList problems={list} still={reduce} />;
}

function Heading() {
  return (
    <div className="text-center">
      <Eyebrow icon={AlertTriangle}>Real problems, solved in real time</Eyebrow>
      <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl lg:[@media(max-height:850px)]:text-4xl">The everyday mess, and how Connect fixes it.</h2>
    </div>
  );
}

function PinnedStory({ problems }: { problems: Problem[] }) {
  const ref = useRef<HTMLElement>(null);
  const count = problems.length;
  const total = LEAD + count - 0.05;
  const u = useTransform(usePinnedProgress(ref), (v) => v * total - LEAD);
  const [{ active, solved }, setNow] = useState({ active: 0, solved: false });
  useMotionValueEvent(u, "change", (v) => {
    const active = Math.min(count - 1, Math.max(0, Math.floor(v + 0.12)));
    const solved = v - active > SOLVED;
    setNow((old) => (old.active === active && old.solved === solved ? old : { active, solved }));
  });

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    smoothScrollTo(start + ((el.offsetHeight - window.innerHeight) * (i + LANDING + LEAD)) / total);
  };

  return (
    <section ref={ref} className="relative border-t border-line" style={{ height: `${100 + total * 100}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col items-center overflow-hidden px-4 pt-[6.25rem] pb-5">
        <Wash solved={solved} />
        <div className="relative">
          <Heading />
        </div>

        <ul className="sr-only">
          {problems.map(({ issue, impact, fix }) => (
            <li key={issue}>
              {issue} {impact} With Connect: {fix}
            </li>
          ))}
        </ul>

        <div aria-hidden className="relative flex w-full flex-1 flex-col items-center justify-center gap-[clamp(0.75rem,2.6svh,1.75rem)]">
          <motion.div key={`${active}-${solved}`} className="flex min-h-[5.5rem] flex-col justify-end" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}>
            <Statement problem={problems[active]} solved={solved} />
          </motion.div>
          <div className="relative h-[clamp(17.5rem,47svh,27rem)] w-full max-w-[54rem]">
            {problems.map((problem, i) => (
              <PinnedScreen key={problem.issue} scene={problem.scene} index={i} last={i === count - 1} u={u} solved={i < active || (i === active && solved)} />
            ))}
          </div>
        </div>

        <div className="relative flex items-center gap-2">
          {problems.map((problem, i) => {
            const done = i < active || (i === active && solved);
            return (
              <button key={problem.issue} type="button" onClick={() => jump(i)} aria-label={`Go to: ${problem.issue}`} aria-current={i === active ? "step" : undefined} className="focus-ring flex h-8 cursor-pointer items-center rounded-full">
                <span className={cn("block h-2 rounded-full transition-all duration-500", i === active ? "w-14" : "w-8", done ? "bg-emerald-600" : i === active ? "bg-rose-500" : "bg-zinc-300")} />
              </button>
            );
          })}
          <span aria-hidden className="ml-2 text-sm font-semibold text-zinc-600 tabular-nums">
            {active + (solved ? 1 : 0)} of {count} solved
          </span>
        </div>
      </div>
    </section>
  );
}

/** A soft light behind the screen: red while there is a problem, green once it is solved. */
function Wash({ solved }: { solved: boolean }) {
  const light = (rgb: string) => ({ backgroundImage: `radial-gradient(ellipse 55% 50% at 50% 62%, rgba(${rgb}, 0.16), transparent 70%)` });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className={cn("absolute inset-0 transition-opacity duration-700", solved && "opacity-0")} style={light("225,29,72")} />
      <div className={cn("absolute inset-0 transition-opacity duration-700", !solved && "opacity-0")} style={light("5,150,105")} />
    </div>
  );
}

function Statement({ problem, solved }: { problem: Problem; solved: boolean }) {
  const Icon = solved ? CheckCircle2 : XCircle;
  return (
    <div className="mx-auto max-w-5xl text-center">
      <p className={cn("text-sm font-semibold", solved ? "text-zinc-600 line-through decoration-rose-400" : "text-zinc-600")}>{solved ? problem.issue : problem.impact}</p>
      <p className={cn("heading-display mt-1 text-lg leading-snug font-bold text-balance sm:text-2xl lg:[@media(max-height:760px)]:text-lg", solved ? "text-emerald-800" : "text-rose-700")}>
        <Icon className="mr-2 inline h-6 w-6 align-[-0.2em]" />
        {solved ? problem.fix : problem.issue}
      </p>
    </div>
  );
}

/** Stands up from below when its time comes, and steps back when the next one does. */
function PinnedScreen({ scene, index, last, u, solved }: { scene: ProblemScene; index: number; last: boolean; u: MotionValue<number>; solved: boolean }) {
  const come = (v: number) => (index === 0 ? 1 : between(v - index, -0.18, 0.08));
  const go = (v: number) => (last ? 0 : between(v - index, 0.8, 0.96));
  const transform = useTransform(u, (v) => {
    const away = 1 - come(v);
    const back = go(v);
    return away || back ? `perspective(1400px) translateY(${(away * 45 - back * 14).toFixed(2)}%) rotateX(${(away * -38).toFixed(2)}deg) scale(${(1 - back * 0.14).toFixed(4)})` : "none";
  });
  const opacity = useTransform(u, (v) => Math.min(1, come(v) * 1.6) * (1 - go(v)));
  const visibility = useTransform(opacity, (v) => (v > 0 ? "visible" : "hidden"));
  const wipe = useTransform(u, (v) => between(v - index, WIPE[0], WIPE[1]));
  return (
    <motion.div className="absolute inset-0" style={{ transform, opacity, visibility }}>
      <ProblemScreen scene={scene} wipe={wipe} solved={solved} className="h-full" />
    </motion.div>
  );
}

/** Phones: each screen is solved as it reaches the middle. Reduced motion: both states, one after the other. */
function ProblemList({ problems, still }: { problems: Problem[]; still: boolean }) {
  return (
    <section className="section-shell relative overflow-hidden border-t border-line">
      <Container className="relative max-w-4xl">
        <Heading />
        <ul className="mt-12 space-y-16">
          {problems.map((problem) => (still ? <StillProblem key={problem.issue} problem={problem} /> : <ScrolledProblem key={problem.issue} problem={problem} />))}
        </ul>
      </Container>
    </section>
  );
}

function ScrolledProblem({ problem }: { problem: Problem }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["center 0.72", "center 0.42"] });
  const wipe = useTransform(scrollYProgress, (v) => between(v, 0, 1));
  const [solved, setSolved] = useState(false);
  useMotionValueEvent(wipe, "change", (v) => setSolved(v > 0.55));
  return (
    <li>
      {/* Both texts share one cell, so nothing below moves when they change places. */}
      <div className="grid items-end">
        {[false, true].map((side) => (
          <div key={String(side)} className={cn("transition-opacity duration-500 [grid-area:1/1]", side !== solved && "opacity-0")}>
            <Statement problem={problem} solved={side} />
          </div>
        ))}
      </div>
      <div ref={ref} aria-hidden className="mt-6">
        <ProblemScreen scene={problem.scene} wipe={wipe} solved={solved} />
      </div>
    </li>
  );
}

function StillProblem({ problem }: { problem: Problem }) {
  return (
    <li>
      <Statement problem={problem} solved={false} />
      <p className="mt-2 text-center text-base font-semibold text-emerald-800">With Connect: {problem.fix}</p>
      <div aria-hidden className="mt-6 grid gap-4 md:grid-cols-2">
        {(["before", "after"] as const).map((side) => (
          <ScreenSide key={side} side={side} scene={problem.scene} className="overflow-hidden rounded-3xl border border-line-2" />
        ))}
      </div>
    </li>
  );
}
