import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Av } from "./ConnectBento";
import { HF_EASE } from "./tokens";

/* The rest of the Meetings "Upcoming" list under the open meeting: one compact card per meeting. */

const RSVP = {
  accepted: "bg-emerald-50 text-emerald-700 ring-emerald-300/60",
  pending: "bg-sky-50 text-sky-700 ring-sky-300/60",
};

const MEETINGS = [
  {
    title: "Weekly all-hands",
    when: "Tomorrow, 10:00 AM · 60 min · Host Meera Iyer",
    people: ["Sneha Pillai", "Priya Shah", "Rohan Desai", "Vivek Kulkarni"],
    more: 8,
    count: "9 of 12 accepted",
    mine: "accepted",
  },
  {
    title: "Design sync",
    when: "Tomorrow, 2:30 PM · 45 min · Host Neha Kapoor",
    people: ["Neha Kapoor", "Aarav Sharma", "Kabir Singh"],
    more: 2,
    count: "4 of 5 accepted",
    mine: "pending",
  },
  {
    title: "Sprint planning",
    when: "Wed, 16 Dec · 11:00 AM · 90 min · Host Priya Shah",
    people: ["Priya Shah", "Rahul Mehta", "Ankit Verma"],
    more: 4,
    count: "5 of 7 accepted",
    mine: "accepted",
  },
];

function MeetingRow({ m, index, show, reduce }) {
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: HF_EASE, delay: 0.5 + index * 0.18 }}
      className="shrink-0 rounded-xl border border-slate-200/80 bg-white px-3 py-2"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-semibold text-slate-900">{m.title}</p>
          <p className="truncate text-[10.5px] text-slate-500">{m.when}</p>
        </div>
        <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold capitalize ring-1 ${RSVP[m.mine]}`}>
          <Icon icon={m.mine === "accepted" ? "mdi:check" : "mdi:clock-outline"} className="text-[10px]" aria-hidden />
          {m.mine}
        </span>
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        <span className="flex items-center -space-x-1.5">
          {m.people.map((name) => (
            <span key={name} className="rounded-full ring-2 ring-white">
              <Av name={name} size="h-5 w-5 text-[9px]" />
            </span>
          ))}
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-100 px-1 text-[9px] font-semibold text-slate-600 ring-2 ring-white">
            +{m.more}
          </span>
        </span>
        <span className="text-[10px] tabular-nums text-slate-500">{m.count}</span>
        <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-medium text-slate-500">
          <Icon icon="mdi:link-variant" className="text-[12px]" aria-hidden />
          Copy link
        </span>
      </div>
    </motion.li>
  );
}

export function MeetingListCards({ show, reduce }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden">
      <p className="shrink-0 px-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Later this week</p>
      <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
        {MEETINGS.map((m, i) => (
          <MeetingRow key={m.title} m={m} index={i} show={show} reduce={reduce} />
        ))}
      </ul>
    </div>
  );
}
