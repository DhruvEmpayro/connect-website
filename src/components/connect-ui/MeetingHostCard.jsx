import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { Swap } from "./ConnectBento";
import { HF_EASE } from "./tokens";

/* A meeting card on the Meetings page, drawn after MeetingCard.jsx in Connect-Frontend (host view). */

const CHIP = {
  accepted: { cls: "bg-emerald-50 text-emerald-700 ring-emerald-300/60", icon: "mdi:check", tint: "text-emerald-600" },
  pending: { cls: "bg-sky-50 text-sky-700 ring-sky-300/60", icon: "mdi:clock-outline", tint: "text-sky-600" },
};

function InviteChip({ name, status, guest = false }) {
  const c = CHIP[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium shadow-2xs ring-1 ${
        guest ? "bg-amber-50 text-amber-900 ring-amber-200/80" : c.cls
      }`}
    >
      <Icon icon={guest ? "mdi:email-outline" : c.icon} className={`text-[11px] ${guest ? "" : c.tint}`} />
      {name}
    </span>
  );
}

function StatusBadge({ cancelled }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
        cancelled ? "border-gray-300 bg-gray-100 text-gray-700" : "border-sky-200 bg-sky-50 text-sky-700"
      }`}
    >
      <Swap k={cancelled ? "c" : "s"}>{cancelled ? "Cancelled" : "Scheduled"}</Swap>
    </span>
  );
}

const ACTION_BASE = "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-all duration-200";
const ACTIONS = [
  { id: "edit", label: "Edit", icon: "mdi:pencil-outline", cls: "border border-slate-300 bg-white text-slate-700" },
  { id: "hand", label: "Hand over", icon: "mdi:account-switch-outline", cls: "bg-slate-100 text-slate-700" },
  { id: "cancel", label: "Cancel", icon: "mdi:close-circle-outline", cls: "border border-rose-200 bg-rose-50 text-rose-700" },
];

function Body({ m, hotAction }) {
  return (
    <div className={`overflow-hidden border-t px-4 pb-3 pt-2.5 text-[11px] text-slate-500 ${m.cancelled ? "border-slate-200" : "border-sky-200"}`}>
      <p className="flex items-center gap-1.5">
        <Icon icon="mdi:account-outline" className="shrink-0 text-[14px]" />
        <span>
          Host:{" "}
          <Swap k={m.host} className="font-semibold text-gray-800">
            {m.host}
          </Swap>
          {m.mine ? " (You)" : ""}
        </span>
      </p>
      <div className="mt-2.5 flex items-center justify-between">
        <span className="text-[10.5px] font-medium text-gray-500">Participants</span>
        <span className="text-[10px]">{m.invites.length} company · 1 outside</span>
      </div>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {m.invites.map((i) => (
          <InviteChip key={i.name} {...i} />
        ))}
        {m.guest ? <InviteChip name={m.guest} guest /> : null}
      </div>
      {m.cancelled ? (
        <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-[11px] font-semibold text-gray-600">
          <Icon icon="mdi:calendar-remove-outline" className="text-[15px]" />
          You cancelled this meeting · Dec 21, 2026, 3:30 PM
        </div>
      ) : m.mine ? (
        <div className="mt-3 flex items-center justify-end gap-1.5 border-t border-gray-100 pt-2.5">
          {ACTIONS.map((a) => (
            <span key={a.id} className={`${ACTION_BASE} ${a.cls} ${hotAction === a.id ? "scale-105 ring-2 ring-[#0078d4]/40" : ""}`}>
              <Icon icon={a.icon} className="text-[14px]" />
              {a.label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** `m`: { title, time, host, mine, cancelled, invites, guest }. */
export function MeetingHostCard({ m, open, hotAction = null }) {
  const tone = m.cancelled ? "border-slate-300/90 bg-slate-50/70" : "border-sky-300/90 bg-sky-50/50";
  return (
    <article className={`w-full shrink-0 overflow-hidden rounded-2xl border shadow-xs transition-colors duration-300 ${tone}`}>
      <div className="flex items-start justify-between gap-3 px-4 pb-3 pt-3.5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="min-w-0 flex-1 truncate text-[13px] font-semibold text-gray-900">{m.title}</h3>
            <StatusBadge cancelled={m.cancelled} />
          </div>
          <p className="mt-1 flex items-center gap-x-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1 font-medium text-gray-700">
              <Icon icon="mdi:clock-outline" className="text-[13px]" />
              {m.time}
            </span>
            <span>·</span>
            <span>{m.minutes} min</span>
          </p>
        </div>
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-gray-400">
          <Icon icon={open ? "mdi:chevron-up" : "mdi:chevron-down"} className="text-[18px]" />
        </span>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: HF_EASE }}
          >
            <Body m={m} hotAction={hotAction} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}
