"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Face, full, GroupMark, Ic, Mouse, PEOPLE, Pressed } from "../../connect/appKit";
import type { Person } from "../boardKit";

/* Parts of a Connect chat that the message screens share. Words, icons and colours are the app's own (Connect-Frontend). */

const SPRING = { type: "spring", stiffness: 260, damping: 25 } as const;

/** The app in a window, with what happens now written above it. */
export function Explained({ guide, at, children }: { guide: readonly string[]; at: number; children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-x-5 top-4 flex h-[48px] gap-2.5">
        {guide.map((text, i) => (
          <span key={text} className={cn("relative flex flex-1 items-center justify-center gap-2.5 overflow-hidden rounded-full border-2 bg-[#fff] px-3 text-[17px] font-semibold text-slate-700 transition-[border-color,box-shadow] duration-300", i === at ? "border-[#0b5c9e] shadow-[0_0_0_4px_rgba(11,92,158,0.18)]" : i < at ? "border-[#0b5c9e]/60" : "border-[#0b5c9e]/30")}>
            <motion.span initial={false} animate={{ opacity: i === at ? 1 : 0 }} transition={{ duration: 0.3 }} className="absolute -inset-0.5 bg-[#0b5c9e]" />
            <span className={cn("relative grid h-7 w-7 shrink-0 place-items-center rounded-full text-[15px] font-bold", i === at ? "bg-[#fff] text-[#0b5c9e]" : "bg-[#d9ebf8] text-[#0b5c9e]")}>{i < at ? <Ic i="mdi:check-bold" size={16} /> : i + 1}</span>
            <span className={cn("relative truncate transition-colors duration-300", i === at && "text-[#fff]")}>{text}</span>
          </span>
        ))}
      </div>
      <div className="absolute inset-x-5 top-[78px] bottom-5 overflow-hidden rounded-2xl border border-slate-300 bg-[#fff] text-slate-800 shadow-[0_24px_50px_-28px_rgba(15,42,92,0.6)]">{children}</div>
    </>
  );
}

/** The mouse presses by itself once it has arrived. */
function usePress(on: boolean) {
  const [down, setDown] = useState(false);
  useEffect(() => {
    if (!on) return;
    const press = setTimeout(() => setDown(true), 900);
    const release = setTimeout(() => setDown(false), 1100);
    return () => {
      clearTimeout(press);
      clearTimeout(release);
    };
  }, [on]);
  return on && down;
}
/** The mouse, pressing the row it is placed in. */
export function Hand({ on, className }: { on: boolean; className?: string }) {
  return <Mouse on={on} down={usePress(on)} className={className} />;
}
/** A button the mouse comes to press. */
export function Tap({ on, className, children }: { on: boolean; className?: string; children: ReactNode }) {
  return (
    <Pressed on={on} down={usePress(on)} className={className}>
      {children}
    </Pressed>
  );
}

