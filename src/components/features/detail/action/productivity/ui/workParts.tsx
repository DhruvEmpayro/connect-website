"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AppWindow, Ic } from "../../connect/appKit";
import { Dim, Hand, Open, Tap, Typing } from "../../messaging/screens/chatParts";

/* The Reminders and To-dos pages of Connect. Words, icons and colours are the app's own (Connect-Frontend: messages/later, features/todos). */

const SPRING = { type: "spring", stiffness: 260, damping: 26 } as const;
const NAVY = "bg-[#0f4c81] text-[#fff]";
const PLAIN = "border border-slate-300 bg-[#fff] text-slate-700";
export const BUTTON = "flex h-[42px] items-center gap-2 rounded-xl px-5 text-[16px] font-semibold whitespace-nowrap";
export const MAIN = cn(BUTTON, NAVY);
export const QUIET = cn(BUTTON, PLAIN);

/** The colours of a due time: today, later, too late, done. */
const TONES = {
  today: ["border-[#fde68a] bg-[#fffbeb] text-[#92400e]", "mdi:bell-ring-outline"],
  later: ["border-sky-200 bg-sky-50 text-sky-800", "mdi:bell-ring-outline"],
  late: ["border-rose-200 bg-rose-50 text-rose-700", "mdi:bell-alert-outline"],
  done: ["border-emerald-200 bg-emerald-50 text-emerald-700", "mdi:check-circle"],
  made: ["border-slate-200 bg-slate-50 text-slate-600", "mdi:calendar-outline"],
} as const;
export type Tone = keyof typeof TONES;
export function Chip({ tone, children }: { tone: Tone; children: ReactNode }) {
  const [look, icon] = TONES[tone];
  return (
    <span className={cn("flex h-[28px] items-center gap-1 rounded-lg border px-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-300", look)}>
      <Ic i={icon} size={16} /> {children}
    </span>
  );
}

export type Work = { title: ReactNode; note?: string; tone?: Tone; when?: string; message?: boolean };
export type Spot = "check" | "bell" | "edit" | "open" | "chip";

/** One reminder or to-do, as a card or as a line of the list. `press`: what the mouse presses on it. */
export function WorkItem({ work: { title, note, tone = "made", when, message }, todo = false, list = false, press, lit = false }: { work: Work; todo?: boolean; list?: boolean; press?: Spot; lit?: boolean }) {
  const done = tone === "done";
  const due = tone === "today" || tone === "later" || tone === "late";
  const tools: [Spot | "bin", string, string][] = [
    ["check", done ? "mdi:undo-variant" : "mdi:check-bold", done ? "border-slate-200 bg-slate-50 text-slate-600" : "border-emerald-200 bg-emerald-50 text-emerald-600"],
    ...(todo ? [["bell", due ? "mdi:bell-ring-outline" : "mdi:bell-outline", due ? "border-[#fcd34d] bg-[#fffbeb] text-[#b45309]" : "border-slate-200 text-slate-600"] as [Spot, string, string]] : []),
    ["edit", "mdi:pencil-outline", "border-slate-200 text-slate-600"],
    ["bin", "mdi:trash-can-outline", "border-slate-200 text-slate-600"],
  ];
  const foot = (
    <>
      {when ? (
        <span className="relative">
          {/* A to-do has one colour for everything ahead; a reminder has one for today and one for later. */}
          <Chip tone={todo && tone === "later" ? "today" : tone}>{when}</Chip>
          <Hand on={press === "chip"} />
        </span>
      ) : null}
      {message ? (
        <Tap on={press === "open"} className={cn("flex h-[28px] items-center gap-1.5 rounded-lg px-2 text-[14px] font-semibold whitespace-nowrap text-sky-700", press === "open" && "bg-sky-100")}>
          <Ic i="mdi:message-arrow-right-outline" size={17} /> Open message
        </Tap>
      ) : null}
      <span className="ml-auto flex gap-1">
        {tools.map(([spot, icon, look]) => (
          <Tap key={spot} on={press === spot} className={cn("grid h-[30px] w-[30px] place-items-center rounded-lg border", look)}>
            <Ic i={icon} size={18} />
          </Tap>
        ))}
      </span>
    </>
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING}
      className={cn("border bg-[#fff] transition-[border-color,background-color,box-shadow] duration-300", list ? "flex items-center gap-4 rounded-xl px-4 py-3" : "flex min-h-[168px] flex-col rounded-2xl p-3.5", done ? "border-emerald-300 bg-emerald-50/40" : tone === "late" ? "border-rose-300" : "border-[#fcd34d]", lit && "shadow-[0_0_0_4px_rgba(14,165,233,0.35)]")}
    >
      <span className="block min-w-0 flex-1 pb-3">
        <span className={cn("block text-[17px] leading-snug font-semibold", done ? "text-slate-500 line-through" : "text-slate-900")}>{title}</span>
        {note ? <span className={cn("mt-1 block text-[15px] leading-snug text-slate-600", done && "line-through")}>{note}</span> : null}
      </span>
      <span className={cn("flex items-center gap-1.5", list ? "shrink-0" : "flex-wrap border-t border-slate-100 pt-3")}>{foot}</span>
    </motion.div>
  );
}

