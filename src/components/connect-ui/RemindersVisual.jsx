"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { HF_EASE } from "./tokens";

/**
 * The real Connect Reminders page (Connect-Frontend `messages/later`): page header with
 * "Create Reminder", the toolbar (total, progress, filter, card / list switch, date, search)
 * and the reminder cards with their due chips, "Open message" and complete / edit / delete.
 * It plays one loop: a reminder is marked complete, the list view is shown, then it resets.
 */

const HOUR = 3600e3;
const DAY = 24 * HOUR;

/** `due`: offset from now. `msg`: a reminder set on a chat message. */
const REMINDERS = [
  { id: 1, title: "Reply to Priya Shah", desc: "“Can you confirm the appraisal form by end of day?”", due: 2 * HOUR, msg: true },
  { id: 2, title: "Send the Q3 payroll sheet", desc: "Rohan needs it before the finance review.", due: -HOUR, msg: true },
  { id: 3, title: "Review launch deck v3", desc: "Check the pricing slide and the demo video.", due: 2 * DAY },
  { id: 4, title: "Call the Acme team", desc: "Confirm the onboarding date and seat count.", due: 5 * HOUR },
  { id: 5, title: "Reply to Meera Iyer", desc: "“Need the client travel summary for Monday.”", due: 3 * DAY, msg: true },
  { id: 6, title: "Share sprint notes", desc: "Posted in #product-updates.", due: -DAY, done: true },
];

/** The reminder the loop marks complete. */
const TARGET = 1;

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

/** Same wording as the app's formatDueLabel. */
function dueLabel(at, now) {
  const diff = at - now;
  const abs = Math.abs(diff);
  if (abs < HOUR) {
    const m = Math.max(1, Math.round(abs / 60e3));
    return diff >= 0 ? `Due in ${m} minute${m === 1 ? "" : "s"}` : `Overdue · ${m} minute${m === 1 ? "" : "s"} ago`;
  }
  if (abs < DAY) {
    const h = Math.max(1, Math.round(abs / HOUR));
    return diff >= 0 ? `Due in ${h} hour${h === 1 ? "" : "s"}` : `Overdue · ${h} hour${h === 1 ? "" : "s"} ago`;
  }
  const d = new Date(at);
  const time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const day = d.toLocaleDateString([], { month: "short", day: "numeric" });
  return diff >= 0 ? `Due ${day} at ${time}` : `Overdue · ${day}`;
}

const exactDate = (at) =>
  new Date(at).toLocaleString([], { weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

function timing(r, done, now) {
  if (done) return "done";
  if (r.at < now) return "overdue";
  return sameDay(r.at, now) ? "today" : "upcoming";
}

/* Same colours as LaterReminderMeta (REMINDER_TONE and the due chip). */
const CARD = {
  done: "border-emerald-300 bg-emerald-50/30",
  overdue: "border-rose-300 bg-white",
  today: "border-amber-300 bg-white",
  upcoming: "border-amber-300 bg-white",
};
const ROW = {
  done: "border-emerald-200 bg-emerald-50/30",
  overdue: "border-rose-200 bg-rose-50/40",
  today: "border-amber-200 bg-white",
  upcoming: "border-amber-200 bg-white",
};
const CHIP = {
  overdue: ["border-rose-200 bg-rose-50 text-rose-700", "mdi:bell-alert-outline"],
  today: ["border-amber-200 bg-amber-50 text-amber-800", "mdi:bell-ring-outline"],
  upcoming: ["border-sky-200 bg-sky-50 text-sky-800", "mdi:bell-ring-outline"],
  done: ["border-slate-200 bg-slate-50 text-slate-500", "mdi:bell-check-outline"],
};

function DueChip({ r, t, now }) {
  const [tone, icon] = CHIP[t];
  return (
    <span className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap shadow-[0_1px_1px_rgba(15,23,42,0.04)] ${tone}`}>
      <Icon icon={icon} width={12} />
      <span suppressHydrationWarning>{t === "done" ? exactDate(r.at) : dueLabel(r.at, now)}</span>
    </span>
  );
}

function Actions({ done, pressing }) {
  return (
    <span className="flex shrink-0 items-center gap-1.5">
      <motion.span
        animate={pressing ? { scale: [1, 0.82, 1] } : { scale: 1 }}
        transition={{ duration: 0.35 }}
        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border shadow-[0_1px_1px_rgba(15,23,42,0.04)] ${
          done ? "border-slate-200 bg-slate-50 text-slate-500" : "border-emerald-200/90 bg-emerald-50/70 text-emerald-600"
        } ${pressing ? "ring-2 ring-emerald-300" : ""}`}
      >
        <Icon icon={done ? "mdi:undo-variant" : "mdi:check-bold"} width={15} />
      </motion.span>
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-500">
        <Icon icon="mdi:pencil-outline" width={15} />
      </span>
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-500">
        <Icon icon="mdi:trash-can-outline" width={15} />
      </span>
    </span>
  );
}

function OpenMessage() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-xs font-semibold text-sky-700">
      <Icon icon="mdi:message-arrow-right-outline" width={14} />
      Open message
    </span>
  );
}

