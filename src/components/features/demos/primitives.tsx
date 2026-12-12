"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Inside a <DemoStill> provider demos render frozen on their final step with no
 * timers — used for invisible "sizer" copies that reserve a stable height.
 */
export const DemoStill = createContext(false);

/**
 * Steps 0 → count-1 on a timer while the demo is on screen, then loops.
 * Reduced motion: jumps straight to the final (complete) step.
 */
export function useLoop(count: number, interval = 1400, hold = 2200) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const still = useContext(DemoStill);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || still || !inView) return;
    const t = setTimeout(
      () => setStep((s) => (s + 1) % count),
      step === count - 1 ? hold : interval,
    );
    return () => clearTimeout(t);
  }, [step, inView, reduce, still, count, interval, hold]);

  return { ref, step: reduce || still ? count - 1 : step };
}

/** Ticking seconds counter (for call timers) while visible. */
export function useTicker(start = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const still = useContext(DemoStill);
  const [n, setN] = useState(start);
  useEffect(() => {
    if (!inView || still) return;
    const t = setInterval(() => setN((v) => v + 1), 1000);
    return () => clearInterval(t);
  }, [inView, still]);
  return { ref, n };
}

export const mmss = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

/** Dark app-window frame every demo sits in. */
export function DemoFrame({
  title,
  right,
  children,
  className,
  bodyClassName,
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-zinc-950 text-white shadow-[0_40px_80px_-30px_rgba(9,9,11,0.55)]",
        className,
      )}
    >
      <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-orange-500/25 blur-3xl" />
      <div className="relative flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-xs font-semibold text-zinc-300">{title}</span>
        </div>
        {right}
      </div>
      <div className={cn("relative flex-1 p-4 sm:p-5", bodyClassName)}>{children}</div>
    </div>
  );
}

const AVATAR_COLORS = [
  "from-orange-500 to-amber-400",
  "from-sky-500 to-cyan-400",
  "from-violet-500 to-fuchsia-400",
  "from-emerald-500 to-teal-400",
  "from-rose-500 to-pink-400",
  "from-amber-500 to-yellow-300",
];

export function Avatar({
  name,
  i = 0,
  size = "md",
  status,
}: {
  name: string;
  i?: number;
  size?: "sm" | "md" | "lg";
  status?: "online" | "away" | "busy" | "offline";
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  return (
    <span className="relative inline-flex shrink-0">
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-gradient-to-br font-bold text-white",
          AVATAR_COLORS[i % AVATAR_COLORS.length],
          size === "sm" && "h-6 w-6 text-[9px]",
          size === "md" && "h-8 w-8 text-[11px]",
          size === "lg" && "h-14 w-14 text-base",
        )}
      >
        {initials}
      </span>
      {status ? (
        <span
          className={cn(
            "absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-zinc-950 transition-colors duration-500",
            status === "online" && "bg-emerald-400",
            status === "away" && "bg-amber-400",
            status === "busy" && "bg-red-500",
            status === "offline" && "bg-zinc-500",
          )}
        />
      ) : null}
    </span>
  );
}

export function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 rounded-2xl rounded-bl-md bg-white/10 px-3 py-2.5">
      {[0, 1, 2].map((d) => (
        <span
          key={d}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-300"
          style={{ animationDelay: `${d * 0.15}s` }}
        />
      ))}
    </span>
  );
}

export function Waveform({ bars = 28, active = true, className }: { bars?: number; active?: boolean; className?: string }) {
  return (
    <span className={cn("flex h-6 items-center gap-[2px]", className)}>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className={cn("w-[3px] rounded-full bg-orange-400", active && "animate-pulse")}
          style={{
            height: `${30 + ((i * 37) % 70)}%`,
            animationDelay: `${(i % 7) * 0.12}s`,
            opacity: active ? 1 : 0.4,
          }}
        />
      ))}
    </span>
  );
}
