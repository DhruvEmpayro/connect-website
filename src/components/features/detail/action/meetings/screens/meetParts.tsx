"use client";

import { FEATURE_ACCENT } from "@/config/features";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AppWindow, CallScreen, Ic, Pop } from "../../connect/appKit";
import { Dim, Hand } from "../../messaging/screens/chatParts";

/* The Meetings pages of the Connect app (Connect-Frontend: components/messages/meeting, pages/Meeting). Words, icons and colours are the app's own. */

const TONE = FEATURE_ACCENT;
export const BLUE = "#0078d4";
export const SPRING = { type: "spring", stiffness: 240, damping: 26 } as const;

/** What is happening now, in a few words, above the app's window. */
export function Told({ guide, at, children }: { guide: readonly string[]; at: number; children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-x-5 top-6 flex h-[46px] gap-2.5">
        {guide.map((text, i) => {
          const now = i === at;
          return (
            <span key={text} className="flex min-w-0 flex-1 items-center justify-center gap-2.5 rounded-full border-2 px-3 text-[17px] font-semibold transition-colors duration-300" style={{ background: now ? TONE : "#fff", color: now ? "#fff" : "#334155", borderColor: i <= at ? TONE : "#a9c8d5" }}>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[15px] font-bold" style={{ background: now ? "#fff" : "#e1ecf1", color: TONE }}>
                {i < at ? <Ic i="mdi:check-bold" size={16} /> : i + 1}
              </span>
              <span className="truncate">{text}</span>
            </span>
          );
        })}
      </div>
      <div className="absolute inset-x-5 top-[82px] bottom-4 overflow-hidden rounded-2xl border border-slate-300 bg-[#fff] text-slate-800 shadow-[0_24px_50px_-28px_rgba(10,60,80,0.6)]">{children}</div>
    </>
  );
}

const BUTTONS = {
  main: "border-transparent bg-[#0078d4] text-[#fff]",
  line: "border-slate-300 bg-[#fff] text-slate-700",
  soft: "border-transparent bg-slate-100 text-slate-700",
  blue: "border-transparent bg-[#e1f0fc] text-[#0068b8]",
  green: "border-emerald-200 bg-emerald-50 text-emerald-800",
  red: "border-rose-200 bg-rose-50 text-[#b4232a]",
  off: "border-transparent bg-slate-200 text-slate-600",
} as const;
/** A button of the app; the mouse comes to press it while `press`. */
export function Btn({ kind = "main", icon, press = false, wide = false, small = false, children }: { kind?: keyof typeof BUTTONS; icon?: string; press?: boolean; wide?: boolean; small?: boolean; children: ReactNode }) {
  return (
    <span className={cn("relative inline-flex items-center justify-center gap-1.5 rounded-lg border font-semibold whitespace-nowrap transition-colors duration-300", small ? "h-[32px] px-2.5 text-[13.5px]" : "h-[40px] px-4 text-[15.5px]", wide && "w-full", BUTTONS[kind])}>
      {icon ? <Ic i={icon} size={small ? 16 : 19} /> : null}
      {children}
      <Hand on={press} className="left-[70%]" />
    </span>
  );
}

/** The short message that drops in at the top. */
export function Toast({ on, icon, action, children }: { on: boolean; icon?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <motion.span initial={false} animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: -70 }} transition={SPRING} className="absolute inset-x-0 top-3 z-40 mx-auto flex w-max items-center gap-3 rounded-xl border border-slate-200 bg-[#fff] px-4 py-2.5 text-[16px] font-medium text-slate-800 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.5)]">
      {icon ? <span className="text-[21px]">{icon}</span> : <Ic i="mdi:check-circle" size={24} className="text-emerald-600" />}
      {children}
      {action}
    </motion.span>
  );
}

/** A small window over the page. */
export function Modal({ on, title, foot, children }: { on: boolean; title: string; foot: ReactNode; children: ReactNode }) {
  return (
    <>
      <Dim on={on} />
      <motion.div initial={false} animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.86 }} transition={on ? SPRING : { duration: 0.15 }} className="pointer-events-none absolute inset-0 z-30 grid place-items-center">
        <div className="w-[470px] rounded-2xl bg-[#fff] shadow-2xl">
          <span className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 text-[19px] font-semibold">
            {title} <Ic i="mdi:close" size={22} className="text-slate-500" />
          </span>
          <div className="px-5 py-4 text-[16px] leading-snug text-slate-700">{children}</div>
          <span className="flex justify-end gap-2.5 border-t border-slate-200 px-5 py-3">{foot}</span>
        </div>
      </motion.div>
    </>
  );
}