function Card({ r, done, t, now, pressing }) {
  return (
    <div className={`flex min-h-[132px] flex-col rounded-2xl border p-3.5 transition-colors duration-500 ${CARD[t]}`}>
      <p className={`text-sm leading-snug font-semibold ${done ? "text-slate-400 line-through" : "text-slate-900"}`}>{r.title}</p>
      <p className={`mt-1 line-clamp-2 text-[13px] ${done ? "text-slate-400 line-through" : "text-slate-600"}`}>{r.desc}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-slate-100 pt-2.5">
        <DueChip r={r} t={t} now={now} />
        {r.msg ? <OpenMessage /> : null}
        <span className="ml-auto">
          <Actions done={done} pressing={pressing} />
        </span>
      </div>
    </div>
  );
}

function Row({ r, done, t, now }) {
  return (
    <div className={`flex items-center gap-4 rounded-xl border px-4 py-3 transition-colors duration-500 ${ROW[t]}`}>
      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-semibold ${done ? "text-slate-400 line-through" : "text-slate-900"}`}>{r.title}</p>
        <p className={`mt-0.5 truncate text-xs ${done ? "text-slate-400 line-through" : "text-slate-500"}`}>{r.desc}</p>
      </div>
      <DueChip r={r} t={t} now={now} />
      {r.msg ? <OpenMessage /> : null}
      <Actions done={done} />
    </div>
  );
}

export function RemindersVisual() {
  const [ref, , reduce] = useShown(0.4);
  const inView = useInView(ref, { amount: 0.3 });
  // 0 cards · 1 pressing "complete" · 2 completed + toast · 3 list view
  const [step, setStep] = useState(0);
  const [now] = useState(() => Date.now());

  useEffect(() => {
    if (reduce || !inView) return undefined;
    const wait = [2600, 650, 2600, 3200][step];
    const t = setTimeout(() => setStep((s) => (s + 1) % 4), wait);
    return () => clearTimeout(t);
  }, [step, reduce, inView]);

  const targetDone = step >= 2;
  const view = step === 3 ? "list" : "card";
  const items = REMINDERS.map((r) => ({ ...r, at: now + r.due }));
  const doneOf = (r) => Boolean(r.done) || (r.id === TARGET && targetDone);
  const completed = items.filter(doneOf).length;
  const progress = Math.round((completed / items.length) * 100);

  return (
    <div ref={ref} className="relative flex h-full flex-col gap-3.5 bg-[#f7f9fc] p-5 font-[family-name:var(--font-poppins)]">
      {/* Page header */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
        <div className="min-w-0">
          <h3 className="text-2xl font-semibold tracking-tight text-slate-900">Reminders</h3>
          <p className="mt-0.5 text-sm text-slate-500">Create, edit, and keep track of your task reminders and due dates.</p>
        </div>
        <span className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#0078d4] px-4 text-sm font-semibold text-white shadow-sm">
          <Icon icon="mdi:bell-plus-outline" width={18} />
          Create Reminder
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-slate-200/50">
        {/* Toolbar */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/70 px-5 py-3">
          <span className="inline-flex h-8 shrink-0 items-center rounded-lg border border-sky-200 bg-sky-50 px-3 text-sm font-bold whitespace-nowrap text-sky-700 tabular-nums">
            Total Reminders: {items.length}
          </span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-1.5">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
                  <span>Progress</span>
                  <span className="text-sky-700 tabular-nums">{progress}%</span>
                </div>
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#0ea5e9] to-[#10b981]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: HF_EASE }}
                  />
                </div>
              </div>
            </div>
            <span className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700">
              <Icon icon="mdi:filter-variant" width={17} />
              Filter
            </span>
            <span className="inline-flex h-9 items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
              {[
                ["card", "mdi:view-grid-outline"],
                ["list", "mdi:view-agenda-outline"],
              ].map(([id, icon]) => (
                <span
                  key={id}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition ${view === id ? "bg-white text-sky-700 shadow-sm" : "text-slate-500"}`}
                >
                  <Icon icon={icon} width={17} />
                </span>
              ))}
            </span>
            <span className="inline-flex h-[38px] w-44 items-center gap-2 overflow-hidden rounded-lg border border-gray-300 bg-white px-3 text-sm whitespace-nowrap text-gray-400">
              <Icon icon="mdi:magnify" width={16} />
              Search reminders...
            </span>
          </div>
        </div>

        {/* Reminders */}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
              transition={{ duration: 0.35, ease: HF_EASE }}
              className={view === "list" ? "flex flex-col gap-2.5 p-4" : "grid grid-cols-2 gap-3.5 p-4"}
            >
              {items.map((r) => {
                const done = doneOf(r);
                const t = timing(r, done, now);
                return view === "list" ? (
                  <Row key={r.id} r={r} done={done} t={t} now={now} />
                ) : (
                  <Card key={r.id} r={r} done={done} t={t} now={now} pressing={step === 1 && r.id === TARGET} />
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Toast, as react-hot-toast shows it in the app */}
      <AnimatePresence>
        {step === 2 ? (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="absolute top-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-slate-800 shadow-[0_6px_20px_rgba(15,23,42,0.16)]"
          >
            <Icon icon="mdi:check-circle" width={18} className="text-emerald-500" />
            Marked complete
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
