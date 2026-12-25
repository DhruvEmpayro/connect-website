"use client";

import { motion, useTransform } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Copy, FRAME, SHADOW, useCome, useShow, type SceneProps } from "./ActionStage";
import { Buddy, type Look } from "./Buddy";
import { MeetingBoard } from "./meetings/MeetingBoard";

const ASPECT = 1.6;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** The team of the meeting. They look over the card with the text, and take turns to say something about the open screen. */
const TEAM: Look[] = [
  { skin: "#f0c09a", hair: "#5a2f1d", top: "#ef7d57", style: "long" },
  { skin: "#d99a6c", hair: "#2b211c", top: "#f3b63f", style: "short" },
  { skin: "#e7ae86", hair: "#33241c", top: "#2fa37a", style: "long" },
];
const SAYS = ["All set in a minute!", "I'm coming!", "Found it!", "10 minutes to go!", "Joining now!", "The code worked!", "Look at this!", "15 more minutes!", "4:00 works for me", "It's all in the chat"];

/** Meetings: a calendar on the wall. Its pages turn over the top, one for each capability, and a date is picked above them. */
export function CalendarScene(props: SceneProps) {
  const { caps, front, accent } = props;
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-12 pt-[5.5rem] pb-3 [--strip:4.5rem] [--w:min(calc(100vw-29rem),calc((100svh-13rem)*1.6),66rem)]">
      <div className="relative z-30 w-[21rem] shrink-0">
        <Team front={front} />
        <Copy caps={caps} accent={accent} front={front} className={cn("relative z-10 rounded-[1.75rem] bg-[#fff] p-6 [&_h3]:text-[1.7rem] [@media(max-height:700px)]:p-5 [@media(max-height:700px)]:[&_h3]:text-2xl", SHADOW)} />
      </div>
      <div className="relative w-(--w) shrink-0">
        <Dates {...props} />
        <div className="relative" style={{ aspectRatio: ASPECT, perspective: 4200 }}>
          {/* The pages that are still to come. */}
          {[2, 1].map((n) => (
            <span key={n} aria-hidden className="absolute inset-0 rounded-b-[1.75rem] border border-[#b9d0da] bg-[#fff]" style={{ transform: `translateY(${n * 7}px) scaleX(${1 - n * 0.018})` }} />
          ))}
          {caps.map((cap, i) => (
            <Page key={cap.title} {...props} index={i} />
          ))}
        </div>
        <Rings />
      </div>
    </div>
  );
}