export type View = "Calendar" | "Upcoming" | "Past";
const VIEWS = [["Calendar", "mdi:calendar-month-outline"], ["Upcoming", "mdi:calendar-clock-outline"], ["Past", "mdi:calendar-check-outline"]] as const;
/** The Meetings page: its name and button on top, the three views and the search below, then what the view shows. */
export function MeetPage({ view, press, pending = 0, upcoming = 4, search, over, children }: { view: View; press?: View; pending?: number; upcoming?: number; search?: ReactNode; over?: ReactNode; children: ReactNode }) {
  const counts = { Calendar: 0, Upcoming: upcoming, Past: 9 };
  return (
    <AppWindow page="Meetings">
      <div className="relative flex min-w-0 flex-1 flex-col bg-[#f3f6fa]">
        <div className="flex h-[68px] shrink-0 items-center gap-3 px-5">
          <span className="leading-tight">
            <span className="flex items-center gap-2.5 text-[21px] font-semibold text-slate-900">
              Meetings
              {pending ? (
                <span className="flex items-center gap-1 rounded-full bg-[#fffbeb] px-2.5 py-0.5 text-[13.5px] text-[#92400e] ring-1 ring-[#fde68a]">
                  <Ic i="mdi:email-alert-outline" size={16} /> {pending} pending {pending > 1 ? "invites" : "invite"}
                </span>
              ) : null}
            </span>
            <span className="mt-0.5 block text-[14.5px] text-slate-600">Plan Connect meetings on the calendar and manage invitations.</span>
          </span>
          <span className="ml-auto">
            <Btn icon="mdi:video-plus-outline">Schedule Meeting</Btn>
          </span>
        </div>
        <div className="mx-4 mb-4 flex min-h-0 flex-1 flex-col rounded-2xl border border-slate-200 bg-[#fff] shadow-md">
          <div className="relative z-20 flex h-[54px] shrink-0 items-center justify-between rounded-t-2xl border-b border-slate-200 bg-slate-50 px-4">
            <span className="flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-[14.5px] font-semibold">
              {VIEWS.map(([name, icon]) => (
                <span key={name} className={cn("relative flex items-center gap-1.5 rounded-lg px-3 py-1 transition-colors duration-300", view === name ? "bg-[#fff] text-[#0068b8] shadow-sm" : "text-slate-600")}>
                  <Ic i={icon} size={18} /> {name}
                  {counts[name] ? <span className="rounded-full bg-[#e1f0fc] px-1.5 text-[12.5px] text-[#0068b8]">{counts[name]}</span> : null}
                  <Hand on={press === name} />
                </span>
              ))}
            </span>
            <span className="relative flex h-[36px] w-[300px] items-center gap-2 rounded-xl border border-slate-300 bg-[#fff] px-3 text-[15px]">
              <Ic i="mdi:magnify" size={20} className="text-slate-500" />
              {search ?? <span className="text-slate-500">Search my meetings...</span>}
            </span>
          </div>
          <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-b-2xl">{children}</div>
        </div>
        {over}
      </div>
    </AppWindow>
  );
}

