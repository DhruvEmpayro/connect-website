"use client";

import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { Av } from "./ConnectBento";
import { COMPANY, GUEST, MEETING } from "./meetingFlowData";
import { HF_EASE } from "./tokens";

// December 2026 starts on a Tuesday.
const LEAD = 2;
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const TABS = [
  { label: "Calendar", icon: "mdi:calendar-month-outline" },
  { label: "Upcoming", icon: "mdi:calendar-clock-outline" },
  { label: "Past", icon: "mdi:calendar-check-outline" },
];

function MiniCalendar({ scheduled }) {
  return (
    <div className="w-[230px] shrink-0 self-start rounded-xl border border-slate-200 bg-white p-3">
      <p className="flex items-center justify-between text-[13px] font-semibold text-slate-800">
        December 2026
        <span className="flex gap-1 text-[16px] text-slate-400" aria-hidden>
          <Icon icon="mdi:chevron-left" />
          <Icon icon="mdi:chevron-right" />
        </span>
      </p>
      <div className="mt-2 grid grid-cols-7 gap-y-1 text-center text-[11.5px] text-slate-600">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={`${d}-${i}`} className="font-semibold text-slate-400">
            {d}
          </span>
        ))}
        {Array.from({ length: LEAD }, (_, i) => (
          <span key={`lead-${i}`} />
        ))}
        {DAYS.map((d) => (
          <span key={d} className="flex justify-center">
            <span
              className={`relative flex h-6 w-6 items-center justify-center rounded-full ${
                d === 16 ? "bg-[#0078d4] font-semibold text-white" : d === 14 ? "font-semibold text-sky-700 ring-1 ring-sky-300" : ""
              }`}
            >
              {d}
              {d === 16 && scheduled ? <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-amber-400 ring-1 ring-white" /> : null}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Participant({ name, tone, label }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border py-0.5 pl-0.5 pr-2 text-[11.5px] font-medium ${tone}`}>
      {label === "Guest" ? (
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-200 text-amber-900" aria-hidden>
          <Icon icon="mdi:email-outline" className="text-[11px]" />
        </span>
      ) : (
        <Av name={name} size="h-5 w-5 text-[9px]" />
      )}
      {name}
      <span className="rounded-full bg-white/80 px-1.5 text-[10px] font-semibold">{label}</span>
    </span>
  );
}

function MeetingCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25, ease: HF_EASE }}
      className="overflow-hidden rounded-xl border border-sky-300/70 bg-white shadow-xs"
    >
      <div className="px-3.5 py-3">
        <div className="flex items-center gap-2">
          <p className="truncate text-[14.5px] font-semibold text-gray-900">{MEETING.title}</p>
          <span className="shrink-0 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10.5px] font-semibold text-sky-700">Scheduled</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2.5 text-[12px]">
          <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700">
            <Icon icon="mdi:calendar-outline" className="text-[13px]" aria-hidden />
            {MEETING.date}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-gray-700">
            <Icon icon="mdi:clock-outline" className="text-[13px] text-slate-400" aria-hidden />
            {MEETING.range}
          </span>
        </div>
      </div>
      <div className="space-y-2 border-t border-slate-100 px-3.5 py-3 text-[12px] text-slate-500">
        <p className="flex items-center gap-1.5">
          <Icon icon="mdi:account-outline" className="text-[14px]" aria-hidden />
          Host: <strong className="font-semibold text-gray-800">You</strong>
        </p>
        <p className="rounded-lg border border-black/5 bg-white px-2.5 py-1.5 text-gray-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <span className="font-semibold text-gray-700">Agenda · </span>
          {MEETING.agenda}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {COMPANY.slice(0, 2).map((p) => (
            <Participant key={p.name} name={p.name} tone="border-slate-200 bg-slate-50 text-slate-700" label="Invited" />
          ))}
          <Participant name={GUEST.name} tone="border-amber-200 bg-amber-50 text-amber-900" label="Guest" />
        </div>
        <div className="flex gap-1.5 pt-0.5">
          {[
            ["mdi:message-text-outline", "Meeting chat"],
            ["mdi:pencil-outline", "Edit"],
            ["mdi:close", "Cancel"],
          ].map(([icon, label]) => (
            <span key={label} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11.5px] font-semibold text-slate-600">
              <Icon icon={icon} className="text-[13px]" aria-hidden />
              {label}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/** The Meetings page: empty before the flow, with the new meeting on the 16th (and the success toast) after it. */
export function MeetingsLanding({ scheduled, pressing, showToast, onSchedule }) {
  return (
    <div className="relative flex h-full flex-col bg-[#f6f6f6]">
      <div className="bg-white px-5 pb-3 pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[17px] font-semibold tracking-tight text-slate-900">Meetings</p>
            <p className="mt-0.5 text-[12px] text-slate-500">Schedule, join and look back on your meetings.</p>
          </div>
          <span className="flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[12px] font-semibold text-slate-600">
              <Icon icon="mdi:refresh" className="text-[14px]" aria-hidden />
              Refresh
            </span>
            <button
              type="button"
              onClick={onSchedule}
              className={`flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0078d4] px-3 py-1.5 text-[12px] font-semibold text-white outline-none transition-all duration-200 hover:bg-[#006cbd] focus-visible:ring-2 focus-visible:ring-sky-300 ${
                pressing ? "scale-95 ring-4 ring-sky-300/60" : ""
              }`}
            >
              <Icon icon="mdi:calendar-plus" className="text-[14px]" aria-hidden />
              Schedule Meeting
            </button>
          </span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {TABS.map((t, i) => (
            <span
              key={t.label}
              className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold ${
                i === 0 ? "border-sky-300 bg-white text-[#0078d4] shadow-xs" : "border-slate-200/90 bg-white text-gray-600"
              }`}
            >
              <Icon icon={t.icon} className="text-[13px]" aria-hidden />
              {t.label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 gap-3 border-t border-slate-200/80 p-3.5">
        <MiniCalendar scheduled={scheduled} />
        <div className="min-w-0 flex-1">
          <p className="mb-2 text-[13px] font-semibold text-slate-700">{MEETING.longDate}</p>
          {scheduled ? (
            <MeetingCard />
          ) : (
            <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white/70 px-4 py-9 text-center">
              <Icon icon="mdi:calendar-blank-outline" className="text-[30px] text-slate-300" aria-hidden />
              <p className="mt-2 text-[13px] font-medium text-slate-600">No meetings on this day</p>
              <p className="mt-0.5 text-[12px] text-slate-400">Use Schedule Meeting to plan one.</p>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showToast ? (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: HF_EASE }}
            role="status"
            className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-[12.5px] font-semibold text-slate-800 shadow-lg"
          >
            <Icon icon="mdi:check-circle" className="text-[18px] text-emerald-600" aria-hidden />
            Meeting scheduled — invites sent
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
