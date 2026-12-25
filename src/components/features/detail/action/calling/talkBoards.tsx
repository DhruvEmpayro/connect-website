"use client";

import { motion } from "framer-motion";
import { FileText, Hand, MonitorUp, PencilLine } from "lucide-react";
import { cn } from "@/lib/utils";
import { PEOPLE, Pop, Face, type BoardProps } from "../messaging/boardKit";
import { Controls, GREEN, PALE, SHEET, Tile } from "./callKit";

const { arjun, priya } = PEOPLE;
const PEN = "#e0522d";
const PEN_2 = "#6a45b8";

/** A line somebody draws by hand. */
function Stroke({ d, on, colour, delay = 0 }: { d: string; on: boolean; colour: string; delay?: number }) {
  return <motion.path d={d} stroke={colour} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={on ? { pathLength: { duration: 0.8, delay, ease: "easeInOut" }, opacity: { duration: 0.05, delay } } : { duration: 0.15 }} />;
}

const SALES = [
  { month: "Jan", height: 110 },
  { month: "Feb", height: 150 },
  { month: "Mar", height: 130 },
  { month: "Apr", height: 255 },
  { month: "May", height: 180 },
];
export const ANNOTATE_TIMES = [1000, 1300, 1500, 1200, 3200] as const;
/** Screen sharing: you circle what you mean, then let the other person draw as well. */
export function AnnotateBoard({ step }: BoardProps) {
  const both = step >= 3;
  return (
    <div className="flex h-full gap-7 p-8">
      <div className={cn(SHEET, "relative flex flex-1 flex-col overflow-hidden border-4 border-[#2fbf7f]")}>
        <span className="flex h-14 items-center gap-3 px-6 text-[18px] font-bold text-[#fff]" style={{ background: GREEN }}>
          <MonitorUp className="h-6 w-6" /> You are sharing your screen
        </span>
        <div className="relative mx-auto h-[540px] w-[720px]">
          <span className="absolute top-7 left-6 text-[27px] font-bold">Sales this year</span>
          <div className="absolute inset-x-6 bottom-9 flex items-end justify-between border-b-4 border-line px-6">
            {SALES.map(({ month, height }, i) => (
              <span key={month} className="relative w-20 rounded-t-xl" style={{ height, background: i === 3 ? "#2fbf7f" : "#bfe3d1" }}>
                <span className="absolute inset-x-0 -bottom-9 text-center text-[18px] font-semibold text-zinc-600">{month}</span>
              </span>
            ))}
          </div>
          <svg viewBox="0 0 720 540" className="absolute inset-0 h-full w-full">
            <Stroke on={step >= 1} colour={PEN} d="M470 214c56-20 116 0 118 122 2 118-30 198-78 198-54 0-82-76-78-168 4-84 26-134 74-146" />
            <Stroke on={step >= 2} colour={PEN} d="M322 172c44 0 78 14 112 48" />
            <Stroke on={step >= 2} colour={PEN} delay={0.6} d="M438 190l0 34-35-3" />
            <Stroke on={step >= 4} colour={PEN_2} d="M28 78c60 9 130-6 190 2" />
            <Stroke on={step >= 4} colour={PEN_2} delay={0.7} d="M250 52l16 18 34-42" />
          </svg>
          <Pop on={step >= 2} className="absolute top-[136px] left-[168px] rounded-2xl px-4 py-2 text-[20px] font-bold text-[#fff] [background:#e0522d]">
            Best month!
          </Pop>
          <Pop on={step >= 4} delay={0.9} className="absolute top-7 left-[318px] flex items-center gap-2 rounded-full px-4 py-1.5 text-[17px] font-bold text-[#fff] [background:#6a45b8]">
            <PencilLine className="h-5 w-5" /> Priya
          </Pop>
        </div>
      </div>
      <div className="flex w-[264px] flex-col gap-5">
        <Tile who={arjun} name="You" room="home" talking={step < 3} className="flex-1" />
        <Tile who={priya} room="study" talking={both} className="flex-1" />
        <span className={cn(SHEET, "flex items-center gap-3 px-4 py-4 text-[18px] leading-tight font-bold")}>
          <span className="flex h-8 w-14 shrink-0 rounded-full p-1 transition-colors duration-300" style={{ background: both ? GREEN : "#cfcbc2" }}>
            <motion.span initial={false} animate={{ x: both ? 24 : 0 }} transition={{ type: "spring", stiffness: 420, damping: 26 }} className="h-6 w-6 rounded-full bg-[#fff]" />
          </span>
          Priya can draw
        </span>
      </div>
    </div>
  );
}

