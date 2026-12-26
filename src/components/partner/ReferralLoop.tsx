"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type MotionValue, useInView, useMotionValueEvent, useTransform } from "framer-motion";
import { Route } from "lucide-react";
import { between } from "@/components/features/overview/tourTimeline";
import { StableSwap } from "@/components/motion/StableSwap";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { LOOP_STEPS } from "./loopSteps";
import { PaperPlane } from "./PaperPlane";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const COUNT = LOOP_STEPS.length;
/** Where each scene stands in the world: three on top, two below, so the way runs round and comes back. */
const SPOTS = [
  { x: 0, y: 0 },
  { x: 1000, y: 0 },
  { x: 2000, y: 0 },
  { x: 1500, y: 580 },
  { x: 500, y: 580 },
];
const MIDDLE = { x: 1000, y: 268 };
const SCENE = { width: 600, height: 440 };
const WORLD = { width: 2700, height: 1110 };
const BEND = 210;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** The way from scene i to the next: out over the top on the way there, under the bottom on the way back. */
const wayOf = (i: number) => {
  const from = SPOTS[i];
  const to = SPOTS[(i + 1) % COUNT];
  const bend = i < 2 ? -BEND : i === 3 ? BEND : 0;
  return { from, to, over: { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 + bend * 2 } };
};
const WAYS = SPOTS.map((_, i) => wayOf(i));
const onWay = (i: number, t: number) => {
  const { from, over, to } = WAYS[i];
  const along = (axis: "x" | "y") => mix(mix(from[axis], over[axis], t), mix(over[axis], to[axis], t), t);
  const turn = (axis: "x" | "y") => mix(over[axis] - from[axis], to[axis] - over[axis], t);
  return { x: along("x"), y: along("y"), angle: (Math.atan2(turn("y"), turn("x")) * 180) / Math.PI };
};

/** Rests at every scene, then travels on. After the last one, the camera pulls back over the whole loop. */
const legOf = (v: number) => {
  // The spring behind the scroll can dip a little below 0.
  const u = Math.max(0, Math.min(v * (COUNT + 1), COUNT + 0.999));
  const i = Math.floor(u);
  return { i, t: i < COUNT ? between(u - i, 0.48, 1) : 0 };
};

const Heading = () => (
  <div className="text-center">
    <Eyebrow icon={Route}>How it works</Eyebrow>
    <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl lg:[@media(max-height:800px)]:text-4xl">One introduction. We do the rest.</h2>
  </div>
);

/** A camera flies along one referral, from the application to the money, and ends above the whole loop. */
export function ReferralLoop() {
  const wide = useIsDesktop(1024);
  const reduce = useReducedMotion();
  return wide && !reduce ? <Flight /> : <StepList still={!!reduce} />;
}

