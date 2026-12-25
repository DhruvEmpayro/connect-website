"use client";

import { motion } from "framer-motion";
import { Check, Hand, MessageSquareText, MonitorUp, PencilLine, PhoneOff, Plus, Smile, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Room } from "../calling/callKit";
import { Face, PEOPLE, Pop, type BoardProps } from "../messaging/boardKit";
import { AMBER, Caption, GLIDE, GREEN, HONEY, Key, LIGHT, Mouse, PRESS, RED, SHEET, STAGE, TONE } from "./meetingKit";

const { arjun, priya, neha, rahul } = PEOPLE;

const TOOLS = [
  { Icon: MonitorUp, name: "Present" },
  { Icon: PencilLine, name: "Draw" },
  { Icon: Hand, name: "Raise hand" },
  { Icon: Smile, name: "React" },
  { Icon: MessageSquareText, name: "Chat" },
];
const TOOL_LINES = ["A meeting has everything a call has", "Show your screen to everyone", "Your team can draw on it", "A guest has a question? They raise a hand", "Send a quick reaction", "Write in the meeting chat"];
const BARS = [92, 128, 116, 168, 214];
const REACTIONS = ["👍", "👏", "❤️", "🎉", "😄"];
export const TOOLS_TIMES = [1400, 1800, 2100, 2000, 2200, 3800] as const;
/** One tool after another lights up below, and the call above shows what it does. */
export function ToolsBoard({ step }: BoardProps) {
  const chat = step >= 5;
  return (
    <div className={STAGE}>
      <Caption lines={TOOL_LINES} step={step} />
      <div className="absolute top-[100px] left-0 h-[448px] w-[742px] overflow-hidden rounded-3xl border-[6px] border-[#fff] shadow-[0_20px_44px_-22px_rgba(70,20,110,0.7)]">
        <Room kind="home" />
        <Buddy look={arjun.look} talking={step === 0} className="absolute bottom-0 left-1/2 h-[84%] -translate-x-1/2" />
        <motion.div initial={false} animate={{ y: step >= 1 ? "0%" : "104%" }} transition={GLIDE} className="absolute inset-0 bg-[#fff] px-9 pt-7">
          <span className="text-[27px] font-bold">Sales this year</span>
          <span className="absolute top-7 right-7 flex items-center gap-2 rounded-full px-4 py-1.5 text-[17px] font-bold" style={{ background: LIGHT, color: TONE }}>
            <MonitorUp className="h-5 w-5" /> You present
          </span>
          <div className="absolute inset-x-12 bottom-8 flex h-[290px] items-end justify-between border-b-4 border-line">
            {BARS.map((height, i) => (
              <motion.span key={height} initial={false} animate={{ height: step >= 1 ? height : 10 }} transition={{ ...GLIDE, delay: step >= 1 ? 0.35 + i * 0.1 : 0 }} className="w-[88px] rounded-t-2xl" style={{ background: i === 4 ? TONE : "#d9b7ef" }} />
            ))}
          </div>
          <svg viewBox="0 0 730 436" className="absolute inset-0 h-full w-full" fill="none" stroke="#e0662f" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
            {["M628 178c-60-14-112 40-108 124s52 118 104 112 74-70 66-130-40-104-92-104", "M360 128c50-8 92 8 130 48M494 142l-2 36-36-4"].map((line, i) => (
              <motion.path key={line} d={line} initial={false} animate={{ pathLength: step >= 2 ? 1 : 0, opacity: step >= 2 ? 1 : 0 }} transition={step >= 2 ? { pathLength: { duration: 0.8, delay: 0.3 + i * 0.7 }, opacity: { duration: 0.01, delay: 0.3 + i * 0.7 } } : { duration: 0.1 }} />
            ))}
          </svg>
          <Pop on={step >= 2} delay={0.3} className="absolute top-[92px] left-[250px] flex items-center gap-2 rounded-full bg-[#b8481a] py-1 pr-4 pl-1 text-[18px] font-bold text-[#fff]">
            <Face who={priya} size={42} /> Priya draws
          </Pop>
        </motion.div>
        {step === 4
          ? REACTIONS.map((face, i) => (
              <motion.span key={face} initial={{ y: 0, opacity: 0, scale: 0.4 }} animate={{ y: -330 - i * 14, x: [0, 18, -14, 10], opacity: [0, 1, 1, 0], scale: 1 }} transition={{ duration: 1.7, delay: 0.1 + i * 0.12, ease: "easeOut" }} className="absolute bottom-3 text-[54px]" style={{ left: 60 + i * 132 }}>
                {face}
              </motion.span>
            ))
          : null}
      </div>

      <div className="absolute top-[100px] right-0 flex h-[448px] w-[294px] flex-col gap-4">
        {[priya, rahul].map((who, i) => (
          <span key={who.name} className="relative flex-1 overflow-hidden rounded-3xl border-[6px] border-[#fff] shadow-[0_20px_44px_-22px_rgba(70,20,110,0.7)]" style={{ background: who.tint }}>
            <Buddy look={who.look} talking={i ? step === 3 : step === 2} className="absolute bottom-0 left-1/2 h-[86%] -translate-x-1/2" />
            <span className="absolute bottom-3 left-3 rounded-full bg-[#fff] px-3.5 py-0.5 text-[17px] font-bold">{i ? "Rahul, guest" : "Priya"}</span>
            {i ? (
              <Pop on={step === 3} delay={0.2} className="absolute top-3 right-3">
                <motion.span animate={{ rotate: [-14, 14, -14] }} transition={{ duration: 0.8, repeat: Infinity }} className="grid h-[68px] w-[68px] origin-bottom place-items-center rounded-full bg-[#f3b63f] text-[38px]">
                  ✋
                </motion.span>
              </Pop>
            ) : null}
          </span>
        ))}
        <motion.div initial={false} animate={{ x: chat ? 0 : 340 }} transition={GLIDE} className={cn(SHEET, "absolute inset-0 flex flex-col gap-4 p-5")}>
          <span className="border-b-2 border-line pb-3 text-[21px] font-bold">Meeting chat</span>
          {[
            { who: rahul, text: "Can you send this?" },
            { who: arjun, text: "Yes, right after" },
            { who: rahul, text: "Thank you! 🙌" },
          ].map(({ who, text }, i) => (
            <Pop key={text} on={chat} delay={0.4 + i * 0.55} from="below" className={cn("flex items-end gap-2", i === 1 && "flex-row-reverse")}>
              <Face who={who} size={46} />
              <span className="rounded-2xl px-4 py-2.5 text-[18px] leading-snug font-medium" style={i === 1 ? { background: TONE, color: "#fff" } : { background: LIGHT }}>
                {text}
              </span>
            </Pop>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-[30px] flex items-start justify-center gap-7">
        {TOOLS.map(({ Icon, name }, i) => {
          const lit = step === i + 1;
          return (
            <span key={name} className="flex w-[104px] flex-col items-center gap-1.5 text-[17px] font-bold whitespace-nowrap">
              <motion.span initial={false} animate={{ scale: lit ? 1.14 : 1 }} transition={PRESS} className="grid h-[62px] w-[62px] place-items-center rounded-full shadow-[0_10px_22px_-10px_rgba(70,20,110,0.7)] transition-colors duration-300" style={lit ? { background: TONE, color: "#fff" } : { background: "#fff", color: TONE }}>
                <Icon className="h-7 w-7" strokeWidth={2.3} />
              </motion.span>
              {name}
            </span>
          );
        })}
        <span className="grid h-[62px] w-[92px] place-items-center rounded-full text-[#fff]" style={{ background: RED }}>
          <PhoneOff className="h-7 w-7" />
        </span>
      </div>
    </div>
  );
}

const TIME_LINES = ["A good talk, and time is running", "Five minutes before the end, the host is told", "Press + Time", "Choose how much more you need", "Nobody had to leave"];
const LEFT = [12, 5, 5, 5, 20];
const CIRCLE = 2 * Math.PI * 130;
const SEATS = [
  { who: arjun, name: "You, host", x: 20, y: 112 },
  { who: priya, name: "Priya", x: 20, y: 318 },
  { who: neha, name: "Neha", x: 856, y: 112 },
  { who: rahul, name: "Rahul", x: 856, y: 318 },
];
const TIME_MOUSE = [undefined, undefined, [850, 604], [640, 606], undefined] as const;
export const TIME_TIMES = [1700, 1900, 1200, 2000, 3800] as const;
/** The time that is left is a ring that empties; adding time fills it again while everybody stays. */
export function TimeBoard({ step }: BoardProps) {
  const low = step >= 1 && step < 4;
  const added = step >= 4;
  const colour = low ? "#c97a00" : TONE;
  return (
    <div className={STAGE}>
      <Caption lines={TIME_LINES} step={step} />
      {SEATS.map(({ who, name, x, y }, i) => (
        <span key={who.name} className="absolute h-[190px] w-[184px] overflow-hidden rounded-3xl border-[6px] border-[#fff] shadow-[0_20px_44px_-22px_rgba(70,20,110,0.7)]" style={{ left: x, top: y, background: who.tint }}>
          <Buddy look={who.look} talking={added || (step === 0 && i % 2 === 0)} className="absolute bottom-0 left-1/2 h-[88%] -translate-x-1/2" />
          <span className="absolute bottom-2 left-2 rounded-full bg-[#fff] px-3 py-0.5 text-[17px] font-bold">{name}</span>
        </span>
      ))}
      <motion.div initial={false} animate={{ scale: step === 1 ? [1, 1.05, 1] : 1 }} transition={{ duration: 0.7 }} className="absolute top-[108px] left-1/2 h-[404px] w-[404px] -translate-x-1/2">
        <svg viewBox="0 0 300 300" className="h-full w-full -rotate-90">
          <circle cx="150" cy="150" r="142" fill="#fff" />
          <circle cx="150" cy="150" r="130" fill="none" stroke={low ? HONEY : LIGHT} strokeWidth="22" />
          <motion.circle cx="150" cy="150" r="130" fill="none" strokeWidth="22" strokeLinecap="round" strokeDasharray={CIRCLE} initial={false} animate={{ strokeDashoffset: CIRCLE * (1 - LEFT[step] / 30), stroke: colour }} transition={{ duration: 1, ease: "easeInOut" }} />
        </svg>
        <span className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span key={LEFT[step]} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={PRESS} className="text-[104px] leading-none font-bold tabular-nums" style={{ color: low ? AMBER : TONE }}>
            {LEFT[step]}
          </motion.span>
          <span className="mt-1 text-[22px] font-bold">minutes left</span>
          <Pop on={added} delay={0.5} className="absolute bottom-[62px] flex items-center gap-1.5 rounded-full bg-[#12704a] px-4 py-1 text-[19px] font-bold text-[#fff]">
            <Plus className="h-5 w-5" strokeWidth={3} /> 15
          </Pop>
        </span>
      </motion.div>

      <Pop on={step === 1 || step === 2} from="below" className="absolute top-[552px] left-[170px] flex h-[96px] w-[720px] items-center gap-4 rounded-3xl pr-5 pl-7 text-[22px] font-bold" >
        <span className="absolute inset-0 rounded-3xl" style={{ background: HONEY }} />
        <TriangleAlert className="relative h-9 w-9" style={{ color: AMBER }} />
        <span className="relative">This meeting ends in 5 minutes</span>
        <Key down={step === 2} background={AMBER} className="relative ml-auto h-[60px] px-7">
          <Plus className="h-6 w-6" strokeWidth={3} /> Time
        </Key>
      </Pop>
      <Pop on={step === 3} from="below" className={cn(SHEET, "absolute top-[540px] left-[130px] flex h-[120px] w-[800px] items-center gap-4 px-6")}>
        {[5, 10, 15, 30].map((minutes) => (
          <Key key={minutes} down={false} background={minutes === 15 ? TONE : LIGHT} colour={minutes === 15 ? "#fff" : TONE} className="h-[76px] flex-1 text-[23px]">
            +{minutes} min
          </Key>
        ))}
      </Pop>
      <Pop on={added} delay={0.5} from="below" className={cn(SHEET, "absolute top-[552px] left-[220px] flex h-[96px] w-[620px] items-center justify-center gap-4 text-[23px] font-bold")}>
        <span className="grid h-12 w-12 place-items-center rounded-full text-[#fff]" style={{ background: GREEN }}>
          <Check className="h-7 w-7" strokeWidth={3} />
        </span>
        Meeting extended by 15 minutes
      </Pop>
      <Pop on={step === 0} className="absolute inset-x-0 top-[576px] flex items-center justify-center gap-3 text-[21px] font-bold">
        Client demo · 30 minutes
      </Pop>
      <Mouse at={TIME_MOUSE[step]} down={step === 2} />
    </div>
  );
}