const TOOL = "flex h-[38px] items-center gap-2 rounded-xl border border-slate-200 bg-[#fff] px-3 text-[15px] font-medium whitespace-nowrap text-slate-700";
type PageProps = {
  todo?: boolean;
  total: number;
  /** How much is done, in percent. */
  done: number;
  list?: boolean;
  press?: "new" | "filter" | "view" | "dates" | "search";
  /** How many filters are set. */
  filters?: number;
  dates?: string;
  search?: string;
  /** What opens under the tools: the filter menu or the dates. */
  menu?: ReactNode;
  children: ReactNode;
};

/** The page itself: its name, the line of tools, and the cards or the list below. */
export function WorkPage({ todo = false, total, done, list = false, press, filters = 0, dates, search, menu, children }: PageProps) {
  return (
    <AppWindow page={todo ? "To-dos" : "Reminders"}>
      <div className="flex min-w-0 flex-1 flex-col bg-[#f8fafc] px-5 py-4">
        <div className="flex items-center justify-between">
          <span className="leading-tight">
            <span className="block text-[24px] font-semibold text-slate-900">{todo ? "My To-dos" : "Reminders"}</span>
            <span className="mt-1 block text-[15px] text-slate-600">{todo ? "Manage your personal action items and daily task checklist." : "Create, edit, and keep track of your task reminders and due dates."}</span>
          </span>
          <Tap on={press === "new"} className={MAIN}>
            <Ic i={todo ? "mdi:plus" : "mdi:bell-plus-outline"} size={21} /> {todo ? "New To-do" : "Create Reminder"}
          </Tap>
        </div>
        <div className="mt-4 flex min-h-0 flex-1 flex-col rounded-2xl border border-slate-200 bg-[#fff]">
          <div className="relative z-10 flex items-center gap-2.5 border-b border-slate-200 px-4 py-3">
            <span className="flex h-[36px] items-center rounded-lg border border-sky-200 bg-sky-50 px-3 text-[15px] font-bold whitespace-nowrap text-sky-700">
              Total {todo ? "To-dos" : "Reminders"}: {total}
            </span>
            <span className="ml-auto block rounded-xl border border-slate-200 px-3 py-1.5 text-[13px] font-semibold text-slate-600">
              <span className="flex justify-between gap-5">
                Progress <span className="text-sky-700">{done}%</span>
              </span>
              <span className="mt-1 block h-[6px] w-[112px] overflow-hidden rounded-full bg-slate-100">
                <motion.span initial={false} animate={{ width: `${done}%` }} transition={{ duration: 0.7, ease: "easeOut" }} className="block h-full rounded-full [background:linear-gradient(90deg,#0ea5e9,#10b981)]" />
              </span>
            </span>
            <Tap on={press === "filter"} className={cn(TOOL, filters && "border-sky-300 bg-sky-50 text-sky-800")}>
              <Ic i="mdi:filter-variant" size={20} /> Filter by
              {filters ? <span className="grid h-5 min-w-5 place-items-center rounded-full bg-sky-700 px-1 text-[12px] font-bold text-[#fff]">{filters}</span> : null}
            </Tap>
            <span className="relative flex h-[38px] items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
              {["mdi:view-grid-outline", "mdi:view-agenda-outline"].map((icon, i) => (
                <span key={icon} className={cn("relative grid h-8 w-8 place-items-center rounded-lg transition-colors duration-200", list === !!i ? "bg-[#fff] text-sky-700 shadow-sm" : "text-slate-600")}>
                  <Ic i={icon} size={20} />
                  <Hand on={press === "view" && !!i} />
                </span>
              ))}
            </span>
            <Tap on={press === "dates"} className={cn(TOOL, "w-[172px]", dates && "border-sky-300 bg-sky-50 text-sky-800")}>
              <Ic i="mdi:calendar-range" size={20} /> {dates ?? "Any time"}
            </Tap>
            <Tap on={press === "search"} className={cn(TOOL, "w-[212px]")}>
              <Ic i="mdi:magnify" size={20} className="text-slate-500" />
              {search ? <span className="text-slate-900"><Typing text={search} speed={70} /></span> : <span className="font-normal text-slate-500">Search {todo ? "to-dos" : "reminders"}...</span>}
            </Tap>
            {menu}
          </div>
          <div className={cn("min-h-0 flex-1 overflow-hidden p-4", list ? "flex flex-col gap-2.5" : "grid grid-cols-3 content-start gap-3.5")}>{children}</div>
        </div>
      </div>
    </AppWindow>
  );
}

