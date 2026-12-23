"use client";

import { createElement, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import type { IncludedFeature } from "@/components/features/EverythingIncluded";
import { clamp } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { EASE } from "@/components/motion/tokens";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { IncludedHeading } from "./IncludedHeading";
import { activeAt, dropAt, flapAt, glowAt, LEAD, lengthOf, outAt, squashAt, turnsAt } from "./unboxTimeline";

type Screen = { w: number; h: number; top: number };

/** Sizes and places in pixels. The box stands at the bottom; the capabilities hang above it. */
function layoutFor({ w, h, top }: Screen, many: boolean) {
  const wide = w >= 1024;
  const side = Math.min(wide ? 250 : 170, Math.max(104, h * (wide ? 0.25 : 0.19)));
  const tall = side * 0.78;
  const floor = h - (wide || !many ? 52 : 96);
  const middle = floor - tall * 0.62;
  return { w, wide, side, tall, middle, mouth: middle - tall * 0.52, top: top + (wide ? 26 : 14) };
}
type Layout = ReturnType<typeof layoutFor>;

/** Places for `total` capabilities: a curved wall of one or two rows, or two columns on a narrow screen. */
function placesFor(total: number, { w, wide, side, mouth, top }: Layout) {
  const room = mouth - side * (wide ? 0.3 : 0.24) - top;
  if (!wide) {
    const rows = Math.ceil(total / 2);
    const gap = 8;
    const width = Math.min(300, (w - 32 - gap) / 2);
    const height = Math.min(76, (room - gap * (rows - 1)) / rows);
    const start = top + (room - rows * height - (rows - 1) * gap) / 2;
    return Array.from({ length: total }, (_, i) => {
      const alone = total % 2 === 1 && i === total - 1;
      return { x: alone ? 0 : ((i % 2) - 0.5) * (width + gap), y: start + Math.floor(i / 2) * (height + gap) + height / 2, width, height, turn: 0 };
    });
  }
  const first = Math.ceil(total / 2);
  const gap = 18;
  const width = Math.min(248, (Math.min(w - 96, 1360) - gap * (first - 1)) / first);
  const height = Math.min(158, (room - gap - 26) / 2);
  const start = top + Math.max(0, (room - height * 2 - gap - 26) / 2);
  return Array.from({ length: total }, (_, i) => {
    const row = i < first ? 0 : 1;
    const inRow = row ? total - first : first;
    const off = (row ? i - first : i) - (inRow - 1) / 2;
    return { x: off * (width + gap), y: start + row * (height + gap) + height / 2 + off * off * 6, width, height, turn: off * -11 };
  });
}

/** "What's inside", taken literally: a Connect box lands, opens, and every module's capabilities fly out of it and back in. */
export function IncludedUnbox({ features }: { features: IncludedFeature[] }) {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const count = features.length;
  const many = count > 1;
  const length = lengthOf(count);
  const p = usePinnedProgress(ref);
  const u = useTransform(p, (v) => v * length - LEAD);
  const [active, setActive] = useState(0);
  const [screen, setScreen] = useState<Screen | null>(null);
  useMotionValueEvent(u, "change", (v) => setActive(activeAt(v, count)));

  useLayoutEffect(() => {
    const el = stage.current;
    const head = heading.current;
    if (!el || !head) return;
    const measure = () => setScreen({ w: el.clientWidth, h: el.clientHeight, top: head.offsetTop + head.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(head);
    return () => ro.disconnect();
  }, []);

  const layout = useMemo(() => screen && layoutFor(screen, many), [screen, many]);
  const glow = useTransform(u, glowAt);

  const goTo = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + ((el.offsetHeight - window.innerHeight) * (LEAD + i + 0.55)) / length);
  };

  return (
    <section ref={ref} className="on-dark relative bg-[#061b24] text-[#fff]" style={{ height: `${100 + length * 95}svh` }}>
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(75%_65%_at_50%_100%,#17607f,#0c3646_45%,transparent)]" />
        <div ref={heading} className="absolute inset-x-0 top-[5.75rem] z-10 px-5 sm:top-[6.25rem]">
          <IncludedHeading features={features} />
        </div>

        {/* Everything in the box, for screen readers; the picture below is the same list */}
        <div className="sr-only">
          {features.map((f) => (
            <div key={f.id}>
              <h3>{f.title}</h3>
              <ul>
                {f.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {layout ? (
          <div aria-hidden className="absolute inset-0">
            <Beam layout={layout} glow={glow} />
            {features.map((f, i) => (
              <Contents key={f.id} feature={f} index={i} last={i === count - 1} u={u} layout={layout} />
            ))}
            <Box features={features} active={active} u={u} layout={layout} />
          </div>
        ) : null}

        {many && layout ? (
          <>
            {layout.wide ? <About feature={features[active]} width={(Math.min(layout.w - 64, 1360) - layout.side * 2.3) / 2} /> : null}
            <Modules features={features} active={active} u={u} onPick={goTo} />
          </>
        ) : null}
      </div>
    </section>
  );
}

/** Warm light out of the open box, with specks of dust rising in it. */
function Beam({ layout, glow }: { layout: Layout; glow: MotionValue<number> }) {
  const { side, mouth, top } = layout;
  const width = Math.min(layout.w * 1.05, side * 6);
  const transform = useTransform(glow, (v) => `translateX(-50%) scale(${(0.35 + v * 0.65).toFixed(3)}, ${v.toFixed(3)})`);
  const height = mouth - top + 90;
  return (
    <motion.div className="absolute left-1/2 origin-bottom" style={{ top: mouth - height + side * 0.08, width, height, opacity: glow, transform }}>
      {/* The blur is on the outside, so it also softens the cut edges */}
      <div className="absolute inset-0 blur-xl">
        <div
          className="absolute inset-0 bg-[linear-gradient(0deg,rgba(255,236,200,0.75),rgba(255,226,180,0.2)_45%,transparent)]"
          style={{ clipPath: `polygon(${50 - (side / width) * 46}% 100%, ${50 + (side / width) * 46}% 100%, 96% 0, 4% 0)` }}
        />
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,240,212,0.95),rgba(255,226,180,0.35)_50%,transparent)]" style={{ width: side * 2, height: side * 0.9 }} />
      {Array.from({ length: 12 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 h-1.5 w-1.5 rounded-full bg-[#fff1d6]"
          style={{ left: `${50 + (((i * 37) % 23) - 11) * 0.6}%` }}
          animate={{ x: (((i * 53) % 21) - 10) * 22, y: -height * (0.55 + ((i * 29) % 10) / 25), opacity: [0, 1, 0] }}
          transition={{ duration: 3.4 + (i % 5) * 0.6, delay: i * 0.45, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
    </motion.div>
  );
}

function Contents({ feature, index, last, u, layout }: { feature: IncludedFeature; index: number; last: boolean; u: MotionValue<number>; layout: Layout }) {
  const places = useMemo(() => placesFor(feature.points.length, layout), [feature, layout]);
  const visibility = useTransform(u, (v) => (v > index - 0.05 && (last || v < index + 1) ? "visible" : "hidden"));
  return (
    <motion.div className="absolute inset-0" style={{ visibility }}>
      {feature.points.map((point, i) => (
        <Capability key={point} point={point} place={places[i]} mouth={layout.mouth} wide={layout.wide} out={(v) => outAt(v, index, i, places.length, last)} spin={i % 2 ? 1 : -1} u={u} />
      ))}
    </motion.div>
  );
}

type CapabilityProps = { point: string; place: ReturnType<typeof placesFor>[number]; mouth: number; wide: boolean; out: (u: number) => number; spin: number; u: MotionValue<number> };

/** One capability on a paper card, thrown out of the box in an arc. */
function Capability({ point, place, mouth, wide, out, spin, u }: CapabilityProps) {
  const { x, y, width, height, turn } = place;
  // Icon above the words where there is room, beside them where there is not
  const stacked = wide && height >= 116;
  const icon = stacked ? height * 0.42 : wide ? 42 : 34;
  const transform = useTransform(u, (v) => {
    const k = out(v);
    const near = clamp(k);
    const arc = Math.sin(near * Math.PI) * (wide ? 90 : 40);
    const left = x * k;
    const up = mouth + 20 + (y - mouth - 20) * k - arc;
    return `translate(-50%, -50%) translate(${left.toFixed(1)}px, ${up.toFixed(1)}px) perspective(900px) rotateY(${(turn + (1 - near) * 200 * spin).toFixed(2)}deg) rotateZ(${((1 - near) * 70 * spin).toFixed(2)}deg) scale(${(0.12 + k * 0.88).toFixed(3)})`;
  });
  const opacity = useTransform(u, (v) => clamp(out(v) / 0.12));
  return (
    <motion.div className="absolute top-0 left-1/2" style={{ width, height, transform, opacity }}>
      <div
        className={cn(
          "group flex h-full w-full items-center rounded-[1.4rem] bg-[linear-gradient(160deg,#fffdf8,#efe8d9)] text-[#1f1d1a] shadow-[0_26px_40px_-18px_rgba(0,0,0,0.65),inset_0_1px_0_#fff] transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.04]",
          stacked ? "flex-col justify-center gap-[9%] px-4 text-center" : wide ? "gap-3 px-4" : "gap-2.5 px-2.5",
        )}
      >
        <span
          className="grid shrink-0 place-items-center rounded-[28%] bg-[linear-gradient(145deg,#5fb0da,#17607f_70%)] text-[#fff] shadow-[0_10px_18px_-8px_rgba(15,68,90,0.9),inset_0_1px_1px_rgba(255,255,255,0.6)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
          style={{ width: icon, height: icon }}
        >
          {createElement(iconFor(point), { className: "h-[54%] w-[54%]", strokeWidth: 2 })}
        </span>
        <span className={cn("font-semibold text-balance", wide ? cn("text-[15px] leading-tight", stacked && "xl:text-[17px]") : "text-[12.5px] leading-[1.15]")}>{point}</span>
      </div>
    </motion.div>
  );
}

const SIDES = [0, 1, 2, 3];
/** Cardboard, lit from above. */
const CARD = "bg-[linear-gradient(170deg,#f7efdd,#dccfb4)]";

/** The box, built from flat sides. Its front carries the name of the module that is out. */
function Box({ features, active, u, layout }: { features: IncludedFeature[]; active: number; u: MotionValue<number>; layout: Layout }) {
  const { side, tall, middle } = layout;
  const count = features.length;
  const lift = useTransform(u, (v) => {
    const squash = squashAt(v, count);
    return `translate(-50%, -50%) translateY(${(-dropAt(v) * (middle + side)).toFixed(1)}px) scale(${(1 + squash * 0.7).toFixed(3)}, ${(1 - squash).toFixed(3)})`;
  });
  const pose = useTransform(u, (v) => `rotateX(-20deg) rotateY(${(-turnsAt(v, count) * 90 + dropAt(v) * 130).toFixed(2)}deg)`);
  const shadow = useTransform(u, (v) => 1 - clamp(dropAt(v)) * 0.9);
  const glow = useTransform(u, glowAt);

  // The side in front shows the current module; its neighbours already carry the next and the last one.
  const onSide = (k: number) => [active, active + 1, active - 1].find((i) => i >= 0 && i < count && i % 4 === k);

  return (
    <>
      <motion.div className="absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.6),transparent)]" style={{ top: middle + tall * 0.3, width: side * 2, height: side * 0.55, opacity: shadow }} />
      <motion.div className="absolute left-1/2 origin-bottom" style={{ top: middle, width: side, height: tall, transform: lift, perspective: 1300 }}>
        <motion.div className="absolute inset-0 transform-3d" style={{ transform: pose }}>
          {SIDES.map((k) => {
            const at = `rotateY(${k * 90}deg) translateZ(${side / 2}px)`;
            const shown = onSide(k);
            return (
              <div key={k} className="absolute inset-0 transform-3d" style={{ transform: at }}>
                <div className={cn("absolute inset-0 overflow-hidden rounded-[3px] shadow-[inset_0_0_0_1px_rgba(120,98,60,0.25)] backface-hidden", CARD)}>
                  <Label feature={shown === undefined ? null : features[shown]} side={side} />
                </div>
                {/* Inside of the same side, lit by what is in the box */}
                <div className="absolute inset-0 rotate-y-180 bg-[#9c8a66] backface-hidden">
                  <motion.div className="absolute inset-0 bg-[linear-gradient(0deg,#fff3d9,#ffdf9f_60%,#e8bf78)]" style={{ opacity: glow }} />
                </div>
                <Flap side={side} index={k} u={u} />
              </div>
            );
          })}
          <div className="absolute left-0 bg-[#fff3d9]" style={{ width: side, height: side, top: (tall - side) / 2, transform: `rotateX(90deg) translateZ(${-tall / 2 + 1}px)` }} />
        </motion.div>
      </motion.div>
    </>
  );
}

function Flap({ side, index, u }: { side: number; index: number; u: MotionValue<number> }) {
  // Shut, it lies across the top; open, it hangs outwards.
  const transform = useTransform(u, (v) => `rotateX(${((index % 2 ? 91 : 89) - flapAt(v, index) * 192).toFixed(2)}deg)`);
  return (
    <motion.div className="absolute inset-x-0 origin-bottom transform-3d" style={{ height: side / 2, top: -side / 2, transform }}>
      <div className="absolute inset-0 rounded-t-[4px] bg-[linear-gradient(0deg,#e2d5ba,#f3ead6)] shadow-[inset_0_0_0_1px_rgba(120,98,60,0.25)] backface-hidden" />
      <div className="absolute inset-0 rotate-y-180 rounded-t-[4px] bg-[linear-gradient(0deg,#ffe9bd,#e6d6b4)] backface-hidden" />
    </motion.div>
  );
}

/** Printed on the box: the module, or the Connect mark where there is none. */
function Label({ feature, side }: { feature: IncludedFeature | null; side: number }) {
  if (!feature) return <Image src="/images/connect-mark.webp" alt="" fill sizes="250px" className="object-contain p-[18%]" />;
  return (
    <div className="flex h-full flex-col items-center justify-end gap-[5%] px-2 pb-[9%] text-center text-[#1f1d1a]">
      {createElement(MODULE_ICONS[feature.id], { className: "h-[33%] w-auto aspect-square text-[#17607f]", strokeWidth: 1.8 })}
      {/* Always on one line, so the icon stays clear of the flap */}
      <span className="heading-display leading-tight font-bold whitespace-nowrap" style={{ fontSize: side * Math.min(0.1, 1.5 / feature.shortTitle.length) }}>{feature.shortTitle}</span>
    </div>
  );
}

/** Wide screens: what the current module is for, left of the box. */
function About({ feature, width }: { feature: IncludedFeature; width: number }) {
  return (
    <div aria-hidden className="absolute bottom-12 z-10 h-32" style={{ width, left: `max(2rem, calc(50% - 42.5rem))` }}>
      <AnimatePresence initial={false}>
        <motion.div key={feature.id} className="absolute inset-x-0 bottom-0" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45, ease: EASE }}>
          <p className="heading-display text-2xl leading-tight font-bold xl:text-3xl">{feature.title}</p>
          <p className="mt-2 text-[15px] leading-snug text-[#fff]/75">{feature.summary}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Every module in the box: a list right of it on wide screens, a row of icons under it on narrow ones. */
function Modules({ features, active, u, onPick }: { features: IncludedFeature[]; active: number; u: MotionValue<number>; onPick: (i: number) => void }) {
  return (
    <ul className="absolute inset-x-4 bottom-5 z-10 flex justify-center gap-0.5 lg:inset-x-auto lg:right-[max(2rem,calc(50%-42.5rem))] lg:bottom-20 lg:w-56 lg:flex-col lg:gap-0.5">
      {features.map((f, i) => (
        <li key={f.id}>
          <ModuleButton feature={f} index={i} on={i === active} u={u} onPick={() => onPick(i)} />
        </li>
      ))}
    </ul>
  );
}

function ModuleButton({ feature, index, on, u, onPick }: { feature: IncludedFeature; index: number; on: boolean; u: MotionValue<number>; onPick: () => void }) {
  const scaleX = useTransform(u, (v) => clamp(v - index + 0.09));
  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={`Show ${feature.title}`}
      aria-current={on ? "step" : undefined}
      className={cn(
        "focus-ring relative flex h-11 w-9 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl text-[15px] font-semibold transition-colors duration-300 lg:h-9 lg:w-full lg:justify-start lg:px-3",
        on ? "bg-[#fff]/15 text-[#fff]" : "text-[#fff]/65 hover:bg-[#fff]/10 hover:text-[#fff]",
      )}
    >
      {createElement(MODULE_ICONS[feature.id], { className: "h-[18px] w-[18px] shrink-0 text-[#8fcbe8]", "aria-hidden": true })}
      <span className="hidden lg:inline">{feature.shortTitle}</span>
      <motion.span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#8fcbe8]", !on && "opacity-0")} style={{ scaleX }} />
    </button>
  );
}
