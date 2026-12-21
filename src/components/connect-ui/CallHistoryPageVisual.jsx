"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { CallRow, DeleteCallLogModal } from "./CallHistoryParts";
import { ChromeTabStrip } from "./ChromeTabStrip";
import { useShown } from "./ConnectBento";

/*
 * The Calls page of the Connect app (All / Missed / Incoming / Outgoing),
 * drawn after Connect-Frontend's CallHistoryPage and CallHistoryWorkspace.
 */

const TABS = [
  { id: "all", label: "All", icon: "mdi:phone-outline" },
  { id: "missed", label: "Missed", icon: "mdi:phone-missed" },
  { id: "incoming", label: "Incoming", icon: "mdi:phone-incoming" },
  { id: "outgoing", label: "Outgoing", icon: "mdi:phone-outgoing" },
];

const CALLS = [
  { id: "sneha", day: "Today", name: "Sneha Pillai", outcome: "missed", direction: "incoming", media: "voice", time: "11:42 AM" },
  { id: "rohan", day: "Today", name: "Rohan Desai", direction: "outgoing", media: "voice", duration: "18 min", time: "10:15 AM" },
  { id: "priya", day: "Today", name: "Priya Shah", outcome: "missed", direction: "incoming", media: "video", time: "9:30 AM" },
  {
    id: "design",
    day: "Yesterday",
    name: "Design team",
    group: true,
    direction: "incoming",
    media: "video",
    duration: "42 min",
    time: "4:10 PM",
    starter: "Priya Shah",
    people: ["Meera Iyer", "Priya Shah", "Rahul Mehta"],
    total: 4,
  },
  { id: "rahul", day: "Yesterday", name: "Rahul Mehta", direction: "outgoing", media: "video", duration: "1 h 5 min", time: "12:20 PM" },
  { id: "meera", day: "Yesterday", name: "Meera Iyer", outcome: "declined", direction: "incoming", media: "voice", time: "10:05 AM" },
];

const DAYS = ["Today", "Yesterday"];
const MISSED = CALLS.filter((c) => c.outcome === "missed").length;
const STORY_ROW = "sneha";

const STORY = [
  [1500, "hover"],
  [2300, "press"],
  [2600, "calling"],
  [4800, "deleteHover"],
  [5400, "modal"],
  [7300, "cancel"],
  [7700, "idle"],
];
const LOOP_MS = 9000;

const CALL_STATE = { hover: "hover", press: "press", calling: "calling" };

const inTab = (call, tab) => tab === "all" || (tab === "missed" ? call.outcome === "missed" : call.direction === tab);

function MissedBadge({ show, reduce }) {
  return (
    <motion.span
      initial={reduce ? false : { opacity: 0, scale: 0.4 }}
      animate={show ? { opacity: 1, scale: 1 } : undefined}
      transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.6 }}
      className="ml-1.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#0078d4] px-[5px] align-middle text-[10px] font-bold leading-none text-white shadow-[0_1px_3px_rgba(0,120,212,0.35)]"
    >
      {MISSED}
    </motion.span>
  );
}

function usePhase(show, reduce) {
  const [phase, setPhase] = useState("idle");
  useEffect(() => {
    if (!show || reduce) return undefined;
    const play = () => STORY.map(([at, next]) => setTimeout(() => setPhase(next), at));
    let timers = play();
    const loop = setInterval(() => {
      timers = play();
    }, LOOP_MS);
    return () => {
      clearInterval(loop);
      timers.forEach(clearTimeout);
    };
  }, [show, reduce]);
  return [phase, setPhase];
}

export function CallHistoryPageVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const [phase, setPhase] = usePhase(show, reduce);
  const [tab, setTab] = useState("all");
  const [missedSeen, setMissedSeen] = useState(false);

  const tabs = TABS.map((t) =>
    t.id === "missed" && !missedSeen
      ? {
          ...t,
          label: (
            <>
              {t.label}
              <MissedBadge show={show} reduce={reduce} />
            </>
          ),
        }
      : t,
  );
  const selectTab = (id) => {
    setTab(id);
    if (id === "missed") setMissedSeen(true);
  };
  const groups = DAYS.map((day) => ({ day, calls: CALLS.filter((c) => c.day === day && inTab(c, tab)) })).filter((g) => g.calls.length);
  const order = groups.flatMap((g) => g.calls);

  return (
    <div ref={ref} className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl">
      <ChromeTabStrip tabs={tabs} value={tab} onChange={selectTab} label="Calls" />

      <div className="flex shrink-0 items-center gap-2 border-b border-gray-200/80 bg-white px-4 py-2.5">
        <h3 className="text-[15px] font-semibold tracking-tight text-slate-900">Calls</h3>
        <span className="ml-auto flex h-[34px] w-40 items-center gap-2 rounded-xl border border-gray-300 bg-white pl-3 pr-2 text-[12px] font-medium text-slate-500">
          <Icon icon="mdi:calendar-range-outline" className="shrink-0 text-[17px] text-slate-400" aria-hidden />
          <span className="flex-1 truncate">Any time</span>
          <Icon icon="lucide:chevron-down" className="shrink-0 text-[15px] text-slate-400" aria-hidden />
        </span>
        <span className="flex h-[34px] w-[230px] items-center gap-2 rounded-xl border border-gray-300 bg-white px-3 text-[12px] text-slate-400">
          <Icon icon="mdi:magnify" className="shrink-0 text-[15px]" aria-hidden />
          <span className="truncate">Search by name or group...</span>
        </span>
        <button
          type="button"
          title="Delete all calls (only for you)"
          className="inline-flex h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 text-[11.5px] font-semibold text-rose-600 transition-colors hover:bg-rose-50"
        >
          <Icon icon="mdi:delete-sweep-outline" className="text-[17px]" aria-hidden />
          Delete all
        </button>
      </div>

      <div key={tab} className="min-h-0 flex-1 space-y-4 overflow-hidden bg-slate-50 px-4 py-3">
        {groups.map((g) => (
          <section key={g.day}>
            <h4 className="mb-1.5 px-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{g.day}</h4>
            <div className="overflow-hidden rounded-xl border border-gray-200/90 bg-white">
              {g.calls.map((call) => {
                const story = call.id === STORY_ROW && phase !== "idle";
                return (
                  <CallRow
                    key={call.id}
                    call={call}
                    index={order.indexOf(call)}
                    show={show}
                    reduce={reduce}
                    active={story}
                    callState={story ? CALL_STATE[phase] : undefined}
                    deleteHot={story && phase === "deleteHover"}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <DeleteCallLogModal open={phase === "modal" || phase === "cancel"} cancelHot={phase === "cancel"} onClose={() => setPhase("idle")} />
    </div>
  );
}
