"use client";

import { motion } from "framer-motion";
import { ArrowRightLeft, BellRing, BookOpen, CalendarX2, Check, Clock, Crown, FileText, MessagesSquare, PencilLine, Timer } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Face, PEOPLE, Pop, type BoardProps, type Person } from "../messaging/boardKit";
import { Caption, GREEN, Key, LIGHT, MINT, Mouse, RED, ROSE, SHEET, STAGE, Status, TONE } from "./meetingKit";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;

const CHANGE_LINES = ["Plans change. That is fine", "A new time? Press Edit", "The meeting moves to 4:00 PM", "Away that day? Hand it over", "Now Priya is the host", "Not needed any more? Cancel it", "Everyone invited is told"];
const CHANGE_MOUSE = [undefined, [150, 322], undefined, [380, 322], undefined, [250, 616], undefined] as const;
export const CHANGE_TIMES = [1300, 1500, 1900, 1500, 2300, 1500, 3800] as const;
/** Two meetings: one gets a new time and a new host, the other is cancelled. The right side shows who notices. */
export function ChangeBoard({ step }: BoardProps) {
  const moved = step >= 2;
  const handed = step >= 4;
  const cancelled = step >= 6;
  return (
    <div className={STAGE}>
      <Caption lines={CHANGE_LINES} step={step} />
      <div className={cn(SHEET, "absolute top-[100px] left-0 flex h-[272px] w-[510px] flex-col p-6")}>
        <span className="text-[28px] font-bold">Client demo</span>
        <span className="mt-2 flex items-center gap-3 text-[23px] font-bold">
          <Clock className="h-7 w-7" style={{ color: TONE }} />
          <span className="relative">
            2:30 PM
            <motion.span initial={false} animate={{ scaleX: moved ? 1 : 0 }} transition={{ duration: 0.35 }} className="absolute top-1/2 -right-1 -left-1 h-1 origin-left rounded-full" style={{ background: RED }} />
          </span>
          <Pop on={moved} delay={0.35} from="left" className="rounded-xl bg-[#dff1e8] px-3 py-1 text-[#12704a]">
            4:00 PM
          </Pop>
        </span>
        <span className="mt-2 flex items-center gap-2 text-[19px] font-medium text-zinc-600">
          Host: <b className="text-navy">{handed ? "Priya" : "You"}</b>
        </span>
        <div className="mt-auto grid grid-cols-2 gap-3">
          <Key down={step === 1} background={step === 1 ? TONE : LIGHT} colour={step === 1 ? "#fff" : TONE} className="h-[66px]">
            <PencilLine className="h-6 w-6" /> Edit
          </Key>
          <Key down={step === 3} background={step === 3 ? TONE : LIGHT} colour={step === 3 ? "#fff" : TONE} className="h-[66px]">
            <ArrowRightLeft className="h-6 w-6" /> Hand over
          </Key>
        </div>
      </div>

      <div className={cn(SHEET, "absolute top-[396px] left-0 flex h-[272px] w-[510px] flex-col overflow-hidden p-6")}>
        <span className="text-[28px] font-bold">Vendor call</span>
        <span className="mt-2 flex items-center gap-3 text-[23px] font-bold">
          <Clock className="h-7 w-7" style={{ color: TONE }} /> Friday, 3:00 PM
        </span>
        <Key down={step === 5} background={cancelled ? ROSE : step === 5 ? RED : ROSE} colour={step === 5 ? "#fff" : RED} className="mt-auto h-[66px]">
          <CalendarX2 className="h-6 w-6" /> {cancelled ? "Meeting cancelled" : "Cancel meeting"}
        </Key>
        <motion.span initial={false} animate={cancelled ? { scale: 1, opacity: 1, rotate: -11 } : { scale: 2.2, opacity: 0, rotate: -11 }} transition={cancelled ? { type: "spring", stiffness: 330, damping: 17 } : { duration: 0.15 }} className="absolute top-9 right-6 rounded-xl border-[5px] px-4 py-1 text-[24px] font-bold" style={{ borderColor: RED, color: RED }}>
          Cancelled
        </motion.span>
      </div>

      {/* The host's crown goes from one person to the other. */}
      <div className="absolute top-[100px] right-0 h-[272px] w-[518px]">
        {[arjun, priya].map((who, i) => {
          const hosts = handed === !!i;
          return (
            <span key={who.name} className="absolute bottom-0 h-[222px] w-[218px] overflow-hidden rounded-3xl border-[7px] transition-colors duration-500" style={{ left: i * 300, background: who.tint, borderColor: hosts ? TONE : "#fff" }}>
              <Buddy look={who.look} talking={i === 1 && step === 4} className="absolute bottom-0 left-1/2 h-[90%] -translate-x-1/2" />
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#fff] px-3.5 py-0.5 text-[18px] font-bold">{i ? "Priya" : "You"}</span>
            </span>
          );
        })}
        <ArrowRightLeft className="absolute top-[140px] left-[238px] h-11 w-11" style={{ color: handed || step === 3 ? TONE : "#cdb2e0" }} strokeWidth={2.4} />
        <motion.span initial={false} animate={{ x: handed ? 300 : 0, y: handed ? [0, -34, 0] : 0, rotate: handed ? [0, 200, 360] : 0 }} transition={{ duration: 0.9, ease: "easeInOut" }} className="absolute top-3 left-[68px] grid h-[82px] w-[82px] place-items-center rounded-full border-[5px] border-[#fff] bg-[#f3b63f] shadow-lg">
          <Crown className="h-10 w-10 text-[#5c3600]" strokeWidth={2.4} />
        </motion.span>
      </div>

      <div className={cn(SHEET, "absolute right-0 bottom-[32px] flex h-[272px] w-[518px] items-center justify-around px-4 pt-14")}>
        <span className="absolute top-5 left-6 text-[21px] font-bold">{cancelled ? "They all know" : "Invited to the vendor call"}</span>
        {[neha, kabir, meera, rahul].map((who, i) => (
          <span key={who.name} className="relative flex flex-col items-center gap-2 text-[18px] font-bold">
            <Face who={who} size={98} />
            {who.name}
            <Pop on={cancelled} delay={0.4 + i * 0.22} className="absolute -top-4 -right-2 grid h-12 w-12 place-items-center rounded-full border-4 border-[#fff] bg-[#c5322a] text-[#fff]">
              <BellRing className="h-6 w-6" />
            </Pop>
          </span>
        ))}
      </div>
      <Mouse at={CHANGE_MOUSE[step]} down={step === 1 || step === 3 || step === 5} />
    </div>
  );
}

