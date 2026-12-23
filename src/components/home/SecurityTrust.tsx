"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SecurityVault } from "@/components/home/SecurityVault";
import { lockAt, LOCKS } from "@/components/home/securityLocks";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const INTRO = "Company chats, files, and calls stay in one workspace that your company manages, not in personal apps.";

export function SecurityTrust() {
  return useReducedMotion() ? <StillVault /> : <VaultStory />;
}

/** Pinned scroll story: chats and files fly into a vault, the door shuts, and each lock explains one safeguard. */
function VaultStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  /** How many locks have turned. */
  const [locked, setLocked] = useState(0);
  useMotionValueEvent(p, "change", (v) => setLocked(LOCKS.filter((_, i) => lockAt(v, i) > 0.3).length));

  return (
    <section ref={ref} className="relative h-[360svh]">
      <div className="sticky top-0 flex h-svh flex-col items-center overflow-hidden px-4 pt-[6.5rem] pb-5 [--d:min(calc(100svh-27.5rem),70vw)] sm:px-6 lg:pt-[7rem] lg:[--d:min(calc(100svh-23rem),30rem)] lg:[@media(max-height:740px)]:[--d:calc(100svh-18.5rem)]">
        <Heading />
        <div className="grid min-h-0 w-full max-w-7xl flex-1 place-items-center content-start gap-5 pt-5 lg:grid-cols-[1fr_auto_1fr] lg:content-center lg:gap-12 lg:pt-0">
          <div className="hidden h-[var(--d)] flex-col items-end justify-between lg:flex">
            <LockCard index={0} progress={p} />
            <LockCard index={3} progress={p} />
          </div>
          <SecurityVault progress={p} />
          <div className="hidden h-[var(--d)] flex-col items-start justify-between lg:flex">
            <LockCard index={1} progress={p} />
            <LockCard index={2} progress={p} />
          </div>
          {/* Phones: one safeguard at a time, under the vault */}
          <motion.div
            key={locked}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="max-w-sm text-center lg:hidden"
          >
            {locked ? <LockText index={locked - 1} /> : <p className="text-sm text-muted">{INTRO}</p>}
          </motion.div>
        </div>
        <SecurityLink />
      </div>
    </section>
  );
}

/** Slides out from the vault as its lock turns, then stays. */
function LockCard({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const from = index === 0 || index === 3 ? 60 : -60;
  const opacity = useTransform(progress, (p) => lockAt(p, index));
  const x = useTransform(progress, (p) => (1 - lockAt(p, index)) * from);
  return (
    <motion.div style={{ opacity, x }} className="w-full max-w-[20rem] rounded-3xl border border-border bg-white p-5 shadow-[var(--shadow-soft)]">
      <LockText index={index} />
    </motion.div>
  );
}

function LockText({ index }: { index: number }) {
  const { title, text, icon: Icon } = LOCKS[index];
  return (
    <>
      <h3 className="flex items-center justify-center gap-2 text-lg font-semibold text-navy lg:justify-start">
        <Icon className="h-5 w-5 shrink-0 text-emerald-600" /> {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
    </>
  );
}

function Heading() {
  return (
    <div className="text-center">
      <Eyebrow icon={ShieldCheck} className="flex justify-center">Security &amp; Trust</Eyebrow>
      <h2 className="heading-display mt-2 text-3xl leading-[1.08] font-bold text-balance text-navy sm:text-5xl">
        Workplace chat that stays <span className="text-orange-500">under your control</span>
      </h2>
      <p className="mx-auto mt-3 hidden text-lg text-muted lg:block [@media(max-height:740px)]:hidden">{INTRO}</p>
    </div>
  );
}

function SecurityLink() {
  return (
    <MagneticButton href="/security">
      <span className="inline-flex items-center gap-2">
        Read about security <ArrowRight className="h-4 w-4" />
      </span>
    </MagneticButton>
  );
}

/** Reduced motion: the locked vault with all four safeguards listed under it. */
function StillVault() {
  const done = useMotionValue(1);
  return (
    <section className="section-shell [--d:min(22rem,70vw)]">
      <Container className="flex flex-col items-center gap-10">
        <Heading />
        <SecurityVault progress={done} />
        <div className="grid gap-5 sm:grid-cols-2">
          {LOCKS.map(({ title }, i) => (
            <div key={title} className="rounded-3xl border border-border bg-white p-5">
              <LockText index={i} />
            </div>
          ))}
        </div>
        <SecurityLink />
      </Container>
    </section>
  );
}
