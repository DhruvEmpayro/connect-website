"use client";

import { useRef, useState } from "react";
import { motionValue, useMotionValueEvent, useScroll, useSpring, useTransform, motion, type MotionValue } from "framer-motion";
import { Rocket, Settings2, UserPlus } from "lucide-react";
import { RolloutOffice } from "@/components/home/RolloutOffice";
import { RolloutSky } from "@/components/home/RolloutSky";
import { stepAt, strikeAt, underlineAt } from "@/components/home/rolloutTimeline";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useStillLayout } from "@/hooks/useStillLayout";

const STEPS = [
  { icon: UserPlus, title: "Invite everyone", text: "Invite up to 100 people at a time from one file, or add them one by one." },
  { icon: Settings2, title: "Set the rules", text: "Choose who can create groups, which platforms people use, and how many devices." },
  { icon: Rocket, title: "Go live", text: "Your team chats, calls, and meets the same day, with onboarding help from us." },
];

/** Evening, with every window lit: what visitors who prefer reduced motion see. */
const EVENING = motionValue(0.84);

export function RolloutSection() {
  return useStillLayout() ? (
    <section>
      {/* A phone on its side is too low for the office, so there the scene is as tall as it needs to be. */}
      <Stage progress={EVENING} step={2} className="[@media(max-height:500px)]:h-[46rem] [@media(max-height:500px)]:[--h:17rem]" />
    </section>
  ) : (
    <RolloutDay />
  );
}

/** Pinned scroll story: one day at an office, from empty desks at nine to a lit-up team in the evening. */
function RolloutDay() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  const [step, setStep] = useState(0);
  useMotionValueEvent(p, "change", (v) => setStep(stepAt(v)));

  return (
    <section ref={ref} className="relative h-[380svh]">
      <Stage progress={p} step={step} className="sticky top-0" />
    </section>
  );
}

function Stage({ progress, step, className }: { progress: MotionValue<number>; step: number; className?: string }) {
  const strike = useTransform(progress, strikeAt);
  const underline = useTransform(progress, underlineAt);
  const night = step === 2;
  return (
    <div className={cn("relative h-svh overflow-hidden [--h:calc(100svh-29rem)] lg:[--h:calc(100svh-27.5rem)] lg:[@media(max-height:740px)]:[--h:calc(100svh-24.5rem)]", className)}>
      <RolloutSky progress={progress} />
      <div className="absolute inset-x-0 top-[7rem] z-20 px-4 text-center">
        <Eyebrow icon={Rocket} dark={night} className="flex justify-center transition-colors duration-500">Rollout</Eyebrow>
        <h2 className={cn("heading-display mt-2 text-3xl leading-[1.08] font-bold text-balance transition-colors duration-500 sm:text-5xl", night ? "text-[#fff]" : "text-navy")}>
          Live in{" "}
          <span className="whitespace-nowrap">
            <span className="relative inline-block">
              a day
              <motion.span aria-hidden className="absolute inset-x-0 -bottom-[0.06em] h-[0.09em] origin-left rounded-full bg-emerald-400" style={{ scaleX: underline }} />
            </span>
            ,
          </span>{" "}
          not{" "}
          <span className="relative inline-block">
            a quarter
            <motion.span aria-hidden className="absolute inset-x-[-0.06em] top-[56%] h-[0.09em] origin-left -rotate-2 rounded-full bg-[#ff6a3d]" style={{ scaleX: strike }} />
          </span>
          .
        </h2>
      </div>
      <div className="absolute inset-x-0 bottom-[9.25rem] flex justify-center px-4">
        <RolloutOffice progress={progress} />
      </div>
      <ol className="absolute inset-x-0 bottom-5 z-10 mx-auto grid max-w-6xl px-4 lg:grid-cols-3 lg:gap-5">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={cn(
              "col-start-1 row-start-1 flex items-start gap-3.5 rounded-3xl border border-border bg-white p-4 shadow-[var(--shadow-lift)] transition duration-500 lg:col-start-auto lg:row-start-auto",
              i === step ? "lg:-translate-y-2" : "opacity-0 lg:bg-paper-2 lg:opacity-100",
            )}
          >
            <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#fff] transition-colors duration-500", i <= step ? "bg-emerald-600" : "bg-[#7c8f98]")}>
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-semibold text-navy">
                {i + 1}. {title}
              </h3>
              <p className="mt-0.5 text-sm leading-snug text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
