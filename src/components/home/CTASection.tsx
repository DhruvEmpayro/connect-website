"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";

export function CTASection({
  title = "Ready to unify your team communication?",
  description = "Connect everyone seamlessly — messaging, threads, voice and video, meetings, drafts, files, and smart search in one secure workspace.",
}: {
  title?: string;
  description?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <section className="section-shell">
      <Container>
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#0F2747] via-[#1E5BB8] to-[#3B9BE8] px-6 py-14 text-center text-white sm:px-10 sm:py-20">
            <motion.div
              aria-hidden
              className="absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#E8C547]/30 blur-3xl"
              animate={
                reduce ? undefined : { scale: [1, 1.25, 1], opacity: [0.4, 0.7, 0.4] }
              }
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="absolute -right-10 bottom-0 h-52 w-52 rounded-full bg-[#E85A1C]/25 blur-3xl"
              animate={
                reduce ? undefined : { x: [0, -24, 0], y: [0, -18, 0] }
              }
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="heading-display text-3xl font-bold sm:text-5xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
                {description}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <MagneticButton href="/request-demo" variant="outline">
                  Request a Demo
                </MagneticButton>
                <MagneticButton
                  href="/contact"
                  className="border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20"
                >
                  Contact Sales
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
