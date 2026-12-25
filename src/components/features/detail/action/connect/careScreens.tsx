"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { BoardProps, Person } from "../messaging/boardKit";
import { AppWindow, CallScreen, CallTile, Face, full, GroupMark, Ic, Mouse, PEOPLE, Pop, Pressed } from "./appKit";
import { EffectsScreen } from "./groupScreens";
import { Preview } from "./preview";

const { arjun, priya, neha, kabir, meera } = PEOPLE;

/** The Background effects panel in a call of two. */
export const PairEffectsScreen = ({ step }: BoardProps) => <EffectsScreen step={step} pair />;

export const RECONNECT_TIMES = [1700, 1700, 3000, 900, 3200] as const;
/** The connection weakens, drops, and Connect goes back into the same call. */
export function ReconnectScreen({ step }: BoardProps) {
  const weak = step === 1;
  const gone = step === 2;
  const back = step >= 3;
  return (
    <CallScreen
      title="Call with Priya Shah"
      time={back ? "14:09" : "14:02"}
      count={2}
      net={
        <span className={cn("flex items-center gap-2 transition-colors", weak ? "text-[#fcd34d]" : gone ? "text-rose-300" : "text-emerald-400")}>
          <Ic i={weak ? "lucide:wifi-low" : gone ? "lucide:wifi-off" : "lucide:wifi"} size={20} />
          {weak ? "Weak network" : gone ? "Reconnecting…" : null}
        </span>
      }
      float={
        <motion.div initial={false} animate={{ opacity: gone ? 1 : 0 }} transition={{ duration: 0.25 }} className="absolute inset-0 z-30 grid place-items-center bg-[#202124]/95">
          <span className="flex max-w-[480px] flex-col items-center text-center">
            <span className="relative mb-6 grid h-[92px] w-[92px] place-items-center">
              <span className="absolute inset-0 animate-spin rounded-full border-4 border-[#fff]/15 border-t-[#8ab4f8]" />
              <Ic i="lucide:wifi-off" size={38} />
            </span>
            <span className="text-[30px] font-semibold">Reconnecting…</span>
            <span className="mt-3 text-[18.5px] leading-relaxed text-[#fff]/75">You&apos;re offline. Check your internet connection — we&apos;ll put you back in the call as soon as it&apos;s back.</span>
            <span className="mt-2 text-[16px] text-[#fff]/60">Others see you as reconnecting.</span>
          </span>
        </motion.div>
      }
    >
      <div className="grid h-full grid-cols-2 gap-5">
        <CallTile who={priya} room="study" talking={step === 0 || back} className={cn("transition-[filter] duration-500", weak && "blur-[3px] saturate-50")}>
          <Pop on={step >= 4} className="absolute inset-x-0 top-[8%] mx-auto w-max rounded-full bg-[#fff] px-5 py-2 text-[18px] font-semibold text-slate-800 shadow-lg">
            There you are! 👋
          </Pop>
        </CallTile>
        <CallTile who={arjun} room="home" you />
      </div>
    </CallScreen>
  );
}

type Row = { who?: Person; name?: string; label: string; time: string; way: "in" | "out" | "missed"; video?: boolean };
const WAY = {
  in: ["mdi:phone-incoming", "text-emerald-600"],
  out: ["mdi:phone-outgoing", "text-emerald-600"],
  missed: ["mdi:phone-missed", "text-rose-500"],
} as const;
const DAYS: { day: string; rows: Row[] }[] = [
  {
    day: "Today",
    rows: [
      { who: priya, label: "Incoming · 25 min", time: "10:02 AM", way: "in", video: true },
      { who: kabir, label: "Missed call", time: "9:12 AM", way: "missed" },
    ],
  },
  {
    day: "Yesterday",
    rows: [
      { name: "Sales Team", label: "Outgoing · 42 min", time: "4:30 PM", way: "out", video: true },
      { who: neha, label: "Missed call", time: "1:15 PM", way: "missed", video: true },
      { who: meera, label: "Outgoing · 8 min", time: "11:05 AM", way: "out" },
    ],
  },
];
const TABS = [
  ["All", "mdi:phone-outline"],
  ["Missed", "mdi:phone-missed"],
  ["Incoming", "mdi:phone-incoming"],
  ["Outgoing", "mdi:phone-outgoing"],
];