type Kind = "scheduled" | "active" | "pending" | "ended" | "cancelled";
const KINDS: Record<Kind, [label: string, card: string, chip: string]> = {
  scheduled: ["Scheduled", "border-sky-300 bg-[#f7fbff]", "border-sky-200 bg-sky-50 text-sky-800"],
  active: ["Active Now", "border-emerald-300 bg-[#f4fcf8]", "border-emerald-200 bg-emerald-50 text-emerald-800"],
  pending: ["Pending invite", "border-[#fcd34d] bg-[#fffcf2]", "border-[#fde68a] bg-[#fffbeb] text-[#92400e]"],
  ended: ["Ended", "border-slate-300 bg-slate-50", "border-gray-300 bg-gray-100 text-gray-700"],
  cancelled: ["Cancelled", "border-slate-300 bg-slate-50", "border-gray-300 bg-gray-100 text-gray-700"],
};
/** Someone invited, and what they answered. */
export type Guest = readonly [name: string, answer: "yes" | "no" | "wait" | "in" | "mail", me?: boolean];
const ANSWERS = {
  yes: ["mdi:check", "bg-emerald-50 text-emerald-800 ring-emerald-200"],
  in: ["mdi:check-circle", "bg-emerald-50 text-emerald-800 ring-emerald-300"],
  no: ["mdi:close-circle", "bg-rose-50 text-rose-800 ring-rose-200"],
  wait: ["mdi:clock-outline", "bg-sky-50 text-sky-800 ring-sky-200"],
  mail: ["mdi:email-outline", "bg-[#fffbeb] text-[#78350f] ring-[#fde68a]"],
} as const;
export type Meeting = { title: string; kind?: Kind; time: string; min: number; left?: string; host: string; agenda?: string; people?: readonly Guest[] };
/** The card of one meeting. Closed it is one line; open it shows the host, the agenda, who answered what, and what can be done. */
export function MeetCard({ meeting: { title, kind = "scheduled", time, min, left, host, agenda, people }, open = false, press = false, foot, zoom = 1, children }: { meeting: Meeting; open?: boolean; press?: boolean; foot?: ReactNode; zoom?: number; children?: ReactNode }) {
  const [label, card, chip] = KINDS[kind];
  return (
    <span className={cn("relative block rounded-2xl border shadow-sm transition-colors duration-500", card)} style={{ zoom }}>
      <span className="flex items-start gap-2 px-3.5 pt-2.5 pb-2">
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="min-w-0 flex-1 truncate text-[16px] font-semibold text-gray-900">{title}</span>
            <span className={cn("flex shrink-0 items-center gap-1.5 rounded-full border px-2 text-[12.5px] font-semibold", chip)}>
              {kind === "active" ? <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> : null}
              {label}
            </span>
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[14px] text-slate-600">
            <Ic i="mdi:clock-outline" size={16} /> <span className="font-medium text-gray-800">{time}</span> · {min} min
            {left ? <span className="font-semibold text-emerald-700">· {left}</span> : null}
          </span>
        </span>
        <Ic i={open ? "mdi:chevron-up" : "mdi:chevron-down"} size={20} className="text-gray-500" />
      </span>
      {open ? (
        <motion.span initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="block border-t border-slate-200 px-3.5 pt-2 pb-2.5 text-[14px] text-slate-600">
          <span className="flex items-center gap-1.5">
            <Ic i="mdi:account-outline" size={16} /> Host: <b className="font-semibold text-gray-800">{host}</b>
          </span>
          {agenda ? (
            <span className="mt-2 block rounded-xl border border-slate-200 bg-[#fff] px-3 py-1.5">
              <span className="block text-[12px] font-semibold tracking-wider text-slate-500 uppercase">Agenda</span>
              <span className="block text-[14.5px] leading-snug font-medium text-gray-800">{agenda}</span>
            </span>
          ) : null}
          {people ? (
            <>
              <span className="mt-2 mb-1.5 flex justify-between text-[13px]">
                Participants <span>{people.length} invited</span>
              </span>
              <span className="flex flex-wrap gap-1.5">
                {people.map(([name, answer, me]) => (
                  <span key={name} className={cn("flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[13px] font-medium ring-1 transition-colors duration-500", ANSWERS[answer][1])}>
                    <Ic i={ANSWERS[answer][0]} size={14} /> {name}
                    {me ? <span className="rounded-full bg-[#0068b8] px-1.5 text-[11.5px] font-semibold text-[#fff]">You</span> : null}
                  </span>
                ))}
              </span>
            </>
          ) : null}
          {children ? <span className="mt-2.5 block">{children}</span> : null}
          {foot ? <span className="mt-2.5 flex items-center gap-1.5 border-t border-slate-200 pt-2.5">{foot}</span> : null}
        </motion.span>
      ) : null}
      <Hand on={press} />
    </span>
  );
}

