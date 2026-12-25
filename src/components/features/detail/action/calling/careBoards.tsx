"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ImageUp, LoaderCircle, Phone, PhoneCall, PhoneIncoming, PhoneMissed, PhoneOutgoing, ShieldCheck, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Face, PEOPLE, Pop, type BoardProps, type Person } from "../messaging/boardKit";
import { Bars, Controls, GREEN, PALE, RED, Room, SHEET, Signal, Tile, type RoomKind } from "./callKit";

const { arjun, priya, neha, kabir, meera } = PEOPLE;

const VOICE = [12, 22, 44, 76, 50, 24, 14, 30, 64, 88, 54, 26, 12] as const;
const NOISES = [
  { emoji: "⌨️", name: "Keyboard" },
  { emoji: "🌀", name: "Fan" },
  { emoji: "🚗", name: "Traffic" },
];
export const NOISE_TIMES = [1500, 1000, 1000, 1000, 3400] as const;
/** Noise suppression: the noises around you are stopped one by one, and only the voice goes through. */
export function NoiseBoard({ step }: BoardProps) {
  const stopped = Math.min(step, NOISES.length);
  // Every noise still there makes the sound on your side rougher.
  const rough = VOICE.map((height, i) => Math.min(120, height + (NOISES.length - stopped) * (((i * 29) % 23) + 6)));
  return (
    <div className="flex h-full flex-col px-9 py-9">
      <div className="flex justify-center gap-6">
        {NOISES.map(({ emoji, name }, i) => {
          const off = stopped > i;
          return (
            <motion.span key={name} initial={false} animate={off ? { y: 0, rotate: 0, scale: 0.94 } : { y: [0, -7, 0], rotate: [-2, 2, -2], scale: 1 }} transition={off ? { duration: 0.3 } : { duration: 0.6, repeat: Infinity }} className={cn(SHEET, "relative flex items-center gap-4 px-7 py-4 text-[22px] font-bold transition-colors duration-300", off && "text-zinc-500")}>
              <span className={cn("text-[38px] leading-none transition-opacity duration-300", off && "opacity-40")}>{emoji}</span>
              <span className={cn(off && "line-through decoration-[3px]")}>{name}</span>
              <Pop on={off} className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full border-4 border-[#fff] text-[#fff] [background:#d6382c]">
                <X className="h-5 w-5" strokeWidth={3.5} />
              </Pop>
            </motion.span>
          );
        })}
      </div>
      <div className="flex flex-1 items-center justify-between">
        <span className="flex w-[210px] flex-col items-center gap-3 text-[20px] font-bold">
          <span className="block h-[210px] w-[210px] overflow-hidden rounded-full border-[6px] border-[#fff] shadow-lg" style={{ background: arjun.tint }}>
            <Buddy look={arjun.look} talking className="h-full w-full" />
          </span>
          You talk
        </span>
        <Bars heights={rough} colour={stopped < NOISES.length ? "#ef7d57" : "#2fbf7f"} className="h-[130px]" />
        <motion.span initial={false} key={stopped} animate={stopped ? { scale: [1, 1.16, 1] } : { scale: 1 }} transition={{ duration: 0.45 }} className="grid h-[128px] w-[128px] shrink-0 place-items-center rounded-full border-[8px] border-[#fff] text-[#fff] shadow-[0_18px_40px_-16px_rgba(10,60,38,0.9)]" style={{ background: GREEN }}>
          <ShieldCheck className="h-16 w-16" />
        </motion.span>
        <Bars heights={VOICE} colour="#2fbf7f" className="h-[130px]" />
        <span className="flex w-[210px] flex-col items-center gap-3 text-[20px] font-bold">
          <span className="block h-[210px] w-[210px] overflow-hidden rounded-full border-[6px] border-[#fff] shadow-lg" style={{ background: priya.tint }}>
            <Buddy look={priya.look} className="h-full w-full" />
          </span>
          Priya listens
        </span>
      </div>
      <span className={cn(SHEET, "mx-auto flex items-center gap-3 rounded-full px-7 py-3.5 text-[21px] font-bold")}>
        <span className="h-3.5 w-3.5 rounded-full bg-emerald-500" /> Priya hears only your voice
      </span>
    </div>
  );
}

const LOOKS: { name: string; room: RoomKind; blur?: boolean }[] = [
  { name: "Your room", room: "home" },
  { name: "Blur", room: "home", blur: true },
  { name: "Beach", room: "beach" },
  { name: "Office", room: "office" },
  { name: "Your photo", room: "photo" },
];
export const BACKGROUND_TIMES = LOOKS.map(() => 1900);
/** Background effects: the room behind you changes with every little picture that is pressed. */
export function BackgroundBoard({ step }: BoardProps) {
  return (
    <div className="relative h-full overflow-hidden">
      {LOOKS.map(({ name, room, blur }, i) => (
        <motion.div key={name} initial={false} animate={{ opacity: i <= step ? 1 : 0 }} transition={{ duration: 0.55 }} className={cn("absolute -inset-5", blur && "blur-[14px]")}>
          <Room kind={room} />
        </motion.div>
      ))}
      <Buddy look={arjun.look} talking className="absolute bottom-0 left-1/2 h-[88%] -translate-x-1/2" />
      <span className="absolute top-7 left-7 rounded-full bg-[#fff] px-6 py-2.5 text-[21px] font-bold shadow-lg">{LOOKS[step].name}</span>
      <div className="absolute inset-x-0 bottom-7 mx-auto flex w-max gap-4 rounded-[2rem] bg-[#fff]/90 p-4 shadow-[0_24px_50px_-20px_rgba(10,60,38,0.9)]">
        {LOOKS.map(({ name, room, blur }, i) => (
          <motion.span key={name} initial={false} animate={{ y: i === step ? -12 : 0, scale: i === step ? 1.06 : 1 }} transition={{ type: "spring", stiffness: 360, damping: 18 }} className="text-center">
            <span className={cn("relative block h-[92px] w-[148px] overflow-hidden rounded-2xl border-4 transition-colors duration-300", i === step ? "border-[#12704a]" : "border-[#fff]")}>
              <span className={cn("absolute -inset-1.5", blur && "blur-[4px]")}>
                <Room kind={room} />
              </span>
              {room === "photo" ? (
                <span className="absolute inset-0 grid place-items-center text-[#fff]">
                  <ImageUp className="h-9 w-9" />
                </span>
              ) : null}
            </span>
            <span className="mt-1.5 block text-[17px] font-bold">{name}</span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}

const NETWORK = [
  { level: 4, text: "Strong connection" },
  { level: 2, text: "Weak connection" },
  { level: 0, text: "Reconnecting…" },
  { level: 3, text: "Back in the same call" },
  { level: 4, text: "Back in the same call" },
];
export const RECONNECT_TIMES = [1600, 1300, 2300, 700, 3000] as const;
/** Reconnect: the bars drop, the picture stops, and the same call goes on without a press. */
export function ReconnectBoard({ step }: BoardProps) {
  const { level, text } = NETWORK[step];
  const lost = level === 0;
  const back = step >= 3;
  return (
    <div className="flex h-full flex-col gap-6 p-8">
      <div className={cn("mx-auto flex items-center gap-4 rounded-full border-[3px] bg-[#fff] px-7 py-3 text-[22px] font-bold shadow-lg transition-colors duration-500", lost ? "border-[#d6382c]" : back ? "border-[#2fbf7f]" : "border-[#fff]")}>
        <Signal level={level} />
        <span className="w-[250px]">{text}</span>
        <span className="text-[19px] font-semibold text-zinc-600 tabular-nums">12:4{step + 1}</span>
      </div>
      <div className="relative flex min-h-0 flex-1 gap-6">
        <Tile who={arjun} name="You" room="home" talking={step === 0} className="flex-1" />
        <Tile who={priya} room="study" talking={back} className="flex-1">
          <motion.div initial={false} animate={{ opacity: lost ? 1 : 0 }} transition={{ duration: 0.35 }} className="absolute inset-0 grid place-items-center bg-[#24443a]/80 text-[#fff]">
            <span className="flex flex-col items-center gap-4 text-[21px] font-bold">
              <LoaderCircle className="h-20 w-20 animate-spin" strokeWidth={2.2} />
              Bringing Priya back
            </span>
          </motion.div>
          <Pop on={back} className="absolute top-5 right-5 flex items-center gap-2 rounded-full bg-[#2fbf7f] px-5 py-2 text-[18px] font-bold text-[#0a2f1f]">
            <Check className="h-6 w-6" strokeWidth={3} /> No need to rejoin
          </Pop>
        </Tile>
      </div>
      <Controls />
    </div>
  );
}

const CALLS: { who: Person; kind: "Missed" | "Incoming" | "Outgoing"; icon: LucideIcon; more: string }[] = [
  { who: priya, kind: "Missed", icon: PhoneMissed, more: "Video, today 10:12" },
  { who: kabir, kind: "Incoming", icon: PhoneIncoming, more: "Voice, 12 minutes" },
  { who: neha, kind: "Outgoing", icon: PhoneOutgoing, more: "Video, 25 minutes" },
  { who: meera, kind: "Missed", icon: PhoneMissed, more: "Voice, yesterday" },
];
const KINDS = { Missed: RED, Incoming: "#1f62b5", Outgoing: GREEN };
export const HISTORY_TIMES = [2300, 1900, 800, 3000] as const;
/** Call history: the list is narrowed to the missed ones, and one press calls back. */
export function HistoryBoard({ step }: BoardProps) {
  const missed = step >= 1;
  const filter = missed ? "Missed" : "All";
  return (
    <div className="flex h-full flex-col px-10 py-9">
      <div className="flex items-center gap-3">
        <span className="mr-auto text-[29px] font-bold">Your calls</span>
        {["All", "Missed", "Incoming", "Outgoing"].map((name) => (
          <motion.span key={name} initial={false} animate={{ scale: name === filter ? 1.06 : 1 }} className={cn("rounded-full px-6 py-2.5 text-[19px] font-bold transition-colors duration-300", name === filter ? "bg-[#12704a] text-[#fff]" : "bg-[#fff]")}>
            {name}
          </motion.span>
        ))}
      </div>
      <div className="mt-7 flex flex-col gap-4">
        <AnimatePresence initial={false} mode="popLayout">
          {CALLS.filter(({ kind }) => !missed || kind === "Missed").map(({ who, kind, icon: Icon, more }, i) => {
            const calling = step >= 3 && i === 0;
            return (
              <motion.div key={who.name} layout="position" initial={{ opacity: 0, x: 60, height: 122 }} animate={{ opacity: 1, x: 0, height: missed ? 196 : 122 }} exit={{ opacity: 0, x: -80 }} transition={{ type: "spring", stiffness: 230, damping: 25 }} className={cn(SHEET, "flex items-center gap-5 border-[3px] px-7 transition-colors duration-500", calling ? "border-[#2fbf7f]" : "border-[#fff]")}>
                <Face who={who} size={80} />
                <span className="leading-snug">
                  <span className="block text-[23px] font-bold">{who.name}</span>
                  <span className="flex items-center gap-2 text-[18px] font-semibold" style={{ color: KINDS[kind] }}>
                    <Icon className="h-5 w-5" strokeWidth={2.5} /> {kind}
                    <span className="font-medium text-zinc-600">{more}</span>
                  </span>
                </span>
                <motion.span initial={false} animate={{ scale: step === 2 && i === 0 ? 0.88 : 1 }} transition={{ type: "spring", stiffness: 420, damping: 15 }} className="ml-auto flex items-center gap-3 rounded-full px-6 py-3.5 text-[19px] font-bold transition-colors duration-300" style={calling || (step === 2 && i === 0) ? { background: GREEN, color: "#fff" } : { background: PALE, color: GREEN }}>
                  {calling ? <PhoneCall className="h-6 w-6 animate-pulse" /> : <Phone className="h-6 w-6" />}
                  {calling ? `Calling ${who.name}…` : "Call back"}
                </motion.span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
