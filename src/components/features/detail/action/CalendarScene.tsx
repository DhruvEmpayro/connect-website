"use client";

import { motion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { MeetingBoard } from "./meetings/MeetingBoard";
import { CapIcon, Copy, FRAME, SHADOW, useShow, useCome, type SceneProps } from "./ActionStage";

const ASPECT = 1.6;
/** Height of one line of the agenda. A long agenda gets lower lines, so its text still fits below it. */
const rowFor = (count: number) => (count > 7 ? "[--row:2rem] [@media(max-height:740px)]:[--row:1.5rem]" : "[--row:2.75rem]");

/** Meetings: a wall calendar whose pages turn over the top, with the agenda and its "now" line beside it. */
export function CalendarScene(props: SceneProps) {
  const { caps, front, accent, pos, goTo } = props;
  const now = useTransform(pos, (v) => `translateY(calc(var(--row) * ${(v + 0.5).toFixed(3)}))`);
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-10 px-8 pt-[5.5rem] pb-6 [--w:min(calc(100vw-28rem),calc((100svh-12rem)*1.6),76rem)]">
      <div className={cn("relative w-(--w) shrink-0 rounded-3xl", SHADOW)}>
        <div className="relative z-20 flex h-10 items-center justify-end rounded-t-3xl px-6 text-sm font-bold text-[#fff] tabular-nums" style={{ background: accent }}>
          {front + 1} / {caps.length}
        </div>
        <div aria-hidden className="absolute inset-x-[12%] top-6 z-30 flex justify-between">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="h-7 w-2 rounded-full bg-gradient-to-r from-[#8d8a84] via-[#f4f3f0] to-[#8d8a84] shadow-[0_2px_3px_rgba(31,29,26,0.35)]" />
          ))}
        </div>
        <div className="relative" style={{ aspectRatio: ASPECT, perspective: 2400, perspectiveOrigin: "50% 40%" }}>
          {caps.map((cap, i) => (
            <Page key={cap.title} {...props} index={i} />
          ))}
        </div>
      </div>

      <div className={cn("w-80 shrink-0", rowFor(caps.length))}>
        <div className="relative">
          <ol className="border-l-2" style={{ borderColor: `${accent}40` }}>
            {caps.map((cap, i) => (
              <li key={cap.title} className="h-(--row) border-b border-line">
                <button type="button" onClick={() => goTo(i)} aria-current={i === front ? "step" : undefined} className={cn("focus-ring flex h-full w-full cursor-pointer items-center gap-2.5 pl-5 text-left text-sm font-semibold transition-colors duration-500", i === front ? "text-navy" : "text-muted hover:text-navy")}>
                  <CapIcon cap={cap} className="h-4 w-4 shrink-0" />
                  {cap.title}
                </button>
              </li>
            ))}
          </ol>
          <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-0" style={{ transform: now }}>
            <span className="absolute right-0 left-0 h-(--row) -translate-y-1/2 rounded-r-xl" style={{ background: `${accent}1c` }} />
            <span className="absolute -top-[6px] -left-[5px] h-3 w-3 rounded-full" style={{ background: accent, boxShadow: `0 0 0 5px ${accent}33` }} />
          </motion.div>
        </div>
        <Copy caps={caps} accent={accent} front={front} className={caps.length > 7 ? "mt-5" : "mt-7"} />
      </div>
    </div>
  );
}

function Page({ caps, index, pos, front, playing }: SceneProps & { index: number }) {
  const come = useCome(pos, index);
  const show = useShow(pos, index);
  // Hinged at the rings: the lower edge comes towards you and over the top.
  const transform = useTransform(come, (v) => (v <= 1 ? "none" : `rotateX(${((v - 1) * 92).toFixed(2)}deg)`));
  // The page below lies in the shadow of the one that is turning.
  const shade = useTransform(come, (v) => (v < 1 ? (1 - v) * 0.35 : (v - 1) * 0.25));
  return (
    <motion.div inert={index !== front} className={cn(FRAME, "origin-top rounded-b-3xl [backface-visibility:hidden]")} style={{ transform, ...show, zIndex: caps.length - index }}>
      <MeetingBoard id={caps[index].demo} playing={playing === index} />
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-[#1f1d1a]" style={{ opacity: shade }} />
    </motion.div>
  );
}