/** The meetings of one day in the lists. */
export function DayGroup({ day, count, children }: { day: string; count: number; children: ReactNode }) {
  return (
    <span className="block rounded-2xl border border-slate-200 bg-[#fff] p-3.5 shadow-sm">
      <span className="mb-3 flex items-center gap-2.5 border-b border-slate-100 pb-2 text-[16px] font-semibold">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-50 text-[#0068b8] ring-1 ring-sky-100">
          <Ic i="mdi:calendar-outline" size={18} />
        </span>
        {day}
        <span className="ml-auto rounded-full bg-slate-100 px-2.5 text-[13.5px] text-slate-600">
          <b className="text-[#0068b8]">{count}</b> {count === 1 ? "meeting" : "meetings"}
        </span>
      </span>
      {children}
    </span>
  );
}

export function DateTile({ big = false }: { big?: boolean }) {
  return (
    <span className={cn("flex shrink-0 flex-col items-center overflow-hidden rounded-xl border border-gray-200 bg-[#fff] text-center", big ? "w-[84px]" : "w-[68px]")}>
      <span className="w-full bg-[#0068b8] text-[13px] font-bold text-[#fff]">DEC</span>
      <span className={cn("leading-none font-bold", big ? "pt-2 text-[34px]" : "pt-1.5 text-[27px]")}>22</span>
      <span className="pt-0.5 pb-1 text-[13px] font-medium text-slate-600">Tue</span>
    </span>
  );
}

type Dot = readonly [time: string, title: string, kind?: Kind];
const DOTS = { scheduled: ["border-sky-200 bg-slate-100 text-[#0f4c81]", "bg-[#0f4c81]"], active: ["border-emerald-200 bg-emerald-50 text-emerald-800", "bg-emerald-500"], pending: ["border-[#fde68a] bg-[#fffbeb] text-[#78350f]", "bg-[#f59e0b]"], ended: ["border-gray-200 bg-gray-100 text-gray-600", "bg-gray-400"], cancelled: ["border-gray-200 bg-gray-100 text-gray-600", "bg-gray-400"] } as const;
/** The month. `day`: the day that is open. */
export function Month({ day, today = 21, press, dots }: { day: number; today?: number; press?: number; dots: Record<number, readonly Dot[]> }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <span className="flex h-[48px] shrink-0 items-center justify-between px-4 text-[#0068b8]">
        <Ic i="mdi:chevron-left" size={26} />
        <span className="text-center leading-tight">
          <span className="block text-[17px] font-semibold text-[#0f4c81]">December 2026</span>
          <span className="block text-[13px] text-slate-600">Click a date to open that day&apos;s meetings</span>
        </span>
        <Ic i="mdi:chevron-right" size={26} />
      </span>
      <span className="grid h-[28px] shrink-0 grid-cols-7 items-center border-y border-gray-200 bg-slate-100 text-center text-[12.5px] font-semibold text-slate-600">
        {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((name) => (
          <span key={name}>{name}</span>
        ))}
      </span>
      <span className="grid min-h-0 flex-1 grid-cols-7 grid-rows-5">
        {Array.from({ length: 35 }, (_, i) => {
          const at = i;
          const inside = at >= 1 && at <= 31;
          const list = inside ? (dots[at] ?? []) : [];
          const open = at === day && inside;
          return (
            <span key={i} className={cn("relative flex min-w-0 flex-col gap-[3px] border-r border-b border-gray-100 p-1 transition-colors duration-300", inside ? (at < today ? "bg-gray-50" : "bg-[#fff]") : "bg-gray-100/60")} style={open ? { background: "#f0f9ff", boxShadow: "inset 0 0 0 2px #0284c7" } : undefined}>
              <span className="flex items-center justify-between text-[13.5px] font-semibold">
                <span className={cn("grid h-6 w-6 place-items-center rounded-full", at === today ? "bg-[#0068b8] text-[#fff]" : open ? "bg-[#dff0fd] text-[#0068b8]" : inside ? "text-gray-800" : "text-gray-400")}>{at < 1 ? 30 : at > 31 ? at - 31 : at}</span>
                {list.length ? <span className={cn("rounded-full px-1.5 text-[12px]", open ? "bg-[#0068b8] text-[#fff]" : "bg-[#dff0fd] text-[#0068b8]")}>{list.length}</span> : null}
              </span>
              {list.slice(0, 2).map(([time, title, kind = "scheduled"]) => (
                <span key={title} className={cn("flex min-w-0 items-center gap-1 rounded border px-1 text-[11.5px] leading-[16px] font-medium", DOTS[kind][0])}>
                  <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", DOTS[kind][1])} />
                  <span className="truncate">
                    <b>{time.replace(/ [AP]M/, "")}</b> {title}
                  </span>
                </span>
              ))}
              <Hand on={press === at} />
            </span>
          );
        })}
      </span>
    </div>
  );
}

/** The open day, beside the month. */
export function DaySide({ day, count, children }: { day: string; count: number; children?: ReactNode }) {
  return (
    <div className="flex w-[348px] shrink-0 flex-col border-l border-gray-200 bg-slate-50">
      <span className="block border-b border-gray-200 bg-[#fff] px-4 py-2 leading-tight">
        <span className="block text-[16px] font-semibold text-[#0f4c81]">{day}</span>
        <span className="block text-[14px] text-slate-600">{count ? `${count} ${count === 1 ? "meeting" : "meetings"}` : "No meetings on this day"}</span>
      </span>
      <div className="flex flex-col gap-2.5 p-2.5">{children}</div>
    </div>
  );
}

