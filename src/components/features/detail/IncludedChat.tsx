"use client";

import { createElement, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { AtSign, CheckCheck, CirclePlus, MessageCircle, Mic, Search, SendHorizontal, Smile } from "lucide-react";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import type { IncludedFeature } from "@/components/features/EverythingIncluded";
import { clamp } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import * as T from "./chatTimeline";
import { IncludedHeading } from "./IncludedHeading";

/** The Connect app's own icon colours. */
const COLOURS = ["#0078d4", "#10a37f", "#f08c00", "#e64980", "#7c5cfc", "#0ea5b7"];
const colour = (i: number) => COLOURS[i % COLOURS.length];
const REACTIONS = ["👍", "❤️", "🎉"];
const question = (feature: IncludedFeature) => `What's inside ${feature.shortTitle}?`;

type Screen = { w: number; h: number; top: number };

/** Sizes in pixels: the chat window, and the part of it where messages are. */
function layoutFor({ w, h, top }: Screen, many: boolean) {
  const wide = w >= 1024;
  const strip = many && !wide ? 54 : 0;
  const width = Math.min(w - (wide ? 72 : 20), many ? 1320 : 1080);
  const y = top + (wide ? 22 : 12) + strip;
  const height = h - y - (wide ? 28 : 76);
  const side = many && wide ? 280 : 0;
  const bar = wide ? 70 : 54;
  return { wide, width, y, height, side, bar, pane: { w: width - side, h: height - bar * 2 } };
}
type Layout = ReturnType<typeof layoutFor>;

const askHeight = (wide: boolean) => (wide ? 72 : 52);

/** Places for `total` answers: rows as even as possible, alternately a little to the left and to the right. */
function placesFor(total: number, { pane, wide }: Layout) {
  const gap = wide ? 16 : 8;
  const pad = wide ? 26 : 10;
  const perRow = wide ? 3 : 2;
  const rows = Math.ceil(total / perRow);
  const top = askHeight(wide);
  const room = pane.h - top - (wide ? 18 : 10);
  const shift = wide ? 16 : 0;
  const width = Math.min(340, (pane.w - pad * 2 - shift * 2 - gap * (perRow - 1)) / perRow);
  const height = Math.min(wide ? 116 : 68, (room - gap * (rows - 1)) / rows);
  const start = top + (room - rows * height - (rows - 1) * gap) / 2;
  let used = 0;
  return Array.from({ length: rows }, (_, row) => {
    const inRow = Math.ceil((total - used) / (rows - row));
    used += inRow;
    return Array.from({ length: inRow }, (_, i) => ({
      x: pane.w / 2 + (i - (inRow - 1) / 2) * (width + gap) + (row % 2 ? shift : -shift),
      y: start + row * (height + gap) + height / 2,
      width,
      height,
    }));
  }).flat();
}

/** "What's inside", asked in Connect itself: every module is a question, and its capabilities burst out of the typing bubble as the answer. */
export function IncludedChat({ features }: { features: IncludedFeature[] }) {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const count = features.length;
  const many = count > 1;
  const length = T.lengthOf(count);
  const p = usePinnedProgress(ref);
  const u = useTransform(p, (v) => v * length - T.LEAD);
  const [{ active, phase }, setNow] = useState({ active: 0, phase: 0 });
  const [screen, setScreen] = useState<Screen | null>(null);
  useMotionValueEvent(u, "change", (v) => {
    const active = T.activeAt(v, count);
    const phase = T.phaseAt(v - active);
    setNow((old) => (old.active === active && old.phase === phase ? old : { active, phase }));
  });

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
  const stand = useTransform(u, (v) => {
    const down = 1 - T.standAt(v);
    return down === 0 ? "none" : `perspective(1600px) translateY(${(down * 46).toFixed(2)}%) rotateX(${(down * 58).toFixed(2)}deg) scale(${(1 - down * 0.12).toFixed(3)})`;
  });

  const goTo = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + ((el.offsetHeight - window.innerHeight) * (T.LEAD + i + T.ANSWERED)) / length);
  };
  const rows = { features, active, phase, u, onPick: goTo };

  return (
    <section ref={ref} className="on-dark relative bg-[#061b24] text-[#fff]" style={{ height: `${100 + length * 105}svh` }}>
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(75%_70%_at_50%_100%,#1b7196,#0c3a4c_48%,transparent)]" />
        <Backdrop u={u} />
        <div ref={heading} className="absolute inset-x-0 top-[5.75rem] z-10 px-5 sm:top-[6.25rem]">
          <IncludedHeading features={features} />
        </div>

        {/* The whole list for screen readers; the chat below shows the same */}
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
          <>
            {many && !layout.wide ? <Strip {...rows} top={layout.y - 54} /> : null}
            <motion.div
              className="absolute left-1/2 flex origin-bottom rounded-[1.6rem] bg-[#fff] text-[#1b2430] shadow-[0_50px_90px_-30px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.25)]"
              style={{ top: layout.y, width: layout.width, height: layout.height, marginLeft: -layout.width / 2, transform: stand }}
            >
              {layout.side ? <ChatList {...rows} width={layout.side} /> : null}
              <div aria-hidden className="flex min-w-0 flex-1 flex-col">
                <Header feature={features[active]} index={active} typing={phase === 1} layout={layout} />
                <div className="relative flex-1 bg-[#e9f1f8] bg-[radial-gradient(#c8d9e8_1.2px,transparent_1.4px)] bg-[length:22px_22px]">
                  {features.map((f, i) => (
                    <Conversation key={f.id} feature={f} index={i} last={i === count - 1} asked={i === active && phase < 2} u={u} layout={layout} />
                  ))}
                </div>
                <Composer feature={features[active]} index={active} u={u} layout={layout} />
              </div>
            </motion.div>
          </>
        ) : null}
      </div>
    </section>
  );
}

