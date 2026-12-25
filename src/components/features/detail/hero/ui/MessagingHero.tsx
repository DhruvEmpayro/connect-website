"use client";

import { motion } from "framer-motion";
import { Pin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dots, Face, PEOPLE, Pop, type BoardProps } from "../../action/messaging/boardKit";
import { DoubleTick } from "../../action/DoubleTick";
import { PALE, SHEET, Swap, TEAL, Tick } from "./heroKit";

const { arjun, priya, neha, kabir } = PEOPLE;

/** Each answer, and the step at which someone votes for it. */
const ANSWERS = [
  { text: "Thursday", votes: [{ who: kabir, at: 5 }] },
  { text: "Friday", votes: [{ who: priya, at: 4 }, { who: neha, at: 5 }, { who: arjun, at: 6 }] },
];
export const MESSAGING_TIMES = [700, 900, 800, 900, 800, 900, 1100, 3600] as const;

/** A question in the group becomes a poll, and the poll becomes a decision pinned for everyone. */
export function MessagingHero({ step }: BoardProps) {
  const decided = step >= 7;
  return (
    <>
      <div className={cn(SHEET, "inset-x-8 top-7 bottom-9 overflow-hidden")}>
        <div className="flex h-[74px] items-center gap-4 border-b border-[#dceaf2] px-6">
          <span className="flex -space-x-3">
            {[arjun, priya, neha, kabir].map((who) => (
              <Face key={who.name} who={who} size={46} />
            ))}
          </span>
          <span className="text-[21px] font-bold">Launch team</span>
          <span className="ml-auto flex items-center gap-2 text-[16px] font-semibold text-emerald-700">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" /> 4 online
          </span>
        </div>
        <motion.div initial={false} animate={{ backgroundColor: decided ? "#fff3cf" : PALE }} className="h-11 px-6 text-[17px] leading-[44px] font-semibold">
          <Swap
            on={decided}
            before={<span className="block text-center text-muted">Today</span>}
            after={
              <span className="flex items-center gap-2.5">
                <Pin className="h-5 w-5 fill-amber-500 text-amber-600" /> We launch on Friday
              </span>
            }
          />
        </motion.div>

        <div className="space-y-3.5 px-6 pt-4">
          <div className="flex items-end gap-3">
            <Face who={priya} size={52} />
            <span className="rounded-[20px] rounded-bl-md px-5 py-3 text-[19px] font-medium" style={{ background: PALE }}>
              When do we launch?
            </span>
          </div>
          <div className="relative flex flex-row-reverse items-end gap-3">
            <Pop on={step >= 1}>
              <Face who={arjun} size={52} />
            </Pop>
            <Pop on={step === 1} className="absolute right-16 bottom-0 rounded-[20px] rounded-br-md bg-[#cfe6f2] px-5 py-4">
              <Dots colour={TEAL} />
            </Pop>
            <Pop on={step >= 2} className="origin-bottom-right rounded-[20px] rounded-br-md bg-[#17607f] px-5 py-3 text-[19px] font-medium text-[#fff]">
              Let&apos;s vote on it!
            </Pop>
          </div>
        </div>

        <Pop on={step >= 3} from="below" className="mx-6 mt-3.5 space-y-2.5 rounded-[22px] border-2 border-[#cfe3ee] p-3.5">
          {ANSWERS.map(({ text, votes }, i) => {
            const count = votes.filter((vote) => step >= vote.at).length;
            const won = decided && i === 1;
            return (
              <div key={text} className="relative flex h-[52px] items-center overflow-hidden rounded-2xl px-4 text-[19px] font-bold" style={{ background: PALE }}>
                <motion.span initial={false} animate={{ scaleX: count / 4, backgroundColor: won ? "#a9e2c6" : "#b9dcee" }} transition={{ type: "spring", stiffness: 120, damping: 20 }} className="absolute inset-0 origin-left" />
                <span className="relative">{text}</span>
                <Tick on={won} className="relative ml-3" />
                <span className="relative ml-auto flex flex-row-reverse -space-x-2.5 space-x-reverse">
                  {votes.map(({ who, at }) => (
                    <Pop key={who.name} on={step >= at} from="below">
                      <Face who={who} size={40} />
                    </Pop>
                  ))}
                </span>
              </div>
            );
          })}
        </Pop>
      </div>
      <Pop on={decided} delay={0.35} className="absolute right-0 bottom-2 flex items-center gap-2.5 rounded-full bg-[#fff] px-5 py-3 text-[17px] font-bold text-[#0a74bd] shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_16px_34px_-12px_rgba(18,48,61,0.45)]">
        <DoubleTick className="h-5 w-7" /> Seen by everyone
      </Pop>
    </>
  );
}
