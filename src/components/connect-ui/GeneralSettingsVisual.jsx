"use client";

import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { NavRail } from "./SecurityParts";
import { SettingsPage, useSettingsClock } from "./SettingsPage";
import { Switch } from "./SettingsSwitch";
import { HF_EASE } from "./tokens";

/*
 * Settings → General Settings → General (week start, do not disturb),
 * drawn after Connect-Frontend's ConnectWeekStartSettings and DoNotDisturbSettings.
 */

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const AT = { open: 1300, hover: 2300, pick: 2900, dnd: 5600 };
const CYCLE = 10500;

function DaySelect({ day, open, hover }) {
  return (
    <div className="relative w-48 shrink-0">
      <div
        className={`flex h-10 items-center justify-between rounded-lg border bg-white px-3 text-[13px] text-slate-800 transition-all duration-200 ${
          open ? "border-[#0078d4] ring-2 ring-[#0078d4]/15" : "border-slate-300"
        }`}
      >
        {day}
        <Icon icon="mdi:chevron-down" className={`text-[18px] text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
      </div>
      <AnimatePresence>
        {open ? (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: HF_EASE }}
            className="absolute inset-x-0 top-11 z-20 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.35)]"
          >
            {DAYS.map((d) => (
              <li
                key={d}
                className={`px-3 py-[6px] text-[12.5px] transition-colors duration-150 ${
                  d === day ? "bg-[#0078d4] text-[#fff]" : d === hover ? "bg-sky-100 text-slate-900" : "text-slate-700"
                }`}
              >
                {d}
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function GeneralSettingsVisual() {
  const [ref, t, reduce] = useSettingsClock(CYCLE, AT.dnd + 2600);
  const day = t >= AT.pick ? "Sunday" : "Monday";
  const dnd = t >= AT.dnd;
  const toast =
    t >= AT.pick && t < AT.pick + 1800 ? "Week starts on Sunday" : t >= AT.dnd && t < AT.dnd + 1800 ? "Do not disturb is on" : null;

  return (
    <SettingsPage
      pageRef={ref}
      tab="security"
      title="General Settings"
      subtitle="Password, privacy, week start, do not disturb & 2FA"
      menu
      toast={toast}
    >
      <div className="flex min-h-0 flex-1 gap-4 overflow-hidden py-4 pl-2 pr-5">
        <NavRail active="general" />
        <div className="min-w-0 flex-1 space-y-6">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-300 bg-slate-50/70 p-4">
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-gray-900">Week starts on</p>
              <p className="mt-0.5 text-[12px] text-gray-500">First day on Connect calendars and date pickers.</p>
            </div>
            <DaySelect day={day} open={t >= AT.open && t < AT.pick} hover={t >= AT.hover ? "Sunday" : null} />
          </div>

          <div
            className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition-colors duration-300 ${
              dnd ? "border-violet-200 bg-violet-50/60" : "border-slate-300 bg-slate-50/70"
            }`}
          >
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-gray-900">{dnd ? "Do not disturb is on" : "Do not disturb"}</p>
              <p className="mt-0.5 text-[12px] text-gray-500">
                {dnd
                  ? "No Connect push notifications or sounds. Everything still shows in Notifications."
                  : "Turn on to stop Connect push notifications (chat, calls, meetings, reminders)."}
              </p>
            </div>
            <Switch on={dnd} label="Do not disturb" reduce={reduce} />
          </div>
        </div>
      </div>
    </SettingsPage>
  );
}
