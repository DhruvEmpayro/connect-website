"use client";

import { Calendar, FileText, Mail, MessageCircle, Mic, PenLine, PhoneMissed, Search, Video, type LucideIcon } from "lucide-react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { pullAt, swallowAt } from "@/components/home/finalCtaTimeline";
import { cn } from "@/lib/utils";

/** `x` and `y` are the distance from the middle, in % of the screen. `wide` tiles are left out on phones. */
type Tile = { icon: LucideIcon; tint: string; title: string; note: string; x: number; y: number; turn: number; wide?: boolean };

const TILES: Tile[] = [
  { icon: MessageCircle, tint: "#2c9a63", title: "Did you see my message?", note: "Personal chat app", x: -30, y: -22, turn: -8 },
  { icon: PhoneMissed, tint: "#d9485f", title: "Missed call", note: "3 times", x: 29, y: -24, turn: 7 },
  { icon: FileText, tint: "#e08a2c", title: "Budget_final_v3.xlsx", note: "Which one is the latest?", x: 32, y: 19, turn: -6 },
  { icon: Mail, tint: "#2f6fd6", title: "Re: Re: Re: Update", note: "14 replies", x: -31, y: 15, turn: 6 },
  { icon: Video, tint: "#7a55c7", title: "Where is the link?", note: "The meeting started", x: -20, y: 28, turn: -5 },
  { icon: Search, tint: "#17809f", title: "Where was that file?", note: "Checking 4 apps", x: 17, y: 37, turn: 8 },
  { icon: Calendar, tint: "#d9485f", title: "Two meetings at 10:00", note: "Two calendars", x: 2, y: -31, turn: -3, wide: true },
  { icon: PenLine, tint: "#7b6148", title: "Draft, not sent", note: "On the old laptop", x: -42, y: -4, turn: 10, wide: true },
  { icon: Mic, tint: "#2c9a63", title: "Voice note, 4:12", note: "Not played", x: 42, y: -5, turn: -10, wide: true },
  { icon: MessageCircle, tint: "#7a55c7", title: "Wrong group, sorry!", note: "Another chat app", x: -40, y: 33, turn: 9, wide: true },
  { icon: FileText, tint: "#2f6fd6", title: "Design (1) (1).pdf", note: "Downloaded again", x: 41, y: 35, turn: -7, wide: true },
];

/** A working day spread over too many apps. Scrolling pulls every piece into one point. */
export function ScatteredTools({ progress }: { progress: MotionValue<number> }) {
  const line = useTransform(progress, (p) => `scale(${1 - swallowAt(p)}) rotate(${swallowAt(p) * -40}deg)`);
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <motion.div className="text-center" style={{ transform: line }}>
          <p className="heading-display text-4xl leading-[1.08] font-bold text-navy sm:text-6xl lg:text-7xl">
            One team.
            <br />
            <span className="text-orange-600">Too many apps.</span>
          </p>
          <p className="mx-auto mt-4 max-w-md text-base text-balance text-muted sm:text-xl">Your messages, calls, and files are all in different places.</p>
        </motion.div>
      </div>
      {TILES.map((tile, i) => (
        <ToolTile key={tile.title} tile={tile} index={i} progress={progress} />
      ))}
    </div>
  );
}

function ToolTile({ tile, index, progress }: { tile: Tile; index: number; progress: MotionValue<number> }) {
  const { icon: Icon, tint, title, note, x, y, turn, wide } = tile;
  const transform = useTransform(progress, (p) => {
    const k = pullAt(p, index);
    // The straight distance shrinks while the direction keeps turning, which makes the whirlpool.
    const angle = Math.atan2(y, x) + k * 4.4;
    const far = Math.hypot(x, y) * (1 - k);
    return `translate(-50%, -50%) translate(${(Math.cos(angle) * far).toFixed(2)}vw, ${(Math.sin(angle) * far).toFixed(2)}svh) rotate(${(turn + k * 420).toFixed(1)}deg) scale(${(1 - k).toFixed(3)})`;
  });

  return (
    <motion.div className={cn("absolute top-1/2 left-1/2", wide && "hidden lg:block")} style={{ transform }}>
      <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-[#fff] p-2.5 pr-4 whitespace-nowrap shadow-[0_18px_40px_-16px_rgba(40,30,20,0.45)] sm:gap-3 sm:p-3 sm:pr-5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#fff] sm:h-11 sm:w-11" style={{ background: tint }}>
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
        <span>
          <span className="block text-xs font-semibold text-navy sm:text-[15px]">{title}</span>
          <span className="block text-[11px] text-muted sm:text-[13px]">{note}</span>
        </span>
      </div>
    </motion.div>
  );
}