const CHAT: { who: Person; text: string; file?: boolean; me?: boolean }[] = [
  { who: priya, text: "Here is the build" },
  { who: priya, text: "Release plan.pdf", file: true },
  { who: arjun, text: "We ship on Friday", me: true },
  { who: neha, text: "Great, thank you! 🎉" },
];
const PAST_LINES = ["The meeting is over", "Open it again any time", "See when it really started and ended", "And read everything from its chat"];
export const PAST_TIMES = [1500, 1300, 2300, 5200] as const;
/** A past meeting is a book: its cover turns over, with the facts on one page and the chat on the other. */
export function PastBoard({ step }: BoardProps) {
  const open = step >= 2;
  const chat = step >= 3;
  return (
    <div className={cn(STAGE, "[perspective:2600px]")}>
      <Caption lines={PAST_LINES} step={step} />
      <motion.div initial={false} animate={{ x: open ? 0 : -260 }} transition={{ duration: 0.9, ease: "easeInOut" }} className="absolute top-[104px] left-[10px] h-[560px] w-[1040px] [transform-style:preserve-3d]">
        <div className="absolute inset-y-0 right-0 flex w-[520px] flex-col rounded-r-3xl bg-[#fff] px-7 pt-6 pb-5 shadow-[0_26px_50px_-22px_rgba(70,20,110,0.6)]">
          <span className="flex items-center gap-3 border-b-2 border-line pb-4 text-[23px] font-bold">
            <MessagesSquare className="h-7 w-7" style={{ color: TONE }} /> Meeting chat
          </span>
          <div className="flex flex-1 flex-col justify-center gap-4">
            {CHAT.map(({ who, text, file, me }, i) => (
              <Pop key={text} on={chat} delay={0.2 + i * 0.6} from="below" className={cn("flex items-end gap-3", me && "flex-row-reverse")}>
                <Face who={who} size={60} />
                <span className="flex items-center gap-3 rounded-3xl px-5 py-3.5 text-[20px] font-medium" style={me ? { background: TONE, color: "#fff" } : { background: LIGHT }}>
                  {file ? (
                    <span className="grid h-12 w-11 place-items-center rounded-xl text-[#fff]" style={{ background: RED }}>
                      <FileText className="h-6 w-6" />
                    </span>
                  ) : null}
                  {text}
                </span>
              </Pop>
            ))}
          </div>
          <span className="border-t-2 border-line pt-4 text-center text-[18px] font-medium text-zinc-600">The meeting has ended. You can still read it.</span>
        </div>

        <motion.div initial={false} animate={{ rotateY: open ? -180 : 0 }} transition={{ duration: 0.95, ease: "easeInOut" }} className="absolute inset-y-0 right-0 w-[520px] origin-left [transform-style:preserve-3d]">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 rounded-r-3xl text-[#fff] [backface-visibility:hidden]" style={{ background: `linear-gradient(90deg, #5c1f88 0 26px, ${TONE} 26px)` }}>
            <span className="grid h-28 w-28 place-items-center rounded-full bg-[#fff]/20">
              <Check className="h-14 w-14" strokeWidth={3} />
            </span>
            <span className="text-center">
              <span className="block text-[40px] leading-tight font-bold">Release review</span>
              <span className="mt-2 block text-[21px] font-medium">Friday, 18 December</span>
            </span>
            <Key down={step === 1} background="#fff" colour={TONE} className="h-[66px] px-9">
              <BookOpen className="h-6 w-6" /> Open
            </Key>
          </div>
          <div className="absolute inset-0 flex [transform:rotateY(180deg)] flex-col rounded-l-3xl bg-[#fdfaff] px-8 pt-7 pb-8 shadow-[inset_-24px_0_30px_-24px_rgba(70,20,110,0.35)] [backface-visibility:hidden]">
            <span className="flex items-center justify-between text-[28px] font-bold">
              Release review
              <Status background="#ece8e0" colour="#5d584f">
                Ended
              </Status>
            </span>
            <div className="mt-8 flex items-center justify-between text-[24px] font-bold">
              {[
                { label: "Started", time: "4:30 PM" },
                { label: "Ended", time: "5:02 PM" },
              ].map(({ label, time }) => (
                <span key={label}>
                  <span className="block text-[18px] font-medium text-zinc-600">{label}</span>
                  {time}
                </span>
              ))}
            </div>
            <span className="relative mt-4 block h-5 overflow-hidden rounded-full" style={{ background: LIGHT }}>
              <motion.span initial={false} animate={{ scaleX: open ? 1 : 0 }} transition={{ duration: 0.9, delay: open ? 0.7 : 0 }} className="absolute inset-0 origin-left rounded-full" style={{ background: TONE }} />
            </span>
            <span className="mt-5 flex items-center gap-3 text-[21px] font-bold">
              <Timer className="h-7 w-7" style={{ color: TONE }} /> It ran for 32 minutes
            </span>
            <span className="mt-auto text-[19px] font-bold">Who was there</span>
            <span className="mt-3 flex gap-3">
              {[arjun, priya, neha, kabir].map((who) => (
                <Face key={who.name} who={who} size={86} />
              ))}
            </span>
            <span className="mt-6 flex items-center gap-3 rounded-2xl px-5 py-4 text-[19px] font-bold" style={{ background: MINT, color: GREEN }}>
              <Crown className="h-6 w-6" /> You were the host
            </span>
          </div>
        </motion.div>
      </motion.div>
      <Mouse at={step === 1 ? [540, 560] : undefined} down={step === 1} />
    </div>
  );
}
