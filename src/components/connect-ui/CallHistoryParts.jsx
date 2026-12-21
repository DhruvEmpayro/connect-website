"use client";

import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { Av } from "./ConnectBento";
import { HF_EASE } from "./tokens";

/*
 * Rows and the delete confirm of the Connect Calls page,
 * drawn after Connect-Frontend's CallHistoryWorkspace and DeleteCallLogConfirmModal.
 */

const CALL_KIND = {
  voice: {
    label: "Voice",
    icon: "mdi:headphones",
    idle: "border-sky-200 bg-sky-50 text-[#0078d4] hover:border-[#0078d4] hover:bg-[#0078d4] hover:text-white",
    on: "border-[#0078d4] bg-[#0078d4] text-white",
  },
  video: {
    label: "Video",
    icon: "mdi:video",
    idle: "border-violet-200 bg-violet-50 text-violet-700 hover:border-violet-600 hover:bg-violet-600 hover:text-white",
    on: "border-violet-600 bg-violet-600 text-white",
  },
};

const OUTCOME_TONE = {
  missed: { text: "text-rose-600", icon: "text-rose-500", title: "text-rose-700" },
  declined: { text: "text-amber-700", icon: "text-amber-500", title: "text-gray-900" },
  joined: { text: "text-slate-500", icon: "text-emerald-600", title: "text-gray-900" },
};

const outcomeOf = (call) => {
  if (call.outcome === "missed") return { label: "Missed call", tone: "missed", icon: "mdi:phone-missed" };
  if (call.outcome === "declined") return { label: "Declined", tone: "declined", icon: "mdi:phone-cancel" };
  const outgoing = call.direction === "outgoing";
  return {
    label: `${outgoing ? "Outgoing" : "Incoming"} · ${call.duration}`,
    tone: "joined",
    icon: outgoing ? "mdi:phone-outgoing" : "mdi:phone-incoming",
  };
};

function FaceStack({ people = [], total = 0 }) {
  if (!people.length) return <span className="w-20 shrink-0" aria-hidden />;
  const extra = Math.max(0, total - people.length);
  return (
    <span className="flex w-20 shrink-0 items-center justify-end" title={people.join(", ")}>
      {people.map((name, i) => (
        <span key={name} className={`relative rounded-full ring-2 ring-white ${i ? "-ml-2" : ""}`} style={{ zIndex: i + 1 }}>
          <Av name={name} />
        </span>
      ))}
      {extra > 0 ? (
        <span
          className="relative -ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-100 px-1 text-[10px] font-semibold text-slate-600 ring-2 ring-white"
          style={{ zIndex: people.length + 1 }}
        >
          +{extra}
        </span>
      ) : null}
    </span>
  );
}

/** callState: idle | hover | press | calling. */
export function CallRow({ call, index, show, reduce, active, callState = "idle", deleteHot = false }) {
  const outcome = outcomeOf(call);
  const tone = OUTCOME_TONE[outcome.tone];
  const kind = CALL_KIND[call.media];
  const lit = callState !== "idle";
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: 12 }}
      animate={show ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.07, ease: HF_EASE }}
      className={`flex items-center gap-4 border-b border-gray-100 px-3 py-2.5 transition-colors duration-300 last:border-b-0 ${
        active ? "bg-slate-50" : "hover:bg-slate-50"
      }`}
    >
      <span className="h-[18px] w-[18px] shrink-0 rounded border border-slate-300 bg-white" aria-hidden />
      <span className="flex min-w-0 flex-1 items-center gap-3">
        {call.group ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0078d4] ring-1 ring-sky-100" aria-hidden>
            <Icon icon="mdi:account-group" className="text-[20px]" />
          </span>
        ) : (
          <Av name={call.name} size="h-8 w-8 text-[12px]" />
        )}
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-[13px] font-semibold ${tone.title}`}>{call.name}</span>
          <span className={`mt-0.5 flex items-center gap-1 text-[11.5px] ${tone.text}`}>
            <Icon icon={outcome.icon} className={`shrink-0 text-[14px] ${tone.icon}`} aria-hidden />
            <span className="truncate">{outcome.label}</span>
            <span className="shrink-0 text-slate-400">· {call.time}</span>
          </span>
          {call.group ? (
            <span className="mt-0.5 block truncate text-[10.5px] text-slate-400">
              Started by {call.starter} · {call.total} joined
            </span>
          ) : null}
        </span>
      </span>
      <FaceStack people={call.people} total={call.total} />
      <button
        type="button"
        aria-label={`${kind.label} call ${call.name}`}
        className={`inline-flex h-8 min-w-[7.5rem] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-[11.5px] font-semibold transition duration-200 active:scale-95 ${
          lit ? kind.on : kind.idle
        } ${callState === "press" ? "scale-95" : ""}`}
      >
        <Icon icon={kind.icon} className={`text-[16px] ${callState === "calling" ? "animate-pulse" : ""}`} aria-hidden />
        {callState === "calling" ? "Calling…" : `${kind.label} call`}
      </button>
      <button
        type="button"
        aria-label={`Delete call with ${call.name}`}
        className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition duration-200 active:scale-95 ${
          deleteHot
            ? "scale-95 border-red-300 bg-red-100 text-red-600"
            : "border-red-200 bg-red-50 text-red-500 hover:border-red-300 hover:bg-red-100 hover:text-red-600"
        }`}
      >
        <Icon icon="mdi:trash-can-outline" className="text-[17px]" aria-hidden />
      </button>
    </motion.div>
  );
}

export function DeleteCallLogModal({ open, cancelHot, onClose }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#0f172a]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Delete call log?"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.3, ease: HF_EASE }}
            className="flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-100 px-5 py-3.5">
              <p className="truncate text-[16px] font-semibold text-slate-900">Delete call log?</p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700"
              >
                <Icon icon="mdi:close" className="text-[20px]" aria-hidden />
              </button>
            </div>
            <p className="px-5 py-4 text-[13px] leading-relaxed text-slate-500">
              This call will be removed from your Calls, and its card in chat will show “Call log deleted”. Only for you — others in the call
              will still see it.
            </p>
            <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-100 px-5 py-3">
              <button
                type="button"
                className="inline-flex h-[34px] cursor-pointer items-center justify-center rounded-md border border-rose-200 bg-rose-50 text-[13px] font-medium text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-100"
              >
                Delete for me
              </button>
              <button
                type="button"
                onClick={onClose}
                className={`inline-flex h-[34px] cursor-pointer items-center justify-center rounded-md border text-[13px] font-medium text-[#00a4ef] transition duration-200 hover:border-[#00a4ef] hover:bg-sky-200 ${
                  cancelHot ? "scale-95 border-[#00a4ef] bg-sky-200" : "border-[#00a4ef]/40 bg-[#d4effc]"
                }`}
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
