"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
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
          <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-b from-zinc-900 via-[#09090b] to-[#09090b] px-6 py-14 text-center text-white shadow-[var(--shadow-lift)] sm:px-10 sm:py-20">
            {/* Subtle dark grid pattern */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
                maskImage:
                  "radial-gradient(ellipse at center, black 30%, transparent 78%)",
              }}
            />

            {/* Warm floating ambient glow elements matching brand theme (orange / amber) */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-purple/25 blur-3xl"
              animate={
                reduce ? undefined : { scale: [1, 1.25, 1], opacity: [0.45, 0.75, 0.45] }
              }
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-12 bottom-0 h-64 w-64 rounded-full bg-purple/20 blur-3xl"
              animate={
                reduce ? undefined : { x: [0, -24, 0], y: [0, -18, 0] }
              }
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -left-12 bottom-0 h-64 w-64 rounded-full bg-teal/20 blur-3xl"
              animate={
                reduce ? undefined : { x: [0, 20, 0], y: [0, -16, 0] }
              }
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative mx-auto max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white/90 shadow-sm backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-purple" />
                <span>Empayro Connect</span>
              </div>

              <h2 className="heading-display text-3xl leading-[1.25] font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.2]">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
                {description}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <MagneticButton
                  href="/contact"
                  className="!bg-gradient-to-r from-orange-500 to-amber-500 !text-white shadow-[0_18px_40px_-12px_rgba(249,115,22,0.55)] hover:brightness-110 hover:!text-white"
                >
                  Request a Demo
                </MagneticButton>
                <MagneticButton href="mailto:sales@empayro.com" variant="outline">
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
