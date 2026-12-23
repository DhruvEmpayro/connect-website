"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, CheckCircle2, XCircle, Lightbulb } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Problem = { before: string; after: string };

const STRIKE = { backgroundImage: "linear-gradient(#f87171,#f87171)", backgroundRepeat: "no-repeat", backgroundPosition: "0 58%" } as const;

/** One transformation card: the problem gets struck through, then the fix arrives. */
function ProblemCard({ problem, index }: { problem: Problem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const on = reduce || inView;
  const t = (n: number) => ({ duration: 0.5, ease: EASE, delay: reduce ? 0 : index * 0.12 + n });

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      animate={on ? { opacity: 1, y: 0 } : undefined}
      transition={t(0)}
      className="group relative flex h-full flex-col rounded-3xl border border-border bg-white p-6 transition-all duration-300 hover:border-orange-300 hover:shadow-[var(--shadow-soft)]"
    >
      <span className="absolute top-5 right-5 font-mono text-xs font-bold text-zinc-300">{String(index + 1).padStart(2, "0")}</span>

      <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] text-red-400 uppercase">
        <XCircle className="h-4 w-4" /> Before
      </p>
      <motion.p
        initial={reduce ? false : { backgroundSize: "0% 2px", color: "#27272a" }}
        animate={on ? { backgroundSize: "100% 2px", color: "#a1a1aa" } : undefined}
        transition={t(0.5)}
        style={STRIKE}
        className="mt-2 w-fit text-base"
      >
        {problem.before}
      </motion.p>

      <motion.span
        initial={reduce ? false : { opacity: 0, y: -6 }}
        animate={on ? { opacity: 1, y: 0 } : undefined}
        transition={t(1.1)}
        className="my-4 flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-orange-500 ring-1 ring-orange-100"
        aria-hidden
      >
        <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
      </motion.span>

      <motion.div
        initial={reduce ? false : { opacity: 0, x: -16, scale: 0.96 }}
        animate={on ? { opacity: 1, x: 0, scale: 1 } : undefined}
        transition={t(1.4)}
        className="mt-auto rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 p-4 ring-1 ring-orange-100"
      >
        <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] text-orange-600 uppercase">
          <motion.span
            initial={reduce ? false : { scale: 0, rotate: -90 }}
            animate={on ? { scale: 1, rotate: 0 } : undefined}
            transition={{ type: "spring", stiffness: 380, damping: 16, delay: reduce ? 0 : index * 0.12 + 1.7 }}
            className="inline-flex"
          >
            <CheckCircle2 className="h-4 w-4" />
          </motion.span>
          With Connect
        </p>
        <p className="mt-1.5 font-semibold text-navy">{problem.after}</p>
      </motion.div>
    </motion.div>
  );
}

export function WhyConnectExists({ problems }: { problems: Problem[] }) {
  return (
    <section className="section-shell border-t border-line">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow icon={Lightbulb}>Why Connect exists</Eyebrow>
          <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">We built the workspace we wanted to use.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {problems.map((p, i) => (
            <ProblemCard key={p.before} problem={p} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
