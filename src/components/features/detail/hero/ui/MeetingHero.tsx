"use client";

import { motion } from "framer-motion";
import { CalendarDays, Mail, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Face, PEOPLE, Pop, type BoardProps, type Person } from "../../action/messaging/boardKit";
import { PALE, Pointer, SHEET, Swap, Tick } from "./heroKit";

const { arjun, neha, kabir } = PEOPLE;
const GUEST: Person = { name: "Ananya", tint: "#ffe3c2", look: { skin: "#e3aa80", hair: "#2a1a14", top: "#17607f", style: "long" } };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
/** What is already in the week: day, distance from the top, height, colour. */
const BUSY: [number, number, number, string][] = [
  [0, 12, 56, "#d3efe2"],
  [1, 92, 62, "#e4dcf8"],
  [3, 18, 48, "#fdeebf"],
  [4, 86, 66, "#fbdccf"],
  [0, 116, 44, "#cfe3f5"],
];
const CODE = ["4", "8", "2", "9", "1", "6"];
export const MEETING_TIMES = [900, 1100, 1500, 1200, 1700, 1300, 600, 3400] as const;

/** A meeting lands in the week, the team accepts, and the outside guest gets in with an email code and the host's yes. */
export function MeetingHero({ step }: BoardProps) {
  const verified = step >= 5;
  const inside = step >= 7;
  return (
    <>
      {/* The week has the middle to itself until the guest comes. */}
      <motion.div initial={false} animate={{ y: step >= 3 ? 0 : 84 }} transition={{ type: "spring", stiffness: 150, damping: 22 }} className="absolute inset-0">
        <div className={cn(SHEET, "inset-x-8 top-5 h-[314px] overflow-hidden px-5")}>
          <div className="flex h-[58px] items-center gap-3 text-[20px] font-bold">
            <CalendarDays className="h-6 w-6 text-[#17607f]" /> This week
          </div>
          <div className="grid grid-cols-5 gap-2">
            {DAYS.map((day, i) => (
              <div key={day}>
                <span className={cn("block pb-1.5 text-center text-[16px] font-semibold", i === 2 ? "text-[#17607f]" : "text-muted")}>{day}</span>
                <div className="relative h-[206px] rounded-2xl" style={{ background: PALE }}>
                  {BUSY.filter(([at]) => at === i).map(([, top, height, colour]) => (
                    <span key={top} className="absolute inset-x-1.5 rounded-xl" style={{ top, height, background: colour }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The new meeting: larger than its slot, so that its people can be seen. */}
        <motion.div
          initial={false}
          animate={step >= 1 ? { y: 0, opacity: 1, rotate: 0, scale: 1 } : { y: -90, opacity: 0, rotate: -7, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 210, damping: 17 }}
          className="absolute top-[128px] left-[180px] w-[280px] rounded-[22px] bg-[#17607f] p-4 text-[#fff] shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_22px_40px_-16px_rgba(18,48,61,0.45)]"
        >
          <span className="block text-[20px] font-bold">Design review</span>
          <span className="block text-[16px] text-[#cfe6f2]">Wed · 10:00 AM</span>
          <span className="mt-3 flex gap-2">
            {[arjun, neha, kabir].map((who, i) => (
              <span key={who.name} className="relative">
                <Face who={who} size={54} />
                <Tick on={step >= 2} delay={i * 0.28} className="absolute -right-1.5 -bottom-1.5" />
              </span>
            ))}
            <span className="relative h-[54px] w-[54px] rounded-full border-[3px] border-dashed border-[#8fcbe8]">
              <Pop on={inside} className="absolute -inset-[3px]">
                <Face who={GUEST} size={54} />
                <Tick on={inside} delay={0.3} className="absolute -right-1.5 -bottom-1.5" />
              </Pop>
            </span>
          </span>
        </motion.div>
      </motion.div>

      <Pop on={step >= 3} from="below" className="absolute right-3 bottom-5 left-[92px]">
        <div className="rounded-[26px] bg-[#fff] p-5 shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_26px_50px_-18px_rgba(18,48,61,0.45)]">
          <div className="flex items-center gap-3.5">
            <Face who={GUEST} size={56} />
            <span className="leading-tight">
              <span className="block text-[20px] font-bold">Ananya</span>
              <span className="text-[16px] text-muted">Guest from outside</span>
            </span>
            <motion.span initial={false} animate={{ backgroundColor: inside ? "#0f8a5f" : verified ? "#17607f" : "#dbe6ec", color: verified ? "#ffffff" : "#5d7480", scale: step === 6 ? 0.92 : 1 }} className="ml-auto w-[122px] rounded-full py-3 text-center text-[18px] font-bold">
              <Swap on={inside} before="Waiting" after="Joined" />
            </motion.span>
          </div>
          <div className="mt-4 flex items-center gap-2">
            {CODE.map((digit, i) => (
              <span key={i} className={cn("grid h-[52px] w-[44px] place-items-center rounded-xl border-2 text-[24px] font-bold transition-colors duration-300", verified ? "border-emerald-500 bg-emerald-50" : "border-[#cfe3ee] bg-[#f5fafc]")}>
                <Pop on={step >= 4} delay={i * 0.17} from="below">
                  {digit}
                </Pop>
              </span>
            ))}
            <Swap
              on={verified}
              before={<span className="flex items-center gap-2 text-muted"><Mail className="h-6 w-6" /> Email code</span>}
              after={<span className="flex items-center gap-2 text-emerald-700"><ShieldCheck className="h-6 w-6" /> Verified</span>}
              className="ml-3 text-[17px] font-bold"
            />
          </div>
        </div>
      </Pop>
      <Pointer x={step >= 5 ? 552 : 600} y={step >= 5 ? 364 : 500} show={step === 5 || step === 6} tap={step === 6} />
    </>
  );
}
