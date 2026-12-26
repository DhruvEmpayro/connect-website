"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CallScreen, CallTile, Ic, PEOPLE } from "../../connect/appKit";
import type { BoardProps } from "../../messaging/boardKit";

const { arjun, neha, rahul, meera } = PEOPLE;
const TITLE = "Group call · Sales Team";

const DEALS = [
  { account: "Helios Ltd", stage: "Proposal", owner: "Neha", next: "Send revised deck", hot: true },
  { account: "Northwind", stage: "Closing", owner: "Rahul", next: "Call on Friday" },
  { account: "Orbit Co", stage: "Qualified", owner: "Meera", next: "Intro meeting" },
];

/** A line drawn on the shared screen, with the drawer's name at its end. */
function Ink({ on, d, colour, name, at, delay = 0 }: { on: boolean; d: string; colour: string; name: string; at: [number, number]; delay?: number }) {
  return (
    <>
      <svg viewBox="0 0 800 450" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <motion.path d={d} fill="none" stroke={colour} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={on ? { pathLength: { duration: 1.1, delay, ease: "easeInOut" }, opacity: { duration: 0.05, delay } } : { duration: 0.2 }} />
      </svg>
      <motion.span initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ delay: on ? delay + 0.7 : 0, duration: 0.2 }} className="absolute flex items-start" style={{ left: `${at[0] / 8}%`, top: `${at[1] / 4.5}%`, color: colour }}>
        <Ic i="ph:cursor-fill" size={27} />
        <span className="mt-4 rounded-full px-2.5 py-0.5 text-[14px] font-semibold text-[#fff]" style={{ background: colour }}>
          {name}
        </span>
      </motion.span>
    </>
  );
}

function PipelinePage({ step }: { step: number }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-[#fff] text-slate-800">
      <span className="flex h-[40px] shrink-0 items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 text-[14.5px] text-slate-600">
        {["#ff5f57", "#febc2e", "#28c840"].map((dot) => (
          <span key={dot} className="h-3 w-3 rounded-full" style={{ background: dot }} />
        ))}
        <span className="ml-3 flex h-7 flex-1 items-center gap-2 rounded-lg bg-[#fff] px-3">
          <Ic i="mdi:lock" size={15} /> acme.com/deals
        </span>
      </span>
      <div className="relative flex min-h-0 flex-1 flex-col px-8 py-5">
        <span className="text-[27px] font-bold text-slate-900">This week&apos;s pipeline</span>
        <span className="text-[16px] text-slate-600">Sales Team · 18 Dec standup</span>
        <span className="mt-4 grid min-h-0 flex-1 grid-cols-3 gap-5">
          {DEALS.map(({ account, stage, owner, next, hot }) => (
            <span key={account} className={cn("flex flex-col rounded-2xl border-2 px-5 py-4", hot ? "border-[#0078d4] bg-sky-50" : "border-slate-200")}>
              <span className="text-[20px] font-bold text-slate-900">{account}</span>
              <span className="mt-3 text-[15px] font-medium text-slate-500">{stage}</span>
              <span className="mt-1 text-[16px] text-slate-700">{owner}</span>
              <span className="mt-auto text-[15.5px] font-medium text-slate-700">{next}</span>
            </span>
          ))}
        </span>
        <span className="mt-3 rounded-xl bg-slate-50 px-4 py-2.5 text-[15.5px] text-slate-600">
          Next: close <span className="font-semibold text-slate-900">Northwind</span> before Friday.
        </span>
        <Ink on={step >= 3} colour="#b45309" name="You" d="M48 150C78 157 114 155 148 147" at={[156, 128]} />
        <Ink on={step >= 4} delay={0.3} colour="#7e22ce" name="Rahul" d="M248 292C286 304 314 322 336 338M336 338L316 334M336 338L326 318" at={[344, 300]} />
        <Ink on={step >= 4} delay={1.1} colour="#9d174d" name="Meera" d="M42 424C118 434 214 432 318 418" at={[326, 408]} />
      </div>
    </div>
  );
}

export const PRESENT_TIMES = [2300, 1000, 450, 2400, 3800] as const;
/** Someone shares a screen; you press the pencil and draw on it, and so does the team. */
export function PresentScreen({ step }: BoardProps) {
  const pen = step >= 2;
  const rail = [neha, arjun, rahul, meera];
  return (
    <CallScreen
      title={TITLE}
      time="09:48"
      count={4}
      draws
      spot={step === 1 || step === 2 ? "draw" : undefined}
      down={step === 2}
      open={pen ? "draw" : undefined}
      side={
        <div className="flex w-[232px] shrink-0 flex-col border-l border-[#3c4043] bg-[#1a1b1e]">
          <span className="flex h-[66px] shrink-0 items-center justify-between border-b border-[#3c4043] px-4 text-[14px] font-semibold tracking-wide text-[#bdc1c6] uppercase">
            People
            <span className="flex items-center gap-1.5">
              <span className="rounded-full bg-[#fff]/10 px-2 py-0.5 text-[#fff]">4</span>
              <Ic i="mdi:chevron-right" size={22} />
            </span>
          </span>
          <span className="grid min-h-0 flex-1 grid-rows-4 gap-3 p-3">
            {rail.map((who) => (
              <CallTile key={who.name} small who={who} you={who === arjun} host={who === arjun} talking={who === (step >= 4 ? rahul : step === 3 ? arjun : neha)} muted={who === meera} />
            ))}
          </span>
        </div>
      }
    >
      <PipelinePage step={step} />
    </CallScreen>
  );
}
