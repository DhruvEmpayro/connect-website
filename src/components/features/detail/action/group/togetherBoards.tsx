"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AudioLines, MonitorUp, UsersRound, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { SHEET, Signal } from "../calling/callKit";
import { PEOPLE, Pop, type BoardProps } from "../messaging/boardKit";
import { STAGE } from "./peopleBoards";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;

/** What the others draw: each has a pen of their own. */
const PENS = [
  { who: priya, colour: "#c2416b", at: { left: 74, top: 196 }, lines: ["M172 338c-34-28-48-44-40-62 8-16 30-14 40 6 10-20 32-22 40-6 8 18-6 34-40 62Z"] },
  { who: rahul, colour: "#2563c9", at: { left: 646, top: 188 }, lines: ["M680 62a34 34 0 1 0 .1 0Z", "M680 16v22M680 154v22M604 96h22M734 96h22M626 42l16 16M718 134l16 16M734 42l-16 16M642 134l-16 16"] },
  { who: meera, colour: "#6a45b8", at: { left: 694, top: 398 }, lines: ["M676 436v-62", "M676 374c-34-6-34-46 0-34 34-12 34 28 0 34Z", "M676 412c-20-2-28-12-30-24M676 412c20-2 28-12 30-24"] },
];
const INK = "#d6382c";

function Stroke({ d, on, colour, delay = 0 }: { d: string; on: boolean; colour: string; delay?: number }) {
  return <motion.path d={d} stroke={colour} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={on ? { pathLength: { duration: 0.9, delay, ease: "easeInOut" }, opacity: { duration: 0.05, delay } } : { duration: 0.15 }} />;
}

