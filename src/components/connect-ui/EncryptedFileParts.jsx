import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Av } from "./ConnectBento";
import { HF_EASE } from "./tokens";
import { ease, span } from "./inkPath";

/* Pieces of the "file sent, encrypted, opened on the other side" scene, in Connect's chat style. */

export const FILE = { name: "Q3-salaries.pdf", size: "1.2 MB" };
const GLYPHS = "A9f$Kx2#Lq7@Zp0!mW4&Rv8%Nd3";

/** `name` with its first `done` characters real and the rest shown as cipher glyphs (the dot of the extension stays). */
export const scramble = (name, done, tick) =>
  Array.from(name)
    .map((ch, i) => (i < done || ch === "." ? ch : GLYPHS[(i * 7 + tick) % GLYPHS.length]))
    .join("");

export function PaneShell({ name, children, composer }) {
  return (
    <div className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-3">
        <Av name={name} size="h-7 w-7 text-[11px]" />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[12px] font-semibold text-slate-900">{name}</span>
          <span className="flex items-center gap-1 whitespace-nowrap text-[9.5px] text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Active now
          </span>
        </span>
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200" title="Encrypted">
          <Icon icon="mdi:lock" className="text-[12px]" />
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden bg-[#f7f9fc] px-2.5 py-2.5">{children}</div>
      {composer}
    </div>
  );
}

export function Bubble({ mine = false, wide = false, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: HF_EASE }}
      style={wide ? { width: "100%", minWidth: 0 } : { maxWidth: "88%" }}
      className={`rounded-xl ${wide ? "p-1.5" : "px-2.5 py-2"} text-[11.5px] ${
        mine ? "self-end rounded-br-md bg-[#0078d4] text-white" : "self-start rounded-bl-md border border-gray-200 bg-white text-gray-800"
      }`}
    >
      {children}
    </motion.div>
  );
}

export function Composer({ hotSend }) {
  return (
    <div className="flex shrink-0 items-center gap-2 border-t border-gray-200 bg-white px-3 py-2">
      <span className="flex h-8 flex-1 items-center rounded-xl border border-gray-200 px-3 text-[11px] text-slate-400">Type a message</span>
      <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-[#0078d4] text-white transition-all duration-200 ${hotSend ? "scale-110 ring-2 ring-sky-300/70" : ""}`}>
        <Icon icon="mdi:send" className="text-[15px]" />
      </span>
    </div>
  );
}

/** A file card like the one in a Connect message: type icon, name, size and a trailing status. */
export function FileCard({ name, size, mono = false, trailing, note = null }) {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-200/90 bg-white px-2 py-1.5 text-left text-gray-800">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: "#FEE2E2", color: "#DC2626" }}>
          <Icon icon="mdi:file-pdf-box" className="text-[20px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block truncate whitespace-nowrap text-[12px] font-semibold leading-tight ${mono ? "font-mono text-amber-600" : ""}`}>{name}</span>
          <span className="mt-0.5 block text-[10px] leading-none text-gray-500">{size}</span>
        </span>
        {note ? null : trailing}
      </div>
      {note ? (
        <div className="mt-1 flex items-center gap-1.5">
          <span className="min-w-0 flex-1">{note}</span>
          {trailing}
        </div>
      ) : null}
    </div>
  );
}

export const Spinner = () => (
  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-gray-500">
    <Icon icon="mdi:loading" className="animate-spin text-[14px] motion-reduce:animate-none" />
  </span>
);

export const LockBadge = ({ open = false }) => (
  <motion.span
    initial={{ scale: 0.4, rotate: -30 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ type: "spring", stiffness: 380, damping: 14 }}
    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${open ? "bg-sky-50 text-sky-600" : "bg-emerald-50 text-emerald-600"}`}
  >
    <Icon icon={open ? "mdi:lock-open-variant" : "mdi:lock-check"} className="text-[15px]" />
  </motion.span>
);

export function ProgressNote({ pct, text }) {
  return (
    <div className="mt-1.5">
      <div className="h-1 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-500 transition-[width] duration-100 ease-linear" style={{ width: `${pct * 100}%` }} />
      </div>
      <p className="mt-1 text-[9.5px] font-medium text-emerald-700">{text}</p>
    </div>
  );
}

export function DocPreview() {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      transition={{ duration: 0.5, ease: HF_EASE }}
      className="overflow-hidden"
    >
      <div className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
        <p className="text-[10.5px] font-semibold text-slate-800">Q3 salary revisions</p>
        {[92, 78, 60].map((w, i) => (
          <motion.span
            key={w}
            initial={{ width: 0 }}
            animate={{ width: `${w}%` }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: HF_EASE }}
            className="mt-1.5 block h-1.5 rounded-full bg-slate-200"
          />
        ))}
      </div>
    </motion.div>
  );
}

const BITS = Array.from({ length: 16 }, (_, i) => ({ ch: "01AF39BE"[i % 8], row: i % 3, off: (i * 37) % 100 }));

/** The wire between the two chats: ciphertext streams along it, the packet crosses the isolated workspace vault in the middle. */
export function EncryptionPipe({ t, flowFrom, flowTo }) {
  const flowing = t >= flowFrom && t < flowTo + 300;
  const p = ease(span(t, flowFrom, flowTo));
  const atVault = p > 0.38 && p < 0.62;
  return (
    <div className="relative flex min-w-0 flex-col items-center justify-center" aria-hidden>
      <div className="relative h-14" style={{ width: "calc(100% + 16px)" }}>
        <span className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-slate-200/90" />
        <span
          className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-400/50 via-sky-400/60 to-emerald-400/50 transition-opacity duration-300"
          style={{ opacity: flowing ? 1 : 0 }}
        />
        {flowing
          ? BITS.map((b, i) => (
              <span
                key={i}
                className="absolute font-mono text-[8px] font-bold text-slate-700/70"
                style={{ left: `${(b.off + t / 18) % 100}%`, top: `${28 + b.row * 18}%` }}
              >
                {b.ch}
              </span>
            ))
          : null}
        <span
          className={`absolute left-1/2 top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border bg-white shadow-md transition-all duration-300 ${
            atVault ? "scale-110 border-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.55)]" : "border-slate-200"
          }`}
        >
          <Icon icon="mdi:database-lock" className={`text-[22px] transition-colors duration-300 ${atVault ? "text-emerald-600" : "text-slate-500"}`} />
        </span>
        {flowing && p < 1 ? (
          <span
            className="absolute top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg bg-amber-500 text-white shadow-lg"
            style={{ left: `calc(${p * 100}% - 14px)` }}
          >
            <Icon icon="mdi:lock" className="text-[14px]" />
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function StepChip({ icon, text, state }) {
  const tone = state === "done" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : state === "active" ? "border-sky-300 bg-sky-50 text-sky-700" : "border-slate-200 bg-white text-slate-400";
  return (
    <span className={`flex min-w-0 flex-1 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[10.5px] font-medium transition-colors duration-300 ${tone}`}>
      <Icon icon={state === "done" ? "mdi:check-circle" : icon} className={`shrink-0 text-[15px] ${state === "active" ? "animate-pulse" : ""}`} />
      <span className="truncate">{text}</span>
    </span>
  );
}
