"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HF_EASE } from "./tokens";
import { MeetingListCards } from "./MeetingListCards";
import { avatarInitial } from "@/lib/avatar";

/*
 * Connect bento (03): what comes with every chat. Each tile is a feature of the Empayro Connect
 * app, named as the app names it: calls (Mute, Camera, Present now, Draw on shared screen, Raise
 * hand, React, Thread, Leave call) and Call history; Meetings (Calendar / Upcoming / Past, invites
 * Accepted / Declined / Pending, guests by email, Active Now, Join meeting, Copy link); Scheduled &
 * Drafts with To-dos and reminders; search ("Search messages, files, people, menus…" with From /
 * In / Has / Last 7 days); Activity (mentions, thread replies, reactions, added to group); each
 * chat's Files & links tab; polls; threads, pins and Saved; Broadcasts (Read / Not read yet); Chat
 * Settings for admins (Member Permissions, Message Policies 0.5–24 h, read receipts); and the apps
 * (Microsoft Store, App Store, Google Play, plus the web). Same demo company as the live demo above.
 */

// Solid avatars with one initial, as in the app (colours from its avatar palette).
const COLORS = {
  Priya: "#0F766E",
  Sneha: "#9D174D",
  Vivek: "#334155",
  Rahul: "#2563EB",
  Aarav: "#B45309",
  Neha: "#0369A1",
  Kabir: "#C2410C",
  Meera: "#15803D",
  Rohan: "#1D4E89",
  Ankit: "#5B6B7F",
};

export function Av({ name, size = "h-6 w-6 text-[10px]" }) {
  return (
    <span
      className={`flex shrink-0 select-none items-center justify-center rounded-full font-semibold text-white ${size}`}
      style={{ backgroundColor: COLORS[name.split(" ")[0]] || "#334155" }}
      aria-hidden
    >
      {avatarInitial(name)}
    </span>
  );
}

/** True once the element has been on screen (or at once under reduced motion). */
export function useShown(amount = 0.5) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  return [ref, Boolean(reduce || inView), reduce];
}

/** Flips to true `delay` ms after `on` (immediately under reduced motion). */
export function useAfter(on, delay, reduce) {
  const [done, setDone] = useState(Boolean(reduce));
  useEffect(() => {
    if (!on || reduce) return undefined;
    const t = setTimeout(() => setDone(true), delay);
    return () => clearTimeout(t);
  }, [on, delay, reduce]);
  return done || Boolean(reduce);
}

/** House bento tile; the product picture drifts a few pixels slower than the page (depth). */
export function Tile({ className = "", index, icon, title, desc, children, visualClassName = "" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [10, -10]);
  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: HF_EASE }}
      className={`group flex flex-col overflow-hidden rounded-[24px] border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-sky-200 hover:shadow-[0_30px_60px_-44px_rgba(15,42,92,0.5)] ${className}`}
    >
      <div className={`hf-bento-visual relative flex flex-1 flex-col overflow-hidden border-b border-slate-100 p-4 sm:p-5 ${visualClassName}`}>
        <motion.div style={reduce ? undefined : { y: drift }} className="flex flex-1 flex-col">
          {children}
        </motion.div>
      </div>
      <div className="p-5 pt-4">
        <p className="flex items-center gap-2.5 text-[15px] font-semibold text-slate-900">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0078d4] ring-1 ring-sky-100">
            <Icon icon={icon} className="text-[16px]" aria-hidden />
          </span>
          {title}
        </p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">{desc}</p>
      </div>
    </motion.article>
  );
}