export const PRESENT_TIMES = [1300, 1400, 1700, 1300, 3800] as const;
/** Presenting: the team watches one drawing, and then everybody may draw on it. */
export function PresentBoard({ step }: BoardProps) {
  const everyone = step >= 3;
  const party = step >= 4;
  return (
    <div className={STAGE}>
      <div className="absolute top-8 left-6 h-[268px] w-[214px] overflow-hidden rounded-[1.75rem] border-[6px] border-(--tone)" style={{ background: neha.tint }}>
        <Buddy look={neha.look} talking={step < 4} className="absolute bottom-0 left-1/2 h-[84%] -translate-x-1/2" />
        <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#fff] px-4 py-1.5 text-[17px] font-bold whitespace-nowrap">
          <MonitorUp className="h-5 w-5 text-(--tone)" /> Neha presents
        </span>
      </div>
      <motion.div initial={false} animate={{ scale: step === 3 ? 1.06 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 15 }} className={cn(SHEET, "absolute top-[322px] left-6 w-[214px] px-5 py-5 leading-snug")}>
        <span className="block text-[17px] font-medium text-zinc-600">Who can draw?</span>
        <span className="mt-0.5 block text-[21px] font-bold">{everyone ? "Everyone" : "Only Neha"}</span>
        <span className="mt-3 flex h-10 w-[72px] rounded-full p-1 transition-colors duration-300" style={{ background: everyone ? "var(--tone)" : "#cfcbc2" }}>
          <motion.span initial={false} animate={{ x: everyone ? 32 : 0 }} transition={{ type: "spring", stiffness: 420, damping: 24 }} className="h-8 w-8 rounded-full bg-[#fff]" />
        </span>
      </motion.div>

      <div className="absolute top-8 right-6 h-[470px] w-[796px] overflow-hidden rounded-[1.75rem] border-[8px] border-[#fff] bg-[#d9f0f8] shadow-[0_30px_60px_-28px_rgba(90,40,0,0.7)]">
        <svg viewBox="0 0 780 454" className="absolute inset-0 h-full w-full">
          <path d="M0 400h780v54H0Z" fill="#bfe0b4" />
          <rect x="228" y="128" width="330" height="276" rx="10" fill="#fff5e6" />
          <rect x="258" y="232" width="150" height="112" rx="8" fill="#9ed4ec" />
          <path d="M280 344v-34c0-14 26-14 26 0v34ZM330 344v-52c0-14 34-14 34 0v52Z" fill="#ef7d57" />
          <rect x="440" y="232" width="84" height="172" rx="8" fill="#17607f" />
          <circle cx="454" cy="322" r="6" fill="#f3b63f" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${216 + i * 59} 166h59v34a29.5 24 0 0 1-59 0Z`} fill={i % 2 ? "#fff" : "#ef7d57"} />
          ))}
          <motion.g initial={false} animate={{ scale: step >= 2 ? 1.42 : 1 }} transition={{ type: "spring", stiffness: 190, damping: 11, delay: step === 2 ? 0.5 : 0 }} style={{ transformOrigin: "393px 128px" }}>
            <rect x="315" y="84" width="156" height="50" rx="14" fill="#b4560b" />
            <text x="393" y="118" textAnchor="middle" fontSize="27" fontWeight="800" fill="#fff">
              Our shop
            </text>
          </motion.g>
          <Stroke on={step === 1 || step === 2} colour={INK} d="M322 66c60-30 160-26 180 34 14 52-70 62-130 56-70-6-100-46-62-82 14-14 40-22 66-24" />
          {PENS.map(({ who, colour, lines }, i) => lines.map((d, k) => <Stroke key={who.name + k} on={party} colour={colour} d={d} delay={i * 0.3 + k * 0.5} />))}
        </svg>
        <Pop on={step === 1 || step === 2} delay={0.7} className="absolute top-[34px] left-[528px] rounded-2xl rounded-bl-md bg-[#d6382c] px-4 py-2 text-[20px] font-bold text-[#fff]">
          Make it bigger!
        </Pop>
        {PENS.map(({ who, colour, at }, i) => (
          <Pop key={who.name} on={party} delay={0.2 + i * 0.3} className="absolute rounded-full px-3.5 py-1 text-[17px] font-bold text-[#fff]">
            <span className="absolute rounded-full px-3.5 py-1" style={{ ...at, background: colour }}>
              {who.name}
            </span>
          </Pop>
        ))}
      </div>

      {/* The team in the front row. */}
      <div className="absolute inset-x-6 bottom-0 flex justify-center gap-7">
        {[arjun, priya, kabir, rahul, meera].map((who, i) => {
          const draws = party && PENS.some((pen) => pen.who === who);
          return (
            <motion.span key={who.name} initial={false} animate={{ y: draws ? [20, -4, 20, 0] : 20 }} transition={{ duration: 0.9, delay: draws ? i * 0.12 : 0 }} className="block h-[172px] w-[172px]">
              <Buddy look={who.look} talking={draws} className="h-full w-full" />
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}

const HUB = { x: 540, y: 330 };
/** Where the lost one drifts to. */
const LOST = { x: 985, y: 590 };
const LINKED = [
  { who: arjun, x: 190, y: 190, level: 4 },
  { who: priya, x: 890, y: 190, level: 4 },
  { who: neha, x: 190, y: 500, level: 3 },
  { who: meera, x: 540, y: 572, level: 4 },
  { who: kabir, x: 890, y: 500, level: 4 },
];
const LOST_NOTES = ["Everyone is connected", "Kabir's network is weak", "Kabir lost the network", "Bringing Kabir back…", "Kabir is back, with no new invite"];
export const LINK_TIMES = [1600, 1400, 1900, 1100, 3400] as const;
/** Nobody gets dropped: a line to one person breaks, and pulls them back into the call. */
export function LinkBoard({ step }: BoardProps) {
  const lost = step === 2;
  const back = step === 4;
  return (
    <div className={STAGE}>
      <svg viewBox="0 0 1080 700" className="absolute inset-0 h-full w-full">
        {LINKED.map(({ who, x, y }) => {
          const drops = who === kabir;
          const weak = drops && step === 1;
          const to = drops && (lost || step === 3) ? LOST : { x, y };
          return (
            <motion.line
              key={who.name}
              x1={HUB.x}
              y1={HUB.y}
              initial={false}
              animate={{ x2: drops && lost ? HUB.x + 90 : to.x, y2: drops && lost ? HUB.y + 45 : to.y, opacity: drops && lost ? 0 : 1 }}
              transition={{ type: "spring", stiffness: 110, damping: 15 }}
              stroke={weak ? "#e2952b" : "var(--tone)"}
              strokeWidth={weak ? 6 : 12}
              strokeLinecap="round"
              strokeDasharray={weak ? "4 18" : undefined}
            />
          );
        })}
      </svg>
      {/* Voices going round between everyone. */}
      {LINKED.map(({ who, x, y }, i) =>
        who === kabir && step > 0 && !back ? null : (
          <motion.span key={`${who.name}${back}`} className="absolute -mt-3 -ml-3 h-6 w-6 rounded-full border-4 border-(--tone) bg-[#fff]" style={{ left: 0, top: 0 }} initial={{ x: x, y: y }} animate={{ x: [x, HUB.x, x], y: [y, HUB.y, y] }} transition={{ duration: 2.6, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }} />
        ),
      )}
      <motion.div initial={false} animate={{ scale: back ? [1, 1.14, 1] : 1 }} transition={{ duration: 0.5, delay: back ? 0.25 : 0 }} className="absolute grid h-[190px] w-[190px] place-items-center rounded-full border-[9px] border-[#fff] bg-(--tone) text-[#fff] shadow-[0_26px_50px_-18px_rgba(20,50,110,0.9)]" style={{ left: HUB.x - 95, top: HUB.y - 95 }}>
        <span className="flex flex-col items-center gap-1 text-[21px] font-bold">
          <UsersRound className="h-14 w-14" /> Team call
        </span>
      </motion.div>
      {LINKED.map(({ who, x, y, level }) => {
        const drops = who === kabir;
        const out = drops && (lost || step === 3);
        const bars = drops ? [4, 1, 0, 2, 4][step] : level;
        return (
          <motion.div key={who.name} initial={false} animate={{ x: (out ? LOST.x : x) - 85, y: (out ? LOST.y : y) - 85, rotate: out ? 14 : 0, scale: out ? 0.82 : 1 }} transition={drops && step === 4 ? { type: "spring", stiffness: 120, damping: 9 } : { type: "spring", stiffness: 60, damping: 13 }} className="absolute top-0 left-0 h-[170px] w-[170px]">
            {drops && back ? <span className="absolute inset-0 rounded-full bg-[#2fbf7f] opacity-40 motion-safe:animate-ping [animation-duration:1.6s]" /> : null}
            <span className={cn("absolute inset-0 overflow-hidden rounded-full border-[7px] shadow-lg transition-colors duration-500", drops && back ? "border-[#2fbf7f]" : "border-[#fff]")} style={{ background: out ? "#dcdfe4" : who.tint }}>
              <Buddy look={who.look} talking={drops ? back : who === priya} className={cn("h-full w-full transition-opacity duration-500", out && "opacity-45")} />
            </span>
            <span className="absolute -bottom-3 left-1/2 flex h-10 -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#fff] px-4 text-[17px] font-bold whitespace-nowrap shadow-md">
              {who.name} {bars ? <Signal level={bars} className="h-5" /> : <WifiOff className="h-5 w-5 text-[#d6382c]" strokeWidth={2.6} />}
            </span>
          </motion.div>
        );
      })}
      <div className="absolute inset-x-0 top-9 flex justify-center">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={step} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0, transition: { duration: 0.15 } }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className={cn(SHEET, "flex h-[68px] items-center gap-3.5 rounded-full px-8 text-[22px] font-bold")}>
            <span className="h-4 w-4 rounded-full" style={{ background: ["#1c9a62", "#e2952b", "#d6382c", "#e2952b", "#1c9a62"][step] }} /> {LOST_NOTES[step]}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="absolute top-[334px] left-6 flex items-center gap-2 rounded-full bg-[#fff] px-4 py-2 text-[17px] font-bold shadow-md">
        <AudioLines className="h-5 w-5 text-(--tone)" /> Noise removed
      </span>
    </div>
  );
}