function Flight() {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 1500, height: 420 });
  const [active, setActive] = useState(0);
  const p = usePinnedProgress(ref);
  const whole = active === COUNT;

  useEffect(() => {
    if (!stage.current) return;
    const watch = new ResizeObserver(([{ contentRect }]) => setSize({ width: contentRect.width, height: contentRect.height }));
    watch.observe(stage.current);
    return () => watch.disconnect();
  }, []);
  useMotionValueEvent(p, "change", (v) => {
    const { i, t } = legOf(v);
    setActive(t > 0.5 ? i + 1 : i);
  });

  const camera = useTransform(p, (v) => {
    const { i, t } = legOf(v);
    const near = Math.min(1.3, size.height / SCENE.height);
    const far = Math.min(size.width / WORLD.width, size.height / WORLD.height);
    const spot = (k: number) => (k < COUNT ? { ...SPOTS[k], scale: near } : { ...MIDDLE, scale: far });
    const [a, b] = [spot(i), spot(Math.min(i + 1, COUNT))];
    // In between, the camera rises and leans into the turn.
    const lift = Math.sin(Math.PI * t);
    const lean = lift > 0.001 ? `perspective(1500px) rotateX(${(lift * 34).toFixed(2)}deg) rotateZ(${(lift * (i % 2 ? 7 : -7)).toFixed(2)}deg) ` : "";
    const scale = mix(a.scale, b.scale, t) * (1 - (i === COUNT - 1 ? 0 : 0.4) * lift);
    return `${lean}scale(${scale.toFixed(4)}) translate(${-mix(a.x, b.x, t).toFixed(1)}px, ${-mix(a.y, b.y, t).toFixed(1)}px)`;
  });
  const plane = useTransform(p, (v) => {
    const { i, t } = legOf(v);
    const { x, y, angle } = onWay(Math.min(i, COUNT - 1), t);
    return `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${angle.toFixed(1)}deg) scale(3.4)`;
  });
  const planeOpacity = useTransform(p, (v) => {
    const { i, t } = legOf(v);
    return i < COUNT - 1 ? between(t, 0.03, 0.14) * (1 - between(t, 0.86, 0.97)) : 0;
  });

  return (
    <section ref={ref} className="relative border-t border-line" style={{ height: `${(COUNT + 1) * 85 + 60}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col items-center overflow-hidden pt-[6.25rem] pb-6">
        <Heading />
        <div ref={stage} className="relative mt-3 min-h-0 w-full flex-1 overflow-hidden [mask-image:linear-gradient(transparent,#000_5%,#000_95%,transparent)]">
          <motion.div className="absolute top-1/2 left-1/2 h-0 w-0" style={{ transform: camera }}>
            <svg aria-hidden className="absolute h-px w-px overflow-visible" fill="none" strokeLinecap="round">
              {WAYS.map(({ from, over, to }, i) => {
                const d = `M${from.x} ${from.y}Q${over.x} ${over.y} ${to.x} ${to.y}`;
                return (
                  <g key={i}>
                    <path d={d} stroke="#17607f" strokeOpacity="0.28" strokeWidth="7" strokeDasharray="4 22" />
                    <Trail d={d} p={p} index={i} />
                  </g>
                );
              })}
            </svg>
            <ol>
              {LOOP_STEPS.map(({ label, who, title, text, Scene }, i) => (
                <li key={label} className="absolute w-[37.5rem] -translate-x-1/2 -translate-y-1/2" style={{ left: SPOTS[i].x, top: SPOTS[i].y + 18 }}>
                  <span className="sr-only">
                    {title}. {text}
                  </span>
                  <div aria-hidden className={cn("transition-opacity duration-500", i === active || whole ? "opacity-100" : "opacity-30")}>
                    <Scene on={active >= i} />
                  </div>
                  <span aria-hidden className={cn("absolute bottom-full left-1/2 flex origin-bottom -translate-x-1/2 items-center gap-2 rounded-full py-1 pr-4 pl-1 font-bold whitespace-nowrap text-[#fff] transition-[scale,translate] duration-700", whole ? "translate-y-2 scale-[2.1]" : "translate-y-3.5", who === "You" ? "bg-[#b4532f]" : "bg-[#17607f]")}>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#fff] text-[#12222c]">{i + 1}</span>
                    {whole ? `${who}: ${label === "We set it up" ? "Set it up" : label === "Get your link" ? "Send the link" : label}` : who}
                  </span>
                </li>
              ))}
            </ol>
            <motion.svg aria-hidden className="absolute top-0 left-0 h-px w-px overflow-visible" style={{ transform: plane, opacity: planeOpacity }}>
              <PaperPlane />
            </motion.svg>
          </motion.div>
        </div>

        <StableSwap
          activeKey={active}
          className="mt-3 w-full max-w-3xl px-6 text-center"
          items={[...LOOP_STEPS, { title: "You do two small things. We do the rest.", text: "Apply once, then introduce a business. The review, the demo, and the setup are on us." }].map(({ title, text }, i) => ({
            key: i,
            node: (
              <>
                <p className="heading-display text-2xl font-bold text-navy xl:text-3xl">{title}</p>
                <p className="mt-1 text-base text-balance text-muted xl:text-lg">{text}</p>
              </>
            ),
          }))}
        />
        <ol aria-hidden className="mt-4 flex w-full max-w-3xl gap-3 px-6">
          {LOOP_STEPS.map(({ label }, i) => (
            <li key={label} className={cn("flex-1 text-center text-sm font-bold transition-colors duration-500", i <= active ? "text-navy" : "text-muted")}>
              <span className="mb-1.5 block h-1.5 overflow-hidden rounded-full bg-ink/10">
                <span className={cn("block h-full origin-left rounded-full bg-[#17607f] transition-[scale] duration-500", i <= active ? "scale-x-100" : "scale-x-0")} />
              </span>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The part of a way that is behind the plane. */
function Trail({ d, p, index }: { d: string; p: MotionValue<number>; index: number }) {
  const pathLength = useTransform(p, (v) => {
    const { i, t } = legOf(v);
    return i > index ? 1 : i === index ? t : 0;
  });
  const opacity = useTransform(pathLength, (v) => (v > 0.01 ? 1 : 0));
  return <motion.path d={d} stroke="#3f8cb5" strokeWidth="8" style={{ pathLength, opacity }} />;
}

const StepList = ({ still }: { still: boolean }) => (
  <section className="section-shell border-t border-line">
    <Container>
      <Heading />
      <ol className="mx-auto mt-10 grid max-w-[37.5rem] grid-cols-1 gap-14">
        {LOOP_STEPS.map((step, i) => (
          <Step key={step.label} step={step} number={i + 1} still={still} />
        ))}
      </ol>
    </Container>
  </section>
);

function Step({ step: { who, title, text, Scene }, number, still }: { step: (typeof LOOP_STEPS)[number]; number: number; still: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.45 });
  return (
    <li ref={ref} className="text-center">
      <span className={cn("inline-flex items-center gap-2 rounded-full py-1 pr-4 pl-1 font-bold text-[#fff]", who === "You" ? "bg-[#b4532f]" : "bg-[#17607f]")}>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#fff] text-[#12222c]">{number}</span>
        {who}
      </span>
      <h3 className="heading-display mt-3 text-2xl font-bold text-balance text-navy">{title}</h3>
      <p className="mt-1.5 mb-5 leading-relaxed text-balance text-muted">{text}</p>
      <Scene key={still ? "still" : "live"} on={still || seen} />
    </li>
  );
}