/** The top of the calendar: a date for each capability. The light glides to the one that is open. */
function Dates({ caps, front, accent, pos, goTo }: SceneProps) {
  const light = useTransform(pos, (v) => `translateX(${(v * 100).toFixed(3)}%)`);
  const arrow = "focus-ring grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[#fff]/20 transition-[background-color,opacity] hover:bg-[#fff]/35 disabled:cursor-default disabled:opacity-35";
  return (
    <div className="relative z-20 flex h-(--strip) items-center gap-3 rounded-t-[1.75rem] px-4 pb-3 text-[#fff]" style={{ background: accent }}>
      <button type="button" aria-label="Previous" disabled={front === 0} onClick={() => goTo(front - 1)} className={arrow}>
        <ChevronLeft aria-hidden className="h-5 w-5" />
      </button>
      <div className="relative flex-1">
        <motion.span aria-hidden className="absolute inset-y-0 left-0 px-0.5" style={{ width: `${100 / caps.length}%`, transform: light }}>
          <span className="block h-full rounded-xl bg-[#fff] shadow-[0_8px_18px_-8px_rgba(5,35,48,0.7)]" />
        </motion.span>
        <ul aria-label="Capabilities" className="relative flex">
          {caps.map((cap, i) => (
            <li key={cap.title} className="group relative flex-1">
              <button type="button" onClick={() => goTo(i)} aria-label={`Show ${cap.title}`} aria-current={i === front ? "step" : undefined} className="focus-ring flex h-11 w-full cursor-pointer flex-col items-center justify-center rounded-xl leading-none transition-colors duration-300" style={{ color: i === front ? accent : "#fff" }}>
                <span className="text-[11px] font-semibold">{DAYS[i % DAYS.length]}</span>
                <span className="mt-1 grid h-[18px] place-items-center text-lg leading-none font-bold tabular-nums">{i < front ? <Check aria-hidden className="h-[18px] w-[18px]" strokeWidth={3} /> : i + 1}</span>
              </button>
              <span aria-hidden className="pointer-events-none absolute top-[calc(100%+0.75rem)] left-1/2 -translate-x-1/2 rounded-lg bg-[#0c3344] px-3 py-1.5 text-sm font-semibold whitespace-nowrap opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100">{cap.title}</span>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" aria-label="Next" disabled={front === caps.length - 1} onClick={() => goTo(front + 1)} className={arrow}>
        <ChevronRight aria-hidden className="h-5 w-5" />
      </button>
    </div>
  );
}

/** The wire that holds the pages. */
const Rings = () => (
  <span aria-hidden className="pointer-events-none absolute inset-x-10 top-[calc(var(--strip)-0.6rem)] z-20 flex justify-between">
    {Array.from({ length: 14 }, (_, i) => (
      <span key={i} className="h-5 w-2 rounded-full shadow-[0_2px_4px_rgba(5,35,48,0.45)] [background:linear-gradient(90deg,#b2b9bd,#fff_45%,#879197)]" />
    ))}
  </span>
);

/** A page lies under the open one, and turns over the top when it is done. */
function Page({ caps, index, pos, front, accent, playing }: SceneProps & { index: number }) {
  const come = useCome(pos, index);
  const show = useShow(pos, index);
  const transform = useTransform(come, (v) => (v <= 1 ? "none" : `rotateX(${((v - 1) * 96).toFixed(3)}deg)`));
  // Shadow of the page above on the one below, and on a page that turns away from the light.
  const shade = useTransform(come, (v) => (v < 1 ? (1 - v) * 0.3 : (v - 1) * 0.45));
  return (
    <motion.div inert={index !== front} className={cn(FRAME, "origin-top rounded-b-[1.75rem] p-2 pt-3.5 [backface-visibility:hidden]", SHADOW)} style={{ background: `color-mix(in srgb, ${accent} 16%, #fff)`, transform, ...show, zIndex: caps.length - index }}>
      <div className="relative h-full overflow-hidden rounded-t-lg rounded-b-[1.35rem]">
        <MeetingBoard id={caps[index].demo} playing={playing === index} />
      </div>
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-[#06222e]" style={{ opacity: shade }} />
    </motion.div>
  );
}

function Team({ front }: { front: number }) {
  const speaker = front % TEAM.length;
  return (
    <div aria-hidden className="relative mx-auto flex h-32 w-72 items-end justify-between px-1 [@media(max-height:700px)]:h-24">
      {TEAM.map((look, i) => {
        const on = i === speaker;
        return (
          <motion.div key={look.top} initial={false} animate={{ y: on ? "6%" : "26%" }} transition={{ type: "spring", stiffness: 190, damping: 15 }} className="relative h-24 w-24 [@media(max-height:700px)]:h-20 [@media(max-height:700px)]:w-20">
            <Buddy look={look} talking={on} className="block h-full w-full" />
            {on ? (
              <motion.span key={front} initial={{ opacity: 0, scale: 0.4, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.25, type: "spring", stiffness: 300, damping: 16 }} className={cn("absolute bottom-full rounded-2xl bg-[#fff] px-3.5 py-1.5 text-[15px] font-bold whitespace-nowrap text-navy shadow-[0_14px_28px_-12px_rgba(5,35,48,0.5)]", ["left-0 origin-bottom-left", "left-1/2 -ml-20 origin-bottom", "right-0 origin-bottom-right"][i])}>
                {SAYS[front % SAYS.length]}
              </motion.span>
            ) : null}
          </motion.div>
        );
      })}
    </div>
  );
}
