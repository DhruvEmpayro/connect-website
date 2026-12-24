"use client";

import { memo, useMemo, useRef, useState } from "react";
import { useMotionValueEvent } from "framer-motion";
import { ArrowRight, Lightbulb } from "lucide-react";
import { clamp } from "@/components/features/overview/tourTimeline";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROBLEMS } from "@/config/about";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { useStillLayout } from "@/hooks/useStillLayout";

const LETTERS = "ABCDEFGHIKLMNOPRSTUVWXYZ";
/** Letters that turn past before the right one shows, and how far the turning runs behind from left to right. */
const TURNS = 5;
const LAG = 0.55;

/** Breaks the text into lines of exactly `columns` letters. */
function toLines(text: string, columns: number, count: number) {
  const lines = [""];
  for (const word of text.toUpperCase().split(" ")) {
    const last = lines[lines.length - 1];
    if (last && last.length + 1 + word.length > columns) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  while (lines.length < count) lines.push("");
  return lines.map((line) => line.padEnd(columns));
}

/** What one flap shows while its row goes from `a` to `b`. */
function letterAt(a: string, b: string, column: number, columns: number, t: number) {
  const own = clamp((t - (column / columns) * LAG) / (1 - LAG));
  if (own === 0 || (a === " " && b === " ")) return a;
  if (own === 1) return b;
  return LETTERS[(column * 7 + Math.floor(own * TURNS) * 5) % LETTERS.length];
}

/** A departures board: every problem turns over, letter by letter, into what Connect does about it. */
export function FlapBoard() {
  const reduce = useStillLayout();
  const ref = useRef<HTMLElement>(null);
  const wide = useIsDesktop(768);
  const [columns, count] = wide ? [37, 1] : [18, 3];
  const p = usePinnedProgress(ref);
  const [tick, setTick] = useState(0);
  // Whole steps only: the board needs a new picture when a letter changes, not on every frame.
  useMotionValueEvent(p, "change", (v) => setTick(Math.round(clamp((v - 0.08) / 0.82) * PROBLEMS.length * 40)));
  const rows = useMemo(() => PROBLEMS.map(({ before, after }) => ({ before: toLines(before, columns, count), after: toLines(after, columns, count) })), [columns, count]);
  const turned = reduce ? PROBLEMS.length : tick / 40;

  return (
    <section ref={ref} className={cn("relative border-t border-line", reduce ? "section-shell" : "h-[380svh]")}>
      <div className={cn("flex flex-col items-center justify-center gap-6 overflow-hidden px-3 sm:gap-8 sm:px-6", !reduce && "sticky top-0 h-svh pt-20")}>
        <div className="text-center">
          <Eyebrow icon={Lightbulb}>Why Connect exists</Eyebrow>
          <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl lg:[@media(max-height:800px)]:text-4xl">We built the workspace we wanted to use.</h2>
        </div>
        <ul className="sr-only">
          {PROBLEMS.map(({ before, after }) => (
            <li key={before}>
              Before: {before}. With Connect: {after}.
            </li>
          ))}
        </ul>
        <div aria-hidden className="w-full max-w-7xl rounded-[1.75rem] border-[6px] border-[#2d2a26] bg-[#161412] p-3 shadow-[0_60px_110px_-50px_rgba(31,29,26,0.8)] sm:rounded-[2.25rem] sm:border-[10px] sm:p-6">
          <div className="mb-3 flex items-center justify-between text-sm font-semibold sm:mb-5 sm:text-lg">
            <span className="text-[#ff9b85]">Before</span>
            <span className="flex items-center gap-2 text-[#6ee7b7]">
              <ArrowRight className="h-5 w-5" /> With Connect
            </span>
          </div>
          <div className="grid gap-3 sm:gap-5">
            {rows.map(({ before, after }, r) => {
              const t = clamp(turned - r);
              return (
                <div key={r} className="flex items-center gap-2 sm:gap-4">
                  <span className={cn("h-3 w-3 shrink-0 rounded-full transition-colors duration-500 sm:h-4 sm:w-4", t === 1 ? "bg-[#34d399] shadow-[0_0_16px_#34d399]" : t > 0 ? "bg-[#ffd48a] shadow-[0_0_16px_#ffd48a]" : "bg-[#ff7a5c]")} />
                  <div className="grid flex-1 gap-1">
                    {before.map((line, l) => (
                      <div key={l} className="grid gap-[2px] sm:gap-[3px]" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                        {Array.from(line, (a, c) => {
                          const letter = letterAt(a, after[l][c], c, columns, t);
                          const own = clamp((t - (c / columns) * LAG) / (1 - LAG));
                          return <Flap key={c} letter={letter} tone={own === 0 ? "before" : own === 1 ? "after" : "turning"} />;
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const TONES = { before: "text-[#ffb3a1]", turning: "text-[#fff]/60", after: "text-[#a7f3d0]" };

/** One letter. The key makes the new letter drop into place whenever it changes. */
const Flap = memo(function Flap({ letter, tone }: { letter: string; tone: keyof typeof TONES }) {
  return (
    <span className="relative grid h-[clamp(1.3rem,3.4svh,1.7rem)] place-items-center overflow-hidden rounded-[3px] bg-[linear-gradient(180deg,#37332e_0_49%,#0d0c0b_49%_52%,#2b2824_52%)] font-mono text-[13px] font-bold sm:h-[clamp(2.4rem,7svh,3.6rem)] sm:rounded-md sm:text-[clamp(0.95rem,1.65vw,1.5rem)]">
      <span key={letter} className={cn("animate-flap", TONES[tone])}>
        {letter}
      </span>
    </span>
  );
});
