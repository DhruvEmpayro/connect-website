"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { CheckCheck, CheckCircle2, XCircle } from "lucide-react";
import type { ProblemScene, SceneRow } from "@/config/problemScenes";
import { avatarInitial } from "@/lib/avatar";
import { cn } from "@/lib/utils";

const FACE: Record<string, string> = { Riya: "#be185d", Aman: "#1d4ed8", Neha: "#15803d", Kabir: "#7c3aed", Client: "#7c2d12", Admin: "#0f445a" };
const TONE = {
  good: { icon: "bg-emerald-100 text-emerald-700", tag: "bg-emerald-100 text-emerald-800" },
  bad: { icon: "bg-rose-100 text-rose-700", tag: "bg-rose-100 text-rose-800" },
  plain: { icon: "bg-zinc-100 text-zinc-600", tag: "bg-zinc-100 text-zinc-700" },
};
/** The problem's rows lie a little crooked; Connect's are straight. */
const CROOKED = [-1.4, 1.1, -0.8, 1.5];
/** Its messages are thrown all over the screen. */
const SCATTERED = ["", "ml-[12%] sm:ml-[44%]", "ml-[5%] sm:ml-[16%]", "ml-[14%] sm:ml-[52%]"];

/**
 * One small screen in two states. Connect's mark travels over it from left to right (`wipe` 0 → 1),
 * and everything behind the mark is the solved version.
 */
export function ProblemScreen({ scene, wipe, solved, className }: { scene: ProblemScene; wipe: MotionValue<number>; solved: boolean; className?: string }) {
  const clipPath = useTransform(wipe, (v) => `inset(0 ${((1 - v) * 100).toFixed(2)}% 0 0)`);
  const left = useTransform(wipe, (v) => `${(v * 100).toFixed(2)}%`);
  const opacity = useTransform(wipe, [0, 0.04, 0.96, 1], [0, 1, 1, 0]);

  return (
    <div className={cn("relative", className)}>
      <div className="grid h-full overflow-hidden rounded-3xl border border-line-2 bg-[#fff] shadow-[0_40px_80px_-40px_rgba(31,29,26,0.45)]">
        <ScreenSide side="before" scene={scene} className="[grid-area:1/1]" />
        <motion.div className="grid [grid-area:1/1]" style={{ clipPath }}>
          <ScreenSide side="after" scene={scene} solved={solved} />
        </motion.div>
      </div>
      <motion.div className="pointer-events-none absolute -inset-y-3 w-0" style={{ left, opacity }}>
        <span className="absolute inset-y-0 -left-0.5 w-1 rounded-full bg-orange-500 shadow-[0_0_28px_6px_rgba(23,96,127,0.35)]" />
        <span className="absolute top-1/2 -left-8 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border-4 border-orange-500 bg-[#fff] shadow-xl">
          <Image src="/images/connect-mark.webp" alt="" width={44} height={44} className="h-auto w-10" />
        </span>
      </motion.div>
    </div>
  );
}

/** Either state on its own. */
export function ScreenSide({ side, scene, solved = false, className }: { side: "before" | "after"; scene: ProblemScene; solved?: boolean; className?: string }) {
  const after = side === "after";
  const { title, rows } = scene[side];
  const Status = after ? CheckCircle2 : XCircle;
  return (
    <div className={cn("flex min-w-0 flex-col", after ? "bg-[#f1faf5]" : "bg-[#fdf3f1]", className)}>
      <div className={cn("flex h-12 shrink-0 items-center justify-between gap-3 border-b bg-[#fff] px-4 text-sm sm:px-6", after ? "flex-row-reverse border-emerald-200" : "border-rose-200")}>
        <span className="truncate font-bold text-navy">{title}</span>
        <span className={cn("flex shrink-0 items-center gap-1.5 text-xs font-bold", after ? "text-emerald-700" : "text-rose-700")}>
          <Status className="h-4 w-4" /> {after ? "With Connect" : "Without Connect"}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2.5 px-4 py-5 sm:px-10 lg:[@media(max-height:760px)]:gap-1.5 lg:[@media(max-height:760px)]:py-2 lg:[@media(min-height:850px)]:gap-3.5">
        {rows.map((row, i) => (
          <motion.div
            key={i}
            className={cn("rounded-2xl", !after && row.kind === "message" && row.from && SCATTERED[i % SCATTERED.length], row.key && "transition-shadow duration-500", row.key && solved && "shadow-[0_0_0_3px_rgba(16,185,129,0.55),0_18px_36px_-18px_rgba(16,120,80,0.6)]")}
            style={after ? undefined : { rotate: CROOKED[i % CROOKED.length] * (row.kind === "item" ? 0.55 : 1) }}
            animate={row.key ? { scale: solved ? [1, 1.05, 1] : 1 } : undefined}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Row row={row} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Row({ row }: { row: SceneRow }) {
  if (row.kind === "note") return <p className="py-1 text-center text-[13px] font-semibold text-zinc-600 lg:[@media(min-height:850px)]:text-base">{row.text}</p>;

  if (row.kind === "item") {
    const { icon: Icon, tone } = row;
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-[#fff] px-3 py-2 sm:px-4 lg:[@media(max-height:760px)]:py-1.5 lg:[@media(min-height:850px)]:gap-4 lg:[@media(min-height:850px)]:py-3">
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl lg:[@media(min-height:850px)]:h-11 lg:[@media(min-height:850px)]:w-11", TONE[tone].icon)}>
          <Icon className="h-1/2 w-1/2" />
        </span>
        <span className="min-w-0 flex-1 leading-snug">
          <span className="block text-sm font-bold text-navy sm:text-[15px] lg:[@media(min-height:850px)]:text-lg">{row.title}</span>
          <span className="block text-[13px] text-zinc-600 lg:[@media(min-height:850px)]:text-[15px]">{row.text}</span>
        </span>
        <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-bold lg:[@media(min-height:850px)]:px-3.5 lg:[@media(min-height:850px)]:text-sm", TONE[tone].tag)}>{row.tag}</span>
      </div>
    );
  }

  const mine = !row.from;
  return (
    <div className={cn("flex items-end gap-2", mine && "justify-end")}>
      {row.from ? (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-[#fff]" style={{ background: FACE[row.from] ?? "#475569" }}>
          {avatarInitial(row.from)}
        </span>
      ) : null}
      <div className={cn("max-w-[min(85%,30rem)] rounded-2xl px-4 py-2 text-sm leading-snug sm:text-[15px] lg:[@media(min-height:850px)]:text-lg", mine ? "rounded-br-md bg-orange-500 text-[#fff]" : "rounded-bl-md border border-line bg-[#fff] text-ink")}>
        {row.from ? <span className="block text-xs font-bold text-zinc-600 lg:[@media(max-height:760px)]:hidden">{row.from}</span> : null}
        {row.text}
        {row.meta ? (
          <span className={cn("mt-0.5 flex items-center gap-1 text-xs", mine ? "justify-end text-[#fff]/80" : "text-zinc-600")}>
            {row.meta} {row.seen ? <CheckCheck className="h-4 w-4 text-[#8fcbe8]" /> : null}
          </span>
        ) : null}
      </div>
    </div>
  );
}
