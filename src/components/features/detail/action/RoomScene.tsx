"use client";

import { motion, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { CapIcon, Copy, FRAME, SHADOW, type SceneProps } from "./ActionStage";
import { GROUP_TONE, GroupBoard } from "./group/GroupBoard";

const ASPECT = 1.6;

/** Group calls: the screens stand in a half circle around you. The next one swings to the middle, picked from a call bar below. */
export function RoomScene(props: SceneProps) {
  const { caps, front } = props;
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 pt-[5.5rem] pb-4 [--rest:20.5rem] [--w:min(calc(100vw-20rem),calc((100svh-var(--rest))*1.6),70rem)] [@media(max-height:760px)]:gap-3 [@media(max-height:760px)]:[--rest:15.25rem]">
      <Copy
        caps={caps}
        accent={GROUP_TONE}
        front={front}
        row
        className="w-[min(60rem,calc(100vw-4rem))] shrink-0 [&_h3]:text-[1.75rem] [&_p]:mt-1 [@media(max-height:760px)]:[&_div:has(>ul)]:hidden [@media(max-height:760px)]:[&_h3]:text-2xl [@media(max-height:760px)]:[&_p]:mt-0 [@media(max-height:760px)]:[&_p]:text-sm"
      />
      <div className="relative w-(--w) shrink-0" style={{ aspectRatio: ASPECT, perspective: 1800 }}>
        {caps.map((cap, i) => (
          <Screen key={cap.title} {...props} index={i} />
        ))}
      </div>
      <Bar {...props} />
    </div>
  );
}

function Screen({ caps, index, pos, front, playing, goTo }: SceneProps & { index: number }) {
  // -1 waiting on the right, 0 in the middle, 1 gone to the left.
  const at = useTransform(pos, (v) => clamp((v - index + 2) / 4) * 4 - 2);
  const transform = useTransform(at, (v) => {
    if (v === 0) return "none";
    const far = Math.abs(v);
    return `translateX(${(-v * 60).toFixed(3)}%) translateZ(${(-far * 420).toFixed(1)}px) rotateY(${(Math.max(-1, Math.min(1, v)) * 42).toFixed(3)}deg)`;
  });
  const opacity = useTransform(at, (v) => 1 - between(Math.abs(v), 1, 1.6));
  const visibility = useTransform(at, (v) => (Math.abs(v) < 1.6 ? "visible" : "hidden"));
  const zIndex = useTransform(at, (v) => 20 - Math.round(Math.abs(v) * 8));
  // At the side a screen is a plain card with its name; it lights up on the way to the middle.
  const cover = useTransform(at, (v) => between(Math.abs(v), 0.2, 0.8));
  // The name only shows on a card that stands still at the side, never over a call.
  const name = useTransform(at, (v) => between(Math.abs(v), 0.8, 1));
  const inside = useTransform(at, (v) => (Math.abs(v) < 1.01 ? "visible" : "hidden"));
  const live = index === front;
  // The part of a side card that is not behind the middle one.
  const side = index > front ? "right-0" : "left-0";
  return (
    <motion.div className={cn(FRAME, SHADOW, "rounded-[2rem]")} style={{ transform, opacity, visibility, zIndex }}>
      <motion.div inert={!live} className="absolute inset-0 p-2.5" style={{ visibility: inside, background: GROUP_TONE }}>
        <div className="relative h-full overflow-hidden rounded-3xl">
          <GroupBoard id={caps[index].demo} playing={playing === index} />
        </div>
      </motion.div>
      <motion.div className={cn("absolute inset-0", live && "pointer-events-none")} style={{ opacity: cover, background: `color-mix(in srgb, ${GROUP_TONE} 20%, #fff)` }}>
        <motion.button type="button" tabIndex={-1} aria-hidden onClick={() => goTo(index)} className={cn("absolute inset-y-0 flex w-[34%] cursor-pointer flex-col items-center justify-center gap-4 px-8 text-center", side)} style={{ color: GROUP_TONE, opacity: name }}>
          <span className="grid h-20 w-20 place-items-center rounded-full text-[#fff]" style={{ background: GROUP_TONE }}>
            <CapIcon cap={caps[index]} className="h-9 w-9" />
          </span>
          <span className="text-2xl leading-tight font-bold text-balance">{caps[index].title}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

/** The bar of a call, with one round button for each capability. The light glides to the one that is open. */
function Bar({ caps, front, pos, goTo }: SceneProps) {
  const light = useTransform(pos, (v) => `translateX(${(v * 100).toFixed(3)}%)`);
  return (
    <div className="relative z-30 flex h-14 shrink-0 items-center gap-1 rounded-full bg-[#202124] px-2 text-[#fff] shadow-[0_18px_36px_-16px_rgba(15,23,42,0.7)]">
      <Arrow label="Previous" off={front === 0} go={() => goTo(front - 1)} />
      <div className="relative">
        <motion.span aria-hidden className="absolute inset-y-0 left-0 grid w-12 place-items-center" style={{ transform: light }}>
          <span className="h-11 w-11 rounded-full" style={{ background: GROUP_TONE, boxShadow: `0 0 0 3px color-mix(in srgb, ${GROUP_TONE} 45%, transparent)` }} />
        </motion.span>
        <ul aria-label="Capabilities" className="relative flex">
          {caps.map((cap, i) => (
            <li key={cap.title} className="group relative w-12">
              <button type="button" onClick={() => goTo(i)} aria-label={`Show ${cap.title}`} aria-current={i === front ? "step" : undefined} className={cn("focus-ring grid h-12 w-12 cursor-pointer place-items-center rounded-full transition-opacity duration-300", i === front ? "" : "opacity-65 hover:opacity-100")}>
                <CapIcon cap={cap} className="h-5 w-5" />
              </button>
              <span aria-hidden className="pointer-events-none absolute bottom-[calc(100%+0.6rem)] left-1/2 -translate-x-1/2 rounded-lg bg-[#202124] px-3 py-1.5 text-sm font-semibold whitespace-nowrap opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100">{cap.title}</span>
            </li>
          ))}
        </ul>
      </div>
      <Arrow label="Next" next off={front === caps.length - 1} go={() => goTo(front + 1)} />
    </div>
  );
}

function Arrow({ label, next = false, off, go }: { label: string; next?: boolean; off: boolean; go: () => void }) {
  const Icon = next ? ChevronRight : ChevronLeft;
  return (
    <button type="button" aria-label={label} disabled={off} onClick={go} className="focus-ring grid h-10 w-10 cursor-pointer place-items-center rounded-full transition-opacity hover:bg-[#fff]/15 disabled:cursor-default disabled:opacity-25">
      <Icon aria-hidden className="h-6 w-6" />
    </button>
  );
}
