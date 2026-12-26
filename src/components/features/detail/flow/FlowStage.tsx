"use client";

import { useRef, useState, type ComponentType, type CSSProperties } from "react";
import { useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { Route, type LucideIcon } from "lucide-react";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";

export type FlowStep = { title: string; text: string; icon: LucideIcon };

export type FlowProps = {
  title: string;
  steps: FlowStep[];
  /** The step on show; between two whole numbers one is changing into the next. Rests on every whole number. */
  u: MotionValue<number>;
  /** `u`, rounded. */
  at: number;
  goTo: (i: number) => void;
};

/** How far to scroll for each step, in svh. */
const STEP = 65;
/** The parts of the scroll before the first step moves on and after the last one has come. */
const LEAD = 0.05;
const REST = 0.08;

/** The room below the navigation. Scenes measure themselves in cqw and cqh of it. */
export const STAGE = "absolute inset-x-6 top-[5.75rem] bottom-4 m-auto max-h-[calc(41rem/var(--calm))] max-w-[calc(88rem/var(--calm))] [container-type:size]";

/** Holds a page's own scene on the screen and lets scrolling lead through the steps. */
export function FlowStage({ title, steps, Scene }: { title: string; steps: FlowStep[]; Scene: ComponentType<FlowProps> }) {
  const ref = useRef<HTMLElement>(null);
  const last = steps.length - 1;
  const progress = usePinnedProgress(ref);
  const u = useTransform(progress, (v) => {
    const at = clamp((v - LEAD) / (1 - LEAD - REST)) * last;
    const step = Math.min(last - 1, Math.floor(at));
    return step + between(at - step, 0.2, 0.8);
  });
  const [at, setAt] = useState(0);
  useMotionValueEvent(u, "change", (v) => setAt(Math.round(v)));

  const goTo = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * (LEAD + (i / last) * (1 - LEAD - REST)));
  };

  return (
    <section ref={ref} className="relative border-y border-line" style={{ height: `${100 + last * STEP}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="calm calm-stage">
          <Scene title={title} steps={steps} u={u} at={at} goTo={goTo} />
        </div>
      </div>
    </section>
  );
}

export function FlowHeading({ title, dark = false, className }: { title: string; dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <Eyebrow icon={Route} dark={dark}>
        How it works
      </Eyebrow>
      <h2 className={cn("heading-display mt-3 text-5xl leading-[1.08] font-bold text-balance [@media(max-height:760px)]:mt-2 [@media(max-height:760px)]:text-[2.1rem]", dark ? "text-[#fff]" : "text-navy")}>{title}</h2>
    </div>
  );
}

/** The words of the step on show. All of them share one cell, so nothing around them moves when they change. */
export function StepWords({ steps, at, dark = false, className }: { steps: FlowStep[]; at: number; dark?: boolean; className?: string }) {
  return (
    <ol className={cn("grid", className)}>
      {steps.map((step, i) => {
        const live = i === at;
        const come = (n: number): CSSProperties => ({
          opacity: live ? 1 : 0,
          transform: live ? "none" : `translateY(${i < at ? -20 : 20}px)`,
          transition: live ? `opacity 450ms ${120 + n * 70}ms ease-out, transform 650ms ${120 + n * 70}ms cubic-bezier(0.16,1,0.3,1)` : "opacity 150ms, transform 150ms",
        });
        return (
          <li key={step.title} aria-current={live ? "step" : undefined} className={cn("[grid-area:1/1]", live ? "" : "pointer-events-none")}>
            <p className={cn("text-xs font-bold tracking-[0.16em] uppercase", dark ? "text-[#a9dbf0]" : "text-orange-500")} style={come(0)}>
              Step {i + 1} of {steps.length}
            </p>
            <h3 className={cn("heading-display mt-1.5 text-5xl leading-[1.1] font-bold text-balance [@media(max-height:760px)]:text-[1.75rem]", dark ? "text-[#fff]" : "text-navy")} style={come(1)}>
              {step.title}
            </h3>
            <p className={cn("mt-3 text-[1.4rem] leading-snug text-pretty [@media(max-height:760px)]:mt-1.5 [@media(max-height:760px)]:text-base", dark ? "text-[#fff]/85" : "text-ink-2")} style={come(2)}>
              {step.text}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/** One round button for each step. */
export function StepButtons({ steps, at, goTo, dark = false, className }: Pick<FlowProps, "steps" | "at" | "goTo"> & { dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex gap-2", className)}>
      {steps.map(({ title, icon: Icon }, i) => (
        <button
          key={title}
          type="button"
          onClick={() => goTo(i)}
          title={title}
          aria-label={`Show step ${i + 1}: ${title}`}
          aria-current={i === at ? "step" : undefined}
          className={cn(
            "focus-ring grid h-10 w-10 cursor-pointer place-items-center rounded-full transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5",
            i === at ? (dark ? "bg-[#fff] text-[#17607f]" : "bg-[#17607f] text-[#fff]") : dark ? "bg-[#fff]/20 text-[#fff] hover:bg-[#fff]/35" : "bg-[#17607f]/12 text-[#17607f] hover:bg-[#17607f]/25",
          )}
        >
          <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden />
        </button>
      ))}
    </div>
  );
}
