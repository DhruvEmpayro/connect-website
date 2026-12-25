"use client";

import { motion } from "framer-motion";
import { BellRing, Check, Clock, Crown, KeyRound, Link2, Lock, Mail, Mic, Play, Sofa, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Bars, Room } from "../calling/callKit";
import { Dots, Face, PEOPLE, Pop, type BoardProps, type Person } from "../messaging/boardKit";
import { AMBER, Caption, GLIDE, GREEN, GREY, HONEY, Key, LIGHT, MINT, Mouse, SHEET, STAGE, Status, TONE } from "./meetingKit";

const { arjun, priya, neha, rahul, meera } = PEOPLE;

const ALERT_LINES = ["Your meeting is at 2:30 PM", "Ten minutes before, Connect reminds everyone", "The host can start it from the alert", "The team sees it in Connect too", "And guests get an email"];
const WIRES = ["M430 214C300 214 172 236 172 330", "M530 318v12", "M630 214C760 214 888 236 888 330"];
export const ALERT_TIMES = [1500, 1900, 1900, 1900, 3800] as const;
/** One clock rings, and the reminder travels to three places: a laptop, a phone, and a mailbox. */
export function AlertBoard({ step }: BoardProps) {
  const rung = step >= 1;
  return (
    <div className={STAGE}>
      <Caption lines={ALERT_LINES} step={step} />
      <svg viewBox="0 0 1060 700" className="absolute inset-0 h-full w-full" fill="none" stroke={TONE} strokeWidth={5} strokeLinecap="round">
        {WIRES.map((wire, i) => (
          <motion.path key={wire} d={wire} initial={false} animate={{ pathLength: step >= i + 2 ? 1 : 0, opacity: step >= i + 2 ? 1 : 0 }} transition={{ duration: step >= i + 2 ? 0.5 : 0.1 }} />
        ))}
      </svg>
      <motion.div initial={false} animate={rung ? { rotate: [0, -7, 7, -5, 5, 0] } : { rotate: 0 }} transition={{ duration: 0.7, delay: rung ? 0.7 : 0 }} className="absolute top-[102px] left-[424px] h-[212px] w-[212px]">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle cx="100" cy="100" r="94" fill="#fff" stroke={TONE} strokeWidth="11" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M100 18v11" stroke="#c9bfd2" strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />
          ))}
          {/* The ten minutes that are left. */}
          <motion.path d="M100 100V34A66 66 0 0 1 100 34Z M100 100 157.2 133A66 66 0 0 1 100 166Z" fill="#e3cdf3" initial={false} animate={{ opacity: rung ? 1 : 0 }} transition={{ delay: rung ? 0.6 : 0 }} />
          <path d="M100 100 141 85" stroke="#1f1d1a" strokeWidth="10" strokeLinecap="round" />
        </svg>
        <motion.span initial={false} animate={{ rotate: rung ? 120 : 66 }} transition={{ duration: 0.7, ease: "easeInOut" }} className="absolute bottom-1/2 left-1/2 -ml-1 h-[68px] w-2 origin-bottom rounded-full" style={{ background: TONE }} />
        <span className="absolute top-1/2 left-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1f1d1a]" />
      </motion.div>
      <Pop on={rung} delay={0.7} className="absolute top-[92px] left-[606px] z-10 grid h-[74px] w-[74px] place-items-center rounded-full border-4 border-[#fff] text-[#fff] shadow-lg" >
        <span className="absolute inset-0 rounded-full" style={{ background: TONE }} />
        <BellRing className="relative h-9 w-9" />
      </Pop>

      <div className="absolute top-[340px] left-0 w-[344px]">
        <div className="relative h-[226px] rounded-t-3xl border-[10px] border-b-0 border-[#2b1d38] bg-[#f5eefa] p-4">
          <Pop on={step >= 2} delay={0.4}>
            <Notice title="Meeting starting soon" text="In 10 minutes" />
            <Key className="mt-3 h-[66px]">
              <Play className="h-6 w-6 fill-current" /> Start
            </Key>
          </Pop>
        </div>
        <span className="-mx-2 block h-4 rounded-b-2xl bg-[#2b1d38]" />
        <Owner who={arjun} text="You, the host" />
      </div>
      <div className="absolute top-[340px] left-[398px] w-[264px]">
        <div className="relative flex h-[242px] flex-col rounded-[2rem] border-[10px] border-[#2b1d38] bg-[#f5eefa] px-3 pt-6">
          <span className="absolute top-2 left-1/2 h-2 w-14 -translate-x-1/2 rounded-full bg-[#2b1d38]" />
          <Pop on={step >= 3} delay={0.4}>
            <Notice title="Starting soon" text="In 10 minutes" />
            <Key background="#fff" colour={TONE} className="mt-3 h-[60px]">
              View
            </Key>
          </Pop>
        </div>
        <Owner who={priya} text="Priya, your team" />
      </div>
      <div className="absolute top-[340px] left-[716px] w-[344px]">
        <div className="relative h-[242px]">
          {/* An open envelope with the mail coming out of it. */}
          <span className="absolute inset-x-0 bottom-0 h-[150px] rounded-3xl bg-[#d9b7ef]" />
          <motion.div initial={false} animate={step >= 4 ? { y: 0, opacity: 1 } : { y: 52, opacity: 0 }} transition={{ ...GLIDE, delay: step >= 4 ? 0.4 : 0 }} className="absolute inset-x-6 top-0 h-[190px] rounded-2xl bg-[#fff] p-4 shadow-lg">
            <span className="flex items-center gap-2.5 text-[18px] font-bold">
              <Mail className="h-6 w-6" style={{ color: TONE }} /> Client demo
            </span>
            <span className="mt-1.5 block text-[18px] leading-snug font-medium">Your meeting starts in 10 minutes.</span>
          </motion.div>
          <svg viewBox="0 0 344 130" className="absolute inset-x-0 bottom-0">
            <path d="M0 10 172 92 344 10v96a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24Z" fill={TONE} />
          </svg>
        </div>
        <Owner who={rahul} text="Rahul, a guest" />
      </div>
      <Mouse at={step === 2 ? [210, 480] : undefined} />
    </div>
  );
}

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <span className="flex items-center gap-3 rounded-2xl bg-[#fff] p-3 leading-snug shadow-md">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-[#fff]" style={{ background: TONE }}>
        <BellRing className="h-6 w-6" />
      </span>
      <span className="min-w-0">
        <span className="block text-[18px] font-bold whitespace-nowrap">{title}</span>
        <span className="block text-[17px] font-medium text-zinc-600">{text}</span>
      </span>
    </span>
  );
}

