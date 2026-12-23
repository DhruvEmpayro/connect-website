"use client";

import { memo, startTransition, useDeferredValue, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { Check, MonitorPlay } from "lucide-react";
import { FillPictures } from "@/components/connect-ui/ConnectWindowPicture";
import { Demo } from "@/components/features/demos";
import { DemoStill } from "@/components/features/demos/primitives";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";

type Cap = Story["capabilities"][number];

/*
 * Timeline, in units of one capability: LEAD for the heading while the first screen rolls in,
 * then each one plays, and from TURN to 1 the cube rolls on to the next.
 */
const LEAD = 0.6;
const TURN = 0.6;
/** Where the buttons land. */
const REST = 0.35;

/** The side facing the viewer, with the way to the next one as a fraction. Before the start the first side is still tilted. */
const frontAt = (u: number, count: number) => {
  if (u < 0) return -0.4 * (1 - between(u, -LEAD, -0.05));
  const i = Math.min(count - 1, Math.floor(u));
  return i === count - 1 ? i : i + between(u - i, TURN, 1);
};

/** The app is one big cube with a capability on every side. Scrolling rolls it forward to the next one. */
export function CapabilityCube({ caps, accent }: { caps: Cap[]; accent: string }) {
  const ref = useRef<HTMLElement>(null);
  const count = caps.length;
  const total = LEAD + count - 0.25;
  const p = usePinnedProgress(ref);
  const u = useTransform(p, (v) => v * total - LEAD);
  const [front, setFront] = useState(0);
  useMotionValueEvent(u, "change", (v) => setFront(Math.max(0, Math.round(frontAt(v, count)))));

  // Preparing a screen is slow, so they are made one by one while the section is still on its way.
  const playing = useDeferredValue(front);
  const coming = useInView(ref, { margin: "400% 0px", once: true });
  const [made, setMade] = useState(0);
  useEffect(() => {
    if (!coming || made >= count) return;
    const id = setTimeout(() => startTransition(() => setMade(made + 1)), 200);
    return () => clearTimeout(id);
  }, [coming, made, count]);

  const headingOpacity = useTransform(u, (v) => 1 - between(v, -0.35, -0.12));
  const headingTransform = useTransform(u, (v) => `translateY(${(between(v, -0.35, -0.12) * -30).toFixed(1)}px)`);
  // The heading needs more room than a capability's title, so the cube starts lower.
  const stage = useTransform(u, (v) => {
    const away = 1 - between(v, -LEAD, -0.05);
    return away === 0 ? "none" : `translateY(${(away * 7).toFixed(3)}rem)`;
  });

  const goTo = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + ((el.offsetHeight - window.innerHeight) * (LEAD + i + REST)) / total);
  };

  return (
    <section ref={ref} className="relative" style={{ height: `${100 + total * 80}svh` }}>
      {/* --h and --w are the size of a side; wide screens keep room beside it for the points. */}
      <div className="sticky top-0 h-svh overflow-hidden [--h:min(calc(100svh-15.75rem),calc((100vw-8rem)/1.4035))] [--w:calc(var(--h)*1.4035)] xl:[--h:min(calc(100svh-15.75rem),calc((100vw-38rem)/1.4035))]">
        <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(60% 55% at 50% 60%, ${accent}33, transparent 70%)` }} />

        <motion.div className="absolute inset-x-0 top-[6.5rem] px-4 text-center" style={{ opacity: headingOpacity, transform: headingTransform }}>
          <Eyebrow icon={MonitorPlay}>See it in action</Eyebrow>
          <h2 className="heading-display mt-3 text-5xl font-bold text-navy xl:text-6xl">Every capability, live.</h2>
          <p className="mt-2 text-muted">{count} things your team will use every day, each one working in the real app.</p>
        </motion.div>

        <div className="absolute inset-x-0 top-[6.25rem] grid px-6">
          {caps.map((cap, i) => (
            <CapText key={cap.title} cap={cap} index={i} last={i === count - 1} u={u} />
          ))}
        </div>

        <motion.div className="absolute top-[12.25rem] left-1/2 -ml-[calc(var(--w)/2)] h-(--h) w-(--w)" style={{ transform: stage }}>
          {caps.map((cap, i) => (
            <Points key={cap.title} cap={cap} index={i} last={i === count - 1} accent={accent} u={u} />
          ))}
          {caps.map((cap, i) => (
            <Side key={cap.title} cap={cap} index={i} count={count} live={i === front} ready={i < made || Math.abs(i - playing) < 2} still={i !== playing} u={u} />
          ))}
        </motion.div>

        <nav aria-label="Capabilities" className="absolute inset-x-0 bottom-1.5 z-30 mx-auto flex w-max gap-1.5">
          {caps.map((cap, i) => (
            <button key={cap.title} type="button" onClick={() => goTo(i)} aria-label={`Show ${cap.title}`} aria-current={i === front ? "step" : undefined} className="focus-ring flex h-6 cursor-pointer items-center rounded-full">
              <span className={cn("h-1.5 rounded-full transition-all duration-500", i === front ? "w-12" : "w-6 opacity-40 hover:opacity-80")} style={{ background: accent }} />
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

/** One side of the cube. The next one waits underneath and rolls up into view. */
function Side({ cap, index, count, live, ready, still, u }: { cap: Cap; index: number; count: number; live: boolean; ready: boolean; still: boolean; u: MotionValue<number> }) {
  const place = useTransform(u, (v) => index - frontAt(v, count));
  const transform = useTransform(place, (v) => {
    if (v === 0) return "none";
    // Half-way round, the cube also moves back a little, so its edge does not hit the viewer.
    const back = Math.sin(Math.PI * Math.min(1, Math.abs(v))) * 0.35;
    return `perspective(1900px) translateZ(calc(var(--h) * ${(-0.5 - back).toFixed(4)})) rotateX(${(v * -90).toFixed(3)}deg) translateZ(calc(var(--h) * 0.5))`;
  });
  const visibility = useTransform(place, (v) => (Math.abs(v) < 0.99 ? "visible" : "hidden"));
  const zIndex = useTransform(place, (v) => (Math.abs(v) < 0.5 ? 20 : 10));
  const shade = useTransform(place, (v) => Math.min(1, Math.abs(v)) * 0.6);

  return (
    <motion.article inert={!live} className="absolute inset-0 overflow-hidden rounded-[18px] bg-[#fff] shadow-[0_40px_90px_-40px_rgba(31,29,26,0.6)] will-change-transform" style={{ transform, visibility, zIndex }}>
      {ready ? <FittedDemo id={cap.demo} still={still} /> : null}
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-[#0b1420]" style={{ opacity: shade }} />
    </motion.article>
  );
}

/** Demos are drawn at this width, then sized to fill the side. */
const DEMO_WIDTH = 800;

const FittedDemo = memo(function FittedDemo({ id, still }: { id: Cap["demo"]; still: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      if (box.current && content.current?.offsetHeight) setScale(Math.min(box.current.offsetWidth / DEMO_WIDTH, box.current.offsetHeight / content.current.offsetHeight));
    });
    if (box.current) observer.observe(box.current);
    if (content.current) observer.observe(content.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={box} className="absolute inset-0">
      <div ref={content} className="absolute top-1/2 left-1/2 grid grid-cols-1" style={{ width: DEMO_WIDTH, transform: `translate(-50%, -50%) scale(${scale})` }}>
        <DemoStill.Provider value={still}>
          <FillPictures.Provider value={true}>
            <Demo id={id} />
          </FillPictures.Provider>
        </DemoStill.Provider>
      </div>
    </div>
  );
});

/** 0 before a capability, 1 while it is in front, 0 after it. */
const shownAt = (u: number, index: number, last: boolean, delay = 0) => between(u - index, -0.12 + delay, 0.04 + delay) * (last ? 1 : 1 - between(u - index, TURN, TURN + 0.12));

function CapText({ cap, index, last, u }: { cap: Cap; index: number; last: boolean; u: MotionValue<number> }) {
  const opacity = useTransform(u, (v) => shownAt(v, index, last));
  const visibility = useTransform(opacity, (v) => (v > 0 ? "visible" : "hidden"));
  // Rolls the same way as the cube.
  const transform = useTransform(u, (v) => {
    const away = 1 - shownAt(v, index, last);
    return away === 0 ? "none" : `perspective(700px) translateY(${(away * (v < index + 0.3 ? 28 : -28)).toFixed(2)}px) rotateX(${(away * (v < index + 0.3 ? -70 : 70)).toFixed(2)}deg)`;
  });
  return (
    <motion.div className="text-center [grid-area:1/1]" style={{ opacity, visibility, transform }}>
      <h3 className="heading-display text-4xl leading-[1.1] font-bold text-navy xl:text-5xl lg:[@media(max-height:800px)]:text-4xl">{cap.title}</h3>
      <p className="mx-auto mt-1.5 max-w-6xl text-base leading-snug text-balance text-muted">{cap.text}</p>
    </motion.div>
  );
}

/** Beside the app on wide screens: one on the left, one on the right, one on the left again. On its lower edge otherwise. */
const SPOTS = ["xl:right-[calc(100%+2rem)] xl:top-[14%]", "xl:left-[calc(100%+2rem)] xl:top-[38%]", "xl:right-[calc(100%+2rem)] xl:top-[62%]"];

function Points({ cap, index, last, accent, u }: { cap: Cap; index: number; last: boolean; accent: string; u: MotionValue<number> }) {
  const visibility = useTransform(u, (v) => (shownAt(v, index, last) > 0 ? "visible" : "hidden"));
  return (
    <motion.ul className="absolute inset-x-0 -bottom-4 z-30 flex justify-center gap-2 xl:inset-0 xl:z-0 xl:block" style={{ visibility }}>
      {cap.bullets.map((bullet, i) => (
        <Point key={bullet} index={index} order={i} last={last} accent={accent} u={u}>
          {bullet}
        </Point>
      ))}
    </motion.ul>
  );
}

/** Slides out from behind the app. */
function Point({ index, order, last, accent, u, children }: { index: number; order: number; last: boolean; accent: string; u: MotionValue<number>; children: string }) {
  const side = order === 1 ? -1 : 1;
  const shown = useTransform(u, (v) => shownAt(v, index, last, order * 0.06));
  const opacity = useTransform(shown, (v) => clamp(v * 2));
  const transform = useTransform(shown, (v) => (v === 1 ? "none" : `perspective(900px) translateX(${((1 - v) * side * 9).toFixed(2)}rem) rotateY(${((1 - v) * side * 55).toFixed(2)}deg)`));
  return (
    <motion.li
      className={cn("flex items-center gap-2 rounded-full border border-border bg-[#fff] py-1.5 pr-4 pl-2 text-sm font-semibold text-navy shadow-[0_24px_50px_-26px_rgba(31,29,26,0.6)] xl:absolute xl:w-56 xl:flex-col xl:items-start xl:gap-3 xl:rounded-3xl xl:p-5 xl:text-lg xl:leading-snug", SPOTS[order])}
      style={{ opacity, transform }}
    >
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[#fff] xl:h-9 xl:w-9" style={{ background: accent }}>
        <Check className="h-3 w-3 xl:h-5 xl:w-5" strokeWidth={3} />
      </span>
      {children}
    </motion.li>
  );
}
