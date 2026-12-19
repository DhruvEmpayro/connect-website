"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { motion, useInView } from "framer-motion";
import { Av, useShown } from "./ConnectBento";
import { HF_EASE } from "./tokens";

const KINDS = {
  reply: { label: "Replies", chip: "border-amber-200 bg-amber-50 text-amber-800", chipIcon: "mdi:bell-ring-outline", action: "Open message", actionIcon: "mdi:message-arrow-right-outline" },
  meeting: { label: "Meetings", chip: "border-violet-200 bg-violet-50 text-violet-800", chipIcon: "mdi:video-outline", action: "Join", actionIcon: "mdi:video-outline" },
  scheduled: { label: "Scheduled", chip: "border-sky-200 bg-sky-50 text-[#005a9e]", chipIcon: "mdi:clock-outline", action: "Send now", actionIcon: "mdi:send-outline" },
  draft: { label: "Drafts", chip: "border-slate-200 bg-slate-100 text-slate-600", chipIcon: "mdi:pencil-outline", action: "Continue", actionIcon: "mdi:pencil-outline" },
};

const ITEMS = [
  { kind: "reply", who: "Priya Shah", title: "Reply to Priya Shah", text: "“Can you confirm the appraisal form by end of day?”", meta: "Today · 4:00 PM" },
  { kind: "meeting", title: "Release review starts in 10 min", text: "4:30 PM · Host Rohan Desai · 4 going", meta: "Nudge · 4:20 PM" },
  { kind: "scheduled", who: "Web platform", group: true, title: "Web platform", text: "Standup moves to 10:15 tomorrow.", meta: "Tomorrow · 9:00 AM" },
  { kind: "draft", who: "Rohan Desai", title: "Rohan Desai", text: "Can you share the Q3 payroll sheet before we…", meta: "Edited 2 min ago" },
  { kind: "reply", who: "Meera Iyer", title: "Reply to Meera Iyer", text: "“Need the client travel summary for Monday.”", meta: "Tomorrow · 9:30 AM" },
  { kind: "meeting", title: "Weekly Product & Ops Standup", text: "Mon 10:30 AM · Host Neha Patel · 8 going", meta: "Nudge · 10:20 AM" },
];

const TABS = [{ id: "all", label: "All" }, ...Object.entries(KINDS).map(([id, k]) => ({ id, label: k.label }))];
const ORDER = TABS.map((t) => t.id);
const countOf = (id) => (id === "all" ? ITEMS.length : ITEMS.filter((i) => i.kind === id).length);

function Row({ item, index, reduce }) {
  const k = KINDS[item.kind];
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.05 + index * 0.07, ease: HF_EASE }}
      className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-2.5 py-2"
    >
      {item.who && !item.group ? (
        <Av name={item.who} size="h-7 w-7 text-[11px]" />
      ) : (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-200/80 bg-blue-50 text-[#0078d4]" aria-hidden>
          <Icon icon={item.group ? "mdi:account-group-outline" : "mdi:calendar-clock-outline"} className="text-[14px]" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[11.5px] font-semibold text-slate-800">{item.title}</span>
        <span className="block truncate text-[10.5px] text-slate-500">{item.text}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1.5">
        <span className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9.5px] font-semibold ${k.chip}`}>
          <Icon icon={k.chipIcon} className="text-[11px]" aria-hidden />
          {item.meta}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0078d4]">
          <Icon icon={k.actionIcon} className="text-[12px]" aria-hidden />
          {k.action}
        </span>
      </span>
    </motion.li>
  );
}

/** Everything that needs a follow-up in one filtered list: message reminders, meeting nudges, scheduled sends and drafts. */
export function FollowUpsVisual() {
  const [ref, , reduce] = useShown(0.4);
  const inView = useInView(ref, { amount: 0.3 });
  const [tab, setTab] = useState("all");

  // Steps through the filters on its own; a manual pick restarts the timer.
  useEffect(() => {
    if (reduce || !inView) return undefined;
    const t = setTimeout(() => setTab((cur) => ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length]), 3200);
    return () => clearTimeout(t);
  }, [tab, reduce, inView]);

  const items = tab === "all" ? ITEMS : ITEMS.filter((i) => i.kind === tab);

  return (
    <div ref={ref} className="flex h-full flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span>
          <span className="block text-[12px] font-semibold text-slate-900">Follow-ups</span>
          <span className="block text-[10px] text-slate-500">Replies, meetings, scheduled sends and drafts that need you.</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 rounded-md bg-[#0078d4] px-2 py-1 text-[10.5px] font-semibold text-white">
          <Icon icon="mdi:bell-plus-outline" className="text-[12px]" aria-hidden />
          Create Reminder
        </span>
      </div>

      <div role="tablist" aria-label="Filter follow-ups" className="flex flex-wrap gap-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`cursor-pointer rounded-md border px-2 py-0.5 text-[10.5px] font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-300 ${
              tab === t.id ? "border-sky-300 bg-white text-[#0078d4] shadow-xs" : "border-slate-200 bg-white text-slate-500 hover:text-slate-700"
            }`}
          >
            {t.label} {countOf(t.id)}
          </button>
        ))}
      </div>

      <ul key={tab} className="space-y-1.5">
        {items.map((item, i) => (
          <Row key={item.title} item={item} index={i} reduce={reduce} />
        ))}
      </ul>
    </div>
  );
}
