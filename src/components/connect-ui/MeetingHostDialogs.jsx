import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Av } from "./ConnectBento";
import { HF_EASE } from "./tokens";

/* The host's dialogs on the Meetings page, drawn after CommonModal, TransferMeetingHostModal and CancelMeetingModal in Connect-Frontend. */

const hot = "scale-105 ring-2 ring-[#0078d4]/40";

export function ModalShell({ title, footer, children, width = 400 }) {
  return (
    <motion.div
      initial={{ backgroundColor: "rgba(15,23,42,0)" }}
      animate={{ backgroundColor: "rgba(15,23,42,0.5)" }}
      exit={{ backgroundColor: "rgba(15,23,42,0)", transition: { duration: 0.15 } }}
      transition={{ duration: 0.25 }}
      className="absolute inset-0 z-30 flex items-center justify-center p-4"
      aria-hidden
    >
      <motion.div
        initial={{ scale: 0.96, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        transition={{ duration: 0.35, ease: HF_EASE }}
        style={{ maxWidth: width }}
        className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-100 px-4 py-3">
          <p className="truncate text-[14px] font-semibold text-slate-900">{title}</p>
          <Icon icon="mdi:close" className="text-[18px] text-slate-400" />
        </div>
        <div className="p-4">{children}</div>
        <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-100 px-4 py-2.5">{footer}</div>
      </motion.div>
    </motion.div>
  );
}

export function DialogButton({ tone = "secondary", hotNow = false, disabled = false, busy = false, children }) {
  const tones = {
    secondary: "border border-slate-300 bg-white text-slate-700",
    primary: "bg-[#0078d4] text-white",
    danger: "border border-rose-200 bg-rose-50 text-rose-700",
  };
  return (
    <span
      className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[11.5px] font-semibold transition-all duration-200 ${tones[tone]} ${disabled ? "opacity-50" : ""} ${hotNow ? hot : ""}`}
    >
      {busy ? <span className="h-3 w-3 animate-spin rounded-full border-2 border-current/30 border-t-current" /> : null}
      {children}
    </span>
  );
}

function Candidate({ person, checked }) {
  return (
    <li
      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors duration-200 ${
        checked ? "border-[#0078d4] bg-sky-50/70" : "border-transparent"
      }`}
    >
      <Av name={person.name} size="h-7 w-7 text-[11px]" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12.5px] font-semibold text-slate-900">{person.name}</span>
        <span className="block text-[10.5px] text-slate-500">{person.accepted ? "Accepted" : "Hasn't answered yet"}</span>
      </span>
      <Icon icon={checked ? "mdi:radiobox-marked" : "mdi:radiobox-blank"} className={`text-[18px] ${checked ? "text-[#0078d4]" : "text-slate-300"}`} />
    </li>
  );
}

/** "Hand over meeting": pick a company invitee who becomes the host. */
export function HandOverDialog({ meeting, people, selected, makeHot, saving }) {
  return (
    <ModalShell
      title="Hand over meeting"
      footer={
        <>
          <DialogButton>Cancel</DialogButton>
          <DialogButton tone="primary" disabled={!selected} hotNow={makeHot} busy={saving}>
            {saving ? "Handing over…" : "Make host"}
          </DialogButton>
        </>
      }
    >
      <p className="mb-2.5 text-[11.5px] leading-relaxed text-slate-600">
        They become the host of <span className="font-semibold text-slate-900">{meeting}</span>: they can edit or cancel it and host its call. You stay in the
        meeting as a participant.
      </p>
      <ul className="space-y-1">
        {people.map((p) => (
          <Candidate key={p.name} person={p} checked={selected === p.name} />
        ))}
      </ul>
    </ModalShell>
  );
}

export function CancelDialog({ meeting, confirmHot, cancelling }) {
  return (
    <ModalShell
      title="Cancel meeting?"
      footer={
        <>
          <DialogButton>Keep meeting</DialogButton>
          <DialogButton tone="danger" hotNow={confirmHot} busy={cancelling}>
            {cancelling ? "Cancelling…" : "Cancel meeting"}
          </DialogButton>
        </>
      }
    >
      <p className="text-[12.5px] leading-relaxed text-gray-700">
        Are you sure you want to cancel <span className="font-semibold text-gray-900">“{meeting}”</span>?
      </p>
      <p className="mt-1.5 text-[11px] text-slate-500">All invited members will receive a notification that this meeting has been cancelled. This cannot be undone.</p>
    </ModalShell>
  );
}

export function Toast({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -14, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3, ease: HF_EASE }}
      className="pointer-events-none absolute inset-x-0 top-3 z-40 flex justify-center"
      aria-hidden
    >
      <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-[12px] font-medium text-slate-800 shadow-[0_6px_24px_rgba(15,23,42,0.18)]">
        <Icon icon="mdi:check-circle" className="text-[16px] text-emerald-500" />
        {text}
      </span>
    </motion.div>
  );
}
