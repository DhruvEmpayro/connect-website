"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageSquare, ShieldCheck, Users, Video, MessagesSquare } from "lucide-react";
import { HeroHeadline } from "@/components/home/HeroHeadline";
import { Aurora } from "@/components/motion/Aurora";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EASE } from "@/components/motion/tokens";
import { useSplashDone } from "@/hooks/useSplashDone";
import { OfferChip } from "@/components/offer/OfferChip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const TRUST = [
  { label: "Direct & Group Messaging", icon: MessageSquare },
  { label: "Voice & Video Meetings", icon: Video },
  { label: "Smart Collaboration", icon: Users },
  { label: "Secure File Sharing", icon: ShieldCheck },
];

/** The headline alone, in the middle of the first screen: its letters fly in, and it drifts back as the page scrolls. */
export function Hero({ offerOpen = false }: { offerOpen?: boolean }) {
  const reduce = useReducedMotion();
  const started = useSplashDone();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0.1, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const rise = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 24 },
    animate: started || reduce ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    // As tall as the screen below the floating navbar, whose space is these same heights.
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden py-10 sm:min-h-[calc(100svh-5.75rem)] md:min-h-[calc(100svh-6.5rem)]"
    >
      <Aurora />
      <motion.div style={reduce ? undefined : { opacity, scale }} className="relative mx-auto w-full max-w-6xl px-4 text-center">
        <motion.div {...rise(0.1)} className="mb-6">
          <Eyebrow icon={MessagesSquare}>Workplace communication</Eyebrow>
        </motion.div>
        <HeroHeadline />
        <motion.p {...rise(0.75)} className="mx-auto mt-6 max-w-2xl text-base text-balance leading-relaxed text-muted sm:text-lg">
          Messaging, meetings, and files in one secure workplace platform.
        </motion.p>
        <motion.div {...rise(0.9)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton href="/pricing">View Pricing</MagneticButton>
          <MagneticButton href="/contact" variant="light">
            Book a Demo
          </MagneticButton>
        </motion.div>
        <motion.div {...rise(1)}>
          <OfferChip href="#launch-offer" initialOpen={offerOpen} className="mt-6" />
        </motion.div>
        {/* Index of what's inside: spaced capitals between hairlines */}
        <motion.ul {...rise(1.05)} className="mx-auto mt-8 flex w-fit max-w-full flex-wrap items-center justify-center border-y border-line py-3">
          {TRUST.map(({ label, icon: Icon }) => (
            <li key={label} className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-ink/65 uppercase sm:px-4 sm:not-last:border-r sm:not-last:border-line">
              <Icon className="h-3.5 w-3.5 text-orange-500" aria-hidden />
              {label}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
