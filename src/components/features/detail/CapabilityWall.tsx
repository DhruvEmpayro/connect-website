"use client";

import { startTransition, useDeferredValue, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { MonitorPlay } from "lucide-react";
import { between } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { CapabilityPoints } from "./CapabilityPoints";
import { FittedDemo } from "./FittedDemo";
import { awakeAt, dotAt, LEAD, screenTransform, SOCKET_Y, titleAt, totalFor, TURN, viewAt, type Stage } from "./wallCamera";

type Cap = Story["capabilities"][number];

const LIVE = "#e5322d";
/** Where the buttons land. */
const REST = 0.28;
/** The dot's tail. */
const TAIL = [0.05, 0.1, 0.15, 0.2];

/** 0 before a capability, 1 while it is in front, 0 after it. */
const shownAt = (u: number, index: number, delay = 0) => between(u - index, -0.12 + delay, 0.04 + delay) * (1 - between(u - index, TURN, TURN + 0.1));

/** "Every capability, live.": the title's full stop is a live dot. It jumps from screen to screen and wakes each one up. */
export function CapabilityWall({ caps, accent }: { caps: Cap[]; accent: string }) {
  const ref = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const app = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const stop = useRef<HTMLSpanElement>(null);
  const count = caps.length;
  const total = totalFor(count);
  const p = usePinnedProgress(ref);
  const u = useTransform(p, (v) => v * total - LEAD);

  const [stage, setStage] = useState<Stage>({ vw: 1440, w: 800, h: 570, top: 40, room: 520, dot: { x: 0, y: -300 } });
  useLayoutEffect(() => {
    const measure = () => {
      if (!pin.current || !app.current || !title.current || !stop.current) return;
      const [w, h] = [app.current.offsetWidth, app.current.offsetHeight];
      const middle = { x: app.current.offsetLeft + w / 2, y: app.current.offsetTop + h / 2 };
      // Both move together with the title, so their distance does not depend on the scroll position.
      const dot = stop.current.getBoundingClientRect();
      const box = title.current.getBoundingClientRect();
      const under = title.current.offsetTop + title.current.offsetHeight + 24;
      setStage({
        vw: pin.current.offsetWidth,
        w,
        h,
        top: under - app.current.offsetTop,
        room: pin.current.offsetHeight - 40 - under,
        dot: { x: title.current.offsetLeft + dot.left - box.left + dot.width / 2 - middle.x, y: title.current.offsetTop + dot.top - box.top + dot.height / 2 - middle.y },
      });
    };
    const observer = new ResizeObserver(measure);
    for (const el of [pin.current, app.current, title.current]) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [front, setFront] = useState(0);
  useMotionValueEvent(u, "change", (v) => setFront(viewAt(v, count, stage).focus));

  // Preparing a screen is slow, so they are made one by one while the section is still on its way.
  const playing = useDeferredValue(front);
  const coming = useInView(ref, { margin: "400% 0px", once: true });
  const [made, setMade] = useState(0);
  useEffect(() => {
    if (!coming || made >= count) return;
    const id = setTimeout(() => startTransition(() => setMade(made + 1)), 200);
    return () => clearTimeout(id);
  }, [coming, made, count]);

  const titleOpacity = useTransform(u, (v) => titleAt(v, count));
  const titleTransform = useTransform(u, (v) => `translateY(${((1 - titleAt(v, count)) * -40).toFixed(1)}px)`);

  const goTo = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + ((el.offsetHeight - window.innerHeight) * (LEAD + i + REST)) / total);
  };

  return (
    <section ref={ref} className="relative" style={{ height: `${100 + total * 80}svh` }}>
      {/* --h and --w are the size of the app; wide screens keep room beside it for the points. */}
      <div ref={pin} className="sticky top-0 h-svh overflow-hidden [--h:min(calc(100svh-15.75rem),calc((100vw-8rem)/1.4035))] [--w:calc(var(--h)*1.4035)] xl:[--h:min(calc(100svh-15.75rem),calc((100vw-38rem)/1.4035))]">
        <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(60% 55% at 50% 60%, ${accent}33, transparent 70%)` }} />

        <motion.div ref={title} className="absolute inset-x-0 top-[6.25rem] px-4 text-center" style={{ opacity: titleOpacity, transform: titleTransform }}>
          <Eyebrow icon={MonitorPlay}>See it in action</Eyebrow>
          <h2 className="heading-display mt-2 text-5xl font-bold text-navy xl:text-6xl">
            Every capability, live
            {/* Only keeps the place: the dot itself is drawn over everything. */}
            <span className="sr-only">.</span>
            <span ref={stop} aria-hidden className="ml-[0.08em] inline-block h-[0.2em] w-[0.2em]" />
          </h2>
          <p className="mt-2 text-muted">{count} things your team will use every day, each one working in the real app.</p>
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 top-[6.25rem] grid px-6">
          {caps.map((cap, i) => (
            <CapText key={cap.title} cap={cap} index={i} u={u} />
          ))}
        </div>

        <div ref={app} className="absolute top-[12.25rem] left-1/2 -ml-[calc(var(--w)/2)] h-(--h) w-(--w)">
          {caps.map((cap, i) => (
            <CapabilityPoints
              key={cap.title}
              bullets={cap.bullets}
              accent={accent}
              live={i === front}
              u={u}
              shownAt={(v, delay) => shownAt(v, i, delay)}
              next={i < count - 1 ? { title: caps[i + 1].title, go: () => goTo(i + 1) } : undefined}
            />
          ))}
          {caps.map((cap, i) => (
            <Screen key={cap.title} cap={cap} index={i} count={count} accent={accent} stage={stage} live={i === front} ready={i < made || Math.abs(i - playing) < 2} still={i !== playing} u={u} open={() => goTo(i)} />
          ))}
          {TAIL.map((lag) => (
            <Dot key={lag} u={u} count={count} stage={stage} lag={lag} />
          ))}
          <Dot u={u} count={count} stage={stage} />
        </div>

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

type ScreenProps = { cap: Cap; index: number; count: number; accent: string; stage: Stage; live: boolean; ready: boolean; still: boolean; u: MotionValue<number>; open: () => void };

/** One capability on the wall: asleep with only its name, until the dot lands and its screen spreads out from there. */
function Screen({ cap, index, count, accent, stage, live, ready, still, u, open }: ScreenProps) {
  const transform = useTransform(u, (v) => screenTransform(index, v, count, stage));
  // Close up, only the screen in front is there; the others would lie behind the points.
  const opacity = useTransform(u, (v) => {
    const { focus, pull } = viewAt(v, count, stage);
    return focus === index ? 1 : between(pull, 0.05, 0.6);
  });
  const visibility = useTransform(opacity, (v) => (v > 0 ? "visible" : "hidden"));
  const clipPath = useTransform(u, (v) => {
    const awake = awakeAt(v, index);
    return awake === 1 ? "none" : `circle(${(awake * 100).toFixed(2)}% at 50% ${SOCKET_Y * 100}%)`;
  });
  const tag = useTransform(u, (v) => {
    const awake = awakeAt(v, index);
    // From afar the tag would be too small to read.
    return `translateY(-50%) scale(${(awake * viewAt(v, count, stage).zoom ** -0.7).toFixed(3)})`;
  });
  const pointerEvents = useTransform(u, (v) => (viewAt(v, count, stage).pull > 0.5 ? "auto" : "none"));

  return (
    <motion.div className="absolute inset-0 will-change-transform" style={{ transform, opacity, visibility, zIndex: live ? 11 : 10 }}>
      <article inert={!live} className="absolute inset-0 overflow-hidden rounded-[18px] bg-[#fff] shadow-[0_40px_90px_-40px_rgba(31,29,26,0.6)]">
        <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${accent}14, ${accent}30)` }}>
          <span className="absolute inset-x-[8%] top-[14%] flex h-[36%] items-center justify-center text-center text-[calc(var(--w)*0.074)] leading-[1.12] font-bold text-balance text-navy">{cap.title}</span>
          <span className="absolute left-1/2 grid h-[calc(var(--w)*0.13)] w-[calc(var(--w)*0.13)] -translate-1/2 place-items-center rounded-full border-[calc(var(--w)*0.009)] border-dashed" style={{ top: `${SOCKET_Y * 100}%`, borderColor: `${accent}80` }}>
            <span className="h-[34%] w-[34%] rounded-full" style={{ background: `${accent}55` }} />
          </span>
        </div>
        <motion.div className="absolute inset-0 bg-[#fff]" style={{ clipPath }}>
          {ready ? <FittedDemo id={cap.demo} still={still} /> : null}
        </motion.div>
      </article>
      <motion.span aria-hidden className="absolute top-0 right-[4%] flex origin-right items-center gap-1.5 rounded-full border border-border bg-[#fff] px-2.5 py-1 text-xs font-bold text-navy shadow-sm" style={{ transform: tag }}>
        <span className="h-2 w-2 rounded-full" style={{ background: LIVE }} /> Live
      </motion.span>
      {/* From afar a click opens the screen. The buttons below do the same for the keyboard. */}
      <motion.span aria-hidden onClick={open} className="absolute inset-0 cursor-pointer rounded-[18px]" style={{ pointerEvents }} />
    </motion.div>
  );
}

