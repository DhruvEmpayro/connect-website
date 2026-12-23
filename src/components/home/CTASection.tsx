"use client";

import { useRef, type ReactNode } from "react";
import { motion, motionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ConnectLoop } from "@/components/home/ConnectLoop";
import { askAt, clamp, roomAt } from "@/components/home/finalCtaTimeline";
import { ScatteredTools } from "@/components/home/ScatteredTools";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { cn } from "@/lib/utils";

/** The finished scene: what visitors who prefer reduced motion see. */
const DONE = motionValue(1);

type Copy = { title: string; description: string; action: { label: string; href: string } };

/** The closing section of every page: the same story everywhere, only the words change. */
export function CTASection({
  title = "Ready to unify your team communication?",
  description = "Messaging, threads, voice and video, meetings, drafts, files, and smart search in one secure workspace.",
  action = { label: "Request a Demo", href: "/contact" },
}: Partial<Copy>) {
  const copy = { title, description, action };
  return useReducedMotion() ? (
    <section>
      <Stage copy={copy} progress={DONE} still />
    </section>
  ) : (
    <PinnedCTA copy={copy} />
  );
}

/** Pinned scroll story: scattered tools are pulled into one point, which opens into the Connect loop and the ask. */
function PinnedCTA({ copy }: { copy: Copy }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  return (
    <section ref={ref} className="relative h-[320svh]">
      <Stage copy={copy} progress={p} still={false} className="sticky top-0" />
    </section>
  );
}

function Stage({ copy, progress, still, className }: { copy: Copy; progress: MotionValue<number>; still: boolean; className?: string }) {
  const room = useTransform(progress, (p) => `translate(-50%, -50%) scale(${roomAt(p).toFixed(4)})`);
  const lit = useTransform(progress, (p) => clamp((roomAt(p) - 0.6) / 0.4));
  return (
    <div className={cn("relative h-svh overflow-hidden", className)}>
      {still ? null : <ScatteredTools progress={progress} />}
      {/* A circle wide enough to cover the corners; scaling it is far cheaper than an animated clip. */}
      <motion.div aria-hidden className="absolute top-1/2 left-1/2 h-[145vmax] w-[145vmax] rounded-full bg-[#171512] will-change-transform" style={{ transform: room }} />
      <motion.div aria-hidden className="absolute inset-0" style={{ opacity: lit }}>
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_29%,rgba(23,96,127,0.42),transparent)]" />
        <div className="stage-grid absolute inset-0 opacity-60" />
      </motion.div>
      <ConnectLoop progress={progress} still={still} />
      <div className="absolute inset-x-0 top-[46.5svh] mx-auto max-w-3xl px-5 text-center">
        <Rise progress={progress} index={0}>
          <h2 className="heading-display text-3xl leading-[1.15] font-bold text-balance text-white sm:text-5xl lg:text-6xl lg:[@media(max-height:740px)]:text-5xl">
            {copy.title}
          </h2>
        </Rise>
        <Rise progress={progress} index={1}>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-300 sm:text-lg">
            {copy.description}
          </p>
        </Rise>
        <Rise progress={progress} index={2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton href={copy.action.href} variant="accent">
              {copy.action.label}
            </MagneticButton>
            <MagneticButton href="mailto:sales@empayro.com" variant="outline">
              Contact Sales
            </MagneticButton>
          </div>
        </Rise>
      </div>
    </div>
  );
}

function Rise({ progress, index, children }: { progress: MotionValue<number>; index: number; children: ReactNode }) {
  const opacity = useTransform(progress, (p) => askAt(p, index));
  const transform = useTransform(progress, (p) => `translateY(${((1 - askAt(p, index)) * 60).toFixed(1)}px)`);
  // Hidden buttons must not take clicks or keyboard focus.
  const visibility = useTransform(progress, (p) => (askAt(p, index) > 0.05 ? "visible" : "hidden"));
  return <motion.div style={{ opacity, transform, visibility }}>{children}</motion.div>;
}