/** A small window in the middle, with the page dimmed behind it. */
export function Modal({ on, title, wide = false, foot, children }: { on: boolean; title: string; wide?: boolean; foot: ReactNode; children: ReactNode }) {
  return (
    <>
      <Dim on={on} />
      <motion.div initial={false} animate={on ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 24 }} transition={on ? SPRING : { duration: 0.15 }} className={cn("absolute inset-0 z-30 grid place-items-center", !on && "pointer-events-none")}>
        <div className={cn("rounded-2xl bg-[#fff] text-slate-800 shadow-2xl", wide ? "w-[700px]" : "w-[560px]")}>
          <span className="flex items-center justify-between border-b border-slate-200 px-6 py-4 text-[20px] font-semibold text-slate-900">
            {title} <Ic i="mdi:close" size={24} className="text-slate-500" />
          </span>
          <div className="flex flex-col gap-4 px-6 py-5">{children}</div>
          <span className="flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4">{foot}</span>
        </div>
      </motion.div>
    </>
  );
}

/** A named box of a form. `over`: what opens above it. */
export function Field({ label, need = false, side, icon, hot = false, press = false, over, className, children }: { label: string; need?: boolean; side?: string; icon?: string; hot?: boolean; press?: boolean; over?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <span className="relative block flex-1">
      <span className="mb-1.5 flex justify-between text-[15px] font-medium text-slate-700">
        <span>
          {label} {need ? <span className="text-rose-600">*</span> : null}
        </span>
        <span className="text-[13px] text-slate-500">{side}</span>
      </span>
      <span className={cn("relative flex min-h-[46px] items-center gap-2.5 rounded-lg border px-3.5 text-[16.5px] text-slate-900 transition-[border-color,box-shadow] duration-200", hot ? "border-[#0078d4] shadow-[0_0_0_3px_rgba(0,120,212,0.18)]" : "border-slate-300", className)}>
        {icon ? <Ic i={icon} size={21} className="text-[#0078d4]" /> : null}
        {children}
        <Hand on={press} />
      </span>
      {over}
    </span>
  );
}

/** The story's days: today is Thursday 10 December 2026. */
export const TODAY = 10;
/** The month, opened above its field. `day`: chosen; `to`: the end of a range. */
export function Month({ on, day, to = day, press, className }: { on: boolean; day: number; to?: number; press?: number; className?: string }) {
  return (
    <Open on={on} origin="bottom left" className={cn("w-[316px] p-3.5", className)}>
      <span className="flex items-center justify-between px-1 pb-2 text-[16px] font-semibold text-slate-800">
        <Ic i="lucide:chevron-left" size={20} /> December 2026 <Ic i="lucide:chevron-right" size={20} />
      </span>
      <span className="grid grid-cols-7 text-center text-[14.5px]">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((name) => (
          <span key={name} className="pb-1 text-[13px] font-semibold text-slate-500">{name}</span>
        ))}
        {/* 1 December 2026 is a Tuesday. */}
        <span />
        {Array.from({ length: 31 }, (_, i) => i + 1).map((n) => (
          <span key={n} className={cn("relative grid h-[34px] place-items-center rounded-lg transition-colors duration-200", n >= day && n <= to ? "bg-[#0f4c81] font-semibold text-[#fff]" : n === TODAY ? "font-bold text-[#0078d4] ring-1 ring-[#0078d4]/50 ring-inset" : "text-slate-700")}>
            {n}
            <Hand on={press === n} />
          </span>
        ))}
      </span>
    </Open>
  );
}

const HOURS = ["8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM"];
/** The list of times under a time field. */
export function Times({ on, pick }: { on: boolean; pick: string }) {
  return (
    <Open on={on} origin="bottom left" className="bottom-[54px] left-0 w-full p-1.5">
      {HOURS.map((time) => (
        <span key={time} className={cn("relative block rounded-lg px-3.5 py-2 text-[16px]", time === pick && "bg-[#e1f0fc] font-semibold text-[#0068b8]")}>
          {time}
          <Hand on={on && time === pick} />
        </span>
      ))}
    </Open>
  );
}

/** The short white note that says something worked. */
export function Toast({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <motion.span initial={false} animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: -40 }} transition={on ? { ...SPRING, delay: 0.2 } : { duration: 0.15 }} className="absolute inset-x-0 top-4 z-40 flex justify-center">
      <span className="flex items-center gap-2.5 rounded-xl bg-[#fff] px-5 py-3 text-[17px] font-medium text-slate-800 shadow-[0_12px_34px_-8px_rgba(15,23,42,0.45)]">
        <Ic i="mdi:check-circle" size={24} className="text-emerald-500" /> {children}
      </span>
    </motion.span>
  );
}
