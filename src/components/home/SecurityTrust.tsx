"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SecurityChat } from "@/components/home/SecurityChat";
import { cardAt, SAFEGUARDS } from "@/components/home/securityStory";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useStillLayout } from "@/hooks/useStillLayout";

const INTRO = "Company chats, files, and calls stay in one workspace that your company manages, not in personal apps.";

export function SecurityTrust() {
  return useStillLayout() ? <StillChat /> : <ChatStory />;
}

/** Pinned scroll story: four safeguards happen, one after another, inside a Connect chat window. */
function ChatStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  /** How many safeguards have been shown. */
  const [shown, setShown] = useState(0);
  useMotionValueEvent(p, "change", (v) => setShown(SAFEGUARDS.filter((_, i) => cardAt(v, i) > 0.3).length));

  return (
    <section ref={ref} className="relative h-[360svh]">
      <div className="sticky top-0 flex h-svh flex-col items-center overflow-hidden px-4 pt-[6.5rem] pb-5 [--d:min(calc(100svh-27.5rem),86vw)] max-lg:[@media(max-height:700px)]:pt-[5.5rem] max-lg:[@media(max-height:700px)]:[--d:max(8rem,calc(100svh-29.5rem))] sm:px-6 lg:pt-[7rem] lg:[--d:min(calc(100svh-23rem),30rem)] lg:[@media(max-height:740px)]:[--d:calc(100svh-18.5rem)]">
        <Heading />
        <div className="grid min-h-0 w-full max-w-7xl flex-1 place-items-center content-start gap-5 pt-5 lg:grid-cols-[1fr_auto_1fr] lg:content-center lg:gap-12 lg:pt-0">
          <div className="hidden h-[var(--d)] flex-col items-end justify-between lg:flex">
            <SafeguardCard index={0} progress={p} />
            <SafeguardCard index={3} progress={p} />
          </div>
          <SecurityChat progress={p} />
          <div className="hidden h-[var(--d)] flex-col items-start justify-between lg:flex">
            <SafeguardCard index={1} progress={p} />
            <SafeguardCard index={2} progress={p} />
          </div>
          {/* Phones: one safeguard at a time, under the window */}
          <motion.div
            key={shown}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="max-w-sm text-center lg:hidden"
          >
            {shown ? <SafeguardText index={shown - 1} /> : <p className="text-sm text-muted">{INTRO}</p>}
          </motion.div>
        </div>
        <SecurityLink />
      </div>
    </section>
  );
}

/** Slides out from the chat window as its safeguard starts, then stays. */
function SafeguardCard({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const from = index === 0 || index === 3 ? 60 : -60;
  const opacity = useTransform(progress, (p) => cardAt(p, index));
  const x = useTransform(progress, (p) => (1 - cardAt(p, index)) * from);
  return (
    <motion.div style={{ opacity, x }} className="w-full max-w-[20rem] rounded-3xl border border-border bg-white p-3.5 shadow-[var(--shadow-soft)] xl:p-5">
      <SafeguardText index={index} />
    </motion.div>
  );
}

function SafeguardText({ index }: { index: number }) {
  const { title, text, icon: Icon } = SAFEGUARDS[index];
  return (
    <>
      <h3 className="flex items-center justify-center gap-2 text-lg font-semibold text-navy lg:justify-start lg:max-xl:text-base">
        <Icon className="h-5 w-5 shrink-0 text-[#17607f]" /> {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted lg:max-xl:text-[13px] lg:max-xl:leading-snug">{text}</p>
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

/** Reduced motion: the chat window with all four safeguards listed under it. */
function StillChat() {
  const done = useMotionValue(0);
  return (
    <section className="section-shell [--d:min(24rem,86vw)]">
      <Container className="flex flex-col items-center gap-10">
        <Heading />
        <SecurityChat progress={done} />
        <div className="grid gap-5 sm:grid-cols-2">
          {SAFEGUARDS.map(({ title }, i) => (
            <div key={title} className="rounded-3xl border border-border bg-white p-5">
              <SafeguardText index={i} />
            </div>
          ))}
        </div>
        <SecurityLink />
      </Container>
    </section>
  );
}
