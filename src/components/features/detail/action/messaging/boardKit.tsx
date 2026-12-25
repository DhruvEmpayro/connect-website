"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Buddy, type Look } from "../Buddy";

/** Boards are drawn this high and scaled to their box. Their width follows the box, so they always reach its edges. */
const BOARD_H = 700;
export const BLUE = "#0b5c9e";

export type Person = { name: string; tint: string; look: Look };
export const PEOPLE = {
  arjun: { name: "Arjun", tint: "#cfe3f5", look: { skin: "#d99a6c", hair: "#2b211c", top: "#f3b63f", style: "short" } },
  priya: { name: "Priya", tint: "#fbdccf", look: { skin: "#f0c09a", hair: "#5a2f1d", top: "#ef7d57", style: "long" } },
  neha: { name: "Neha", tint: "#d3efe2", look: { skin: "#e8b088", hair: "#33241c", top: "#0f8a5f", style: "bun" } },
  kabir: { name: "Kabir", tint: "#e4dcf8", look: { skin: "#a8693f", hair: "#1d1714", top: "#7a5bd0", style: "curly" } },
  rahul: { name: "Rahul", tint: "#fdeebf", look: { skin: "#c58654", hair: "#241b17", top: "#2f6fd0", style: "short" } },
  meera: { name: "Meera", tint: "#f8d9e5", look: { skin: "#d9a077", hair: "#1f1815", top: "#c2416b", style: "long" } },
} satisfies Record<string, Person>;

export type BoardProps = {
  /** How far the board's little story has come. */
  step: number;
};

/** Counts through a story while it plays, then starts again. `times`: how long each step lasts, in ms. */
export function useStory(times: readonly number[], playing: boolean, still: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (still) return;
    const id = setTimeout(() => setStep(playing ? (step + 1) % times.length : 0), playing ? times[step] : 0);
    return () => clearTimeout(id);
  }, [playing, still, step, times]);
  return still ? times.length - 1 : step;
}

/** Fits a board to its box, edge to edge. `ground` and `glow` are its two background colours. A larger `high` draws everything on it smaller. `most`: never drawn larger than this, so big screens show more room instead of bigger words. */
export function BoardFrame({ ground = "#e9f3fb", glow = "#c9e2f6", high = BOARD_H, most = Infinity, children }: { ground?: string; glow?: string; high?: number; most?: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ width: number; height: number; scale: number }>({ width: 1000, height: high, scale: 1 });
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      const scale = Math.min(el.offsetHeight / high, most);
      if (scale) setSize({ width: el.offsetWidth / scale, height: el.offsetHeight / scale, scale });
    };
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    fit();
    return () => observer.disconnect();
  }, [high, most]);
  return (
    <div ref={box} aria-hidden className="absolute inset-0 overflow-hidden" style={{ background: ground }}>
      <div className="absolute top-0 left-0 origin-top-left text-navy" style={{ width: size.width, height: size.height, transform: `scale(${size.scale})`, background: `radial-gradient(60% 70% at 0% 0%, #fff, transparent), radial-gradient(60% 70% at 100% 100%, ${glow}, transparent), ${ground}` }}>
        {children}
      </div>
    </div>
  );
}

/** Springs in when it is `on`, and shrinks away when it is not. Its place stays kept. */
export function Pop({ on, delay = 0, from = "scale", className, children }: { on: boolean; delay?: number; from?: "scale" | "left" | "right" | "below"; className?: string; children?: ReactNode }) {
  const away = { scale: { scale: 0.5 }, left: { x: -60 }, right: { x: 60 }, below: { y: 40 } }[from];
  return (
    <motion.div initial={false} animate={on ? { opacity: 1, scale: 1, x: 0, y: 0 } : { opacity: 0, ...away }} transition={on ? { type: "spring", stiffness: 300, damping: 21, delay } : { duration: 0.22 }} className={className}>
      {children}
    </motion.div>
  );
}

/** Set inside a copy of the app: people are then shown as Connect shows them, a letter on their own colour. */
export const AppFaces = createContext(false);
const COLOURS: Record<string, string> = { Arjun: "#b45309", Priya: "#9d174d", Neha: "#0f766e", Kabir: "#6d28d9", Rahul: "#2563eb", Meera: "#b91c1c", Zoya: "#0e7490", Dev: "#15803d", Vikram: "#334155" };

export function Face({ who, size = 64, online = false, className }: { who: Person; size?: number; online?: boolean; className?: string }) {
  const letter = useContext(AppFaces);
  if (letter)
    return (
      <span className={cn("relative grid shrink-0 place-items-center rounded-full font-semibold text-[#fff]", className)} style={{ width: size, height: size, fontSize: size * 0.42, background: COLOURS[who.name] }}>
        {who.name[0]}
        {online ? <span className="absolute right-0 bottom-0 rounded-full border-2 border-[#fff] bg-emerald-500" style={{ width: size * 0.28, height: size * 0.28 }} /> : null}
      </span>
    );
  return (
    <span className={cn("relative block shrink-0", className)} style={{ width: size, height: size }}>
      <span className="block h-full w-full overflow-hidden rounded-full border-[3px] border-[#fff] shadow-[0_4px_12px_rgba(31,29,26,0.16)]" style={{ background: who.tint }}>
        <Buddy look={who.look} className="block h-full w-full" />
      </span>
      {online ? <span className="absolute right-0 bottom-0 rounded-full border-[3px] border-[#fff] bg-emerald-500" style={{ width: size * 0.3, height: size * 0.3 }} /> : null}
    </span>
  );
}

export function Dots({ className, colour = BLUE }: { className?: string; colour?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="h-3 w-3 animate-bounce rounded-full" style={{ background: colour, animationDelay: `${dot * 120}ms` }} />
      ))}
    </span>
  );
}

/** A mention, always in the same colours, so it is easy to find again. */
export const At = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <b className="rounded-lg px-1.5 py-0.5" style={dark ? { background: "rgba(255,255,255,0.24)" } : { background: "#d3e7f8", color: BLUE }}>
    @{children}
  </b>
);

export const CARD = "rounded-3xl bg-[#fff] shadow-[0_18px_40px_-20px_rgba(11,60,104,0.45)]";
