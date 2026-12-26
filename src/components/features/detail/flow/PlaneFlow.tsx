"use client";

import { motion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { FlowHeading, STAGE, type FlowProps } from "./FlowStage";

/** The sky, in the units of the drawing. */
const W = 1000;
const H = 420;
/** What each delivery looks like in the chat. */
const NOTES = ["New group: Design team", "Voice message, 0:12", "5 replies in the thread", "Pinned: we go with option B"];

/** The plane at time `t`: just above card t on whole numbers, with a full loop on the way to the next. */
const planeAt = (t: number) => ({ x: 125 + 250 * t + 68 * Math.sin(2 * Math.PI * t), y: 196 - 46 * (1 - Math.cos(2 * Math.PI * t)) });
const START = -0.5;
const SAMPLES = 40;
const points = Array.from({ length: 3.5 * SAMPLES + 1 }, (_, k) => planeAt(START + k / SAMPLES));
const trail = points.map((p, k) => `${k ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");
/** How long the trail is up to each sample. */
const lengths = points.reduce<number[]>((sum, p, k) => [...sum, k ? sum[k - 1] + Math.hypot(p.x - points[k - 1].x, p.y - points[k - 1].y) : 0], []);
const lengthAt = (t: number) => {
  const k = Math.min(points.length - 1.001, Math.max(0, (t - START) * SAMPLES));
  const i = Math.floor(k);
  return lengths[i] + (lengths[i + 1] - lengths[i]) * (k - i);
};

/** Messaging: a paper plane loops across the sky and drops off one message after another. */
export function PlaneFlow({ title, steps, u, at, goTo }: FlowProps) {
  const plane = useTransform(u, (t) => {
    const p = planeAt(t);
    const next = planeAt(t + 0.004);
    const angle = (Math.atan2(next.y - p.y, next.x - p.x) * 180) / Math.PI;
    return `translate(${((p.x / W) * 100).toFixed(3)}cqw, ${((p.y / H) * 100).toFixed(3)}cqh) translate(-50%, -50%) rotate(${angle.toFixed(2)}deg)`;
  });
  const drawn = useTransform(u, (t) => `${lengthAt(t).toFixed(1)} 9999`);
  const far = useTransform(u, (t) => `translateX(${(-t * 3).toFixed(3)}cqw)`);
  const close = useTransform(u, (t) => `translateX(${(-t * 8).toFixed(3)}cqw)`);
  return (
    <div className={STAGE}>
      <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-[linear-gradient(#b9dbe8,#dfeff5_55%,#f4fafc)]">
        <motion.div aria-hidden className="absolute inset-0 will-change-transform" style={{ transform: far }}>
          <Cloud className="top-[8%] left-[4%] w-[15cqw] opacity-60" />
          <Cloud className="top-[12%] left-[84%] w-[17cqw] opacity-60" />
          <Cloud className="top-[42%] left-[104%] w-[12cqw] opacity-60" />
        </motion.div>
        <motion.div aria-hidden className="absolute inset-0 will-change-transform" style={{ transform: close }}>
          <Cloud className="top-[80%] left-[-4%] w-[30cqw]" />
          <Cloud className="top-[84%] left-[42%] w-[34cqw]" />
          <Cloud className="top-[78%] left-[96%] w-[32cqw]" />
        </motion.div>

        <FlowHeading title={title} className="absolute inset-x-0 top-[3.5cqh] text-center" />

        <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" fill="none">
          <mask id="plane-trail" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <motion.path d={trail} stroke="#fff" strokeWidth={8} style={{ strokeDasharray: drawn }} />
          </mask>
          <path d={trail} stroke="#17607f" strokeWidth={1.8} strokeDasharray="5 6" strokeLinecap="round" mask="url(#plane-trail)" />
        </svg>

        <ol className="absolute inset-x-[1.5cqw] top-[54cqh] grid grid-cols-4 gap-[1.2cqw]">
          {steps.map((step, i) => {
            const here = i <= at;
            const live = i === at;
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <span aria-hidden className={cn("absolute inset-0 rounded-[1.75rem] border-2 border-dashed border-[#17607f]/35 transition-opacity duration-300", here && "opacity-0")} />
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  className={cn(
                    "focus-ring relative flex h-full w-full origin-top cursor-pointer flex-col rounded-[1.75rem] p-7 text-left transition-[transform,opacity,background-color,color,box-shadow] duration-700 ease-[cubic-bezier(0.34,1.4,0.5,1)] [@media(max-height:760px)]:p-4",
                    here ? "opacity-100" : "translate-y-[-3rem] scale-[0.2] opacity-0",
                    live ? "bg-[#17607f] text-[#fff] shadow-[0_30px_50px_-24px_rgba(10,60,80,0.8)]" : "bg-[#fff] text-navy shadow-[0_18px_36px_-24px_rgba(10,60,80,0.6)]",
                  )}
                >
                  <span aria-hidden className={cn("absolute -top-2.5 left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 rounded-[5px] transition-colors duration-700", live ? "bg-[#17607f]" : "bg-[#fff]")} />
                  <span className="relative flex items-center gap-3">
                    <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-700 [@media(max-height:760px)]:h-9 [@media(max-height:760px)]:w-9", live ? "bg-[#fff] text-[#17607f]" : "bg-[#17607f]/12 text-[#17607f]")}>
                      <Icon className="h-1/2 w-1/2" aria-hidden />
                    </span>
                    <span className="heading-display text-2xl leading-tight font-bold [@media(max-height:760px)]:text-lg">{step.title}</span>
                  </span>
                  <span className={cn("mt-4 block text-lg leading-snug text-pretty [@media(max-height:760px)]:mt-2 [@media(max-height:760px)]:text-sm", live ? "text-[#fff]/90" : "text-ink-2")}>{step.text}</span>
                  <span aria-hidden className={cn("mt-4 self-start rounded-2xl rounded-bl-md px-3.5 py-2 text-sm font-semibold transition-colors duration-700 [@media(max-height:760px)]:mt-2.5 [@media(max-height:760px)]:py-1.5 [@media(max-height:760px)]:text-xs", live ? "bg-[#fff]/18" : "bg-[#17607f]/10 text-[#17607f]")}>
                    {NOTES[i]}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <motion.div aria-hidden className="absolute top-0 left-0 w-[max(5cqw,4.5rem)] will-change-transform" style={{ transform: plane }}>
          <svg viewBox="0 0 100 70" className="w-full drop-shadow-[0_12px_10px_rgba(10,60,80,0.35)]">
            <path d="M98 35 4 4l18 27Z" fill="#fff" />
            <path d="M98 35 22 31l-2 22Z" fill="#8fbfd1" />
            <path d="M98 35 34 41 20 53Z" fill="#17607f" />
            <path d="M98 35 34 41l30 23Z" fill="#e9f4f8" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

const Cloud = ({ className }: { className: string }) => (
  <svg viewBox="0 0 200 90" className={cn("absolute", className)} fill="#fff">
    <path d="M40 88a30 30 0 0 1-3-60 44 44 0 0 1 82-8 34 34 0 0 1 48 22 24 24 0 0 1-3 46Z" />
  </svg>
);