const STEPS = [["Details", "Title, agenda, date and time", "mdi:text-box-outline"], ["Participants", "Team and guests", "mdi:account-group-outline"], ["Review", "Check and send", "mdi:check-circle-outline"]] as const;
/** The page a meeting is planned or changed on. */
export function FormPage({ at, edit = false, foot, over, children }: { at: number; edit?: boolean; foot: ReactNode; over?: ReactNode; children: ReactNode }) {
  return (
    <AppWindow page="Meetings">
      <div className="relative flex min-w-0 flex-1 flex-col bg-[#f8fafc]">
        <span className="flex h-[58px] shrink-0 items-center gap-3 border-b border-gray-200 bg-[#fff] px-5">
          <Ic i="mdi:arrow-left" size={23} className="text-gray-600" />
          <span className="leading-tight">
            <span className="block text-[18.5px] font-semibold text-slate-900">{edit ? "Edit meeting" : "Schedule meeting"}</span>
            <span className="block text-[13.5px] text-slate-600">{edit ? "Client demo" : "Plan a Connect meeting and invite people"}</span>
          </span>
        </span>
        <span className="flex h-[58px] shrink-0 items-center border-b border-gray-200 bg-[#fff] px-6">
          {STEPS.map(([label, hint, icon], i) => {
            const done = i < at || (edit && i !== at);
            return (
              <Fragment key={label}>
                {i ? <span className={cn("mx-3 h-0.5 flex-1 rounded-full transition-colors duration-500", i <= at ? "bg-[#0068b8]" : "bg-gray-200")} /> : null}
                <span className="flex items-center gap-2.5">
                  <span className={cn("grid h-9 w-9 place-items-center rounded-full border-2 transition-colors duration-300", i === at ? "border-[#0068b8] bg-[#0068b8] text-[#fff]" : done ? "border-[#0068b8] bg-[#eaf5fe] text-[#0068b8]" : "border-gray-300 text-gray-500")}>
                    <Ic i={done ? "mdi:check" : icon} size={19} />
                  </span>
                  <span className="leading-tight">
                    <span className={cn("block text-[15.5px] font-semibold", i === at ? "text-[#0068b8]" : done ? "text-gray-800" : "text-gray-500")}>{label}</span>
                    <span className="block text-[13px] text-slate-600">{hint}</span>
                  </span>
                </span>
              </Fragment>
            );
          })}
        </span>
        <motion.div key={at} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="min-h-0 flex-1 px-5 py-3.5">
          {children}
        </motion.div>
        <span className="flex h-[58px] shrink-0 items-center justify-between border-t border-gray-200 bg-[#fff] px-5">
          <Btn kind="line">Cancel</Btn>
          <span className="flex gap-2.5">
            {at ? <Btn kind="line" icon="mdi:arrow-left">Back</Btn> : null}
            {foot}
          </span>
        </span>
        {over}
      </div>
    </AppWindow>
  );
}

export const Box = ({ title, right, className, children }: { title?: string; right?: ReactNode; className?: string; children: ReactNode }) => (
  <span className={cn("block rounded-2xl border border-gray-200 bg-[#fff] p-4", className)}>
    {title ? (
      <span className="mb-2 flex items-center justify-between text-[15.5px] font-semibold text-gray-900">
        {title} {right}
      </span>
    ) : null}
    {children}
  </span>
);

/** One field of a form. */
export function Field({ label, icon, live = false, press = false, children }: { label?: string; icon?: string; live?: boolean; press?: boolean; children: ReactNode }) {
  return (
    <span className="relative block min-w-0 flex-1">
      {label ? <span className="mb-1 block text-[14px] font-medium text-slate-900">{label}</span> : null}
      <span className={cn("flex h-[38px] items-center gap-2 rounded-md border bg-[#fff] px-3 text-[15.5px] whitespace-nowrap transition-shadow duration-300", live ? "border-[#0078d4] shadow-[0_0_0_1px_#0078d4]" : "border-gray-300")}>
        {icon ? <Ic i={icon} size={19} className="text-[#0068b8]" /> : null}
        {children}
      </span>
      <Hand on={press} />
    </span>
  );
}

/** The call of a meeting. Whatever the mouse is on is pressed once it has arrived. */
export function MeetCall({ spot, ...call }: Omit<Parameters<typeof CallScreen>[0], "down">) {
  const [down, setDown] = useState(false);
  useEffect(() => {
    if (!spot) return;
    const press = setTimeout(() => setDown(true), 900);
    const release = setTimeout(() => setDown(false), 1100);
    return () => {
      clearTimeout(press);
      clearTimeout(release);
      setDown(false);
    };
  }, [spot]);
  return <CallScreen {...call} spot={spot} down={down} />;
}

export { AppWindow, Hand, Ic, Pop };
