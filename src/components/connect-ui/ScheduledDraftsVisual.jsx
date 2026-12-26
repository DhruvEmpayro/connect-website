"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Av, Rise, Swap, useAfter, useShown } from "./ConnectBento";
import { HF_EASE } from "./tokens";

const SCHEDULED = [
  { to: "Web platform", group: true, text: "Standup moves to 10:15 tomorrow.", meta: "Tomorrow at 9:00 AM" },
  { to: "Meera Iyer", text: "Sharing the client travel summary.", meta: "Monday at 9:00 AM" },
  { to: "Priya Shah", text: "Appraisal form is ready for your review.", meta: "Tomorrow at 11:30 AM" },
  { to: "Design team", group: true, text: "Final mockups go out before the sprint review.", meta: "Friday at 4:00 PM" },
];

const DRAFTS = [
  { to: "Rohan Desai", text: "Can you share the Q3 payroll sheet before we…", meta: "Edited 2 min ago" },
  { to: "HR announcements", group: true, text: "Office stays closed on Monday for the holiday…", meta: "Edited 1 hr ago" },
  { to: "Kabir Nair", text: "Thanks for the quick turnaround on the release…", meta: "Edited yesterday" },
  { to: "Sneha Pillai", text: "Can we move the design review to Thursday?", meta: "Edited yesterday" },
  { to: "Engineering", group: true, text: "Reminder: freeze the release branch by 6 PM…", meta: "Edited 2 days ago" },
];

const TABS = [
  { id: "scheduled", label: "Scheduled", items: SCHEDULED },
  { id: "drafts", label: "Drafts", items: DRAFTS },
];

const ACTIONS = [
  { icon: "mdi:send-outline", label: "Send now", hover: "hover:border-sky-200 hover:bg-sky-50 hover:text-[#0078d4]" },
  { icon: "mdi:pencil-outline", label: "Edit", hover: "hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700" },
  { icon: "mdi:trash-can-outline", label: "Delete", hover: "hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600" },
];

function ItemRow({ item, draft, index, show, reduce, compact }) {
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, x: 12 }}
      animate={show ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.09, ease: HF_EASE }}
      className={`flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-2.5 py-1.5`}
    >
      {item.group ? (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-200/80 bg-blue-50 text-[#0078d4]" aria-hidden>
          <Icon icon="mdi:account-group-outline" className="text-[14px]" />
        </span>
      ) : (
        <Av name={item.to} size="h-7 w-7 text-[11px]" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[11.5px] font-semibold text-slate-800">{item.to}</span>
        <span className="block truncate text-[10.5px] text-slate-500">{item.text}</span>
      </span>
      <span className={`flex shrink-0 ${compact ? "flex-col items-end gap-1 @min-[26rem]:flex-row @min-[26rem]:items-center @min-[26rem]:gap-2" : "flex-col items-end gap-1.5"}`}>
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9.5px] font-semibold ${
            draft ? "border-amber-200 bg-amber-50 text-amber-800" : "border-sky-200 bg-sky-50 text-[#005a9e]"
          }`}
        >
          <Icon icon={draft ? "mdi:pencil-outline" : "mdi:clock-outline"} className="text-[11px]" aria-hidden />
          {item.meta}
        </span>
        <span className="flex gap-1">
          {ACTIONS.map((a) => (
            <button
              key={a.icon}
              type="button"
              aria-label={a.label}
              className={`flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors duration-200 ${a.hover}`}
            >
              <Icon icon={a.icon} className="text-[13px]" aria-hidden />
            </button>
          ))}
        </span>
      </span>
    </motion.li>
  );
}

/** The home tour tile is shorter: two of each, with the buttons on the same line as the time when there is room. */
const COMPACT_TABS = TABS.map((t) => ({ ...t, items: t.items.slice(0, 2) }));

export function ScheduledVisual({ compact = false }) {
  const [ref, show, reduce] = useShown(0.4);
  const ticked = useAfter(show, 1800, reduce);
  const [tab, setTab] = useState("scheduled");
  const tabs = compact ? COMPACT_TABS : TABS;
  const current = tabs.find((t) => t.id === tab);

  return (
    <div ref={ref} className="flex h-full flex-col gap-2.5">
      <div className={`flex items-center gap-2 ${compact ? "" : "border-b border-slate-200/80 pb-2.5"}`}>
        {compact ? (
          <span className="text-[11.5px] font-semibold text-slate-800">Scheduled &amp; Drafts</span>
        ) : (
          /* Page header, the same size as on the Reminders page once the picture is scaled up */
          <div className="min-w-0">
            <h3 className="text-[17px] leading-tight font-semibold tracking-tight text-slate-900">Scheduled &amp; Drafts</h3>
            <p className="mt-0.5 text-[10px] text-slate-500">See messages waiting to go out and drafts you haven&apos;t sent.</p>
          </div>
        )}
        <span role="tablist" aria-label="Scheduled and drafts" className="ml-auto inline-flex shrink-0 rounded-md border border-slate-200 bg-slate-100 p-0.5 text-[10.5px]">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`cursor-pointer rounded px-2 py-0.5 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-300 ${
                tab === t.id ? "bg-white font-semibold text-[#0078d4] shadow-xs" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {t.label} {t.items.length}
            </button>
          ))}
        </span>
      </div>

      <ul key={tab} className="@container space-y-1.5">
        {current.items.map((item, i) => (
          <ItemRow key={item.to} item={item} draft={tab === "drafts"} index={i} show={show} reduce={reduce} compact={compact} />
        ))}
      </ul>

      <Rise
        show={show}
        reduce={reduce}
        delay={0.45}
        y={10}
        className={`mt-auto flex items-center gap-2.5 rounded-xl border px-2.5 py-2 transition-colors duration-500 ${
          ticked ? "border-slate-200/80 bg-slate-50" : "border-amber-200/80 bg-white"
        }`}
      >
        <span
          className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
            ticked ? "border-emerald-600 bg-emerald-600" : "border-slate-300 bg-white"
          }`}
          aria-hidden
        >
          {ticked ? (
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <motion.path d="M5 12.5l4.2 4.2L19 7" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35 }} />
            </svg>
          ) : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-[11.5px] font-semibold transition-colors duration-300 ${ticked ? "text-slate-400 line-through" : "text-slate-800"}`}>
            Send appraisal feedback to Priya
          </span>
          <span className="flex items-center gap-1 text-[10px] text-slate-500">
            <Icon icon="mdi:alarm" className="text-[11px]" aria-hidden />
            To-do · Reminder today, 5:00 PM
          </span>
        </span>
        <Swap
          k={ticked ? "done" : "open"}
          className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[9.5px] font-semibold ${
            ticked ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-amber-200 bg-amber-50 text-amber-800"
          }`}
        >
          {ticked ? "Completed" : "In progress"}
        </Swap>
      </Rise>
    </div>
  );
}

export const ScheduledTourVisual = () => <ScheduledVisual compact />;
