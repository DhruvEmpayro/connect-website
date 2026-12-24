"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, MonitorPlay } from "lucide-react";
import { PhoneDemo } from "@/components/features/demos/PhoneDemo";
import { CapabilityList } from "@/components/features/detail/CapabilityList";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { tourPages } from "@/components/features/overview/tourPages";
import type { FeatureDetailSlug } from "@/config/features";
import type { Story } from "@/config/featureStories";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Cap = Story["capabilities"][number];

/** One glow colour per chapter, cycling. */
const HUES = ["#1f1d1a", "#0ea5e9", "#8b5cf6", "#10b981", "#3a352f", "#ec4899", "#6366f1", "#14b8a6"];

/** Wide screens get each capability with its own wide live screen; smaller ones and reduced motion get each text followed by its demo. */
export function CapabilityShowcase({ story, slug }: { story: Story; slug: FeatureDetailSlug }) {
  const wide = useIsDesktop(1024);
  const reduce = useReducedMotion();
  return wide && !reduce ? <CapabilityList caps={story.capabilities} accent={tourPages.find((page) => page.slug === slug)!.accent} /> : <StackedCapabilities caps={story.capabilities} reduce={!!reduce} />;
}

function StackedCapabilities({ caps, reduce }: { caps: Cap[]; reduce: boolean }) {
  return (
    <section className="section-shell relative !pb-6 sm:!pb-8">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow icon={MonitorPlay}>See it in action</Eyebrow>
          <h2 className="heading-display mt-5 text-3xl font-bold text-navy sm:text-5xl">Every capability, live.</h2>
          <p className="mt-4 text-muted">{caps.length} things your team will use every day, each one working in the real app.</p>
        </div>
        <div className="mt-12 space-y-14">
          {caps.map((cap, i) => (
            <StackedChapter key={cap.title} cap={cap} index={i} total={caps.length} reduce={reduce} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function StackedChapter({ cap, index, total, reduce }: { cap: Cap; index: number; total: number; reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.2 });
  const hue = HUES[index % HUES.length];
  return (
    <article ref={ref}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={shown ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <span className="text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: hue }}>
          Capability {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <h3 className="heading-display mt-2 text-2xl font-bold text-navy">{cap.title}</h3>
        <p className="mt-2 text-muted">{cap.text}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {cap.bullets.map((b) => (
            <li key={b} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[13px] font-medium text-navy">
              <Check className="h-3.5 w-3.5" style={{ color: hue }} />
              {b}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div
        className="relative mt-6"
        initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
        animate={shown ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-4 rounded-[2rem] blur-2xl"
          style={{ background: `radial-gradient(60% 60% at 50% 50%, ${hue}30, transparent 70%)` }}
        />
        <div className="relative">{shown ? <PhoneDemo id={cap.demo} /> : <div className="aspect-[560/440]" />}</div>
      </motion.div>
    </article>
  );
}