const CHEERS = [
  { emoji: "👏", x: 40 },
  { emoji: "❤️", x: 130 },
  { emoji: "😂", x: 220 },
  { emoji: "🎉", x: 90 },
  { emoji: "👍", x: 180 },
];
export const INCALL_TIMES = [900, 2100, 1700, 1700, 1500, 2800] as const;
/** In the call: reactions fly up, a hand goes up, and a file lands in the chat beside it. */
export function InCallBoard({ step }: BoardProps) {
  return (
    <div className="flex h-full gap-7 p-8">
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <div className="flex min-h-0 flex-1 gap-5">
          <Tile who={arjun} name="You" room="home" talking={step < 2} className="flex-1" />
          <Tile who={priya} room="study" talking={step >= 3} className="flex-1">
            <Pop on={step >= 2} className="absolute top-5 right-5 flex items-center gap-2 rounded-full bg-[#f3b63f] px-4 py-2 text-[18px] font-bold">
              <motion.span initial={false} animate={step === 2 ? { rotate: [0, 22, -12, 22, 0] } : { rotate: 0 }} transition={{ duration: 0.9 }}>
                <Hand className="h-6 w-6" />
              </motion.span>
              Hand raised
            </Pop>
            {step === 1
              ? CHEERS.map(({ emoji, x }, i) => (
                  <motion.span key={emoji} className="absolute bottom-16 text-[44px] leading-none" style={{ left: x }} initial={{ y: 0, opacity: 0, scale: 0.4 }} animate={{ y: -390, opacity: [0, 1, 1, 0], scale: [0.4, 1.2, 1, 0.9], rotate: i % 2 ? 16 : -16 }} transition={{ duration: 1.8, delay: i * 0.12, ease: "easeOut" }}>
                    {emoji}
                  </motion.span>
                ))
              : null}
          </Tile>
        </div>
        <Controls lit={step === 1 ? 3 : undefined} />
      </div>
      <div className={cn(SHEET, "flex w-[330px] flex-col gap-5 p-6")}>
        <span className="text-[23px] font-bold">Call chat</span>
        <Pop on={step >= 3} from="below" className="flex items-end gap-3">
          <Face who={priya} size={50} />
          <span className="rounded-3xl rounded-bl-md px-5 py-3 text-[18px] font-medium" style={{ background: PALE }}>
            Here is the plan
          </span>
        </Pop>
        <Pop on={step >= 4} from="below" className="ml-[62px] flex items-center gap-3 rounded-2xl border-2 border-[#bfe3d1] p-3">
          <span className="grid h-14 w-12 place-items-center rounded-xl bg-[#d6382c] text-[#fff]">
            <FileText className="h-7 w-7" />
          </span>
          <span className="leading-snug">
            <span className="block text-[18px] font-bold">Plan.pdf</span>
            <span className="block text-[16px] text-zinc-600">2 MB</span>
          </span>
        </Pop>
        <Pop on={step >= 5} from="below" className="self-end rounded-3xl rounded-br-md px-5 py-3 text-[18px] font-medium text-[#fff] [background:#12704a]">
          Got it, thanks! 🙌
        </Pop>
        <span className="mt-auto rounded-full border-2 border-line px-5 py-3 text-[17px] text-muted">Message</span>
      </div>
    </div>
  );
}
