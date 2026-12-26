"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useTransform } from "framer-motion";
import { Route } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { CONTACT_STEPS, type ContactStep } from "./contactSteps";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** The flight is drawn on this canvas. Each step hangs under a stop on the path. */
const CANVAS = { w: 1200, h: 430 };
const FLIGHT = "M -800 60 C -600 -60, -360 -110, -160 40 C -60 115, 40 130, 150 90 S 330 0, 450 40 S 640 140, 750 90 S 940 0, 1050 40 S 1240 130, 1400 40 S 1760 -60, 2000 60";
/** The part of the path the plane covers while the section is pinned, and when it passes each stop. */
const FROM = 0.232;
const TO = 0.788;
const STOPS = [
  { x: 150, y: 90, at: 0.2 },
  { x: 450, y: 40, at: 0.4 },
  { x: 750, y: 90, at: 0.59 },
  { x: 1050, y: 40, at: 0.78 },
];

const Heading = () => (
  <div className="text-center">
    <Eyebrow icon={Route}>What happens next</Eyebrow>
    <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-4xl xl:text-5xl">
      From your letter to your team on Connect
    </h2>
  </div>
);

/** What happens after the form is sent: the letter flies past four steps as a paper plane. */
export function ContactJourney() {
  const wide = useIsDesktop(1280);
  const reduce = useReducedMotion();
  return wide && !reduce ? <Flight /> : <StepList />;
}

function Flight() {
  const ref = useRef<HTMLElement>(null);
  const p = usePinnedProgress(ref);
  const [reached, setReached] = useState(0);
  useMotionValueEvent(p, "change", (v) => setReached(STOPS.filter((stop) => v >= stop.at).length));
  const along = useTransform(p, [0, 1], [FROM, TO]);
  const offsetDistance = useTransform(along, (v) => `${(v * 100).toFixed(2)}%`);

  return (
    <section ref={ref} className="relative h-[280svh] border-t border-line">
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-10 overflow-hidden pt-20">
        <Heading />
        <div className="relative left-1/2 shrink-0 -translate-x-1/2" style={{ width: CANVAS.w, height: CANVAS.h }}>
          <svg aria-hidden viewBox={`0 0 ${CANVAS.w} ${CANVAS.h}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round">
            <path d={FLIGHT} stroke="#1f1d1a" strokeOpacity="0.22" strokeWidth="3" strokeDasharray="2 12" />
            <motion.path d={FLIGHT} stroke="#3f8cb5" strokeWidth="4" style={{ pathLength: along }} />
          </svg>
          <ol>
            {CONTACT_STEPS.map((step, i) => (
              <li key={step.title} className="absolute w-[272px]" style={{ left: STOPS[i].x - 136, top: STOPS[i].y }}>
                <Stop on={i < reached} />
                <motion.div
                  className="origin-top"
                  initial={false}
                  animate={{ transform: `perspective(900px) rotateX(${i < reached ? 0 : -92}deg)`, opacity: i < reached ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 110, damping: 9, opacity: { duration: 0.2 } }}
                >
                  <StepCard step={step} index={i} />
                </motion.div>
              </li>
            ))}
          </ol>
          <motion.svg aria-hidden viewBox="0 0 64 64" className="absolute top-0 left-0 z-10 h-20 w-20 drop-shadow-[0_16px_14px_rgba(10,45,65,0.35)]" style={{ offsetPath: `path("${FLIGHT}")`, offsetDistance, offsetRotate: "auto" }}>
            <path d="M2 14 L62 32 L14 34 Z" fill="#fffdf8" stroke="#17607f" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M14 34 L62 32 L22 46 Z" fill="#8fcbe8" stroke="#17607f" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M14 34 L22 46 L18 54 Z" fill="#3f8cb5" />
          </motion.svg>
        </div>
      </div>
    </section>
  );
}

/** The dot on the path and the string its card hangs from. */
const Stop = ({ on }: { on: boolean }) => (
  <div aria-hidden className="flex flex-col items-center">
    <span className={cn("-mt-2.5 h-5 w-5 rounded-full border-4 transition-all duration-500", on ? "scale-125 border-[#3f8cb5] bg-[#fff]" : "border-[#c9c0ae] bg-paper")} />
    <span className={cn("h-9 w-0.5 origin-top bg-[#3f8cb5] transition-transform duration-300", !on && "scale-y-0")} />
  </div>
);

function StepCard({ step: { icon: Icon, title, text, scene }, index }: { step: ContactStep; index: number }) {
  return (
    <div className="rounded-3xl border border-border bg-[#fffdf8] p-4 shadow-[0_34px_60px_-34px_rgba(31,29,26,0.6)]">
      <div aria-hidden className="flex h-24 flex-col justify-center rounded-2xl bg-[linear-gradient(135deg,#d5ecf8,#a8d5eb)] p-3">
        {scene}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs font-bold text-orange-600">
        <Icon className="h-4 w-4" aria-hidden /> Step {index + 1}
      </p>
      <h3 className="mt-1 text-lg leading-snug font-bold text-navy">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}

function StepList() {
  return (
    <section className="section-shell border-t border-line">
      <Container>
        <Heading />
        <ol className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          {CONTACT_STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={(i % 2) * 0.08}>
                <StepCard step={step} index={i} />
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
