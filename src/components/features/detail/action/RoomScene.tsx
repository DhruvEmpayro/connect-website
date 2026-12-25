"use client";

import type { CSSProperties } from "react";
import { motion, useTransform } from "framer-motion";
import { between } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { Backdrop, CapIcon, Copy, FRAME, SHADOW, type SceneProps } from "./ActionStage";
import { GroupBoard } from "./group/GroupBoard";

const ASPECT = 1.6;
/** Space between two tiles, as a part of the big screen. */
const GAP = 0.02;

/** The colour of each capability: its round picture in the call, and the frame of the big screen. */
const COLOURS = ["#4a3fb8", "#8a3f9e", "#17607f", "#c2416b", "#66701a", "#0f7f86", "#b4560b", "#12704a", "#a03a3a", "#2f6fd0"];
const tint = (i: number) => COLOURS[i % COLOURS.length];

/** The small tiles stand beside the big screen in columns of this many. */
const ROWS = 5;
/** How large a small tile is, as a part of the big screen. */
const SMALL = (1 - (ROWS - 1) * GAP) / ROWS;
const seat = (i: number) => ({ left: 1 + GAP + Math.floor(i / ROWS) * (SMALL + GAP), top: (i % ROWS) * (SMALL + GAP) });

/** Group calls: the capabilities are the tiles of a Connect call. The one that has the word grows into the big screen, and is explained beside it. */
export function RoomScene(props: SceneProps) {
  const { caps, front, pos, goTo } = props;
  const colour = tint(front);
  const wide = 1 + Math.ceil(caps.length / ROWS) * (SMALL + GAP);
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-10 px-8 pt-[5.5rem] pb-6 [--w:min(calc((100vw-25.5rem)/var(--wide)),calc((100svh-11rem)*1.6),72rem)]" style={{ "--wide": wide } as CSSProperties}>
      <div className="w-[19rem] shrink-0">
        <div className={cn("rounded-[2rem] bg-[#fff] px-6 py-6", SHADOW)}>
          <Copy caps={caps} accent={colour} front={front} className="[&_h3]:text-2xl" />
        </div>
      </div>
      <div className="relative" style={{ width: "calc(var(--w) * var(--wide))" }}>
        <div className="relative w-(--w)" style={{ aspectRatio: ASPECT }}>
          <Backdrop pos={pos} colour={`color-mix(in srgb, ${colour} 45%, #fff)`} />
          {caps.map((cap, i) => (
            <Tile key={cap.title} {...props} index={i} />
          ))}
          {/* The seats: pressed to bring someone to the big screen. An empty one shows its owner is speaking. */}
          {caps.map((cap, i) => (
            <button
              key={cap.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${cap.title}`}
              aria-current={i === front ? "step" : undefined}
              className={cn("focus-ring absolute flex cursor-pointer items-center justify-center gap-1 rounded-2xl border-2 border-dashed transition-opacity duration-500", i === front ? "opacity-100" : "z-30 opacity-0 focus-visible:opacity-100")}
              style={{ left: `${seat(i).left * 100}%`, top: `${seat(i).top * 100}%`, width: `${SMALL * 100}%`, height: `${SMALL * 100}%`, borderColor: colour }}
            >
              {[0.5, 0.9, 0.65, 1, 0.55].map((size, bar) => (
                <span key={bar} aria-hidden className="w-1.5 animate-pulse rounded-full" style={{ height: `${size * 42}%`, background: colour, animationDuration: "0.9s", animationDelay: `${bar * 130}ms` }} />
              ))}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tile({ caps, index, pos, front, playing }: SceneProps & { index: number }) {
  // 0 in its seat, 1 on the big screen. The next one is nearly there before the last one goes back to its seat.
  const big = useTransform(pos, (v) => (v < index ? between(v - index, -1, -0.2) : 1 - between(v - index, 0.4, 1)));
  const zIndex = useTransform(pos, (v) => (v <= index && v > index - 1 ? 20 : 10));
  const transform = useTransform(big, (v) => {
    const away = 1 - v;
    return away === 0 ? "none" : `translate(${(away * seat(index).left * 100).toFixed(3)}%, ${(away * seat(index).top * 100).toFixed(3)}%) scale(${(1 - away * (1 - SMALL)).toFixed(4)})`;
  });
  const borderRadius = useTransform(big, (v) => 24 + (1 - v) * 60);
  const cover = useTransform(big, (v) => 1 - between(v, 0.15, 0.7));
  const inside = useTransform(pos, (v) => (Math.abs(v - index) < 1.01 ? "visible" : "hidden"));
  return (
    <motion.div inert={index !== front} className={cn(FRAME, SHADOW, "origin-top-left")} style={{ transform, borderRadius, zIndex }}>
      <motion.div className="absolute inset-0" style={{ visibility: inside }}>
        <div className="absolute inset-0 p-2.5" style={{ background: tint(index) }}>
          <div className="relative h-full overflow-hidden rounded-2xl">
            <GroupBoard id={caps[index].demo} playing={playing === index} />
          </div>
        </div>
      </motion.div>
      {/* As a small tile it looks like anyone else in the call: a round picture, and the name below. */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[calc(var(--w)*0.045)] bg-[#2f3338] px-[5%] text-center text-[#fff]" style={{ opacity: cover }}>
        <span className="grid h-[42%] place-items-center rounded-full [aspect-ratio:1]" style={{ background: tint(index) }}>
          <CapIcon cap={caps[index]} className="h-1/2 w-1/2" />
        </span>
        <span className="text-[calc(var(--w)*0.07)] leading-[1.15] font-semibold text-balance">{caps[index].title}</span>
      </motion.div>
    </motion.div>
  );
}