/** Words that are typed letter by letter. */
export function Typing({ text, speed = 34 }: { text: string; speed?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v < text.length ? v + 1 : v)), speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return (
    <>
      {text.slice(0, n)}
      <Caret />
    </>
  );
}
export const Caret = () => <span className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-pulse bg-[#0078d4] align-[-0.18em]" />;

/** Comes in from below and makes room for itself. */
export function Come({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {on ? (
        <motion.div initial={{ opacity: 0, y: 34, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={SPRING}>
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export const Mention = ({ children, blue = false }: { children: ReactNode; blue?: boolean }) => <b className={cn("rounded-md px-1 font-semibold", blue ? "bg-[#fff]/25" : "bg-[#e1f0fc] text-[#0078d4]")}>@{children}</b>;

/** One message. Your own is blue in a group and grey in a direct chat, as in the app. `foot`: what hangs below it. */
export function Bubble({ who, me = false, direct = false, time, ticks, lit = false, head, foot, wide = false, children }: { who: Person; me?: boolean; direct?: boolean; time: string; ticks?: "sent" | "seen"; lit?: boolean; head?: ReactNode; foot?: ReactNode; wide?: boolean; children: ReactNode }) {
  const blue = me && !direct;
  return (
    <div className={cn("flex gap-2.5", me && "flex-row-reverse")}>
      {me || direct ? null : <Face who={who} size={42} />}
      <div className={cn("flex min-w-0 flex-col", me ? "items-end" : "items-start", wide ? "max-w-[540px]" : "max-w-[410px]")}>
        <span className={cn("block rounded-2xl border px-4 pt-2.5 pb-2 text-[17.5px] leading-snug transition-shadow duration-300", blue ? "rounded-br-md border-transparent bg-[#0078d4] text-[#fff]" : me ? "border-gray-300 bg-[#e4e4e7]" : "border-gray-200 bg-[#fff]", lit && "shadow-[0_0_0_4px_#fcd34d]")}>
          {me || direct ? null : <span className="block text-[14.5px] font-semibold text-[#0078d4]">{full(who)}</span>}
          {head}
          <span className="block">{children}</span>
          <span className={cn("mt-1 flex items-center justify-end gap-1 text-[12.5px] font-medium", blue ? "text-[#fff]" : "text-slate-600")}>
            {time}
            {ticks ? <Ic i={ticks === "sent" ? "mdi:check" : "mdi:check-all"} size={17} className={ticks === "seen" ? (blue ? "text-[#bae6fd]" : "text-[#0078d4]") : undefined} /> : null}
          </span>
        </span>
        {foot}
      </div>
    </div>
  );
}

export const Emoji = ({ on, children }: { on: boolean; children: ReactNode }) => (
  <motion.span initial={false} animate={on ? { scale: 1, opacity: 1 } : { scale: 0.2, opacity: 0 }} transition={{ type: "spring", stiffness: 420, damping: 15 }} className="relative z-10 -mt-1.5 rounded-full border border-slate-200 bg-[#fff] px-2.5 py-0.5 text-[16px] font-semibold text-slate-700 shadow-sm">
    {children}
  </motion.span>
);

export const Day = ({ children }: { children: ReactNode }) => (
  <span className="flex items-center gap-3 text-[14px] font-semibold text-slate-600">
    <span className="h-px flex-1 bg-slate-200" />
    <span className="relative rounded-full border border-slate-200 bg-[#fff] px-3.5 py-0.5">{children}</span>
    <span className="h-px flex-1 bg-slate-200" />
  </span>
);

/** The chat's name and its three tabs. */
export function Head({ who, group, sub, children }: { who?: Person; group?: string; sub: ReactNode; children?: ReactNode }) {
  return (
    <div className="shrink-0 border-b border-slate-200 bg-[#fff] px-5 pt-3 pb-2.5">
      <div className="flex items-center gap-3">
        {who ? <Face who={who} size={44} online /> : <GroupMark size={44} />}
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[18.5px] font-semibold text-slate-900">{who ? full(who) : group}</span>
          <span className="block truncate text-[14px] font-medium text-slate-600">{sub}</span>
        </span>
        <span className="ml-auto flex items-center gap-2">{children}</span>
      </div>
      <div className="mt-2.5 flex gap-2 text-[14px] font-semibold">
        {[
          ["Messages", "mdi:message-text-outline"],
          ["Files & links", "mdi:paperclip"],
          ["Pins", "mdi:pin-outline"],
        ].map(([label, icon], i) => (
          <span key={label} className={cn("flex items-center gap-1.5 rounded-lg border px-3 py-1", i ? "border-slate-200 text-slate-600" : "border-sky-200 bg-sky-50 text-[#0068b8]")}>
            <Ic i={icon} size={17} /> {label}
          </span>
        ))}
      </div>
    </div>
  );
}

const TOOLS = { more: "mdi:plus-circle-outline", format: "mdi:format-letter-case", emoji: "mdi:emoticon-outline", at: "mdi:at", mic: "mdi:microphone", poll: "mdi:poll", ai: "mdi:creation" };
export type Tool = keyof typeof TOOLS | "send" | "later";

/** The box a message is written in. `without`: tools this chat does not have. `press`: what the mouse presses. `top`: what opens above it. */
export function Writer({ without, press, open, bar, top, chip, hint = "Type a message...", children }: { without?: readonly Tool[]; press?: Tool; open?: Tool; bar?: ReactNode; top?: ReactNode; chip?: ReactNode; hint?: string; children?: ReactNode }) {
  return (
    <div className="relative z-10 shrink-0 border-t border-slate-200 bg-[#fff] px-4 py-3">
      {top}
      <div className="rounded-xl border border-slate-300">
        {bar}
        <div className="min-h-[34px] px-4 pt-2.5 text-[17.5px] leading-snug text-slate-900">{children ?? <span className="text-slate-500">{hint}</span>}</div>
        <div className="flex items-center gap-1 px-2.5 pt-1 pb-2 text-slate-600">
          {(Object.keys(TOOLS) as (keyof typeof TOOLS)[]).filter((tool) => !without?.includes(tool)).map((tool) => (
            <Tap key={tool} on={press === tool} className={cn("grid h-9 w-9 place-items-center rounded-lg", open === tool && "bg-[#e1f0fc] text-[#0078d4]")}>
              <Ic i={TOOLS[tool]} size={23} />
            </Tap>
          ))}
          <span className="ml-auto flex items-center gap-2.5">
            {chip}
            <span className="flex h-[38px] items-center rounded-xl bg-[#0078d4] text-[#fff]">
              <Tap on={press === "send"} className="grid h-[38px] w-[44px] place-items-center">
                <Ic i="mdi:send" size={20} />
              </Tap>
              <span className="h-6 w-px bg-[#fff]/40" />
              <Tap on={press === "later"} className="grid h-[38px] w-[30px] place-items-center">
                <Ic i="mdi:chevron-down" size={20} />
              </Tap>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** The part of the chat with the messages, newest at the bottom. */
export const Talk = ({ className, children }: { className?: string; children: ReactNode }) => <div className={cn("relative flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden bg-[#f5f8fc] px-5 py-4", className)}>{children}</div>;

/** A menu or small window that springs open at its corner. */
export function Open({ on, origin = "top left", className, children }: { on: boolean; origin?: string; className?: string; children: ReactNode }) {
  return (
    <motion.div initial={false} animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }} transition={on ? { type: "spring", stiffness: 340, damping: 26 } : { duration: 0.14 }} style={{ transformOrigin: origin }} className={cn("absolute z-30 rounded-2xl border border-slate-200 bg-[#fff] shadow-[0_18px_44px_-14px_rgba(15,23,42,0.4)]", !on && "pointer-events-none", className)}>
      {children}
    </motion.div>
  );
}

export type MenuItem = readonly [label: string, icon: string];
/** Lines of a menu; `hot` is the one the mouse is on. */
export function Lines({ items, hot, dense = false }: { items: readonly MenuItem[]; hot?: string; dense?: boolean }) {
  return (
    <div className="py-1.5">
      {items.map(([label, icon]) => (
        <span key={label} className={cn("relative mx-1.5 flex items-center gap-3 rounded-xl px-3 text-[16px] font-medium whitespace-nowrap transition-colors duration-200", dense ? "h-[36px]" : "h-[40px]", label === hot && "bg-[#e1f0fc]", /^Delete|^Clear/.test(label) && "text-[#c8252c]")}>
          <Ic i={icon} size={21} className={/^Delete|^Clear/.test(label) ? undefined : "text-[#0078d4]"} /> {label}
          <Hand on={label === hot} className="left-[72%]" />
        </span>
      ))}
    </div>
  );
}

/** The grey sheet behind a small window. */
export const Dim = ({ on }: { on: boolean }) => <motion.span initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.25 }} className="absolute inset-0 z-20 bg-[#0f172a]/40" />;

export const Tick = ({ on }: { on: boolean }) => (
  <span className="relative grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 border-slate-300 bg-[#fff]">
    <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={{ type: "spring", stiffness: 480, damping: 20 }} className="absolute -inset-0.5 grid place-items-center rounded-md bg-[#0078d4] text-[#fff]">
      <Ic i="mdi:check-bold" size={16} />
    </motion.span>
  </span>
);

export function Switch({ on }: { on: boolean }) {
  return (
    <span className="relative flex h-7 w-[50px] shrink-0 rounded-full p-[3px] transition-colors duration-200" style={{ background: on ? "#0078d4" : "#cbd5e1" }}>
      <motion.span initial={false} animate={{ x: on ? 22 : 0 }} transition={{ type: "spring", stiffness: 480, damping: 28 }} className="h-[22px] w-[22px] rounded-full bg-[#fff]" />
    </span>
  );
}

export const Dots = ({ who }: { who: Person }) => (
  <span className="flex items-center gap-2 text-[15px] font-medium text-slate-600">
    <Face who={who} size={36} />
    <span className="flex gap-1.5 rounded-2xl border border-gray-200 bg-[#fff] px-4 py-3">
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="h-2 w-2 animate-bounce rounded-full bg-[#0078d4]" style={{ animationDelay: `${dot * 120}ms` }} />
      ))}
    </span>
    {who.name} is typing
  </span>
);

export { Face, full, GroupMark, Ic, PEOPLE };
