"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import { SOLVED_AT, WhyConnectChapter } from "@/components/home/WhyConnectChapter";
import { CHAPTERS } from "@/components/home/whyConnectChapters";
import { getLenis } from "@/components/motion/ScrollChrome";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";

const N = CHAPTERS.length;
/** The story starts when the section's top is this far down the screen, so pieces fly in before it pins. */
const LEAD = 0.35;
/** Where the chapter buttons land: the problem fully on screen. */
const LANDING = 0.3;

function Heading() {
  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase [@media(max-height:740px)]:hidden">
        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
        Why Connect
      </span>
      <h2 className="heading-display mt-2 text-xl font-bold tracking-tight text-navy sm:text-4xl">
        Manual talking{" "}
        <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">slows teams down.</span>
      </h2>
    </div>
  );
}

export function WhyConnectProblem() {
  return useReducedMotion() ? <StillStory /> : <ScrollStory />;
}

/** Pinned full-screen story: scrolling breaks work apart, then pulls it together in Connect. */
function ScrollStory() {
  const ref = useRef<HTMLElement>(null);
  const wide = useIsDesktop(768);
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${LEAD}`, "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  const progress = useTransform(smooth, (v) => v * N);
  const [at, setAt] = useState({ chapter: 0, solved: false });

  useMotionValueEvent(progress, "change", (v) => {
    const chapter = Math.min(N - 1, Math.max(0, Math.floor(v)));
    const solved = v - chapter > SOLVED_AT;
    setAt((prev) => (prev.chapter === chapter && prev.solved === solved ? prev : { chapter, solved }));
  });

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const lead = window.innerHeight * LEAD;
    const start = el.getBoundingClientRect().top + window.scrollY - lead;
    const length = el.offsetHeight - window.innerHeight + lead;
    const top = start + (length * (i + LANDING)) / N;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top, behavior: "smooth" });
  };

  const current = CHAPTERS[at.chapter];
  const Status = at.solved ? CheckCircle2 : XCircle;

  return (
    <section ref={ref} className="relative" style={{ height: `${100 + N * 125}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* The pieces are decoration; the same story is in the list for screen readers */}
        <ul className="sr-only">
          {CHAPTERS.map((c) => (
            <li key={c.id}>
              {c.issue} {c.before} With Connect: {c.fix}
            </li>
          ))}
        </ul>
        <div aria-hidden className="absolute inset-0">
          {CHAPTERS.map((c, i) => (
            <WhyConnectChapter key={c.id} chapter={c} index={i} last={i === N - 1} progress={progress} wide={wide} />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-[5.5rem] px-4 sm:top-[6.75rem]">
          <Heading />
        </div>

        <div className="absolute inset-x-0 bottom-8 px-4 sm:bottom-6">
          <div aria-hidden className="flex h-11 items-end justify-center">
            <motion.p
              key={`${current.id}-${at.solved}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: EASE }}
              className={cn(
                "inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-[13px] font-semibold shadow-sm sm:text-sm",
                at.solved ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-800",
              )}
            >
              <Status className="h-4 w-4 shrink-0" />
              {at.solved ? current.fix : current.before}
            </motion.p>
          </div>
          <div className="mx-auto mt-1 flex max-w-[13rem] gap-2 sm:max-w-xs">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => jump(i)}
                aria-label={`Go to: ${c.issue}`}
                aria-current={i === at.chapter ? "step" : undefined}
                className="focus-ring flex h-8 flex-1 cursor-pointer items-center rounded-full"
              >
                <Track progress={progress} index={i} solved={i < at.chapter || at.solved} />
              </button>
            ))}
          </div>
          <p className="text-center text-xs text-zinc-500 [@media(max-height:740px)]:hidden">Example scenarios</p>
        </div>
      </div>
    </section>
  );
}

function Track({ progress, index, solved }: { progress: MotionValue<number>; index: number; solved: boolean }) {
  const scaleX = useTransform(progress, [index, index + 1], [0, 1]);
  return (
    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-zinc-300">
      <motion.span
        className={cn("block h-full origin-left rounded-full transition-colors duration-500", solved ? "bg-emerald-600" : "bg-rose-500")}
        style={{ scaleX }}
      />
    </span>
  );
}

/** Reduced motion: every problem and its solution, simply listed. */
function StillStory() {
  return (
    <section className="section-shell">
      <Container>
        <Heading />
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {CHAPTERS.map(({ id, issue, before, fix, After }) => (
            <article key={id}>
              <h3 className="heading-display text-2xl font-bold text-rose-700">{issue}</h3>
              <p className="mt-1 text-base text-muted">{before}</p>
              <div aria-hidden className="mt-5 h-[24rem]">
                <After still />
              </div>
              <p className="mt-4 flex items-center gap-2 text-base font-semibold text-emerald-900">
                <CheckCircle2 className="h-5 w-5 shrink-0" /> {fix}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-zinc-500">Example scenarios</p>
      </Container>
    </section>
  );
}
