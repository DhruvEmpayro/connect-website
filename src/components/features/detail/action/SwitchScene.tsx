"use client";

import type { CSSProperties } from "react";
import { motion, useTransform } from "framer-motion";
import { Settings } from "lucide-react";
import { FEATURE_ACCENT } from "@/config/features";
import { cn } from "@/lib/utils";
import { CapIcon, FRAME, Points, useCome, useShow, type SceneProps } from "./ActionStage";

const ASPECT = 1.6;
/** The brand teal: every setting uses the same colour. */
const SWITCH_TONE = FEATURE_ACCENT;

/** Where the knob is: 0 on the left for every first capability, 1 on the right for every second. */
const flip = (v: number) => 1 - Math.abs((((v % 2) + 2) % 2) - 1);
/** Cogs behind it all, turned by scrolling. The two large ones reach into each other. */
const COGS = [
  { className: "-top-40 -left-36 h-[34rem] w-[34rem]", turn: 60 },
  { className: "-right-32 -bottom-44 h-[38rem] w-[38rem]", turn: -60 },
  { className: "-bottom-28 left-[30%] h-80 w-80", turn: -95 },
];

/** Settings: the whole section is one huge switch. The app is its knob: it slides across for every capability, and the words come up in the room it leaves. */
export function SwitchScene(props: SceneProps) {
  const { caps, pos } = props;
  const lit = useTransform(pos, flip);
  const slide = useTransform(pos, (v) => `translateX(calc((100cqw - var(--w) - 3rem) * ${flip(v).toFixed(4)}))`);
  return (
    <div className="absolute inset-x-6 top-[5.75rem] bottom-4 m-auto max-h-[calc(41rem/var(--calm))] max-w-[calc(88rem/var(--calm))] [--w:min(calc(100cqw-28rem),calc((100svh-9.75rem)*1.6),calc(57.6rem/var(--calm)))] [container-type:inline-size]">
      <div className="relative h-full overflow-hidden rounded-[3.5rem] shadow-[0_40px_80px_-40px_rgba(10,45,60,0.6),inset_0_10px_30px_-12px_rgba(10,45,60,0.35)]" style={{ background: `color-mix(in srgb, ${SWITCH_TONE} 20%, #fff)` }}>
        {/* Switched on: the track fills with colour. */}
        <motion.span aria-hidden className="absolute inset-0 will-change-[opacity]" style={{ opacity: lit, background: `linear-gradient(110deg, color-mix(in srgb, ${SWITCH_TONE} 78%, #03141c), ${SWITCH_TONE} 60%, #2b86aa)` }} />
        {COGS.map((cog) => (
          <Cog key={cog.className} {...cog} pos={pos} />
        ))}
        {caps.map((cap, i) => (
          <Words key={cap.title} {...props} index={i} />
        ))}
        <div className="pointer-events-none absolute inset-0 flex items-center px-6">
          <motion.div className="pointer-events-auto relative w-(--w) shrink-0 will-change-transform" style={{ aspectRatio: ASPECT, transform: slide }}>
            <div className="absolute inset-0 overflow-hidden rounded-[2.25rem] border-8 border-[#fff] bg-[#fff] shadow-[0_24px_60px_-18px_rgba(3,20,28,0.65)]">
              {caps.map((cap, i) => (
                <Screen key={cap.title} {...props} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Cog({ className, turn, pos }: { className: string; turn: number; pos: SceneProps["pos"] }) {
  const transform = useTransform(pos, (v) => `rotate(${(v * turn).toFixed(2)}deg)`);
  return (
    <motion.span aria-hidden className={cn("absolute text-[#fff] opacity-[0.16] will-change-transform", className)} style={{ transform }}>
      <Settings className="h-full w-full" strokeWidth={1.1} />
    </motion.span>
  );
}

/** The words of one capability, on the side the knob has left. */
function Words({ caps, index, front, goTo }: SceneProps & { index: number }) {
  const cap = caps[index];
  const live = index === front;
  // The knob is on the right for every second one, on the coloured track.
  const on = index % 2 === 1;
  const come = (n: number): CSSProperties => ({
    opacity: live ? 1 : 0,
    transform: live ? "none" : `translateX(${on ? -40 : 40}px)`,
    transition: live ? `opacity 450ms ${200 + n * 80}ms ease-out, transform 700ms ${200 + n * 80}ms cubic-bezier(0.16,1,0.3,1)` : "opacity 160ms, transform 160ms",
  });
  return (
    <div inert={!live} className={cn("absolute inset-y-0 flex w-[calc(100cqw-var(--w)-3rem)] flex-col justify-center px-10", on ? "left-3 text-[#fff]" : "right-3 text-navy")}>
      <span className="mb-5 grid h-20 w-20 place-items-center rounded-3xl shadow-[0_18px_34px_-16px_rgba(3,20,28,0.6)] [@media(max-height:760px)]:mb-3 [@media(max-height:760px)]:h-14 [@media(max-height:760px)]:w-14 [@media(max-height:760px)]:rounded-2xl" style={{ ...come(0), background: on ? "#fff" : SWITCH_TONE, color: on ? SWITCH_TONE : "#fff" }}>
        <CapIcon cap={cap} className="h-1/2 w-1/2" />
      </span>
      <h3 className="heading-display text-[2.6rem] leading-[1.1] font-bold text-balance [@media(max-height:760px)]:text-3xl" style={come(1)}>
        {cap.title}
      </h3>
      <p className={cn("mt-3 max-w-md text-lg leading-snug text-pretty [@media(max-height:760px)]:mt-2 [@media(max-height:760px)]:text-[15px]", on ? "text-[#fff]/90" : "text-ink-2")} style={come(2)}>
        {cap.text}
      </p>
      <div className="mt-5 [&_li]:bg-[#fff]! [@media(max-height:760px)]:mt-3 [@media(max-height:760px)]:[&_ul]:gap-1" style={come(3)}>
        <Points bullets={cap.bullets} accent={SWITCH_TONE} live={live} />
      </div>
      <ul aria-label="Capabilities" className="mt-9 flex gap-1.5 [@media(max-height:760px)]:mt-5" style={{ opacity: live ? 1 : 0, transition: "opacity 200ms" }}>
        {caps.map((other, i) => {
          const open = i === index;
          return (
            <li key={other.title}>
              <button
                type="button"
                onClick={() => goTo(i)}
                title={other.title}
                aria-label={`Show ${other.title}`}
                aria-current={open ? "step" : undefined}
                className={cn("focus-ring grid h-10 w-10 cursor-pointer place-items-center rounded-full transition-[background-color,transform] duration-200 hover:-translate-y-0.5", open ? (on ? "bg-[#fff] text-[#17607f]" : "bg-[#17607f] text-[#fff]") : on ? "bg-[#fff]/20 hover:bg-[#fff]/35" : "bg-[#17607f]/15 text-[#17607f] hover:bg-[#17607f]/25")}
              >
                <CapIcon cap={other} className="h-[1.15rem] w-[1.15rem]" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The next screen is wiped over the last one while the knob is on its way. */
function Screen({ index, pos, front, screen }: SceneProps & { index: number }) {
  const come = useCome(pos, index);
  const show = useShow(pos, index);
  const clipPath = useTransform(come, (v) => {
    if (v >= 1 || v === 0) return "none";
    const left = `${((1 - v) * 100).toFixed(3)}%`;
    return index % 2 ? `inset(0 ${left} 0 0)` : `inset(0 0 0 ${left})`;
  });
  return (
    <motion.div inert={index !== front} className={FRAME} style={{ clipPath, ...show, zIndex: index }}>
      {screen(index, ASPECT)}
    </motion.div>
  );
}
