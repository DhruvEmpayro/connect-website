"use client";

import { motion } from "framer-motion";
import { CheckCheck, KeyRound, Lock, Pin, ShieldCheck, Timer, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Face, PEOPLE, Pop, type BoardProps } from "../../action/messaging/boardKit";
import { DoubleTick } from "../../action/DoubleTick";
import { Pointer, SHEET, Swap } from "./heroKit";

const { priya, arjun } = PEOPLE;
const RULES = [
  { icon: ShieldCheck, text: "2FA for everyone", at: 2 },
  { icon: Timer, text: "Delete: 1 hour only", at: 4 },
  { icon: CheckCheck, text: "Read receipts", at: 6 },
];
const DIGITS = 6;
export const RULES_TIMES = [900, 700, 2000, 700, 2000, 700, 3800] as const;

/** The admin flips a switch on the left, and the member's app on the right follows at once. */
export function RulesHero({ step }: BoardProps) {
  const [secure, kept, receipts] = RULES.map((rule) => step >= rule.at);
  const target = step >= 5 ? 2 : step >= 3 ? 1 : 0;
  return (
    <>
      <div className={cn(SHEET, "top-6 right-3 bottom-6 w-[306px] overflow-hidden")}>
        <span className="absolute inset-0 bg-[#dcecf4]" />
        <div className="relative flex h-[76px] items-center gap-3 bg-[#17607f] pr-5 pl-9 text-[19px] font-bold text-[#fff]">
          <Face who={priya} size={48} /> Priya
          <Pop on={secure} className="ml-auto grid h-10 w-10 place-items-center rounded-full bg-[#fff] text-emerald-700">
            <Lock className="h-5 w-5" strokeWidth={2.6} />
          </Pop>
        </div>
        <div className="relative space-y-3 py-5 pr-5 pl-9 text-[17px] font-medium">
          <span className="block w-fit rounded-[18px] rounded-tl-md bg-[#fff] px-4 py-3">Send the price list?</span>
          <div className="ml-auto flex w-fit items-end gap-2 rounded-[18px] rounded-br-md bg-[#17607f] px-4 py-3 text-[#fff]">
            Sent at 9 AM
            <Pop on={receipts}>
              <DoubleTick className="h-5 w-7 text-[#7fd4ff]" />
            </Pop>
          </div>
          <div className="ml-auto w-[214px] space-y-0.5 rounded-[20px] bg-[#fff] p-2 shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_18px_34px_-18px_rgba(18,48,61,0.45)]">
            <span className="flex items-center gap-3 px-3 py-2">
              <Pin className="h-5 w-5 text-[#17607f]" /> Pin
            </span>
            <motion.span initial={false} animate={{ backgroundColor: kept ? "#eef1f3" : "#fdeaea", color: kept ? "#5d6a71" : "#b3261e" }} className="flex items-center gap-3 rounded-xl px-3 py-2">
              {kept ? <Lock className="h-5 w-5" /> : <Trash2 className="h-5 w-5" />}
              <Swap on={kept} before="Delete" after="Delete: time's up" className="whitespace-nowrap" />
            </motion.span>
          </div>
        </div>
        <Pop on={secure} from="below" className="absolute right-5 bottom-5 left-9 rounded-[20px] bg-[#fff] p-4 shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_18px_34px_-18px_rgba(18,48,61,0.45)]">
          <span className="flex items-center gap-2 text-[16px] font-bold">
            <KeyRound className="h-5 w-5 text-[#17607f]" /> Sign-in code
          </span>
          <span className="mt-2.5 flex justify-between">
            {Array.from({ length: DIGITS }, (_, i) => (
              <span key={i} className="grid h-9 w-8 place-items-center rounded-lg bg-[#e8f3f9]">
                <Pop on={secure} delay={0.35 + i * 0.12} className="h-3 w-3 rounded-full bg-[#17607f]" />
              </span>
            ))}
          </span>
        </Pop>
      </div>

      <div className={cn(SHEET, "top-[74px] left-2 w-[328px] p-5")}>
        <div className="flex items-center gap-3">
          <Face who={arjun} size={52} />
          <span className="leading-tight">
            <span className="block text-[20px] font-bold">Company rules</span>
            <span className="text-[16px] text-muted">Set by the admin</span>
          </span>
        </div>
        <div className="mt-4 space-y-3">
          {RULES.map(({ icon: Glyph, text, at }) => {
            const on = step >= at;
            return (
              <div key={text} className={cn("flex h-[72px] items-center gap-3 rounded-[20px] px-4 text-[17px] font-bold transition-colors duration-500", on ? "bg-[#d9edf6]" : "bg-[#f1f5f7]")}>
                <Glyph className="h-6 w-6 shrink-0 text-[#17607f]" />
                <span className="whitespace-nowrap">{text}</span>
                <motion.span initial={false} animate={{ backgroundColor: on ? "#17607f" : "#b4c3cb" }} className="ml-auto h-8 w-[54px] shrink-0 rounded-full p-1">
                  <motion.span initial={false} animate={{ x: on ? 22 : 0 }} transition={{ type: "spring", stiffness: 420, damping: 24 }} className="block h-6 w-6 rounded-full bg-[#fff]" />
                </motion.span>
              </div>
            );
          })}
        </div>
      </div>
      <Pointer x={step === 0 ? 240 : 292} y={step === 0 ? 440 : 206 + target * 84} show={step < 6} tap={step === 2 || step === 4} />
    </>
  );
}