function Owner({ who, text }: { who: Person; text: string }) {
  return (
    <span className="mt-3 flex items-center justify-center gap-3 text-[20px] font-bold whitespace-nowrap">
      <Face who={who} size={64} /> {text}
    </span>
  );
}

const LIVE_LINES = ["Too early? The meeting cannot start yet", "From 15 minutes before, the host can start", "From 15 minutes before, the host can start", "Now it is live, and everybody can join", "Now it is live, and everybody can join", "Copy the link for somebody who needs it"];
const MARKS = [
  { at: 270, time: "2:15", text: "Start opens" },
  { at: 500, time: "2:30", text: "Meeting time" },
  { at: 990, time: "3:15", text: "End" },
];
const LIVE_MOUSE = [undefined, [330, 582], [330, 582], undefined, undefined, [510, 582]] as const;
export const LIVE_TIMES = [1700, 1700, 800, 1300, 2100, 3600] as const;
/** The day runs along a line; when the start opens, one press fills the room. */
export function LiveBoard({ step }: BoardProps) {
  const opens = step >= 1;
  const live = step >= 3;
  const copied = step >= 5;
  return (
    <div className={STAGE}>
      <Caption lines={LIVE_LINES} step={step} />
      <div className="absolute inset-x-0 top-[104px] h-[112px]">
        <span className="absolute inset-x-6 top-9 h-3 rounded-full bg-[#e2d0f0]" />
        <motion.span initial={false} animate={{ width: [80, 262, 270, 286, 300, 312][step] }} transition={{ duration: 0.9, ease: "easeInOut" }} className="absolute top-9 left-6 h-3 rounded-full" style={{ background: live ? GREEN : TONE }} />
        <motion.span initial={false} animate={{ left: [80, 262, 270, 286, 300, 312][step] }} transition={{ duration: 0.9, ease: "easeInOut" }} className="absolute top-[18px] z-10 grid h-12 w-12 place-items-center rounded-full border-4 border-[#fff] text-[#fff] shadow-lg" style={{ background: live ? GREEN : TONE }}>
          <Clock className="h-6 w-6" strokeWidth={2.6} />
        </motion.span>
        {MARKS.map(({ at, time, text }) => (
          <span key={time} className="absolute top-[34px] w-[200px] -translate-x-1/2 text-center" style={{ left: at + 14 }}>
            <span className="mx-auto block h-4 w-4 rounded-full border-4 border-[#fff]" style={{ background: TONE }} />
            <span className="mt-4 block text-[18px] font-bold whitespace-nowrap">
              {time} <span className="font-medium text-zinc-600">{text}</span>
            </span>
          </span>
        ))}
      </div>

      <div className={cn(SHEET, "absolute top-[238px] left-0 flex h-[430px] w-[620px] flex-col border-4 p-8 transition-colors duration-500")} style={{ borderColor: live ? "#5fc79a" : "#fff" }}>
        <span className="flex items-start justify-between">
          <span className="text-[34px] leading-tight font-bold">Client demo</span>
          {live ? (
            <Status background={MINT} colour={GREEN} live className="text-[19px]">
              Active Now
            </Status>
          ) : (
            <Status background={LIGHT} colour={TONE} className="text-[19px]">
              Scheduled
            </Status>
          )}
        </span>
        <span className="mt-2 flex items-center gap-2.5 text-[21px] font-medium text-zinc-600">
          <Clock className="h-6 w-6" /> 2:30 PM · 45 min
          <Pop on={live} className="font-bold text-[#12704a]">
            · 45 min left
          </Pop>
        </span>
        <span className="mt-8 flex items-center gap-4 text-[22px] font-bold">
          <Face who={arjun} size={92} />
          <span>
            <span className="flex items-center gap-2 text-[18px]" style={{ color: TONE }}>
              <Crown className="h-5 w-5" /> Host
            </span>
            You
          </span>
        </span>
        <div className="mt-auto flex gap-4">
          <Key down={step === 2} background={live ? GREEN : opens ? TONE : "#e4dfd6"} colour={opens ? "#fff" : GREY} className="h-[78px] flex-1 text-[25px]">
            {live ? <Video className="h-8 w-8" /> : opens ? <Play className="h-7 w-7 fill-current" /> : <Lock className="h-7 w-7" />}
            {live ? "Join meeting" : "Start meeting"}
          </Key>
          <motion.span initial={false} animate={{ width: live ? 186 : 0, opacity: live ? 1 : 0, marginLeft: live ? 0 : -16 }} transition={GLIDE} className="overflow-hidden">
            <Key down={false} background={copied ? MINT : LIGHT} colour={copied ? GREEN : TONE} className="h-[78px] w-[186px]">
              {copied ? <Check className="h-6 w-6" strokeWidth={3} /> : <Link2 className="h-6 w-6" />}
              {copied ? "Copied" : "Copy link"}
            </Key>
          </motion.span>
        </div>
      </div>

      {/* The room: empty chairs until it starts. */}
      <div className="absolute top-[238px] right-0 grid h-[430px] w-[408px] grid-cols-2 gap-4">
        {[arjun, priya, neha, meera].map((who, i) => {
          const inside = i ? step >= 4 : live;
          return (
            <span key={who.name} className="relative block overflow-hidden rounded-3xl border-4 border-dashed border-[#d3b6e8]">
              <Pop on={!inside} className="absolute inset-0 grid place-items-center text-[#c59be2]">
                <Sofa className="h-14 w-14" strokeWidth={1.6} />
              </Pop>
              <motion.span initial={false} animate={{ y: inside ? "0%" : "110%" }} transition={{ ...GLIDE, delay: inside ? i * 0.28 : 0 }} className="absolute -inset-1 block" style={{ background: who.tint }}>
                <Buddy look={who.look} talking={inside && i === 0} className="absolute bottom-0 left-1/2 h-[82%] -translate-x-1/2" />
                <span className="absolute bottom-3 left-3 rounded-full bg-[#fff] px-3.5 py-0.5 text-[17px] font-bold">{i ? who.name : "You"}</span>
              </motion.span>
            </span>
          );
        })}
      </div>
      <Mouse at={LIVE_MOUSE[step]} down={step === 2} />
    </div>
  );
}

