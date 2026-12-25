"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { FileThumbnail } from "@/components/connect-ui/FileThumbnail";
import { cn } from "@/lib/utils";
import { Face, PEOPLE, Pop, type BoardProps } from "../../action/messaging/boardKit";
import { Pointer, Tick } from "./heroKit";

type Card = { name: string; kind: string; scene?: number; length?: string; at: [x: number, y: number, turn: number]; row?: number };
/** The pile: where each file lies. `row`: its place among the ones the search finds. */
const PILE: Card[] = [
  { name: "budget.xlsx", kind: "sheet", at: [24, 154, -9] },
  { name: "launch-plan.pdf", kind: "pdf", at: [176, 136, 5], row: 0 },
  { name: "team-day.jpg", kind: "image", scene: 2, at: [334, 148, -4] },
  { name: "contract.docx", kind: "doc", at: [446, 142, 9] },
  { name: "voice-note.mp3", kind: "audio", length: "0:42", at: [40, 316, 7] },
  { name: "launch-video.mp4", kind: "video", scene: 1, length: "1:20", at: [310, 308, 8], row: 2 },
  { name: "photos.zip", kind: "archive", at: [454, 318, -7] },
  { name: "launch-art.png", kind: "image", scene: 0, at: [172, 322, -6], row: 1 },
];
const FILTERS = ["All", "Images", "Videos", "Documents"];
const WORD = "launch";
export const FILES_TIMES = [1300, 1300, 1700, 900, 500, 3800] as const;

/** A pile of files. A word in the search and one filter later, the right one is open. */
export function FilesHero({ step }: BoardProps) {
  const found = step >= 2;
  const open = step >= 5;
  return (
    <>
      {PILE.map((file) => {
        const { name, at, row } = file;
        const best = row === 1;
        const target = open
          ? best
            ? { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
            : { x: at[0] - 90, y: 330, rotate: 0, scale: 0.2, opacity: 0 }
          : found
            ? row === undefined
              ? { x: at[0] - 236, y: at[1] - 60, rotate: at[2] * 2, scale: 0.2, opacity: 0 }
              : { x: row * 202 - 202, y: -24, rotate: 0, scale: 0.4, opacity: 1 }
            : { x: at[0] - 236, y: at[1] - 214, rotate: at[2], scale: 0.36, opacity: 1 };
        return (
          <motion.div key={name} initial={false} animate={target} transition={{ type: "spring", stiffness: 130, damping: 19, delay: found && !open ? (row ?? 0) * 0.06 : 0 }} className="absolute top-[134px] left-[84px] h-[346px] w-[472px] overflow-hidden rounded-[30px] bg-[#fff] shadow-[0_0_0_2px_rgba(23,96,127,0.1),0_30px_60px_-24px_rgba(18,48,61,0.55)]" style={{ zIndex: best ? 5 : 1 }}>
            <div className="relative h-[262px]">
              <FileThumbnail file={file} large />
            </div>
            <div className="flex h-[84px] items-center px-6">
              {/* On the small cards the name is drawn larger, or nobody could read it. */}
              <motion.span initial={false} animate={{ fontSize: open ? "22px" : "44px" }} transition={{ duration: 0.3 }} className="truncate font-bold">
                {name}
              </motion.span>
              {best ? <Tick on={open} delay={0.4} className="ml-auto h-10 w-10" /> : null}
            </div>
          </motion.div>
        );
      })}

      <div className="absolute inset-x-8 top-5 z-10 flex h-[62px] items-center gap-3.5 rounded-full bg-[#fff] px-6 text-[22px] font-semibold shadow-[0_0_0_1px_rgba(23,96,127,0.12),0_22px_44px_-22px_rgba(18,48,61,0.5)]">
        <Search className="h-7 w-7 text-[#17607f]" strokeWidth={2.6} />
        {step === 0 ? <span className="text-muted">Search files</span> : <Typed key={step === 1 ? "typing" : "typed"} live={step === 1} />}
      </div>
      <div className="absolute inset-x-8 top-[88px] z-10 flex gap-2.5">
        {FILTERS.map((filter, i) => {
          const on = i === (step >= 4 ? 1 : 0);
          return (
            <span key={filter} className={cn("rounded-full px-4 py-1.5 text-[16px] font-bold transition-colors duration-200", on ? "bg-[#ffd978] text-[#1f1d1a]" : "bg-[#fff] text-[#17607f] shadow-[0_0_0_1px_rgba(23,96,127,0.14)]")}>
              {filter}
            </span>
          );
        })}
      </div>
      <Pop on={open} from="right" delay={0.45} className="absolute right-0 -bottom-2 z-10 flex items-center gap-3 rounded-full bg-[#fff] py-2 pr-5 pl-2 text-[17px] font-bold shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_16px_34px_-12px_rgba(18,48,61,0.45)]">
        <Face who={PEOPLE.neha} size={44} /> Shared by Neha
      </Pop>
      <Pointer x={step >= 3 ? 142 : 480} y={step >= 3 ? 114 : 420} show={step === 3 || step === 4} tap={step === 4} />
    </>
  );
}

/** The search word, typed letter by letter. */
function Typed({ live }: { live: boolean }) {
  const [length, setLength] = useState(live ? 0 : WORD.length);
  useEffect(() => {
    if (length >= WORD.length) return;
    const id = setTimeout(() => setLength(length + 1), 140);
    return () => clearTimeout(id);
  }, [length]);
  return (
    <span className="flex items-center">
      {WORD.slice(0, length)}
      <span className="ml-0.5 h-7 w-[3px] animate-pulse rounded-full bg-[#17607f]" />
    </span>
  );
}
