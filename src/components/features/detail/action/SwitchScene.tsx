"use client";

import type { CSSProperties } from "react";
import { motion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { Backdrop, CapIcon, Copy, FRAME, SHADOW, useCome, useShow, type SceneProps } from "./ActionStage";

const ASPECT = 1.6;
/** Height of one switch. With many of them on a low window each is a little lower, so the panel always fits. */
const rowHeight = (count: number) => `min(3.75rem, calc((100svh - 9.5rem) / ${count}))`;
/** The brand teal: every setting uses the same colour. */
const COLOUR = "#17607f";

/** Settings: a control panel of big switches. One turns on, and a bar of light sweeps the new screen in. */
export function SwitchScene(props: SceneProps) {
  const { caps, front, pos, goTo } = props;
  const lit = useTransform(pos, (v) => `translateY(${(v * 100).toFixed(3)}%)`);
  const sweep = useTransform(pos, (v) => `translateY(${((v % 1) * 100).toFixed(3)}%)`);
  const sweeping = useTransform(pos, (v) => (v % 1 > 0.004 && v % 1 < 0.996 ? "visible" : "hidden"));
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-14 px-8 pt-[5.5rem] pb-6 [--w:min(calc(100vw-30rem),calc((100svh-19rem)*1.6),70rem)]">
      <div className={cn("w-[21.5rem] shrink-0 rounded-[2rem] border border-line bg-[#fff] p-3", SHADOW)} style={{ "--row": rowHeight(caps.length) } as CSSProperties}>
        <div className="relative">
          <motion.span aria-hidden className="absolute inset-x-0 top-0 rounded-[1.35rem]" style={{ transform: lit, height: "var(--row)", backgroundColor: COLOUR, boxShadow: `0 16px 30px -14px ${COLOUR}` }} />
          <ul aria-label="Capabilities" className="relative">
            {caps.map((cap, i) => (
              <Switch key={cap.title} cap={cap} index={i} on={i === front} pos={pos} go={() => goTo(i)} />
            ))}
          </ul>
        </div>
      </div>

      {/* The text may be wider than the screen, so it stays on one or two lines in low windows. */}
      <div className="w-[max(var(--w),min(calc(100vw-30rem),46rem))] shrink-0">
        <Copy caps={caps} accent={COLOUR} front={front} row />
        <div className="relative mx-auto mt-7 w-(--w)" style={{ aspectRatio: ASPECT }}>
          <Backdrop pos={pos} colour={`color-mix(in srgb, ${COLOUR} 50%, #fff)`} />
          <div className={cn("absolute inset-0 overflow-hidden rounded-3xl bg-[#fff]", SHADOW)}>
            {caps.map((cap, i) => (
              <Screen key={cap.title} {...props} index={i} />
            ))}
          </div>
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20" style={{ transform: sweep, visibility: sweeping }}>
            <span className="absolute -inset-x-3 top-0 h-1.5 -translate-y-1/2 rounded-full" style={{ background: COLOUR, boxShadow: `0 0 26px 7px ${COLOUR}88` }} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Switch({ cap, index, on, pos, go }: { cap: SceneProps["caps"][number]; index: number; on: boolean; pos: SceneProps["pos"]; go: () => void }) {
  // The knob follows the scroll: over to the right while its screen comes, back when the next one does.
  const knob = useTransform(pos, (v) => `translateX(${(Math.max(0, 1 - Math.abs(v - index)) * 1.375).toFixed(3)}rem)`);
  return (
    <li className="h-(--row)">
      <button type="button" onClick={go} aria-current={on ? "step" : undefined} className={cn("focus-ring group flex h-full w-full cursor-pointer items-center gap-3 rounded-[1.35rem] px-3 text-left text-[15px] font-semibold transition-colors duration-300", on ? "text-[#fff]" : "text-navy")}>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-300" style={{ background: on ? "#fff" : `${COLOUR}1f`, color: COLOUR }}>
          <CapIcon cap={cap} className="h-5 w-5" />
        </span>
        <span className="flex-1 leading-tight">{cap.title}</span>
        <span aria-hidden className={cn("h-7 w-[3.125rem] shrink-0 rounded-full p-1 transition-colors duration-300", on ? "bg-[#fff]/35" : "bg-line group-hover:bg-line-2")}>
          <motion.span className="block h-5 w-5 rounded-full bg-[#fff] shadow-[0_2px_5px_rgba(31,29,26,0.35)]" style={{ transform: knob }} />
        </span>
      </button>
    </li>
  );
}

function Screen({ index, pos, front, screen }: SceneProps & { index: number }) {
  const come = useCome(pos, index);
  const show = useShow(pos, index);
  const clipPath = useTransform(come, (v) => (v >= 1 || v === 0 ? "none" : `inset(0 0 ${((1 - v) * 100).toFixed(3)}% 0)`));
  return (
    <motion.div inert={index !== front} className={FRAME} style={{ clipPath, ...show, zIndex: index }}>
      {screen(index, ASPECT)}
    </motion.div>
  );
}