const CODE = [..."482916"];
const GUEST_LINES = ["Rahul opens the link you sent", "A code from the email proves it is Rahul", "Next, a look at the camera and the mic", "Then a seat in the lobby", "The host starts, and Rahul is in"];
const SPOT = [0, 0, 1, 2, 2];
export const GUEST_TIMES = [1500, 2500, 2300, 2200, 3800] as const;
/** The way of a guest: three rooms in a row, and the guest walks past them below. */
export function GuestBoard({ step }: BoardProps) {
  const inside = step >= 4;
  const rooms = [
    { Icon: KeyRound, title: "Email code", done: step >= 2 },
    { Icon: Video, title: "Camera and mic", done: step >= 3 },
    { Icon: Sofa, title: inside ? "Meeting" : "Lobby", done: inside },
  ];
  return (
    <div className={STAGE}>
      <Caption lines={GUEST_LINES} step={step} />
      {rooms.map(({ Icon, title, done }, i) => {
        const here = step > 0 && SPOT[step] === i;
        return (
          <motion.div key={i} initial={false} animate={{ y: here ? -4 : 0, opacity: here || done ? 1 : 0.62 }} className={cn(SHEET, "absolute top-[108px] flex h-[388px] w-[332px] flex-col overflow-hidden border-4 transition-colors duration-300")} style={{ left: i * 364, borderColor: here ? TONE : "#fff" }}>
            <span className="flex h-[74px] items-center gap-3 px-5 text-[22px] font-bold">
              <span className="grid h-12 w-12 place-items-center rounded-2xl transition-colors duration-300" style={done ? { background: MINT, color: GREEN } : { background: LIGHT, color: TONE }}>
                {done ? <Check className="h-7 w-7" strokeWidth={3} /> : <Icon className="h-6 w-6" />}
              </span>
              {title}
            </span>
            {i === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-5 pb-5">
                <span className="flex w-full items-center gap-3 rounded-2xl p-4 text-[18px] leading-snug font-medium" style={{ background: HONEY }}>
                  <Mail className="h-8 w-8 shrink-0" style={{ color: AMBER }} />
                  <span>
                    Your code is <b className="block text-[24px] tracking-[0.14em]">482 916</b>
                  </span>
                </span>
                <span className="flex gap-2">
                  {CODE.map((digit, n) => (
                    <span key={n} className="grid h-[62px] w-[42px] place-items-center rounded-xl border-[3px] text-[26px] font-bold" style={{ borderColor: step ? TONE : "#d9d3c8" }}>
                      <Pop on={step >= 1} delay={0.5 + n * 0.17}>
                        {digit}
                      </Pop>
                    </span>
                  ))}
                </span>
                <Pop on={step >= 2} className="text-[19px] font-bold text-[#12704a]">
                  Email confirmed
                </Pop>
              </div>
            ) : i === 1 ? (
              <div className="flex flex-1 flex-col gap-4 px-5 pb-5">
                <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#2b1d38]">
                  <Video className="absolute top-1/2 left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-[#fff]/50" />
                  <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} transition={{ duration: 0.5, delay: step >= 2 ? 0.4 : 0 }} className="absolute inset-0">
                    <Room kind="office" />
                    <Buddy look={rahul.look} talking={step === 2} className="absolute bottom-0 left-1/2 h-[86%] -translate-x-1/2" />
                  </motion.div>
                </div>
                <span className="flex h-[58px] items-center gap-4 rounded-2xl px-4" style={{ background: LIGHT }}>
                  <Mic className="h-7 w-7" style={{ color: TONE }} />
                  <Bars heights={step >= 2 ? [14, 26, 38, 22, 34, 18, 30, 40, 24, 14, 28, 20] : [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6]} colour={step >= 2 ? GREEN : "#cbbcd8"} />
                </span>
              </div>
            ) : (
              <div className="relative flex-1">
                <div className="absolute inset-0 grid grid-cols-2 gap-2.5 px-5 pb-5">
                  {[arjun, priya, neha, rahul].map((who, n) => (
                    <span key={who.name} className="relative overflow-hidden rounded-2xl" style={{ background: who.tint }}>
                      <Buddy look={who.look} talking={inside && n === 0} className="absolute bottom-0 left-1/2 h-[82%] -translate-x-1/2" />
                    </span>
                  ))}
                </div>
                {/* Two doors in front of the meeting. They open when the host starts. */}
                {[0, 1].map((side) => (
                  <motion.span key={side} initial={false} animate={{ x: inside ? (side ? "101%" : "-101%") : "0%" }} transition={{ duration: 0.8, delay: inside ? 0.35 : 0, ease: "easeInOut" }} className="absolute inset-y-0 w-1/2 border-[#fff]" style={{ left: side ? "50%" : 0, background: "#d9b7ef", borderLeftWidth: side ? 3 : 0, borderRightWidth: side ? 0 : 3 }}>
                    <span className="absolute top-1/2 h-14 w-3 rounded-full" style={{ background: TONE, [side ? "left" : "right"]: 14 }} />
                  </motion.span>
                ))}
                <Pop on={step === 3} className="absolute inset-x-6 top-1/2 -mt-[52px] flex h-[104px] flex-col items-center justify-center gap-3 rounded-2xl bg-[#fff] text-[19px] font-bold shadow-lg">
                  Waiting for the host
                  <Dots colour={TONE} />
                </Pop>
              </div>
            )}
          </motion.div>
        );
      })}

      <span className="absolute inset-x-10 top-[590px] h-3 rounded-full bg-[#e2d0f0]" />
      {[0, 1, 2].map((i) => (
        <span key={i} className="absolute top-[582px] h-7 w-7 rounded-full border-[6px] border-[#fff] transition-colors duration-500" style={{ left: 152 + i * 364, background: SPOT[step] >= i ? TONE : "#d3b6e8" }} />
      ))}
      <motion.div initial={false} animate={{ x: SPOT[step] * 364, y: [0, -14, 0, -14, 0], opacity: inside ? 0 : 1, scale: inside ? 0.6 : 1 }} transition={{ x: { duration: 0.9, ease: "easeInOut" }, y: { duration: 0.9 }, opacity: { duration: 0.3, delay: inside ? 0.3 : 0 }, scale: { duration: 0.4, delay: inside ? 0.2 : 0 } }} className="absolute top-[520px] left-[92px] flex w-[148px] flex-col items-center">
        <Face who={rahul} size={122} />
        <span className="mt-1 rounded-full bg-[#fff] px-4 py-0.5 text-[18px] font-bold whitespace-nowrap shadow">Rahul, a guest</span>
      </motion.div>
      <Pop on={inside} delay={0.5} className="absolute top-[540px] left-[738px] flex w-[312px] items-center justify-center gap-3 rounded-full py-3.5 text-[21px] font-bold text-[#fff]" >
        <span className="absolute inset-0 rounded-full" style={{ background: GREEN }} />
        <Check className="relative h-7 w-7" strokeWidth={3} /> <span className="relative">Rahul has joined</span>
      </Pop>
    </div>
  );
}
