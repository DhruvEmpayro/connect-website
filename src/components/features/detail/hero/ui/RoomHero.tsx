"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Hand, MessageSquareText, Mic, MonitorUp, PhoneOff, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../../action/Buddy";
import { Face, PEOPLE, Pop, type BoardProps } from "../../action/messaging/boardKit";
import { SHEET, Swap } from "./heroKit";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;
const TEAM = [priya, arjun, neha, rahul, kabir, meera];
const WIDTH = 544;
const HEIGHT = 306;
const GAP = 10;
/** The person who raises a hand and then gets the floor. */
const GUEST = 4;
const SPEAKER = [0, 0, 1, 2, 2, GUEST, GUEST];
const HERE = [1, 2, 4, 6, 6, 6, 6];
const PARTY = ["👏", "🎉", "❤️", "👏", "🔥"];
export const ROOM_TIMES = [900, 1000, 1200, 1500, 1700, 2300, 3200] as const;

type Rect = { left: number; top: number; width: number; height: number };

/** Where tile i sits when `count` people are here. With a `lead`, that one is large and the others line up below. */
function place(i: number, count: number, lead: number | null): Rect {
  if (lead !== null) {
    const small = (WIDTH - GAP * (count - 2)) / (count - 1);
    if (i === lead) return { left: 0, top: 0, width: WIDTH, height: HEIGHT - 96 };
    return { left: (i > lead ? i - 1 : i) * (small + GAP), top: HEIGHT - 86, width: small, height: 86 };
  }
  const columns = count > 4 ? 3 : count > 1 ? 2 : 1;
  const rows = Math.ceil(count / columns);
  const width = (WIDTH - GAP * (columns - 1)) / columns;
  const height = (HEIGHT - GAP * (rows - 1)) / rows;
  return { left: (i % columns) * (width + GAP), top: Math.floor(i / columns) * (height + GAP), width, height };
}

/** The room fills up one by one, a hand goes up, and the whole team turns to that person. */
export function RoomHero({ step }: BoardProps) {
  const count = HERE[step];
  const focus = step >= 5;
  return (
    <>
      <div className={cn(SHEET, "inset-x-8 top-7 bottom-9 px-4 pt-[62px]")}>
        <div className="absolute inset-x-6 top-0 flex h-[62px] items-center text-[20px] font-bold">
          <span className="mr-3 h-3 w-3 animate-pulse rounded-full bg-[#e0382b]" /> Monday stand-up
          <span className="ml-auto rounded-full bg-[#e8f3f9] px-4 py-1.5 text-[16px] text-[#17607f]">{count} in the room</span>
        </div>
        <div className="relative" style={{ width: WIDTH, height: HEIGHT }}>
          <AnimatePresence initial={false}>
            {TEAM.slice(0, count).map((who, i) => {
              const speaks = SPEAKER[step] === i && count > 1;
              const large = !focus || i === GUEST;
              return (
                <motion.div
                  key={who.name}
                  initial={{ ...place(i, count, null), opacity: 0, scale: 0.4 }}
                  animate={{ ...place(i, count, focus ? GUEST : null), opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: "spring", stiffness: 170, damping: 23 }}
                  className="absolute overflow-hidden rounded-[20px]"
                  style={{ background: who.tint, zIndex: i === GUEST ? 1 : 0 }}
                >
                  <Buddy look={who.look} talking={speaks} className="absolute inset-x-0 bottom-0 h-[94%] w-full" />
                  {large ? <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-[#fff]/90 px-2.5 py-0.5 text-[16px] font-bold">{who.name}</span> : null}
                  <span className={cn("absolute inset-0 rounded-[20px] border-[5px] transition-colors duration-300", speaks ? "border-emerald-500" : "border-transparent")} />
                  {i === GUEST ? (
                    <Pop on={step === 4} className="absolute top-2.5 right-2.5 grid h-12 w-12 place-items-center rounded-full bg-amber-400 text-[26px] shadow-lg">
                      ✋
                    </Pop>
                  ) : null}
                </motion.div>
              );
            })}
          </AnimatePresence>
          {step === 6
            ? PARTY.map((emoji, i) => (
                <motion.span key={i} initial={{ y: 0, opacity: 0, scale: 0.5 }} animate={{ y: -190, opacity: [0, 1, 1, 0], scale: 1.1, x: i % 2 ? 16 : -16 }} transition={{ duration: 2.2, delay: i * 0.22, ease: "easeOut" }} className="absolute text-[36px]" style={{ left: 40 + i * 110, top: 190 }}>
                  {emoji}
                </motion.span>
              ))
            : null}
        </div>
        <div className="flex h-20 items-center justify-center gap-3">
          {[Mic, Video, MonitorUp, Hand, MessageSquareText].map((Glyph, i) => (
            <span key={i} className={cn("grid h-12 w-12 place-items-center rounded-full transition-colors duration-300", i === 3 && step === 4 ? "bg-amber-400 text-[#1f1d1a]" : "bg-[#e8f3f9] text-[#17607f]")}>
              <Glyph className="h-[22px] w-[22px]" />
            </span>
          ))}
          <span className="grid h-12 w-[70px] place-items-center rounded-full bg-[#e0382b] text-[#fff]">
            <PhoneOff className="h-[22px] w-[22px]" />
          </span>
        </div>
      </div>
      <Pop on={step >= 4} from="right" className="absolute right-0 -bottom-2 flex items-center gap-3 rounded-full bg-[#fff] py-2 pr-5 pl-2 text-[17px] font-bold shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_16px_34px_-12px_rgba(18,48,61,0.45)]">
        <Face who={kabir} size={44} />
        <Swap on={focus} before="Kabir raised a hand" after="Kabir has the floor" />
      </Pop>
    </>
  );
}
