"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Route } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JOURNEY } from "@/config/about";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** The story as a conversation: a line grows down the page and each chapter arrives beside it as a message. */
export function AboutJourney() {
  const reduce = !!useReducedMotion();
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 65%"] });
  const grown = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  // Uncovered rather than stretched, so each stretch of the line keeps the colour of its chapter.
  const clipPath = useTransform(grown, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`);

  return (
    <section className="section-shell relative border-t border-line">
      <Container className="relative">
        <div className="text-center">
          <Eyebrow icon={Route}>Our journey</Eyebrow>
          <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">From a problem to a platform.</h2>
        </div>
        <ol ref={list} className="relative mx-auto mt-12 max-w-5xl space-y-8 sm:mt-16 md:space-y-4">
          <li aria-hidden role="presentation" className="absolute inset-y-7 left-7 m-0 w-1 -translate-x-1/2 rounded-full bg-ink/10 md:left-1/2">
            <motion.span
              className="block h-full rounded-full"
              style={{ clipPath: reduce ? "none" : clipPath, background: `linear-gradient(180deg, ${JOURNEY.map(({ colour }) => colour).join(", ")})` }}
            />
          </li>
          {JOURNEY.map(({ icon: Icon, colour, title, text }, i) => {
            const right = i % 2 === 1;
            return (
              <li key={title} className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] md:gap-7">
                <motion.span
                  aria-hidden
                  className="row-start-1 grid h-14 w-14 place-items-center rounded-full border-4 border-[#f7f6f2] text-[#fff] md:col-start-2"
                  style={{ background: colour }}
                  initial={reduce ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -25% 0px" }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <Icon className="h-6 w-6" />
                </motion.span>
                <motion.div
                  className={cn(
                    "col-start-2 row-start-1 rounded-3xl rounded-bl-md bg-[#fff] p-6 shadow-[0_24px_50px_-30px_rgba(31,29,26,0.4)] sm:p-7",
                    right ? "origin-bottom-left md:col-start-3" : "origin-bottom-left md:col-start-1 md:origin-bottom-right md:rounded-br-md md:rounded-bl-3xl",
                  )}
                  initial={reduce ? false : { opacity: 0, y: 24, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
                >
                  <h3 className="heading-display text-lg font-bold text-navy sm:text-2xl">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{text}</p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
