"use client";

import { motion } from "framer-motion";
import { Bell, BellRing, Check, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Face, PEOPLE, Pop, type BoardProps } from "../../action/messaging/boardKit";
import { PALE, Pointer, SHEET, Swap } from "./heroKit";

const { meera } = PEOPLE;
const DONE = ["Book the meeting room", "Reply to the design team"];
const TASK = "Send the quote";
export const TASK_TIMES = [1200, 900, 500, 1300, 1700, 1900, 3400] as const;

/** A message becomes a reminder, the clock gets there, and the follow-up is ticked off. */
export function TaskHero({ step }: BoardProps) {
  const saved = step >= 3;
  const rings = step === 5;
  const done = step >= 6;
  return (
    <>
      <div className={cn(SHEET, "top-6 left-7 w-[384px] p-5")}>
        <div className="flex items-center gap-3">
          <Face who={meera} size={52} online />
          <span className="text-[19px] font-bold">Meera</span>
        </div>
        <span className="mt-3 block rounded-[20px] rounded-tl-md px-5 py-3.5 text-[19px] leading-snug font-medium" style={{ background: PALE }}>
          Can you send the quote by 5 PM?
        </span>
        <motion.span initial={false} animate={{ backgroundColor: saved ? "#d6f2e4" : "#17607f", color: saved ? "#0b6b49" : "#ffffff", scale: step === 1 ? 1.06 : 1 }} className="mt-3 inline-block rounded-full px-5 py-2.5 text-[17px] font-bold">
          <Swap
            on={saved}
            before={<span className="flex items-center gap-2"><Bell className="h-5 w-5" /> Remind me</span>}
            after={<span className="flex items-center gap-2"><Check className="h-5 w-5" strokeWidth={3} /> Today, 5 PM</span>}
          />
        </motion.span>
      </div>

      <ClockFace late={step >= 4} rings={rings} />

      <div className={cn(SHEET, "inset-x-7 bottom-6 h-[224px] px-6 pt-4")}>
        <div className="flex items-center justify-between text-[20px] font-bold">
          My to-dos
          <span className="text-[16px] font-semibold text-muted">{done ? "3 of 3 done" : saved ? "2 of 3 done" : "2 of 2 done"}</span>
        </div>
        <div className="mt-3 space-y-2">
          <Pop on={saved} from="below" className={cn("flex h-[48px] items-center gap-3.5 rounded-2xl px-4 text-[18px] font-semibold transition-colors duration-500", done ? "bg-emerald-50" : rings ? "bg-amber-100" : "bg-[#e8f3f9]")}>
            <Box on={done} />
            <Struck on={done}>{TASK}</Struck>
            <span className="ml-auto flex items-center gap-1.5 text-[16px] text-[#17607f]">
              <Clock className="h-[18px] w-[18px]" /> 5 PM
            </span>
          </Pop>
          {DONE.map((text) => (
            <motion.div key={text} initial={false} animate={{ y: saved ? 0 : -56 }} transition={{ type: "spring", stiffness: 200, damping: 24 }} className="flex h-[44px] items-center gap-3.5 px-4 text-[18px] font-medium">
              <Box on />
              <Struck on>{text}</Struck>
            </motion.div>
          ))}
        </div>
      </div>

      {/* The task on its way from the chat to the list. */}
      {step === 3 ? (
        <motion.span initial={{ x: 70, y: 130, opacity: 0, scale: 0.7 }} animate={{ x: [70, 250, 60], y: [130, 200, 332], opacity: [0, 1, 0], scale: [0.7, 1, 0.9] }} transition={{ duration: 0.8, ease: "easeInOut" }} className="absolute top-0 left-0 z-20 rounded-2xl bg-[#ffd978] px-5 py-3 text-[18px] font-bold shadow-xl">
          {TASK}
        </motion.span>
      ) : null}

      <Pop on={rings} from="right" className="absolute top-[196px] right-0 z-10 flex items-center gap-3.5 rounded-[22px] bg-[#fff] py-3.5 pr-6 pl-4 shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_24px_46px_-14px_rgba(18,48,61,0.45)]">
        <motion.span animate={rings ? { rotate: [0, -18, 16, -12, 8, 0] } : { rotate: 0 }} transition={{ duration: 0.7, repeat: rings ? 1 : 0, delay: 0.2 }} className="grid h-12 w-12 place-items-center rounded-full bg-amber-400">
          <BellRing className="h-6 w-6" />
        </motion.span>
        <span className="leading-tight">
          <span className="block text-[16px] font-semibold text-muted">It&apos;s time</span>
          <span className="text-[19px] font-bold">{TASK}</span>
        </span>
      </Pop>
      <Pointer x={step === 0 ? 420 : 176} y={step === 0 ? 330 : 214} show={step < 3} tap={step === 2} />
    </>
  );
}

const Box = ({ on }: { on: boolean }) => (
  <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-lg border-[2.5px] transition-colors duration-300", on ? "border-emerald-600 bg-emerald-600 text-[#fff]" : "border-[#8fb4c6] bg-[#fff]")}>
    {on ? <Check className="h-5 w-5" strokeWidth={3.5} /> : null}
  </span>
);

const Struck = ({ on, children }: { on: boolean; children: string }) => (
  <span className={cn("relative transition-colors duration-300", on && "text-muted")}>
    {children}
    <motion.span initial={false} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 0.35 }} className="absolute top-1/2 left-0 h-[2px] w-full origin-left bg-current" />
  </span>
);

/** Shows two o'clock, and runs on to five when it is `late`. */
function ClockFace({ late, rings }: { late: boolean; rings: boolean }) {
  const turn = { duration: late ? 1.5 : 0.4, ease: "easeInOut" as const };
  return (
    <motion.div animate={rings ? { rotate: [0, -5, 5, -4, 4, 0] } : { rotate: 0 }} transition={{ duration: 0.5, repeat: rings ? 2 : 0 }} className="absolute top-7 right-8 h-[172px] w-[172px]">
      <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_18px_22px_rgba(6,32,45,0.4)]">
        <circle cx="50" cy="50" r="48" fill="#ffd978" />
        <circle cx="50" cy="50" r="40" fill="#fff" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={i % 3 ? "M50 14v4" : "M50 14v7"} stroke="#17607f" strokeWidth={i % 3 ? 1.8 : 3} strokeLinecap="round" transform={`rotate(${i * 30} 50 50)`} />
        ))}
        <motion.g initial={false} animate={{ rotate: late ? 150 : 60 }} transition={turn} style={{ transformBox: "view-box", transformOrigin: "50px 50px" }}>
          <path d="M50 50V32" stroke="#1f1d1a" strokeWidth={5} strokeLinecap="round" />
        </motion.g>
        <motion.g initial={false} animate={{ rotate: late ? 1080 : 0 }} transition={turn} style={{ transformBox: "view-box", transformOrigin: "50px 50px" }}>
          <path d="M50 50V22" stroke="#17607f" strokeWidth={3.4} strokeLinecap="round" />
        </motion.g>
        <circle cx="50" cy="50" r="4" fill="#ef7d57" />
      </svg>
    </motion.div>
  );
}
