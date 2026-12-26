"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Buddy, type Look } from "../action/Buddy";
import { FlowHeading, STAGE, StepButtons, StepWords, type FlowProps } from "./FlowStage";

const YOU: Look = { skin: "#f2c6a0", hair: "#3b2a20", top: "#3d93c2", style: "short" };
const MATE: Look = { skin: "#c98f68", hair: "#231815", top: "#e9f4f8", style: "long" };

/** What the two ends of the line say at each step, and how loud the line between them is. */
const MOMENTS = [
  { you: "In the chat", mate: "Online", loud: 0.05 },
  { you: "Camera and mic ready", mate: "Online", loud: 0.05 },
  { you: "Calling…", mate: "Incoming call", loud: 0.35 },
  { you: "Sharing your screen", mate: "On the call", loud: 1 },
  { you: "Back in the chat", mate: "Back in the chat", loud: 0.05 },
];
const QUIET = 0.05;
const RINGING = 2;
const TALKING = 3;

/** A wave that can be moved by a quarter of its width without a seam. */
const WAVE = Array.from({ length: 161 }, (_, k) => `${k ? "L" : "M"}${k * 5} ${(50 + Math.sin((k / 20) * Math.PI) * 26 + Math.sin((k / 10) * Math.PI) * 14).toFixed(1)}`).join("");

/** Voice and video: two people and the line between them. It is quiet, rings, comes alive, and goes quiet again. */
export function CallFlow({ title, steps, at, goTo }: FlowProps) {
  const now = MOMENTS[at];
  const Icon = steps[at].icon;
  return (
    <div className={STAGE}>
      <div className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[2.5rem] bg-[radial-gradient(70%_90%_at_50%_45%,#2b86aa,#17607f_55%,#0d3f55)] py-[4cqh]">
        <FlowHeading title={title} dark className="text-center" />

        <div className="relative flex w-full items-center justify-between px-[3cqw]">
          <div aria-hidden className="absolute inset-x-[27cqw] top-1/2 h-[26cqh] -translate-y-1/2 overflow-hidden">
            <span className={cn("absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-4 border-dotted border-[#a9dbf0]/70 transition-opacity duration-500", now.loud > QUIET && "opacity-0")} />
            <motion.div className={cn("h-full w-full transition-opacity duration-300", now.loud <= QUIET && "opacity-0")} animate={{ scaleY: now.loud }} transition={{ type: "spring", stiffness: 120, damping: 14 }}>
              <motion.svg viewBox="0 0 800 100" preserveAspectRatio="none" className="h-full w-[200%]" fill="none" animate={{ x: ["0%", "-25%"] }} transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}>
                <path d={WAVE} stroke="#a9dbf0" strokeWidth={5} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </motion.svg>
            </motion.div>
          </div>

          <Tile look={YOU} name="You" status={now.you} awake talking={at === TALKING} lean={9} framed={at === 1} />
          <div aria-hidden className="relative grid h-[17cqh] w-[17cqh] place-items-center">
            {at === RINGING ? [0, 0.6, 1.2].map((delay) => <motion.span key={delay} className="absolute inset-0 rounded-full border-2 border-[#fff]" initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 2.3, opacity: 0 }} transition={{ duration: 1.8, delay, repeat: Infinity, ease: "easeOut" }} />) : null}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={at}
                className="absolute inset-0 grid place-items-center rounded-full bg-[#fff] text-[#17607f] shadow-[0_24px_50px_-16px_rgba(2,25,35,0.8)]"
                initial={{ scale: 0.3, rotate: -90, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0.3, rotate: 90, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <motion.span className="grid h-1/2 w-1/2" animate={at === RINGING ? { rotate: [0, -16, 16, -12, 12, 0] } : undefined} transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 0.5 }}>
                  <Icon className="h-full w-full" strokeWidth={1.8} />
                </motion.span>
              </motion.span>
            </AnimatePresence>
          </div>
          <Tile look={MATE} name="Your teammate" status={now.mate} awake={at >= RINGING} talking={at === TALKING} ringing={at === RINGING} lean={-9} />
        </div>

        <div className="flex flex-col items-center">
          <StepWords steps={steps} at={at} dark className="w-[min(52rem,90cqw)] text-center" />
          <StepButtons steps={steps} at={at} goTo={goTo} dark className="mt-[2.5cqh]" />
        </div>
      </div>
    </div>
  );
}

function Tile({ look, name, status, awake, talking, ringing = false, framed = false, lean }: { look: Look; name: string; status: string; awake: boolean; talking: boolean; ringing?: boolean; framed?: boolean; lean: number }) {
  return (
    <motion.div
      aria-hidden
      className="relative h-[40cqh] w-[min(24cqw,64cqh)] rounded-[2rem] border-4 bg-[linear-gradient(#cfe6ef,#8fbfd1)] shadow-[0_40px_60px_-30px_rgba(2,25,35,0.9)]"
      style={{ transformPerspective: 1100 }}
      animate={{ rotateY: talking ? lean / 3 : lean, x: ringing ? [0, -5, 5, -4, 4, 0] : 0, scale: talking ? 1.05 : 1, borderColor: talking || ringing ? "#ffffff" : "rgba(255,255,255,0.35)" }}
      transition={{ type: "spring", stiffness: 140, damping: 18, x: { duration: 0.5, repeat: ringing ? Infinity : 0, repeatDelay: 0.7 } }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[1.7rem]">
        <Buddy look={look} talking={talking} className={cn("absolute bottom-0 left-1/2 h-[94%] -translate-x-1/2 transition-[opacity,filter] duration-700", !awake && "opacity-45 grayscale")} />
      </div>
      <motion.span className="absolute inset-[9%] [--c:#fff] [background:linear-gradient(var(--c),var(--c))_0_0/28px_4px,linear-gradient(var(--c),var(--c))_0_0/4px_28px,linear-gradient(var(--c),var(--c))_100%_0/28px_4px,linear-gradient(var(--c),var(--c))_100%_0/4px_28px,linear-gradient(var(--c),var(--c))_0_100%/28px_4px,linear-gradient(var(--c),var(--c))_0_100%/4px_28px,linear-gradient(var(--c),var(--c))_100%_100%/28px_4px,linear-gradient(var(--c),var(--c))_100%_100%/4px_28px] [background-repeat:no-repeat]!" initial={false} animate={framed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.25 }} transition={{ duration: 0.45 }} />
      <span className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center rounded-2xl bg-[#fff] px-5 py-1.5 text-center whitespace-nowrap text-navy shadow-[0_14px_30px_-14px_rgba(2,25,35,0.8)]">
        <b className="text-sm leading-tight">{name}</b>
        <span className="text-[13px] leading-tight text-[#17607f]">{status}</span>
      </span>
    </motion.div>
  );
}
