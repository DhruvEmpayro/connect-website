"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Check } from "lucide-react";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import { cn } from "@/lib/utils";

/** From one step to the next, in vw. */
const GAP = 46;
/** How far the road swings up and down, in svh. */
const SWING = 9;
/** The road at `u` steps along: low at even steps, high at odd ones. */
const roadAt = (u: number) => Math.cos(Math.PI * u) * SWING;
/** Road drawn from `from` to `to`, in a box where one step is 100 wide and the swing is ±100. */
const road = (from: number, to: number) =>
  Array.from({ length: (to - from) * 20 + 1 }, (_, k) => from + k / 20)
    .map((u, k) => `${k ? "L" : "M"}${(u * 100).toFixed(1)} ${(Math.cos(Math.PI * u) * 100).toFixed(2)}`)
    .join("");

/** Pinned: a ball of light runs along a winding road, and each step opens as it gets there. */
export function StepsJourney({ steps, accent }: { steps: Story["flow"]; accent: string }) {
  const ref = useRef<HTMLElement>(null);
  const last = steps.length - 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const eased = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  // Slows down at every step, so there is time to read it.
  const u = useTransform(eased, (v) => {
    const at = clamp((v - 0.06) / 0.86) * last;
    const step = Math.min(last - 1, Math.floor(at));
    return step + between(at - step, 0.12, 0.88);
  });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(u, "change", (v) => setReached(Math.floor(v + 0.12)));

  const world = useTransform(u, (v) => `translateX(${(-v * GAP).toFixed(3)}vw)`);
  const ball = useTransform(u, (v) => `translate(-50%, -50%) translateY(${roadAt(v).toFixed(3)}svh)`);
  const from = -2;
  const to = last + 2;
  const box = { left: `${from * GAP}vw`, width: `${(to - from) * GAP}vw`, top: `${-SWING}svh`, height: `${SWING * 2}svh` };
  const d = road(from, to);
  // The coloured road ends at the ball: everything behind it, which is always the left half of the screen.
  const line = (stroke: string, width: number) => (
    <svg aria-hidden className="absolute overflow-visible" style={box} viewBox={`${from * 100} -100 ${(to - from) * 100} 200`} preserveAspectRatio="none" fill="none">
      <path d={d} stroke={stroke} strokeWidth={width} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );

  return (
    <section ref={ref} className="relative border-y border-line" style={{ height: `${100 + last * 75}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-x-0 top-[6.75rem] px-4 text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="heading-display mt-4 text-3xl font-bold text-navy sm:text-5xl lg:[@media(max-height:800px)]:text-4xl">From first message to done.</h2>
        </div>

        <div className="absolute inset-x-0 top-[calc(50%+4rem)]">
          <motion.div className="absolute left-1/2 will-change-transform" style={{ transform: world }}>
            {line("rgba(31,29,26,0.14)", 3)}
          </motion.div>
          <div aria-hidden className="absolute -top-[50svh] left-0 h-svh w-1/2 overflow-hidden">
            <motion.div className="absolute top-1/2 left-full will-change-transform" style={{ transform: world }}>
              {line(accent, 6)}
            </motion.div>
          </div>
          <motion.ol className="absolute left-1/2 will-change-transform" style={{ transform: world }}>
            {steps.map((step, i) => (
              <Stop key={step.title} step={step} index={i} last={i === last} on={i <= reached} accent={accent} u={u} />
            ))}
          </motion.ol>
          <motion.div aria-hidden className="absolute left-1/2 h-12 w-12 rounded-full" style={{ transform: ball, background: `radial-gradient(circle at 35% 30%, #fff, ${accent} 60%)`, boxShadow: `0 0 0 8px ${accent}26, 0 0 50px 12px ${accent}66` }} />
        </div>
      </div>
    </section>
  );
}

function Stop({ step, index, last, on, accent, u }: { step: Story["flow"][number]; index: number; last: boolean; on: boolean; accent: string; u: MotionValue<number> }) {
  // The road is low at even steps, so their card stands above it; odd ones hang below.
  const above = index % 2 === 0;
  const open = (v: number) => between(v - index, index ? -0.42 : -1, index ? -0.04 : -0.5);
  const transform = useTransform(u, (v) => {
    const away = 1 - open(v);
    return away === 0 ? "none" : `perspective(1000px) rotateX(${(above ? -1 : 1) * away * 100}deg) scale(${1 - away * 0.3})`;
  });
  const opacity = useTransform(u, (v) => Math.min(1, open(v) * 2));
  // The big number is on the other side of the road. It moves slower than the card, as if it stood further back.
  const drift = useTransform(u, (v) => `translateX(calc(-50% + ${((v - index) * 14).toFixed(2)}vw))`);

  return (
    <li className="absolute" style={{ left: `${index * GAP}vw`, top: `${roadAt(index)}svh` }}>
      <motion.span aria-hidden className={cn("heading-display absolute left-0 text-[23svh] leading-none font-extrabold select-none", above ? "top-[1svh]" : "bottom-[1svh]")} style={{ transform: drift, color: accent, opacity: 0.09 }}>
        {index + 1}
      </motion.span>
      {on ? <motion.span aria-hidden className="absolute -top-10 -left-10 h-20 w-20 rounded-full border-2" style={{ borderColor: accent }} initial={{ scale: 0.4, opacity: 0.9 }} animate={{ scale: 3.4, opacity: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} /> : null}
      <span aria-hidden className="absolute -top-3 -left-3 h-6 w-6 rounded-full border-4 bg-[#fff] transition-colors duration-500" style={{ borderColor: on ? accent : "#cfc8ba" }} />
      <div className={cn("absolute -left-52 w-[26rem]", above ? "bottom-14" : "top-14")}>
        <motion.div className={cn("rounded-3xl border border-border bg-[#fff] px-7 py-6 text-center shadow-[0_30px_60px_-30px_rgba(31,29,26,0.45)]", above ? "origin-bottom" : "origin-top")} style={{ transform, opacity }}>
          <p className="flex items-center justify-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase" style={{ color: accent }}>
            {last ? <Check className="h-4 w-4" strokeWidth={3} /> : null} Step {index + 1}
          </p>
          <h3 className="heading-display mt-2 text-2xl font-bold text-navy">{step.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.text}</p>
        </motion.div>
      </div>
    </li>
  );
}