/** Fades a piece in once its tile is shown. */
export function Rise({ show, reduce, delay = 0, x = 0, y = 8, className = "", children }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, x, y }}
      animate={show ? { opacity: 1, x: 0, y: 0 } : undefined}
      transition={{ duration: 0.45, delay, ease: HF_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Swap({ k, className = "", children }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={k}
        initial={{ opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -3 }}
        transition={{ duration: 0.2 }}
        className={className}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

/* ------------------------------- Calls ------------------------------- */

const CALL_LOG = [
  { icon: "mdi:phone-outgoing", text: "Outgoing · 18:24", who: "Sneha Pillai", tone: "text-slate-500" },
  { icon: "mdi:phone-missed", text: "Missed call", who: "Meera Iyer", tone: "text-rose-500" },
  { icon: "mdi:phone-incoming", text: "Incoming · 4:10", who: "Aarav Sharma", tone: "text-slate-500" },
];

export function CallHistory({ show, reduce }) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-2">
      <p className="flex items-center gap-1.5 px-1 pb-1 text-[10.5px] font-semibold text-slate-700">
        <Icon icon="mdi:phone-log-outline" className="text-[13px] text-[#0078d4]" aria-hidden />
        Call history
      </p>
      <ul className="grid gap-1 sm:grid-cols-3">
        {CALL_LOG.map((c, i) => (
          <Rise key={c.who} show={show} reduce={reduce} delay={0.5 + i * 0.1} className="flex items-center gap-2 rounded-lg bg-slate-50 px-2 py-1.5">
            <Av name={c.who} />
            <span className="min-w-0">
              <span className="block truncate text-[10.5px] font-semibold text-slate-800">{c.who}</span>
              <span className={`flex items-center gap-1 text-[9.5px] ${c.tone}`}>
                <Icon icon={c.icon} className="text-[11px]" aria-hidden />
                {c.text}
              </span>
            </span>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------ Meetings ------------------------------ */

const INVITE_STYLE = {
  accepted: { label: "Accepted", cls: "bg-emerald-50 text-emerald-700 ring-emerald-300/60" },
  declined: { label: "Declined", cls: "bg-rose-50 text-rose-700 ring-rose-300/60" },
  pending: { label: "Pending", cls: "bg-sky-50 text-sky-700 ring-sky-300/60" },
};

const INVITES = [
  { name: "Sneha Pillai", status: "accepted" },
  { name: "Priya Shah", status: "accepted" },
  { name: "Vivek Kulkarni", status: "pending" },
  { name: "Ankit Verma", status: "accepted", guest: true },
];

function InviteChip({ status }) {
  const s = INVITE_STYLE[status];
  return (
    <Swap k={status} className={`inline-flex shrink-0 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold ring-1 ${s.cls}`}>
      {s.label}
    </Swap>
  );
}

export function MeetingsVisual({ more = false }) {
  const [ref, show, reduce] = useShown(0.4);
  const accepted = useAfter(show, 1500, reduce);
  const active = useAfter(show, 2900, reduce);
  const yes = INVITES.filter((i) => i.status === "accepted").length + (accepted ? 1 : 0);
  return (
    <div ref={ref} className="flex h-full flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5 text-[10.5px]">
          {["Calendar", "Upcoming", "Past"].map((v) => (
            <span key={v} className={`rounded px-2 py-0.5 ${v === "Upcoming" ? "bg-white font-semibold text-[#0078d4] shadow-xs" : "text-slate-500"}`}>
              {v}
            </span>
          ))}
        </span>
        <span className="text-[10.5px] font-medium text-slate-500">Mon, 14 Dec 2026</span>
      </div>
      <Rise show={show} reduce={reduce} delay={0.15} y={10} className={`${more ? "shrink-0" : "flex-1"} rounded-xl border border-slate-200/80 bg-white p-3`}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-semibold text-slate-900">Release review</p>
            <p className="truncate text-[10.5px] text-slate-500">4:30 PM · 30 min · Host Rohan Desai</p>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {active ? (
              <motion.span
                key="live"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: HF_EASE }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
                Active Now
              </motion.span>
            ) : (
              <motion.span key="count" exit={{ opacity: 0 }} className="shrink-0 text-[10px] font-medium tabular-nums text-slate-500">
                {yes} of 5 accepted
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {INVITES.map((inv) => (
            <li
              key={inv.name}
              className={`flex items-center gap-1.5 rounded-lg px-1.5 py-1 ${inv.guest ? "border border-amber-200 bg-amber-50" : "bg-slate-50"}`}
            >
              <Av name={inv.name} size="h-5 w-5 text-[9px]" />
              <span className="min-w-0 flex-1 truncate text-[10.5px] font-medium text-slate-700">
                {inv.name}
                {inv.guest ? <span className="text-amber-700"> · Guest</span> : null}
              </span>
              <InviteChip status={inv.status} />
            </li>
          ))}
        </ul>
        <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5">
          <span className="text-[10.5px] font-medium text-slate-600">Your invite</span>
          <InviteChip status={accepted ? "accepted" : "pending"} />
          <span className="ml-auto flex items-center gap-1.5">
            <AnimatePresence mode="wait" initial={false}>
              {active ? (
                <motion.span
                  key="join"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: HF_EASE }}
                  className="flex items-center gap-1.5"
                >
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#0078d4] px-2 py-1 text-[10.5px] font-semibold text-white">
                    <Icon icon="mdi:video" className="text-[12px]" aria-hidden />
                    Join meeting
                  </span>
                  <span className="hidden items-center gap-1 rounded-md border border-slate-200 px-1.5 py-1 text-[10px] font-medium text-slate-600 sm:inline-flex">
                    <Icon icon="mdi:link-variant" className="text-[12px]" aria-hidden />
                    Copy link
                  </span>
                </motion.span>
              ) : accepted ? null : (
                <motion.span key="rsvp" exit={{ opacity: 0 }} className="flex items-center gap-1">
                  <span className="inline-flex items-center gap-0.5 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10.5px] font-semibold text-emerald-700">
                    <Icon icon="mdi:check" className="text-[12px]" aria-hidden />
                    Accept
                  </span>
                  <span className="rounded-md border border-rose-200 bg-rose-50 px-2 py-1 text-[10.5px] font-semibold text-rose-700">Decline</span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>
      </Rise>
      {more ? <MeetingListCards show={show} reduce={reduce} /> : null}
    </div>
  );
}

/* ------------------------------- Search ------------------------------- */

const QUERY = "release";
const FILTERS = [
  { icon: "mdi:account-outline", label: "From: Anyone" },
  { icon: "mdi:forum-outline", label: "In: All chats" },
  { icon: "mdi:calendar-month-outline", label: "Last 7 days" },
];

function Marked({ text }) {
  const i = text.toLowerCase().indexOf(QUERY);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="cl-mark">{text.slice(i, i + QUERY.length)}</mark>
      {text.slice(i + QUERY.length)}
    </>
  );
}

const RESULTS = [
  { who: "Sneha Pillai", place: "# Web platform", file: "release-notes-2.8.pdf", icon: "mdi:file-pdf-box", tone: "text-rose-500", time: "Today, 11:08 AM" },
  { who: "Rahul Mehta", place: "# Product launch", text: "Release 2.8 goes out tonight at 9 PM.", time: "Today, 9:45 AM" },
  { who: "Neha Patel", place: "Direct message", file: "release-checklist.xlsx", icon: "mdi:file-excel-box", tone: "text-emerald-600", time: "Yesterday, 6:20 PM" },
  { who: "Vivek Kulkarni", place: "# QA team", text: "Can someone review the release branch before QA?", time: "Yesterday, 2:05 PM" },
  { who: "Meera Iyer", place: "# Design", file: "release-banner.png", icon: "mdi:file-image-outline", tone: "text-amber-500", time: "Mon, 4:12 PM" },
  { who: "Rohan Desai", place: "# Engineering", text: "Release 2.7 retro notes are in the doc.", time: "Sat, 10:30 AM" },
];

/** `more` lists the whole week's matches (for a tall window); the default shows the latest two. */
export function SearchVisual({ more = false }) {
  const rows = more ? RESULTS : RESULTS.slice(0, 2);
  const [ref, show, reduce] = useShown(0.45);
  const [n, setN] = useState(reduce ? QUERY.length : 0);
  useEffect(() => {
    if (!show || reduce) return undefined;
    let i = 0;
    let t = 0;
    const start = setTimeout(() => {
      t = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= QUERY.length) clearInterval(t);
      }, 95);
    }, 350);
    return () => {
      clearTimeout(start);
      clearInterval(t);
    };
  }, [show, reduce]);
  const typed = reduce ? QUERY : QUERY.slice(0, n);
  const ready = reduce || n >= QUERY.length;
  const results = useAfter(ready, 900, reduce);

  return (
    <div ref={ref} className="flex h-full flex-col gap-2">
      <div className="flex h-9 items-center gap-2 rounded-xl border border-[#0078d4] bg-white px-3">
        <Icon icon="mdi:magnify" className="text-[16px] text-slate-400" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-[12px] text-slate-800">
          {typed}
          {!ready ? <span className="hf-caret text-[#0078d4]" aria-hidden /> : null}
          {!typed ? <span className="text-slate-400">Search messages, files, people, menus…</span> : null}
        </span>
      </div>
      <div className="flex flex-wrap gap-1">
        {FILTERS.map((f, i) => (
          <motion.span
            key={f.label}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.35, delay: i * 0.12, ease: HF_EASE }}
            className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-medium text-[#005a9e]"
          >
            <Icon icon={f.icon} className="text-[11px]" aria-hidden />
            {f.label}
          </motion.span>
        ))}
      </div>
      <div className="mt-0.5 flex-1 overflow-hidden rounded-xl border border-slate-200/80 bg-white p-2">
        <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">{results ? `Messages · ${rows.length}` : "Messages"}</p>
        <ul className="mt-1 space-y-1">
          {rows.map((r, i) => (
            <motion.li
              key={r.time}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={results ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, delay: i * 0.1, ease: HF_EASE }}
              className="flex items-start gap-2 rounded-lg px-1.5 py-1.5 even:bg-slate-50"
            >
              <Av name={r.who} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[10.5px]">
                  <span className="shrink-0 font-semibold text-slate-800">{r.who}</span>
                  <span className="truncate text-slate-400">
                    {r.place} · {r.time}
                  </span>
                </span>
                {r.file ? (
                  <span className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-slate-700">
                    <Icon icon={r.icon} className={`shrink-0 text-[13px] ${r.tone}`} aria-hidden />
                    <Marked text={r.file} />
                  </span>
                ) : (
                  <span className="mt-0.5 block truncate text-[11px] text-slate-700">
                    <Marked text={r.text} />
                  </span>
                )}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------- Activity ------------------------------- */

const ACTIVITY = [
  { who: "Neha Patel", act: "added you to", place: "Pune office", time: "Yesterday", icon: "mdi:account-multiple-plus-outline" },
  { who: "Rahul Mehta", act: "replied to a thread in", place: "Web platform", time: "1:48 PM", icon: "mdi:message-reply-text-outline", quote: "Fixed. Can you re-check on staging?" },
  { who: "Priya Shah", act: "reacted 👍 to your message in", place: "Web platform", time: "1:52 PM", icon: "mdi:emoticon-happy-outline" },
  { who: "Sneha Pillai", act: "mentioned you in", place: "Web platform", time: "2:05 PM", icon: "mdi:at", quote: "Can you take the payslip PDF fix?" },
];

export function ActivityVisual() {
  const [ref, show, reduce] = useShown(0.45);
  const [count, setCount] = useState(reduce ? ACTIVITY.length : 1);
  useEffect(() => {
    if (!show || reduce) return undefined;
    let n = 1;
    const t = setInterval(() => {
      n += 1;
      setCount(n);
      if (n >= ACTIVITY.length) clearInterval(t);
    }, 850);
    return () => clearInterval(t);
  }, [show, reduce]);
  const items = ACTIVITY.slice(0, reduce ? ACTIVITY.length : count).reverse();
  return (
    <div ref={ref} className="flex h-full flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="text-[11.5px] font-semibold text-slate-800">Activity</span>
        <Swap k={items.length} className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0078d4] px-1 text-[9px] font-bold tabular-nums text-white">
          {items.length}
        </Swap>
        <span className="ml-auto flex gap-1">
          {["All", "Mentions", "Threads", "Reactions"].map((f) => (
            <span
              key={f}
              className={`hidden rounded-full border px-1.5 py-0.5 text-[9.5px] font-medium first:inline-block sm:inline-block ${
                f === "All" ? "border-sky-200 bg-sky-50 text-[#0078d4]" : "border-slate-200 bg-white text-slate-500"
              }`}
            >
              {f}
            </span>
          ))}
        </span>
      </div>
      <ul className="flex-1 space-y-1.5 overflow-hidden">
        <AnimatePresence initial={false}>
          {items.map((a, i) => (
            <motion.li
              key={a.who}
              layout="position"
              initial={reduce ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: HF_EASE }}
              className={`flex items-start gap-2 rounded-xl border px-2 py-1.5 ${i === 0 ? "border-sky-200 bg-sky-50/60" : "border-slate-200/80 bg-white"}`}
            >
              <span className="relative">
                <Av name={a.who} size="h-7 w-7 text-[11px]" />
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#0078d4] ring-1 ring-slate-200" aria-hidden>
                  <Icon icon={a.icon} className="text-[10px]" />
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[10.5px] text-slate-600">
                  <span className="font-semibold text-slate-800">{a.who}</span> {a.act} <span className="font-semibold text-slate-800">{a.place}</span>
                </span>
                {a.quote ? <span className="block truncate text-[10.5px] text-slate-500">{a.quote}</span> : null}
              </span>
              <span className="shrink-0 text-[9.5px] text-slate-400">{a.time}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

/* ---------------------------- Files & links ---------------------------- */

const FILES = [
  { name: "release-notes-2.8.pdf", meta: "PDF · 860 KB", icon: "mdi:file-pdf-box", cls: "border-rose-200/80 bg-rose-50 text-rose-600" },
  { name: "regression-report-dec.xlsx", meta: "XLSX · 48 KB", icon: "mdi:file-excel-box", cls: "border-emerald-200/80 bg-emerald-50 text-emerald-600" },
  { name: "sprint-demo.mp4", meta: "MP4 · 18.2 MB", icon: "mdi:video-outline", cls: "border-sky-200/80 bg-sky-50 text-sky-600" },
  { name: "onboarding-checklist.docx", meta: "DOCX · 96 KB", icon: "mdi:file-word-box", cls: "border-blue-200/80 bg-blue-50 text-blue-600" },
];

export function FilesVisual() {
  const [ref, show, reduce] = useShown(0.45);
  const fetching = useAfter(show, 1200, reduce);
  const saved = useAfter(show, 2500, reduce);
  return (
    <div ref={ref} className="flex h-full flex-col gap-2">
      <div className="flex gap-1 overflow-hidden">
        {["Messages", "Files & links", "Pins"].map((t) => (
          <span
            key={t}
            className={`shrink-0 rounded-lg border px-2 py-0.5 text-[10.5px] font-semibold ${
              t === "Files & links" ? "border-sky-300 bg-white text-[#0078d4] shadow-xs" : "border-slate-200 bg-white text-slate-500"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="flex h-8 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] text-slate-400">
        <Icon icon="mdi:magnify" className="text-[14px]" aria-hidden />
        Search files by name...
      </div>
      <ul className="space-y-1.5">
        {FILES.map((f, i) => (
          <motion.li
            key={f.name}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.08, ease: HF_EASE }}
            className={`relative flex items-center gap-2.5 overflow-hidden rounded-xl border bg-white px-2.5 py-1.5 transition-colors duration-300 ${
              i === 0 && fetching ? "border-sky-200" : "border-slate-200/80"
            }`}
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${f.cls}`} aria-hidden>
              <Icon icon={f.icon} className="text-[15px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11.5px] font-medium text-slate-800">{f.name}</span>
              <span className="block truncate text-[10px] text-slate-400">{f.meta}</span>
            </span>
            <span className="flex shrink-0 items-center gap-2 text-slate-400" aria-hidden>
              <Icon icon="mdi:eye-outline" className="text-[14px]" />
              {i === 0 && saved ? (
                <Icon icon="mdi:check-circle" className="text-[14px] text-[#0078d4]" />
              ) : (
                <Icon icon="mdi:download-outline" className="text-[14px]" />
              )}
            </span>
            {i === 0 ? (
              <motion.span
                className="absolute inset-x-0 bottom-0 block h-[2px] origin-left bg-[#0078d4]"
                initial={reduce ? false : { scaleX: 0, opacity: 1 }}
                animate={fetching ? { scaleX: 1, opacity: saved ? 0 : 1 } : undefined}
                transition={{ scaleX: { duration: 1.2, ease: "easeInOut" }, opacity: { duration: 0.4 } }}
                aria-hidden
              />
            ) : null}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------- Polls ------------------------------- */

const POLL = [
  { text: "Lonavala", votes: 21 },
  { text: "Goa", votes: 12 },
  { text: "Udaipur", votes: 5 },
];

export function PollVisual() {
  const [ref, show, reduce] = useShown(0.45);
  const voted = useAfter(show, 1700, reduce);
  const votes = POLL.map((o, i) => o.votes + (voted && i === 0 ? 1 : 0));
  const total = votes.reduce((a, b) => a + b, 0);
  return (
    <div ref={ref} className="flex h-full flex-col justify-center">
      <Rise show={show} reduce={reduce} y={10} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 bg-sky-50/50 px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-0.5 shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/90">
              <Icon icon="mdi:poll" className="text-[14px] text-[#0078d4]" aria-hidden />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0078d4]">Poll</span>
            </span>
            <Swap k={total} className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold tabular-nums text-slate-600 ring-1 ring-slate-200/90">
              {total} votes
            </Swap>
          </div>
          <p className="mt-2 text-[13px] font-bold leading-snug text-slate-900">Year-end offsite: where should we go?</p>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-lg border border-amber-200/90 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-900">
            <Icon icon="mdi:clock-outline" className="text-[11px] text-amber-600" aria-hidden />
            Vote before Fri, 18 Dec, 6:00 PM
          </span>
        </div>
        <div className="space-y-1.5 p-2.5">
          {POLL.map((o, i) => {
            const pct = Math.round((votes[i] / total) * 100);
            const mine = voted && i === 0;
            return (
              <div
                key={o.text}
                className={`relative overflow-hidden rounded-xl border transition-colors duration-300 ${mine ? "border-[#0078d4] bg-sky-50/30" : "border-slate-200/80"}`}
              >
                <motion.span
                  className={`absolute inset-y-0 left-0 block w-full origin-left ${mine ? "bg-sky-200/50" : "bg-slate-200/50"}`}
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={show ? { scaleX: pct / 100 } : undefined}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: HF_EASE }}
                  aria-hidden
                />
                <span className="relative flex items-center gap-2 px-2.5 py-1.5">
                  <span
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                      mine ? "border-[#0078d4] bg-[#0078d4] text-white" : "border-slate-300 bg-white"
                    }`}
                    aria-hidden
                  >
                    {mine ? <Icon icon="mdi:check" className="text-[10px]" /> : null}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[11.5px] font-semibold text-slate-800">{o.text}</span>
                  <span className="text-[10.5px] font-bold tabular-nums text-slate-700">{pct}%</span>
                  <span className="text-[9.5px] tabular-nums text-slate-500">({votes[i]})</span>
                </span>
              </div>
            );
          })}
        </div>
        <p className="flex items-center gap-1.5 border-t border-slate-100 bg-slate-50/70 px-3 py-1.5 text-[10px] text-slate-500">
          <Av name="Aarav Sharma" size="h-4 w-4 text-[8px]" />
          Aarav Sharma · Pune office
        </p>
      </Rise>
    </div>
  );
}

/* --------------------------- Threads, pins, Saved --------------------------- */

const REPLIES = [
  { who: "Vivek Kulkarni", text: "Smoke tests are green on staging." },
  { who: "Rahul Mehta", text: "Date picker fix is merged ✅" },
];

export function ThreadsVisual() {
  const [ref, show, reduce] = useShown(0.45);
  const pinned = useAfter(show, 900, reduce);
  const saved = useAfter(show, 1500, reduce);
  const opened = useAfter(show, 2200, reduce);
  return (
    <div ref={ref} className="flex h-full flex-col gap-2">
      <Rise show={show} reduce={reduce} y={8} className="flex gap-2">
        <Av name="Sneha Pillai" size="h-7 w-7 text-[11px]" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 pb-0.5 text-[9.5px] font-medium text-[#0078d4]">
            <span className="inline-flex items-center gap-0.5 rounded-md px-1 py-0.5">
              <Icon icon="mdi:message-reply-outline" className="text-[11px]" aria-hidden />
              Thread
            </span>
            <span className={`inline-flex items-center gap-0.5 rounded-md px-1 py-0.5 transition-colors duration-300 ${pinned ? "bg-[#deeefa]" : ""}`}>
              <Icon icon="mdi:pin-outline" className="text-[11px]" aria-hidden />
              {pinned ? "Unpin" : "Pin"}
            </span>
            <span className={`inline-flex items-center gap-0.5 rounded-md px-1 py-0.5 transition-colors duration-300 ${saved ? "bg-[#deeefa]" : ""}`}>
              <Icon icon={saved ? "mdi:bookmark-check" : "mdi:bookmark-outline"} className="text-[11px]" aria-hidden />
              {saved ? "Saved" : "Save"}
            </span>
          </div>
          <div className="rounded-2xl rounded-bl-md border border-gray-200 bg-white px-2 py-1.5 shadow-xs">
            <p className="text-[11px] font-semibold text-slate-800">Sneha Pillai</p>
            <p className="text-[11.5px] text-slate-700">Release 2.8 goes out tonight at 9 PM. QA sign-off by 6, please.</p>
            <p className="mt-1 flex items-center justify-end gap-1.5 text-[9.5px] text-slate-500">
              <AnimatePresence>
                {pinned ? (
                  <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 170, damping: 26 }}>
                    <Icon icon="mdi:pin" className="text-[11px] text-amber-500" aria-hidden />
                  </motion.span>
                ) : null}
              </AnimatePresence>
              <AnimatePresence>
                {saved ? (
                  <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 170, damping: 26 }}>
                    <Icon icon="mdi:bookmark" className="text-[11px] text-[#0078d4]" aria-hidden />
                  </motion.span>
                ) : null}
              </AnimatePresence>
              9:45 AM
            </p>
          </div>
          <p className="mt-1 inline-flex items-center gap-1.5 border-l-2 border-[rgba(0,120,212,0.4)] py-0.5 pl-2 text-[10.5px] font-semibold text-[#0078d4]">
            <Icon icon="mdi:message-reply-text-outline" className="text-[12px]" aria-hidden />
            {REPLIES.length} replies
          </p>
        </div>
      </Rise>
      <motion.div
        initial={reduce ? false : { opacity: 0, x: 24 }}
        animate={opened ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.5, ease: HF_EASE }}
        className="mt-auto rounded-xl border border-slate-200/80 bg-white p-2"
      >
        <p className="flex items-center justify-between px-0.5 pb-1 text-[10.5px] font-semibold text-slate-800">
          Thread
          <span className="text-[9.5px] font-normal text-slate-400">Web platform</span>
        </p>
        <ul className="space-y-1">
          {REPLIES.map((r) => (
            <li key={r.who} className="flex items-start gap-1.5 rounded-lg bg-slate-50 px-1.5 py-1">
              <Av name={r.who} size="h-5 w-5 text-[9px]" />
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold text-slate-800">{r.who}</span>
                <span className="block truncate text-[10.5px] text-slate-600">{r.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

/* ------------------------------- Broadcast ------------------------------- */

const LEADS = ["Sneha Pillai", "Vivek Kulkarni", "Rahul Mehta", "Neha Patel", "Kabir Malhotra", "Meera Iyer", "Rohan Desai", "Priya Shah"];

export function BroadcastVisual() {
  const [ref, show, reduce] = useShown(0.45);
  const sent = useAfter(show, 700, reduce);
  const [read, setRead] = useState(reduce ? 6 : 0);
  useEffect(() => {
    if (!sent || reduce) return undefined;
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      setRead(n);
      if (n >= 6) clearInterval(t);
    }, 380);
    return () => clearInterval(t);
  }, [sent, reduce]);
  return (
    <div ref={ref} className="flex h-full flex-col gap-2">
      <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-2.5 py-1.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-200/80 bg-blue-50 text-[#0078d4]" aria-hidden>
          <Icon icon="mdi:bullhorn-outline" className="text-[14px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11.5px] font-semibold text-slate-800">Team leads</span>
          <span className="block text-[10px] text-slate-500">{LEADS.length} people</span>
        </span>
        <span className="text-[9.5px] font-medium text-slate-400">Broadcasts</span>
      </div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }}
        animate={sent ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ duration: 0.5, ease: HF_EASE }}
        style={{ transformOrigin: "bottom right" }}
        className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#0078d4] px-2.5 py-1.5 text-[11.5px] text-white shadow-xs"
      >
        Please submit December timesheets by Friday, 18 Dec.
        <span className="mt-0.5 block text-right text-[9.5px] text-[rgba(255,255,255,0.85)]">3:10 PM</span>
      </motion.div>
      <div className="mt-auto rounded-xl border border-slate-200/80 bg-white p-2">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-1.5 text-[10px] font-semibold">
          <span className="border-b-2 border-[#0078d4] pb-1 text-[#0078d4]">
            Read (<span className="tabular-nums">{read}</span>)
          </span>
          <span className="pb-1 text-slate-500">
            Not read yet (<span className="tabular-nums">{LEADS.length - read}</span>)
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {LEADS.map((name, i) => {
            const isRead = i < read;
            return (
              <span key={name} className="relative" title={name}>
                <span className={`block transition-opacity duration-300 ${isRead ? "opacity-100" : "opacity-40"}`}>
                  <Av name={name} size="h-7 w-7 text-[11px]" />
                </span>
                <AnimatePresence>
                  {isRead ? (
                    <motion.span
                      initial={reduce ? false : { opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 170, damping: 26 }}
                      className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[#0078d4] ring-1 ring-slate-200"
                      aria-hidden
                    >
                      <Icon icon="mdi:check-all" className="text-[10px]" />
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Apps ------------------------------- */

const PLATFORMS = [
  { icon: "mdi:microsoft-windows", label: "Windows", note: "Microsoft Store" },
  { icon: "mdi:apple", label: "iPhone", note: "App Store" },
  { icon: "mdi:android", label: "Android", note: "Google Play" },
  { icon: "mdi:web", label: "Web", note: "Any browser" },
];

const SYNC_TEXT = "The iOS build is ready too. Have a look when you're free.";

export function AppsVisual() {
  const [ref, show, reduce] = useShown(0.4);
  const pinged = useAfter(show, 900, reduce);
  const synced = useAfter(show, 1700, reduce);
  const seen = useAfter(show, 2600, reduce);
  return (
    <div ref={ref} className="grid h-full items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
      {/* Windows app */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.55, ease: HF_EASE }}
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_24px_50px_-36px_rgba(15,42,92,0.55)]"
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-3 py-1.5">
          <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-700">
            <Icon icon="mdi:forum-outline" className="text-[13px] text-[#0078d4]" aria-hidden />
            Empayro Connect
          </p>
          <span className="flex items-center gap-2.5 text-slate-400" aria-hidden>
            <Icon icon="mdi:window-minimize" className="text-[12px]" />
            <Icon icon="mdi:window-maximize" className="text-[12px]" />
            <Icon icon="mdi:close" className="text-[12px]" />
          </span>
        </div>
        <div className="grid grid-cols-[110px_minmax(0,1fr)] sm:grid-cols-[140px_minmax(0,1fr)]">
          <ul className="space-y-0.5 border-r border-slate-100 bg-white p-1.5">
            {[
              ["Priya Shah", true],
              ["Aarav Sharma", false],
              ["Meera Iyer", false],
            ].map(([n, on]) => (
              <li key={n} className={`flex items-center gap-1.5 rounded-lg px-1.5 py-1 ${on ? "bg-[#deeefa]" : ""}`}>
                <Av name={n} size="h-5 w-5 text-[9px]" />
                <span className={`truncate text-[10px] font-medium ${on ? "text-[#0078d4]" : "text-slate-700"}`}>{n}</span>
              </li>
            ))}
          </ul>
          <div className="flex min-h-[132px] flex-col justify-end gap-1.5 bg-[#f7f9fc] p-2.5">
            <span className="max-w-[85%] self-end rounded-xl rounded-br-sm bg-[#0078d4] px-2 py-1 text-[10px] text-white">
              Looks great on Android. Checking iOS now.
            </span>
            <AnimatePresence>
              {synced ? (
                <motion.span
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: HF_EASE }}
                  className="max-w-[85%] rounded-xl rounded-bl-sm border border-slate-200 bg-white px-2 py-1 text-[10px] text-slate-700"
                >
                  {SYNC_TEXT}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Phone */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, delay: 0.12, ease: HF_EASE }}
        className="relative mx-auto h-[220px] w-[124px] overflow-hidden rounded-[22px] border-[5px] border-slate-800 bg-[#f7f9fc] shadow-[0_24px_50px_-30px_rgba(15,42,92,0.7)]"
      >
        <span className="absolute left-1/2 top-1 z-20 h-1.5 w-10 -translate-x-1/2 rounded-full bg-slate-800" aria-hidden />
        <AnimatePresence>
          {pinged && !seen ? (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.3 } }}
              transition={{ duration: 0.45, ease: HF_EASE }}
              className="absolute inset-x-1.5 top-4 z-10 rounded-xl bg-white p-1.5 shadow-[0_10px_24px_-12px_rgba(15,23,42,0.5)] ring-1 ring-slate-200"
            >
              <p className="flex items-center gap-1 text-[7.5px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                <Icon icon="mdi:forum" className="text-[9px] text-[#0078d4]" aria-hidden />
                Connect · now
              </p>
              <p className="mt-0.5 text-[8.5px] font-semibold text-slate-800">Priya Shah</p>
              <p className="line-clamp-2 text-[8px] leading-tight text-slate-600">{SYNC_TEXT}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-1 border-b border-slate-200 bg-white px-2 pb-1.5 pt-4">
            <Icon icon="mdi:arrow-left" className="text-[10px] text-slate-500" aria-hidden />
            <span className="truncate text-[9px] font-semibold text-slate-800">Priya Shah</span>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-1 p-1.5">
            <span className="max-w-[90%] self-end rounded-lg rounded-br-sm bg-[#0078d4] px-1.5 py-1 text-[8px] leading-tight text-white">
              Looks great on Android. Checking iOS now.
            </span>
            <AnimatePresence>
              {synced ? (
                <motion.span
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: HF_EASE }}
                  className="max-w-[90%] rounded-lg rounded-bl-sm border border-slate-200 bg-white px-1.5 py-1 text-[8px] leading-tight text-slate-700"
                >
                  {SYNC_TEXT}
                </motion.span>
              ) : null}
            </AnimatePresence>
            <span className={`self-end text-[7.5px] font-medium transition-colors duration-300 ${seen ? "text-[#0078d4]" : "text-slate-400"}`}>
              {seen ? "Seen" : "Delivered"}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Where it runs */}
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:col-span-2">
        {PLATFORMS.map((p, i) => (
          <motion.li
            key={p.label}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: 0.25 + i * 0.08, ease: HF_EASE }}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-2.5 py-2"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-700 ring-1 ring-slate-200" aria-hidden>
              <Icon icon={p.icon} className="text-[15px]" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[11.5px] font-semibold text-slate-800">{p.label}</span>
              <span className="block truncate text-[10px] text-slate-500">{p.note}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------- section ------------------------------- */

