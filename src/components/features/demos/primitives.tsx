"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { avatarInitial } from "@/lib/avatar";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Inside a <DemoStill> provider demos render frozen on their final step with no
 * timers — used for invisible "sizer" copies that reserve a stable height.
 */
export const DemoStill = createContext(false);

/** True inside the Connect app shell (see shell.tsx): DemoFrame then draws as the open page. */
export const InShell = createContext(false);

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

/** The Empayro Connect desktop window every demo sits in (the real app's light theme). */
export function DemoFrame({
  title,
  right,
  children,
  className,
  bodyClassName,
  dark = false,
}: {
  dark?: boolean;
  title: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  const inShell = useContext(InShell);
  if (inShell) {
    // Inside the Connect app shell: the open page, with its own header instead of a card.
    return (
      <div role="group" aria-label={title} className="connect-ui relative flex min-h-full flex-col text-slate-900">
        <div className="flex shrink-0 items-center gap-2.5 border-b border-slate-200/80 bg-white/90 px-5 py-3 backdrop-blur-sm">
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] font-semibold tracking-tight text-slate-900">{title}</span>
          </span>
          {right ? <span className="flex shrink-0 items-center">{right}</span> : null}
          <span className="flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Synced
          </span>
        </div>
        <div className={cn("relative flex-1 p-5", bodyClassName, "min-h-0")}>{children}</div>
      </div>
    );
  }
  return (
    <div
      role="group"
      aria-label={title}
      className={cn(
        dark
          ? "connect-ui relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-zinc-950 text-white shadow-[0_40px_80px_-30px_rgba(9,9,11,0.55)]"
          : "connect-ui relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white text-slate-900 shadow-[0_40px_80px_-40px_rgba(15,42,92,0.45),0_2px_6px_-2px_rgba(15,23,42,0.06)]",
        className,
      )}
    >
      {dark ? (
        <>
          <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-orange-500/25 blur-3xl" />
        </>
      ) : null}
      {right ? <div className="relative flex shrink-0 justify-end px-3.5 pt-3">{right}</div> : null}
      <div className={cn("relative flex-1 p-4 sm:p-5", !dark && "hf-bento-visual", bodyClassName)}>{children}</div>
    </div>
  );
}

const AVATAR_COLORS = [
  "from-[#0078d4] to-sky-400",
  "from-sky-500 to-cyan-400",
  "from-violet-500 to-fuchsia-400",
  "from-emerald-500 to-teal-400",
  "from-rose-500 to-pink-400",
  "from-sky-600 to-yellow-300",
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
        {avatarInitial(name)}
      </span>
      {status ? (
        <span
          className={cn(
            "absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white transition-colors duration-500",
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
    <span className="inline-flex items-center gap-1 rounded-2xl rounded-bl-md bg-slate-100 px-3 py-2.5">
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
          className={cn("w-[3px] rounded-full bg-sky-500", active && "animate-pulse")}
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

/** Webcam room behind the caller: a warm, softly lit home office. */
export function WebcamRoom({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className={cn("absolute inset-0 h-full w-full", className)} aria-hidden>
      <defs>
        <linearGradient id="wr-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe9e2" />
          <stop offset="1" stopColor="#d9cfc4" />
        </linearGradient>
        <linearGradient id="wr-win" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0f2fe" />
          <stop offset="1" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill="url(#wr-wall)" />
      {/* window */}
      <rect x="10" y="10" width="38" height="34" rx="2" fill="url(#wr-win)" stroke="#f8fafc" strokeWidth="2" />
      <line x1="29" y1="10" x2="29" y2="44" stroke="#f8fafc" strokeWidth="1.5" />
      {/* plant */}
      <rect x="16" y="66" width="12" height="12" rx="2" fill="#a16207" />
      <path d="M22 67 C14 58 12 50 16 46 C20 52 22 58 22 67 Z" fill="#16a34a" />
      <path d="M22 67 C30 58 32 50 28 45 C24 52 22 58 22 67 Z" fill="#22c55e" />
      <path d="M22 67 C21 56 22 48 22 42 C24 50 24 58 22 67 Z" fill="#15803d" />
      {/* shelf */}
      <rect x="116" y="30" width="34" height="2.5" rx="1" fill="#a8977f" />
      <rect x="119" y="20" width="4" height="10" fill="#0078d4" />
      <rect x="124" y="22" width="4" height="8" fill="#f97316" />
      <rect x="129" y="19" width="3.5" height="11" fill="#64748b" />
      <circle cx="142" cy="26" r="4" fill="#fde68a" />
      {/* lamp glow */}
      <circle cx="140" cy="62" r="22" fill="#fff7ed" opacity="0.55" />
    </svg>
  );
}

/** A friendly illustrated caller (not a real person) for webcam previews. */
export function WebcamPerson({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMax meet" className={cn("absolute inset-0 h-full w-full", className)} aria-hidden>
      {/* hair behind */}
      <path d="M57 42 C55 22 66 13 80 13 C94 13 105 22 103 42 L106 70 C96 75 64 75 54 70 Z" fill="#2b1b14" />
      {/* blazer + top */}
      <path d="M40 90 C42 72 56 64 80 64 C104 64 118 72 120 90 Z" fill="#1e3a5f" />
      <path d="M70 64 L80 82 L90 64 Z" fill="#f8fafc" />
      <path d="M70 64 L76 90 L66 90 L62 68 Z" fill="#274b78" />
      <path d="M90 64 L84 90 L94 90 L98 68 Z" fill="#274b78" />
      {/* neck */}
      <path d="M73 50 H87 V64 C84 68 76 68 73 64 Z" fill="#e3a888" />
      {/* face */}
      <ellipse cx="80" cy="39" rx="13.5" ry="16" fill="#f2c2a3" />
      {/* fringe */}
      <path d="M65.5 39 C64 24 72 18 81 18 C92 18 97 26 95.5 37 C90 29 81 26 73 30 C69.5 32 67 35 65.5 39 Z" fill="#3a2419" />
      {/* brows, eyes */}
      <path d="M72 34.5 Q75 33 78 34.5" stroke="#3a2419" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M82 34.5 Q85 33 88 34.5" stroke="#3a2419" strokeWidth="1" fill="none" strokeLinecap="round" />
      <ellipse cx="75" cy="39" rx="1.4" ry="1.7" fill="#2b1b14" />
      <ellipse cx="85" cy="39" rx="1.4" ry="1.7" fill="#2b1b14" />
      {/* nose, smile, cheeks */}
      <path d="M80 41 Q81.2 44 79.6 45" stroke="#c98a6c" strokeWidth="0.9" fill="none" strokeLinecap="round" />
      <path d="M75.5 48.5 Q80 52 84.5 48.5" stroke="#b4533f" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <circle cx="71.5" cy="45" r="2.6" fill="#f472b6" opacity="0.18" />
      <circle cx="88.5" cy="45" r="2.6" fill="#f472b6" opacity="0.18" />
      {/* earrings */}
      <circle cx="66.6" cy="45" r="1.2" fill="#fbbf24" />
      <circle cx="93.4" cy="45" r="1.2" fill="#fbbf24" />
    </svg>
  );
}