export const HISTORY_TIMES = [2300, 900, 450, 1900, 900, 450, 3300] as const;
/** The Calls page: the missed ones, and a call back. */
export function HistoryScreen({ step }: BoardProps) {
  const missed = step >= 3;
  const tab = missed ? 1 : 0;
  return (
    <>
      <AppWindow
        page="Calls"
        tabs={
          <div className="flex h-[50px] shrink-0 items-end gap-0.5 border-b border-[#bfdbfe] px-3 [background:linear-gradient(180deg,#bfdbfe,#dbeafe)]">
            {TABS.map(([label, icon], i) => (
              <span key={label} className={cn("relative flex h-[40px] items-center gap-2 rounded-t-xl px-5 text-[16px] transition-colors", i === tab ? "bg-[#fff] font-semibold text-[#0f4c81]" : "font-medium text-slate-600")}>
                <Ic i={icon} size={19} className={i === tab ? "text-sky-600" : "text-slate-500"} /> {label}
                {i === 1 && !missed ? <span className="grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[12px] font-bold text-[#fff]">2</span> : null}
                {i === 1 ? <Mouse on={step === 1 || step === 2} down={step === 2} /> : null}
              </span>
            ))}
          </div>
        }
      >
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-[66px] shrink-0 items-center gap-3 border-b border-slate-200 px-5 text-[15.5px] text-slate-500">
            <span className="mr-auto text-[21px] font-semibold text-slate-900">Calls</span>
            <span className="flex h-[42px] items-center gap-2 rounded-xl border border-slate-200 px-3.5">
              <Ic i="mdi:calendar-range" size={20} /> Any date
            </span>
            <span className="flex h-[42px] w-[300px] items-center gap-2 rounded-xl border border-slate-200 px-3.5">
              <Ic i="mdi:magnify" size={20} /> Search by name or group...
            </span>
          </div>
          <div className="flex-1 bg-[#f8fafc] px-5 py-4">
            {DAYS.map(({ day, rows }) => (
              <div key={day} className="mb-4">
                <span className="mb-1.5 block text-[14px] font-semibold tracking-wide text-slate-500 uppercase">{day}</span>
                <div className="rounded-2xl border border-slate-200 bg-[#fff]">
                  <AnimatePresence initial={false}>
                    {rows
                      .filter(({ way }) => !missed || way === "missed")
                      .map(({ who, name = who ? full(who) : "", label, time, way, video }) => {
                        const press = who === kabir && (step === 4 || step === 5);
                        return (
                          <motion.div key={name} initial={{ height: 0, opacity: 0 }} animate={{ height: 78, opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="border-b border-slate-100 last:border-b-0">
                            <span className="flex h-[77px] items-center gap-4 px-4">
                              <span className="h-5 w-5 rounded border-2 border-slate-300" />
                              {who ? <Face who={who} size={50} /> : <GroupMark size={50} />}
                              <span className="min-w-0 flex-1 leading-snug">
                                <span className={cn("block truncate text-[18.5px] font-semibold", way === "missed" ? "text-rose-700" : "text-slate-900")}>{name}</span>
                                <span className={cn("flex items-center gap-1.5 text-[15.5px]", way === "missed" ? "text-rose-600" : "text-slate-500")}>
                                  <Ic i={WAY[way][0]} size={18} className={WAY[way][1]} /> {label} <span className="text-slate-500">· {time}</span>
                                </span>
                              </span>
                              <Pressed on={press} down={step === 5} className={cn("flex h-[44px] w-[146px] items-center justify-center gap-2 rounded-xl border text-[16px] font-semibold", video ? "border-violet-200 bg-violet-50 text-violet-700" : press ? "border-[#0078d4] bg-[#0078d4] text-[#fff]" : "border-sky-200 bg-sky-50 text-[#0078d4]")}>
                                <Ic i={video ? "mdi:video" : "mdi:headphones"} size={21} /> {video ? "Video" : "Voice"} call
                              </Pressed>
                              <span className="grid h-[44px] w-[44px] place-items-center rounded-xl border border-red-200 bg-red-50 text-red-500">
                                <Ic i="mdi:trash-can-outline" size={22} />
                              </span>
                            </span>
                          </motion.div>
                        );
                      })}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <Preview on={step >= 6} title="Start Connect with Kabir Khan" who={arjun} camera={false} talking={step >= 6} go="Connect" spot={step >= 6 ? "go" : undefined} />
    </>
  );
}
