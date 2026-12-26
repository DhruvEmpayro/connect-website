"use client";

import { useRef, useState } from "react";
import { motion, motionValue, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { Database, Lock } from "lucide-react";
import { between } from "@/components/features/overview/tourTimeline";
import { Container } from "@/components/ui/Container";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STEPS = [
  { title: "Riya sends a message", text: "She signs in first. Her company can also ask for a two-factor code." },
  { title: "It travels encrypted", text: "The connection between her app and Connect is protected with TLS." },
  { title: "It is stored encrypted", text: "The text is locked with AES-256-GCM, in a database that belongs only to her company." },
  { title: "Arjun reads it", text: "Connect checks that he is in the chat, then opens the message for him." },
];
const PLAIN = "Q3 numbers are final. Sharing them at 4 pm.";
const CIPHER = "9fK2xQ7vLm0Zt+aW8rJcE1uYh5Bn3sDpG6oTi4RkXe==";

/** Where a reader who prefers reduced motion sees the message: stored. */
const STORED = motionValue(0.6);

/** One message crosses the page. Inside the encrypted band the same bubble is unreadable. */
export function MessageJourney() {
  return useReducedMotion() ? (
    <Container className="pt-10 pb-16">
      <Scene p={STORED} step={2} />
    </Container>
  ) : (
    <Pinned />
  );
}

function Pinned() {
  const track = useRef<HTMLDivElement>(null);
  const p = usePinnedProgress(track);
  const [step, setStep] = useState(0);
  useMotionValueEvent(p, "change", (v) => setStep(v < 0.2 ? 0 : v < 0.46 ? 1 : v < 0.76 ? 2 : 3));
  return (
    <div ref={track} className="mt-10 mb-16 h-[300svh]">
      {/* It stops below the menu, or nearer the middle on tall screens. */}
      <div className="sticky top-[max(5.5rem,calc(50svh-19rem))]">
        <Container>
          <Scene p={p} step={step} />
        </Container>
      </div>
    </div>
  );
}

function Scene({ p, step }: { p: MotionValue<number>; step: number }) {
  // It rests on the sender's side, in the middle of the band, and on the reader's side.
  const at = useTransform(p, (v) => (between(v, 0.1, 0.46) + between(v, 0.72, 0.92)) / 2);
  const line = useTransform(p, (v) => Math.min(1, Math.max(0, v)));
  return (
    <div className="mx-auto max-w-6xl">
      {/* The path runs down on phones and across on wide screens. */}
      <div aria-hidden className="@container-size relative h-[60svh] max-h-[34rem] min-h-[26rem] overflow-hidden rounded-[2rem] border border-border bg-[#fff] lg:h-[46svh] lg:max-h-[26rem] lg:min-h-0">
        <Person name="Riya" note="Sales, on her phone" className="top-4 left-5 lg:top-8 lg:left-8" />
        <Person name="Arjun" note="Finance, on his laptop" className="right-5 bottom-4 lg:right-8 lg:bottom-8" />
        <Bubble at={at} text={PLAIN} className="bg-[#17607f] text-[#fff]" />

        <div className="absolute inset-x-0 top-[32cqh] h-[36cqh] overflow-hidden bg-[#12303d] lg:inset-x-auto lg:inset-y-0 lg:left-[30cqw] lg:h-auto lg:w-[40cqw]">
          <p className="absolute inset-x-0 top-3 flex items-center justify-center gap-2 text-sm font-semibold text-[#fff] lg:top-8">
            <Lock className="h-4 w-4 text-[#8fcbe8]" /> Encrypted
          </p>
          <p className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 text-sm text-[#fff]/75 lg:bottom-8">
            <Database className="h-4 w-4 text-[#8fcbe8]" /> Her company’s own database
          </p>
          {/* The same stage again, seen through the band: here the message is unreadable. */}
          <div className="absolute top-[-32cqh] left-0 h-[100cqh] w-[100cqw] lg:top-0 lg:left-[-30cqw]">
            <Bubble at={at} text={CIPHER} className="bg-[#8fcbe8] font-mono break-all text-[#12303d]" />
          </div>
        </div>
      </div>

      <div className="relative mt-6 h-0.5 bg-border lg:mt-8">
        <motion.div className="absolute inset-0 origin-left bg-[#17607f]" style={{ scaleX: line }} />
      </div>
      <ol className="mt-5 grid lg:grid-cols-4 lg:gap-8">
        {STEPS.map(({ title, text }, i) => (
          <li key={title} className={cn("transition-opacity duration-500 max-lg:[grid-area:1/1]", step === i ? "opacity-100" : "opacity-0 lg:opacity-100")}>
            <h3 className={cn("font-bold transition-colors duration-500 sm:text-lg", step === i ? "text-[#17607f]" : "text-navy")}>{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

const Person = ({ name, note, className }: { name: string; note: string; className: string }) => (
  <div className={cn("absolute flex items-center gap-3", className)}>
    <span className="heading-display grid h-11 w-11 place-items-center rounded-full bg-[#dcebf2] text-lg font-bold text-[#17607f]">{name[0]}</span>
    <span className="text-sm leading-tight">
      <span className="block font-bold text-navy">{name}</span>
      <span className="text-muted">{note}</span>
    </span>
  </div>
);

/** Starts beside the sender (at 0) and ends beside the reader (at 1), always by the same path. */
const BUBBLE = "absolute flex h-16 w-60 items-center rounded-3xl px-5 text-base leading-snug font-semibold lg:h-24 lg:w-[24cqw] lg:text-lg";
const PATH =
  "top-[calc(4.25rem+var(--at)*(100cqh-12.5rem))] left-[calc(1.25rem+var(--at)*(100cqw-17.5rem))] lg:top-[calc(50cqh-3rem)] lg:left-[calc(3cqw+var(--at)*70cqw)]";

function Bubble({ at, text, className }: { at: MotionValue<number>; text: string; className: string }) {
  return (
    <motion.div className={cn(BUBBLE, PATH, className)} style={{ "--at": at } as never}>
      {text}
    </motion.div>
  );
}
