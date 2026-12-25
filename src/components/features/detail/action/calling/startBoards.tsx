"use client";

import { motion } from "framer-motion";
import { Check, Headphones, Mic, Phone, PhoneCall, PhoneOff, Video, VideoOff, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Face, PEOPLE, Pop, type BoardProps } from "../messaging/boardKit";
import { Bars, Controls, GREEN, PALE, RED, Rings, Room, SHEET, Tile } from "./callKit";

const { arjun, priya } = PEOPLE;
const VOICE = [14, 26, 38, 22, 34, 18, 30, 14] as const;

export const PREJOIN_TIMES = [1100, 1600, 1600, 1600, 900, 2600] as const;
/** Before the call: the camera comes on, mic and speaker are tried, and then the call starts. */
export function PrejoinBoard({ step }: BoardProps) {
  const camera = step >= 1;
  const calling = step >= 5;
  const rows = [
    { icon: camera ? Video : VideoOff, name: "Camera", now: camera ? "On, you look great" : "Off", on: step === 1, done: camera },
    { icon: Mic, name: "Microphone", now: "Headset", on: step === 2, done: step >= 2 },
    { icon: Volume2, name: "Speaker", now: "Headset", on: step === 3, done: step >= 3 },
  ];
  return (
    <div className="flex h-full gap-8 p-9">
      <div className="relative flex-1 overflow-hidden rounded-[2rem] border-4 border-[#fff] bg-[#24443a] shadow-[0_20px_44px_-22px_rgba(10,60,38,0.7)]">
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-40 w-40 place-items-center rounded-full bg-[#fff]/10 text-[#fff]">
            <VideoOff className="h-16 w-16" />
          </span>
        </span>
        <motion.div initial={false} animate={{ clipPath: camera ? "circle(85% at 50% 50%)" : "circle(0% at 50% 50%)" }} transition={{ duration: 0.7, ease: "easeInOut" }} className="absolute inset-0">
          <Room kind="home" />
          <Buddy look={arjun.look} talking={camera} className="absolute bottom-0 left-1/2 h-[80%] -translate-x-1/2" />
        </motion.div>
        <span className="absolute top-5 left-5 rounded-full bg-[#fff] px-5 py-2 text-[18px] font-bold">Only you see this</span>
        <Pop on={calling} className="absolute inset-x-0 bottom-6 mx-auto flex w-max items-center gap-3 rounded-full px-6 py-3 text-[20px] font-bold text-[#fff] [background:#12704a]">
          <PhoneCall className="h-6 w-6 animate-pulse" /> Calling Priya…
        </Pop>
      </div>
      <div className="flex w-[390px] flex-col gap-5">
        <span className="text-[27px] font-bold">Ready to call?</span>
        {rows.map(({ icon: Icon, name, now, on, done }) => (
          <motion.div key={name} initial={false} animate={{ scale: on ? 1.04 : 1 }} transition={{ type: "spring", stiffness: 320, damping: 18 }} className={cn(SHEET, "flex flex-1 items-center gap-4 border-[3px] px-5 transition-colors duration-300", on ? "border-[#2fbf7f]" : "border-[#fff]")}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-colors duration-300" style={{ background: done ? GREEN : PALE, color: done ? "#fff" : GREEN }}>
              <Icon className="h-7 w-7" />
            </span>
            <span className="leading-snug">
              <span className="block text-[20px] font-bold">{name}</span>
              <span className="block text-[17px] font-medium text-zinc-600">{now}</span>
            </span>
            {on && name !== "Camera" ? <Bars heights={VOICE.slice(0, 6)} colour="#2fbf7f" className="ml-auto h-10" /> : (
              <Pop on={done} className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-[#2fbf7f] text-[#fff]">
                <Check className="h-5 w-5" strokeWidth={3} />
              </Pop>
            )}
          </motion.div>
        ))}
        <motion.span initial={false} animate={{ scale: step === 4 ? 0.93 : 1 }} transition={{ type: "spring", stiffness: 420, damping: 18 }} className="flex h-[74px] items-center justify-center gap-3 rounded-full text-[22px] font-bold text-[#fff]" style={{ background: GREEN }}>
          <Video className="h-7 w-7" /> Start call
        </motion.span>
      </div>
    </div>
  );
}

export const CALL_TIMES = [1300, 700, 2100, 1000, 1000, 1000, 1000, 1000] as const;
/** One-to-one: a press on the camera beside the name, it rings, and both are face to face. */
export function OneToOneBoard({ step }: BoardProps) {
  const live = step >= 3;
  const ringing = step === 2;
  return (
    <div className="relative h-full overflow-hidden">
      <motion.div initial={false} animate={live ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="absolute inset-0 flex flex-col items-center justify-center gap-10">
        <span className="flex items-center gap-24">
          <Face who={arjun} size={210} />
          <span className="relative block h-[210px] w-[210px]">
            <Rings on={ringing} />
            <Face who={priya} size={210} />
          </span>
          <span className="absolute left-1/2 -mt-1 flex w-24 -translate-x-1/2 justify-center gap-3">
            {[0, 1, 2].map((dot) => (
              <motion.span key={dot} initial={false} animate={{ opacity: ringing ? [0.2, 1, 0.2] : 0.25 }} transition={ringing ? { duration: 0.9, repeat: Infinity, delay: dot * 0.2 } : { duration: 0.2 }} className="h-4 w-4 rounded-full" style={{ background: GREEN }} />
            ))}
          </span>
        </span>
        <div className={cn(SHEET, "flex items-center gap-5 rounded-full py-3 pr-3 pl-8")}>
          <span className="w-[210px] text-[24px] font-bold">{ringing ? "Calling Priya…" : "Priya is online"}</span>
          {[Phone, Video].map((Icon, i) => (
            <motion.span key={i} initial={false} animate={{ scale: i && step === 1 ? 0.8 : i && step === 0 ? 1.08 : 1 }} transition={{ type: "spring", stiffness: 400, damping: 14 }} className="grid h-16 w-16 place-items-center rounded-full" style={i ? { background: GREEN, color: "#fff" } : { background: PALE, color: GREEN }}>
              <Icon className="h-8 w-8" />
            </motion.span>
          ))}
        </div>
      </motion.div>
      <motion.div initial={false} animate={{ opacity: live ? 1 : 0 }} transition={{ duration: 0.25 }} className="absolute inset-0 flex flex-col gap-6 p-8">
        <div className="flex min-h-0 flex-1 gap-6">
          <motion.div initial={false} animate={{ x: live ? 0 : -260 }} transition={{ type: "spring", stiffness: 150, damping: 20 }} className="flex flex-1">
            <Tile who={arjun} name="You" room="home" talking={live && step % 2 === 0} className="flex-1" />
          </motion.div>
          <motion.div initial={false} animate={{ x: live ? 0 : 260 }} transition={{ type: "spring", stiffness: 150, damping: 20 }} className="flex flex-1">
            <Tile who={priya} room="study" talking={live && step % 2 === 1} className="flex-1" />
          </motion.div>
        </div>
        <Controls />
        <span className="absolute top-[3.25rem] left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#fff] px-5 py-2 text-[20px] font-bold tabular-nums shadow-lg">
          <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-500" /> 00:0{Math.max(1, step - 2)}
        </span>
      </motion.div>
    </div>
  );
}

const DEVICES = [
  { name: "Desktop", width: 404, height: 350, round: 24 },
  { name: "Web", width: 344, height: 350, round: 24 },
  { name: "Phone", width: 240, height: 500, round: 40 },
];
export const INCOMING_TIMES = [700, 2600, 700, 3600] as const;
/** Incoming: every device rings at once. One is answered, and the others go quiet. */
export function IncomingBoard({ step }: BoardProps) {
  const ringing = step === 1 || step === 2;
  const answered = step >= 3;
  return (
    <div className="flex h-full flex-col px-9 pt-8 pb-9">
      <span className="flex items-center justify-center gap-3 text-[25px] font-bold">
        {answered ? <Check className="h-8 w-8" style={{ color: GREEN }} strokeWidth={3} /> : <PhoneCall className="h-8 w-8" style={{ color: GREEN }} />}
        {answered ? "Answered on the phone, the others stop" : "Priya is calling you"}
      </span>
      <div className="flex flex-1 items-end justify-center gap-7">
        {DEVICES.map(({ name, width, height, round }, i) => {
          const phone = i === 2;
          const quiet = answered && !phone;
          return (
            <div key={name} className="flex flex-col items-center">
              <motion.div initial={false} animate={ringing ? { rotate: [0, -1.6, 1.6, -1.6, 1.6, 0] } : { rotate: 0 }} transition={ringing ? { duration: 0.5, repeat: Infinity, repeatDelay: 0.45 } : { duration: 0.2 }} className="relative flex flex-col overflow-hidden border-[9px] border-[#1f2f29] bg-[#1f2f29] shadow-[0_30px_50px_-28px_rgba(10,60,38,0.9)]" style={{ width, height, borderRadius: round }}>
                {name === "Web" ? (
                  <span className="flex h-7 shrink-0 items-center gap-1.5 bg-[#dfe7e3] px-3">
                    {["#ec6a5e", "#f4bf4f", "#61c554"].map((dot) => (
                      <span key={dot} className="h-2.5 w-2.5 rounded-full" style={{ background: dot }} />
                    ))}
                  </span>
                ) : null}
                <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-5 transition-colors duration-500" style={{ background: quiet ? "#eef0ee" : PALE }}>
                  {phone && answered ? (
                    <>
                      <Room kind="study" />
                      <Buddy look={priya.look} talking className="absolute bottom-0 left-1/2 h-[62%] -translate-x-1/2" />
                      <span className="absolute top-5 rounded-full bg-[#fff] px-4 py-1.5 text-[17px] font-bold">On the call</span>
                    </>
                  ) : (
                    <>
                      <span className={cn("relative block transition-opacity duration-500", quiet && "opacity-40")} style={{ width: phone ? 136 : 116, height: phone ? 136 : 116 }}>
                        <Rings on={ringing} />
                        <Face who={priya} size={phone ? 136 : 116} />
                      </span>
                      <span className={cn("text-[18px] font-bold", quiet && "text-zinc-600")}>{quiet ? "Stopped ringing" : "Priya"}</span>
                      <span className={cn("flex transition-opacity duration-300", phone ? "gap-8" : "gap-6", quiet && "opacity-0")}>
                        <span className="grid h-12 w-12 place-items-center rounded-full text-[#fff]" style={{ background: RED }}>
                          <PhoneOff className="h-6 w-6" />
                        </span>
                        <motion.span initial={false} animate={{ scale: phone && step === 2 ? 1.35 : 1 }} transition={{ type: "spring", stiffness: 400, damping: 12 }} className="grid h-12 w-12 place-items-center rounded-full text-[#fff]" style={{ background: "#1c9a62" }}>
                          <Phone className="h-6 w-6" />
                        </motion.span>
                      </span>
                    </>
                  )}
                </div>
              </motion.div>
              <span className="mt-4 flex items-center gap-2 text-[19px] font-bold">
                {phone && answered ? <Headphones className="h-5 w-5" style={{ color: GREEN }} /> : null}
                {name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
