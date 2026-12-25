"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, FilePen, Pencil, Send, Sun, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { DoubleTick } from "../DoubleTick";
import { Face, PEOPLE, Pop, type BoardProps } from "../messaging/boardKit";
import { PAPER, Press } from "./kit";

const { neha, meera, kabir, rahul, arjun, priya } = PEOPLE;

/** What waits along the day. `at`: how far along, in %. */
const STOPS = [
  { time: "9:00 AM", at: 16.6, who: neha, text: "Standup is at 10:15" },
  { time: "11:30 AM", at: 50, who: meera, text: "Here is the summary" },
  { time: "4:00 PM", at: 83.4, who: kabir, text: "Mockups are ready" },
];
/** Where the sun stands at each step. */
const SUN = [2, 2, 2, 16.6, 50];
export const AHEAD_TIMES = [1500, 2000, 2400, 1900, 3300] as const;
/** Sending later: messages wait along tomorrow, and each goes out when the day reaches it. An unfinished one waits as a draft. */
export function AheadBoard({ step }: BoardProps) {
  const planned = step >= 1;
  const draft = step >= 2;
  return (
    <div className="flex h-full flex-col gap-7 px-9 py-8">
      <div className={cn(PAPER, "relative h-[410px] shrink-0 px-6 pt-6")}>
        <span className="flex items-center gap-3 px-2 text-[27px] font-extrabold">
          <CalendarClock className="h-8 w-8 text-(--tone)" /> Tomorrow
        </span>
        <div className="absolute inset-x-6 top-[92px] grid grid-cols-3 gap-5">
          {STOPS.map(({ time, who, text }, i) => {
            const sent = step >= i + 3;
            return (
              <Pop key={time} on={i > 0 || planned} from="below">
                <span className={cn("block rounded-3xl px-5 py-4 transition-colors duration-500", sent ? "bg-(--tone) text-[#fff]" : "bg-[#e1ecf1]")}>
                  <span className="flex items-center gap-3 text-[20px] font-bold">
                    <Face who={who} size={50} /> {who.name}
                    {sent ? (
                      <DoubleTick className="ml-auto h-7 w-9 text-[#fff]" />
                    ) : (
                      <span className="ml-auto flex gap-3 text-(--tone)">
                        <Pencil className="h-6 w-6" /> <Trash2 className="h-6 w-6" />
                      </span>
                    )}
                  </span>
                  <span className="mt-3 block text-[22px] leading-snug font-semibold whitespace-nowrap">{text}</span>
                </span>
              </Pop>
            );
          })}
        </div>
        {/* The day, from morning to evening. */}
        <div className="absolute inset-x-6 bottom-[74px] h-3 rounded-full bg-[#bcd5df]">
          <motion.span initial={false} animate={{ scaleX: SUN[step] / 100 }} transition={{ duration: 1, ease: "easeInOut" }} className="absolute inset-0 origin-left rounded-full bg-[#f3a712]" />
          {STOPS.map(({ time, at }) => (
            <span key={time} className="absolute top-1/2" style={{ left: `${at}%` }}>
              <span className="absolute h-7 w-7 -translate-1/2 rounded-full border-[6px] border-(--tone) bg-[#fff]" />
              <span className="absolute top-7 -translate-x-1/2 text-[21px] font-bold whitespace-nowrap">{time}</span>
            </span>
          ))}
          <motion.span initial={false} animate={{ left: `${SUN[step]}%` }} transition={{ duration: 1, ease: "easeInOut" }} className="absolute top-1/2">
            <span className="absolute grid h-[58px] w-[58px] -translate-1/2 place-items-center rounded-full bg-[#ffe08a] text-[#a85a00] shadow-lg">
              <Sun className="h-9 w-9" strokeWidth={2.5} />
            </span>
          </motion.span>
        </div>
      </div>

      <div className="flex flex-1 gap-7">
        <div className={cn(PAPER, "flex w-[56%] flex-col justify-between px-7 py-6")}>
          <span className="flex items-center gap-3 text-[21px] font-bold">
            <Face who={arjun} size={54} /> To
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span key={String(planned)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                {planned ? "Rahul" : "Neha"}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="relative block h-[62px] rounded-2xl bg-[#eef5f8] px-6 text-[24px] leading-[62px] font-semibold">
            {planned ? "Can you share the" : STOPS[0].text}
            {planned ? <span className="ml-1 inline-block h-7 w-[3px] translate-y-1 animate-pulse bg-(--tone)" /> : null}
          </span>
          <span className="flex justify-end">
            <Press on={step === 0} icon={planned ? Send : CalendarClock}>
              {planned ? "Send" : "Tomorrow at 9:00 AM"}
            </Press>
          </span>
        </div>
        <div className="relative flex-1 rounded-3xl border-[4px] border-dashed border-[#7fafc2] px-6 py-5">
          <span className="flex items-center gap-3 text-[25px] font-extrabold">
            <FilePen className="h-8 w-8 text-(--tone)" /> Drafts
          </span>
          {[
            { who: priya, text: "About the new logo…", on: true },
            { who: rahul, text: "Can you share the…", on: draft },
          ].map(({ who, text, on }) => (
            <Pop key={who.name} on={on} from="left" className={cn(PAPER, "mt-4 flex items-center gap-4 px-5 py-4")}>
              <Face who={who} size={58} />
              <span className="leading-snug">
                <span className="block text-[21px] font-bold whitespace-nowrap">{text}</span>
                <span className="block text-[18px] font-medium text-zinc-600">Saved by itself</span>
              </span>
            </Pop>
          ))}
        </div>
      </div>
    </div>
  );
}
