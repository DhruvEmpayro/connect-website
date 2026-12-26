"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { between } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { FlowHeading, STAGE, type FlowProps, type FlowStep } from "./FlowStage";

/** All in cqh. The drawing is SPAN wide with the floors in its middle, and the cards stand at its two edges. */
const SPAN = 104;
const FLOOR_W = 78;
const FLOOR_H = 39;
const THICK = 5;
/** Top of the highest floor, and how far apart the floors lie. */
const TOP = 19;
const APART = 8.8;
/** The bottom floor is the darkest. */
const TONES = ["#0c3646", "#12506a", "#17607f", "#3d8fb0", "#a9d3e2"];
/** The middle of each card: odd ones stand on the right. */
const CARD_Y = [84, 73, 57, 43, 30];

/** Settings: a building that goes up floor by floor. The company's rules are the ground floors, and everybody's own style is on top. */
export function TowerFlow({ title, steps, u, at, goTo }: FlowProps) {
  const last = steps.length - 1;
  return (
    <div className={STAGE}>
      <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-[radial-gradient(60%_80%_at_50%_70%,#bcdce7,#e6f1f5_75%)]">
        <FlowHeading title={title} className="absolute inset-x-0 top-[3cqh] text-center" />
        {/* On narrower screens the building gets smaller, so the cards beside it keep their room. */}
        <div className="absolute inset-x-0 top-[calc((100cqh-min(100cqh,41cqw))*0.6)] h-[min(100cqh,41cqw)] [container-type:size]">
          <div aria-hidden className="absolute inset-y-0 left-1/2 -translate-x-1/2" style={{ width: `${SPAN}cqh` }}>
            <svg viewBox={`0 0 ${SPAN} 100`} className="absolute inset-0 h-full w-full" fill="none">
              {steps.map((step, i) => {
                const right = i % 2 === 1;
                const y = TOP + (last - i) * APART + FLOOR_H / 2 + THICK / 2;
                const x = (SPAN - FLOOR_W) / 2;
                return (
                  <g key={step.title} className="transition-opacity duration-500" style={{ opacity: i <= at ? 1 : 0 }}>
                    <path d={right ? `M${SPAN} ${CARD_Y[i]}H${SPAN - 5}L${SPAN - x} ${y}` : `M0 ${CARD_Y[i]}H5L${x} ${y}`} stroke="#17607f" strokeWidth={0.45} strokeDasharray="1.2 1" />
                    <circle cx={right ? SPAN - x : x} cy={y} r={1.1} fill="#17607f" />
                  </g>
                );
              })}
            </svg>
            {steps.map((step, i) => (
              <Floor key={step.title} step={step} index={i} last={last} u={u} />
            ))}
          </div>
          <ol>
            {steps.map((step, i) => {
              const right = i % 2 === 1;
              const here = i <= at;
              const live = i === at;
              const Icon = step.icon;
              return (
                <li key={step.title} className={cn("absolute w-[min(29rem,calc(50cqw-54cqh))] -translate-y-1/2", right ? "left-[calc(50%+52cqh)]" : "right-[calc(50%+52cqh)]")} style={{ top: `${CARD_Y[i]}cqh` }}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className={cn(
                      "focus-ring flex w-full cursor-pointer items-center gap-4 rounded-3xl px-5 py-4 text-left transition-[transform,opacity,background-color,color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(max-height:760px)]:gap-3 [@media(max-height:760px)]:px-4 [@media(max-height:760px)]:py-2.5",
                      live ? "bg-[#17607f] text-[#fff] shadow-[0_30px_50px_-26px_rgba(10,60,80,0.9)]" : "bg-[#fff] text-navy shadow-[0_18px_36px_-28px_rgba(10,60,80,0.7)]",
                      here ? "" : cn("opacity-45", right ? "translate-x-1.5" : "-translate-x-1.5"),
                    )}
                  >
                    <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-colors duration-700 [@media(max-height:760px)]:h-10 [@media(max-height:760px)]:w-10", live ? "bg-[#fff] text-[#17607f]" : "bg-[#17607f]/12 text-[#17607f]")}>
                      <Icon className="h-1/2 w-1/2" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="heading-display block text-[1.4rem] leading-tight font-bold [@media(max-width:1500px)]:text-lg [@media(max-height:760px)]:text-base">{step.title}</span>
                      <span className={cn("mt-1 block text-[17px] [@media(max-width:1500px)]:text-sm leading-snug text-pretty [@media(max-height:760px)]:text-[13px]", live ? "text-[#fff]/90" : "text-ink-2")}>{step.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

function Floor({ step, index, last, u }: { step: FlowStep; index: number; last: number; u: MotionValue<number> }) {
  // Comes down from above and gives a little as it lands.
  const transform = useTransform(u, (v) => {
    const k = index ? between(v - index + 1, 0.15, 0.85) : 1;
    const give = Math.sin(Math.PI * Math.min(1, Math.max(0, (v - index + 0.2) / 0.2))) * 1.6;
    return `translateY(${((k - 1) * 70 + (index ? give : 0)).toFixed(3)}cqh)`;
  });
  const opacity = useTransform(u, (v) => (index ? between(v - index + 1, 0.12, 0.35) : 1));
  const tone = TONES[index];
  const Icon = step.icon;
  const h = FLOOR_H + THICK;
  return (
    <motion.div className="absolute left-1/2 will-change-transform" style={{ transform, opacity, width: `${FLOOR_W}cqh`, height: `${h}cqh`, top: `${TOP + (last - index) * APART}cqh`, marginLeft: `${-FLOOR_W / 2}cqh` }}>
      <svg viewBox={`0 0 ${FLOOR_W} ${h}`} className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_14px_14px_rgba(5,40,55,0.28)]">
        <path d={`M0 ${FLOOR_H / 2}V${FLOOR_H / 2 + THICK}L${FLOOR_W / 2} ${h}V${FLOOR_H}Z`} fill={`color-mix(in srgb, ${tone} 82%, #021a24)`} />
        <path d={`M${FLOOR_W} ${FLOOR_H / 2}V${FLOOR_H / 2 + THICK}L${FLOOR_W / 2} ${h}V${FLOOR_H}Z`} fill={`color-mix(in srgb, ${tone} 66%, #021a24)`} />
        <path d={`M${FLOOR_W / 2} 0 ${FLOOR_W} ${FLOOR_H / 2} ${FLOOR_W / 2} ${FLOOR_H} 0 ${FLOOR_H / 2}Z`} fill={tone} />
        <path d={`M${FLOOR_W / 2} 3 ${FLOOR_W - 6} ${FLOOR_H / 2} ${FLOOR_W / 2} ${FLOOR_H - 3} 6 ${FLOOR_H / 2}Z`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={0.4} />
      </svg>
      {/* The sign lies flat on the floor. */}
      <span className={cn("absolute top-0 left-1/2 grid h-[17cqh] w-[17cqh] place-items-center", index === last ? "text-[#0f445a]" : "text-[#fff]")} style={{ marginLeft: "-8.5cqh", marginTop: `${FLOOR_H / 2 - 8.5}cqh`, transform: "scaleY(0.5) rotate(-45deg)" }}>
        <Icon className="h-full w-full" strokeWidth={1.7} />
      </span>
    </motion.div>
  );
}