function Dot({ u, count, stage, lag = 0 }: { u: MotionValue<number>; count: number; stage: Stage; lag?: number }) {
  const at = useTransform(u, (v) => dotAt(v, count, stage, lag));
  const transform = useTransform(at, ({ x, y, size }) => `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(size * (1 - lag * 2)).toFixed(3)})`);
  const opacity = useTransform(at, (v) => v.opacity);
  return (
    <motion.span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-40 -mt-1.5 -ml-1.5 h-3 w-3" style={{ transform, opacity }}>
      {lag ? null : <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: LIVE }} />}
      <span className="absolute inset-0 rounded-full" style={{ background: LIVE }} />
    </motion.span>
  );
}

function CapText({ cap, index, u }: { cap: Cap; index: number; u: MotionValue<number> }) {
  const opacity = useTransform(u, (v) => shownAt(v, index));
  const visibility = useTransform(opacity, (v) => (v > 0 ? "visible" : "hidden"));
  const transform = useTransform(u, (v) => {
    const away = 1 - shownAt(v, index);
    return away === 0 ? "none" : `translateY(${(away * (v < index + 0.3 ? 26 : -26)).toFixed(2)}px)`;
  });
  return (
    <motion.div className="text-center [grid-area:1/1]" style={{ opacity, visibility, transform }}>
      <h3 className="heading-display text-4xl leading-[1.1] font-bold text-navy xl:text-5xl lg:[@media(max-height:800px)]:text-4xl">{cap.title}</h3>
      <p className="mx-auto mt-1.5 max-w-6xl text-base leading-snug text-balance text-muted">{cap.text}</p>
    </motion.div>
  );
}