const FLOATING = [
  { x: 4, y: 30, size: 150, speed: 26 },
  { x: 88, y: 18, size: 190, speed: 40 },
  { x: 92, y: 74, size: 110, speed: 60 },
  { x: 1, y: 78, size: 210, speed: 50 },
];

/** Large, faint speech bubbles that drift past behind the window. */
function Backdrop({ u }: { u: MotionValue<number> }) {
  return (
    <div aria-hidden className="absolute inset-0">
      {FLOATING.map((f) => (
        <FloatingBubble key={f.size} {...f} u={u} />
      ))}
    </div>
  );
}
function FloatingBubble({ x, y, size, speed, u }: (typeof FLOATING)[number] & { u: MotionValue<number> }) {
  const transform = useTransform(u, (v) => `translateY(${(-v * speed).toFixed(1)}px) rotate(${(v * 5 - 8).toFixed(2)}deg)`);
  return (
    <motion.span className="absolute text-[#8fcbe8]/15" style={{ left: `${x}%`, top: `${y}%`, transform }}>
      <MessageCircle style={{ width: size, height: size }} strokeWidth={0.7} />
    </motion.span>
  );
}

function Avatar({ feature, index, size }: { feature: IncludedFeature; index: number; size: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-full text-[#fff]" style={{ width: size, height: size, background: `linear-gradient(145deg, color-mix(in srgb, ${colour(index)} 70%, white), ${colour(index)} 65%)` }}>
      {createElement(MODULE_ICONS[feature.id], { className: "h-1/2 w-1/2", strokeWidth: 2 })}
    </span>
  );
}

type RowsProps = { features: IncludedFeature[]; active: number; phase: number; u: MotionValue<number>; onPick: (i: number) => void };

/** Wide screens: the modules as chats, unread until they have been answered. */
function ChatList({ features, active, phase, u, onPick, width }: RowsProps & { width: number }) {
  return (
    <div className="flex shrink-0 flex-col rounded-l-[1.6rem] border-r border-[#dde6ee] bg-[#f7fafc]" style={{ width }}>
      <div aria-hidden className="flex items-center justify-between px-5 pt-5 pb-3">
        <span className="heading-display text-xl font-bold">Chats</span>
        <Search className="h-[18px] w-[18px] text-[#6b7a8a]" />
      </div>
      <ul className="flex min-h-0 flex-1 flex-col gap-1 px-2.5 pb-3">
        {features.map((f, i) => {
          const on = i === active;
          const seen = i < active || (on && phase === 2);
          return (
            <li key={f.id} className="max-h-[4.5rem] min-h-0 flex-1">
              <button
                type="button"
                onClick={() => onPick(i)}
                aria-label={`Show ${f.title}`}
                aria-current={on ? "step" : undefined}
                className={cn("relative flex h-full w-full cursor-pointer items-center gap-3 overflow-hidden rounded-xl px-2.5 text-left outline-offset-[-2px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#0078d4]", on ? "bg-[#d9ebfa]" : "hover:bg-[#eaf1f7]")}
              >
                <Avatar feature={f} index={i} size={40} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold">{f.shortTitle}</span>
                  <span className={cn("block truncate text-[13px]", on && phase === 1 ? "font-medium text-[#0078d4]" : "text-[#5d6b7a]")}>{on && phase === 1 ? "typing..." : seen ? `${f.points.length} capabilities` : "New messages"}</span>
                </span>
                {seen ? <CheckCheck className="h-4 w-4 shrink-0 text-[#0078d4]" /> : <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-[#0078d4] px-1.5 text-[11px] font-bold text-[#fff]">{f.points.length}</span>}
                {on ? <Progress index={i} u={u} /> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Narrow screens: the same chats as a row of avatars above the window. */
function Strip({ features, active, phase, onPick, top }: RowsProps & { top: number }) {
  return (
    <ul className="absolute inset-x-0 z-10 flex justify-center gap-1.5" style={{ top }}>
      {features.map((f, i) => (
        <li key={f.id}>
          <button type="button" onClick={() => onPick(i)} aria-label={`Show ${f.title}`} aria-current={i === active ? "step" : undefined} className="focus-ring relative grid h-11 w-11 cursor-pointer place-items-center rounded-full">
            <span className={cn("rounded-full transition-all duration-300", i === active ? "ring-2 ring-[#fff] ring-offset-2 ring-offset-[#0b303f]" : "opacity-70")}>
              <Avatar feature={f} index={i} size={34} />
            </span>
            {i > active || (i === active && phase < 2) ? <span className="absolute top-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-[#0b303f] bg-[#4cc2ff]" /> : null}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Progress({ index, u }: { index: number; u: MotionValue<number> }) {
  const scaleX = useTransform(u, (v) => clamp(v - index + 0.1));
  return <motion.span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#0078d4]" style={{ scaleX }} />;
}

function Header({ feature, index, typing, layout }: { feature: IncludedFeature; index: number; typing: boolean; layout: Layout }) {
  return (
    <div className="flex shrink-0 items-center gap-3 border-b border-[#dde6ee] px-3 lg:px-6" style={{ height: layout.bar }}>
      <Avatar feature={feature} index={index} size={layout.wide ? 44 : 34} />
      <div className="min-w-0">
        <p className="heading-display truncate text-base leading-tight font-bold lg:text-xl">{feature.title}</p>
        <p className={cn("truncate text-xs lg:text-sm", typing ? "font-medium text-[#0078d4]" : "text-[#5d6b7a]")}>{typing ? "typing..." : feature.summary}</p>
      </div>
    </div>
  );
}

/** The message box: the question types itself and is sent. */
function Composer({ feature, index, u, layout }: { feature: IncludedFeature; index: number; u: MotionValue<number>; layout: Layout }) {
  const words = question(feature);
  const text = useTransform(u, (v) => words.slice(0, Math.round(T.typedAt(v - index) * words.length)));
  const hint = useTransform(text, (v) => (v ? 0 : 1));
  const caret = useTransform(text, (v) => (v ? 1 : 0));
  const press = useTransform(u, (v) => `scale(${(1 + T.pressAt(v - index) * 0.28).toFixed(3)})`);
  return (
    <div className="flex shrink-0 items-center gap-3 border-t border-[#dde6ee] px-3 text-[#6b7a8a] lg:px-6" style={{ height: layout.bar }}>
      <CirclePlus className="h-5 w-5 shrink-0" />
      <div className="relative flex h-[62%] min-w-0 flex-1 items-center rounded-xl border border-[#cfdbe6] bg-[#fff] px-3.5 text-[15px] lg:text-base">
        <motion.span className="absolute" style={{ opacity: hint }}>
          Message Connect
        </motion.span>
        <motion.span className="font-medium whitespace-pre text-[#1b2430]">{text}</motion.span>
        <motion.span className="ml-px h-5 w-0.5 bg-[#0078d4]" style={{ opacity: caret }} />
      </div>
      {layout.wide ? (
        <>
          <AtSign className="h-5 w-5" />
          <Smile className="h-5 w-5" />
          <Mic className="h-5 w-5" />
        </>
      ) : null}
      <motion.span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0078d4] text-[#fff] lg:h-11 lg:w-12" style={{ transform: press }}>
        <SendHorizontal className="h-5 w-5" />
      </motion.span>
    </div>
  );
}

type ConversationProps = { feature: IncludedFeature; index: number; last: boolean; asked: boolean; u: MotionValue<number>; layout: Layout };

function Conversation({ feature, index, last, asked, u, layout }: ConversationProps) {
  const places = useMemo(() => placesFor(feature.points.length, layout), [feature, layout]);
  // The last conversation stays
  const t = useTransform(u, (v) => (last ? Math.min(0.84, v - index) : v - index));
  const visibility = useTransform(t, (v) => (v > 0.11 && v < 1.02 ? "visible" : "hidden"));
  const from = { x: layout.pane.w / 2, y: (askHeight(layout.wide) + layout.pane.h) / 2 };
  return (
    <motion.div className="absolute inset-0" style={{ visibility }}>
      <Question text={question(feature)} t={t} layout={layout} />
      <Typing t={t} at={from} wide={layout.wide} moving={asked} />
      {feature.points.map((point, i) => (
        <Answer key={point} point={point} order={i} total={places.length} place={places[i]} from={from} wide={layout.wide} t={t} />
      ))}
    </motion.div>
  );
}

/** The visitor's question, on the right as in the app. The ticks turn blue when Connect answers. */
function Question({ text, t, layout }: { text: string; t: MotionValue<number>; layout: Layout }) {
  const { pane, wide } = layout;
  const transform = useTransform(t, (v) => {
    const away = 1 - T.sentAt(v);
    const leave = T.leaveAt(v, 0);
    if (away === 0 && leave === 0) return "none";
    return `translate(${(-away * pane.w * 0.3).toFixed(1)}px, ${(away * pane.h - leave * 140).toFixed(1)}px) scale(${(1 - away * 0.25).toFixed(3)})`;
  });
  const opacity = useTransform(t, (v) => clamp(T.sentAt(v) * 5) * (1 - T.leaveAt(v, 0)));
  const read = useTransform(t, (v) => (v > 0.36 ? "#7fe3ff" : "rgba(255,255,255,0.6)"));
  return (
    <motion.div className="absolute top-2.5 right-3 flex items-center gap-2.5 rounded-2xl rounded-br-md bg-[#0078d4] px-4 py-2 font-semibold text-[#fff] shadow-[0_12px_24px_-10px_rgba(0,70,130,0.7)] lg:top-4 lg:right-6 lg:px-5 lg:py-2.5" style={{ transform, opacity }}>
      <span className={wide ? "text-[17px]" : "text-sm"}>{text}</span>
      <motion.span style={{ color: read }}>
        <CheckCheck className="h-4 w-4" />
      </motion.span>
    </motion.div>
  );
}

function Typing({ t, at, wide, moving }: { t: MotionValue<number>; at: { x: number; y: number }; wide: boolean; moving: boolean }) {
  const size = wide ? 1 : 0.7;
  const transform = useTransform(t, (v) => `translate(-50%, -50%) scale(${(T.dotsAt(v).scale * size).toFixed(3)})`);
  const opacity = useTransform(t, (v) => T.dotsAt(v).opacity);
  const ring = useTransform(t, (v) => `translate(-50%, -50%) scale(${(0.3 + T.ringAt(v) * 2.4).toFixed(3)})`);
  const ringOpacity = useTransform(t, (v) => (T.ringAt(v) > 0 ? (1 - T.ringAt(v)) * 0.8 : 0));
  return (
    <>
      <motion.span className="absolute h-56 w-56 rounded-full border-[6px] border-[#4cb3f5]" style={{ left: at.x, top: at.y, transform: ring, opacity: ringOpacity }} />
      <motion.div className="absolute flex gap-3.5 rounded-[2.2rem] rounded-bl-lg bg-[#fff] px-10 py-9 shadow-[0_30px_50px_-20px_rgba(20,60,100,0.5)]" style={{ left: at.x, top: at.y, transform, opacity }}>
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="h-5 w-5 rounded-full bg-[#0078d4]" animate={{ y: moving ? [0, -13, 0] : 0 }} transition={moving ? { duration: 0.8, delay: i * 0.14, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }} />
        ))}
      </motion.div>
    </>
  );
}

type AnswerProps = { point: string; order: number; total: number; place: ReturnType<typeof placesFor>[number]; from: { x: number; y: number }; wide: boolean; t: MotionValue<number> };

/** One capability: thrown out of the typing bubble towards the viewer, then flat in its place so the words are sharp. */
function Answer({ point, order, total, place, from, wide, t }: AnswerProps) {
  const { x, y, width, height } = place;
  const spin = order % 2 ? 1 : -1;
  const transform = useTransform(t, (v) => {
    const k = T.answerAt(v, order, total);
    const leave = T.leaveAt(v, order);
    if (k === 1 && leave === 0) return "none";
    const away = 1 - k;
    const near = clamp(k);
    const pop = Math.sin(near * Math.PI) * 0.4;
    return `perspective(1000px) translate(${((from.x - x) * away).toFixed(1)}px, ${((from.y - y) * away - leave * 170).toFixed(1)}px) rotateY(${((1 - near) * 75 * spin).toFixed(2)}deg) rotateZ(${((1 - near) * 24 * spin).toFixed(2)}deg) scale(${(0.1 + near * 0.9 + pop).toFixed(3)})`;
  });
  const opacity = useTransform(t, (v) => clamp(T.answerAt(v, order, total) * 6) * (1 - T.leaveAt(v, order)));
  const reaction = useTransform(t, (v) => `scale(${T.reactionAt(v, order).toFixed(3)})`);
  const tile = wide ? Math.min(54, height * 0.56) : 34;
  return (
    <motion.div className="absolute" style={{ left: x - width / 2, top: y - height / 2, width, height, transform, opacity }}>
      <div
        className={cn(
          "group flex h-full w-full items-center rounded-[1.5rem] rounded-bl-md border border-[#fff] bg-[#fff] shadow-[0_16px_30px_-16px_rgba(20,60,100,0.45),0_1px_2px_rgba(20,60,100,0.12)] transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.03]",
          wide ? "gap-4 px-5" : "gap-2.5 px-2.5",
        )}
      >
        <span
          className="grid shrink-0 place-items-center rounded-[30%] text-[#fff] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
          style={{ width: tile, height: tile, background: `linear-gradient(145deg, color-mix(in srgb, ${colour(order)} 72%, white), ${colour(order)} 70%)`, boxShadow: `0 10px 18px -8px ${colour(order)}` }}
        >
          {createElement(iconFor(point), { className: "h-[54%] w-[54%]", strokeWidth: 2.1 })}
        </span>
        <span className={cn("font-semibold text-balance", wide ? "text-[15px] leading-snug xl:text-[17px]" : "text-[12.5px] leading-[1.15]")}>{point}</span>
      </div>
      {order % 3 === 1 ? (
        <motion.span className="absolute -right-1.5 -bottom-2 grid h-7 min-w-7 place-items-center rounded-full border border-[#dde6ee] bg-[#fff] text-sm shadow-md lg:h-8 lg:min-w-8 lg:text-base" style={{ transform: reaction }}>
          {REACTIONS[Math.floor(order / 3) % REACTIONS.length]}
        </motion.span>
      ) : null}
    </motion.div>
  );
}
