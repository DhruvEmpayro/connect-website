"use client";

import { Route } from "lucide-react";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { FlowStage } from "@/components/features/detail/flow/FlowStage";
import { flows } from "@/components/features/detail/flow/flows";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { EASE } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";
import type { FeatureDetailSlug } from "@/config/features";
import type { Story } from "@/config/featureStories";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Wide screens get the page's own pinned scene; smaller ones and reduced motion get the plain steps. */
export function HowItWorks({ story, slug }: { story: Story; slug: FeatureDetailSlug }) {
  const wide = useIsDesktop(1200);
  const reduce = useReducedMotion();
  const { Scene, icons } = flows[slug];
  const steps = story.flow.map((step, i) => ({ ...step, icon: icons[i] }));
  return wide && !reduce ? <FlowStage title={story.flowTitle} steps={steps} Scene={Scene} /> : <StepList story={story} />;
}

function StepList({ story }: { story: Story }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(reduce ? story.flow.length - 1 : -1);
  const steps = story.flow;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    setActive(Math.min(steps.length - 1, Math.ceil(v * steps.length) - 1));
  });

  return (
    <section className="relative overflow-hidden border-y border-line py-10 sm:py-14">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow icon={Route}>How it works</Eyebrow>
          <h2 className="heading-display mt-4 text-3xl font-bold text-navy sm:text-4xl">{story.flowTitle}</h2>
        </Reveal>

        <div ref={ref} className="relative mt-8 lg:mt-10">
          <div aria-hidden className="absolute top-6 bottom-6 left-6 w-0.5 bg-zinc-200 lg:top-6 lg:right-[8%] lg:bottom-auto lg:left-[8%] lg:h-0.5 lg:w-auto">
            <motion.div
              style={reduce ? undefined : { scaleY: progress }}
              className="h-full origin-top bg-gradient-to-b from-orange-500 to-amber-400 lg:hidden"
            />
            <motion.div
              style={reduce ? undefined : { scaleX: progress }}
              className="hidden h-full origin-left bg-gradient-to-r from-orange-500 to-amber-400 lg:block"
            />
          </div>

          <ol className="grid gap-6 lg:auto-cols-fr lg:grid-flow-col lg:gap-4">
            {steps.map((step, i) => {
              const on = i <= active;
              const current = i === active;
              return (
                <motion.li
                  key={step.title}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                  className="relative flex gap-4 lg:flex-col lg:text-center"
                >
                  <span className="relative z-10 inline-flex h-12 w-12 shrink-0 lg:mx-auto">
                    {current ? <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-orange-400/40" /> : null}
                    <span
                      className={cn(
                        "relative inline-flex h-12 w-12 items-center justify-center rounded-full border-4 border-white text-base font-bold transition-all duration-500",
                        on
                          ? "scale-100 bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_10px_25px_-10px_rgba(31,29,26,0.8)]"
                          : "scale-90 bg-zinc-100 text-zinc-400",
                      )}
                    >
                      {i + 1}
                    </span>
                  </span>
                  <div
                    className={cn(
                      "flex-1 rounded-2xl border px-4 py-3 transition-all duration-500 lg:mt-4",
                      on ? "border-orange-200/80 bg-white shadow-[var(--shadow-lift)]" : "border-transparent opacity-60",
                      current && "lg:-translate-y-1",
                    )}
                  >
                    <h3 className="font-semibold text-navy">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted">{step.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
