"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@iconify/react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { HF_EASE } from "./tokens";
import { avatarInitial } from "@/lib/avatar";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/*
 * "Try Connect right here." The Connect page's signature (02): a working mini Empayro Connect
 * that runs only in this page (no network calls, nothing stored). It is laid out like the real
 * Connect app: the dark side rail, the browser-style workspace tabs (All · DMs · Groups ·
 * Scheduled), the inbox with its All / Unread / Read filter and Favorites / Groups / Direct
 * messages sections, the conversation header with the Connect call pill, the Messages · Files &
 * links · Pins tabs, the bubbles with their hover actions (React, Pin), the quick reactions
 * 👍 ❤️ 😂 😮, read receipts (one tick Sent, two Delivered, blue Seen), "… is typing…" and the
 * composer whose split Send button schedules a message ("Tomorrow at 9:00 AM" / "Monday at
 * 9:00 AM"). The company-wide General group has "Only host can message" on, as HR uses it.
 */

const ME = "me";

// Avatar colours come from the app's own avatar palette.
const PEOPLE = {
  priya: { name: "Priya Shah", role: "UI engineer", color: "#0F766E", presence: "online" },
  sneha: { name: "Sneha Pillai", role: "Frontend lead", color: "#9D174D" },
  vivek: { name: "Vivek Kulkarni", role: "QA & DevOps lead", color: "#334155" },
  rahul: { name: "Rahul Mehta", role: "Frontend engineer", color: "#2563EB" },
  aarav: { name: "Aarav Sharma", role: "HR Admin", color: "#B45309", presence: "online" },
  neha: { name: "Neha Patel", role: "HR operations lead", color: "#0369A1" },
  kabir: { name: "Kabir Malhotra", role: "Sales executive", color: "#C2410C" },
  meera: { name: "Meera Iyer", role: "Finance Manager", color: "#15803D", presence: "away" },
  rohan: {
    name: "Rohan Desai",
    role: "Head of Engineering",
    color: "#1D4E89",
    presence: "online",
    status: { emoji: "📅", text: "In a meeting" },
  },
};

const rx = (e, n, mine = false) => ({ e, n, mine });
const msg = (id, from, text, time, extra = {}) => ({ id, from, text, time, reactions: [], ...extra });

const CONVOS = [
  {
    id: "priya",
    kind: "dm",
    who: "priya",
    favorite: true,
    messages: [
      msg("p1", "priya", "Morning! The new attendance screen is on staging.", "10:05 AM"),
      msg("p2", "priya", "Could you check it on your phone before the 4:30 review?", "10:06 AM"),
      msg("p3", ME, "On it. Is the dark mode fix in this build?", "10:12 AM", { status: "seen" }),
      msg("p4", "priya", "Yes, and the date picker bug Rahul found is fixed too.", "10:14 AM", {
        reactions: [rx("👍", 1, true)],
      }),
      msg("p5", "priya", "", "10:15 AM", { file: { name: "attendance-v2-screens.pdf", type: "pdf", size: "2.4 MB" } }),
      msg("p6", ME, "Looks great on Android. Checking iOS now.", "10:21 AM", { status: "seen" }),
    ],
    live: ["priya", "The iOS build is ready too. Have a look when you're free."],
    replies: [
      ["priya", "Perfect, thanks!"],
      ["priya", "Noted. Adding it to the release notes."],
      ["priya", "Sure, give me ten minutes."],
      ["priya", "Done ✅ Refresh staging and check once."],
      ["priya", "Sounds good. See you at the 4:30 review."],
    ],
  },
  {
    id: "general",
    kind: "group",
    name: "General",
    icon: "mdi:pound",
    members: 120,
    hostOnly: true,
    unread: 1,
    messages: [
      msg("g1", "aarav", "Office closed on Friday, 25 Dec. Enjoy the long weekend. We're back on Monday, 28 Dec.", "9:30 AM", {
        pinned: true,
        reactions: [rx("👍", 48), rx("❤️", 31)],
      }),
      msg("g2", "aarav", "November payslips are out. Download yours from EMPAYRO.", "9:32 AM", {
        reactions: [rx("👍", 36), rx("❤️", 12)],
      }),
      msg("g3", "aarav", "Holiday list for 2027 is here.", "10:48 AM", {
        file: { name: "Holiday list 2027.pdf", type: "pdf", size: "312 KB" },
        reactions: [rx("😮", 4), rx("👍", 22)],
      }),
      msg("g4", "aarav", "Year-end offsite: Lonavala or Goa? The poll closes on Friday, so vote if you haven't yet.", "11:40 AM", {
        reactions: [rx("👍", 19), rx("😂", 3)],
      }),
    ],
    replies: [],
  },
  {
    id: "web",
    kind: "group",
    name: "Web platform",
    icon: "mdi:account-group-outline",
    members: 38,
    unread: 3,
    messages: [
      msg("w1", "sneha", "Release 2.8 goes out tonight at 9 PM. QA sign-off by 6, please.", "9:45 AM", { pinned: true }),
      msg("w2", "vivek", "Regression is green ✅ Two minor UI issues logged on the board.", "10:30 AM", {
        file: { name: "regression-report-dec.xlsx", type: "sheet", size: "48 KB" },
        reactions: [rx("👍", 4)],
      }),
      msg("w3", "rahul", "I'll take the date picker one.", "10:34 AM"),
      msg("w4", ME, "I'll take the other: payslip PDF spacing.", "10:40 AM", { status: "seen" }),
      msg("w5", "sneha", "", "11:08 AM", { file: { name: "release-notes-2.8.pdf", type: "pdf", size: "860 KB" } }),
      msg("w6", "sneha", "Release notes for review. Comments by 3 PM, please.", "11:09 AM"),
      msg("w7", "vivek", "Staging is frozen from 5 PM.", "11:15 AM"),
    ],
    replies: [
      ["sneha", "Thanks! Tag me when it's merged."],
      ["vivek", "Noted. I'll re-run the smoke tests after."],
      ["rahul", "+1, makes sense."],
      ["sneha", "Great. Let's close this before 6."],
    ],
  },
  {
    id: "pune",
    kind: "group",
    name: "Pune office",
    icon: "mdi:account-group-outline",
    members: 46,
    messages: [
      msg("u1", "neha", "Please welcome Kabir Malhotra and Ritika Sen, who join the Pune office today 👋", "9:10 AM", {
        reactions: [rx("❤️", 22), rx("👍", 15)],
      }),
      msg("u2", "kabir", "Thank you, everyone! Glad to be here.", "9:24 AM", { reactions: [rx("❤️", 6)] }),
      msg("u3", "neha", "Lunch for the new joiners at 1:30 PM in the cafeteria, 3rd floor. All welcome!", "12:10 PM", {
        reactions: [rx("👍", 9)],
      }),
    ],
    replies: [
      ["neha", "See you there 🙂"],
      ["kabir", "Thanks! See you at lunch."],
      ["neha", "Noted!"],
    ],
  },
  {
    id: "aarav",
    kind: "dm",
    who: "aarav",
    messages: [
      msg("a1", "aarav", "Hi! Your leave for 24 Dec is approved ✅", "9:50 AM"),
      msg("a2", ME, "Thank you, Aarav!", "9:52 AM", { status: "seen", reactions: [rx("❤️", 1)] }),
      msg("a3", "aarav", "Have a great break 🙂", "9:53 AM"),
    ],
    replies: [
      ["aarav", "Happy to help!"],
      ["aarav", "Sure. I'll check and get back to you today."],
      ["aarav", "Noted. I'll update it in EMPAYRO."],
    ],
  },
  {
    id: "meera",
    kind: "dm",
    who: "meera",
    unread: 1,
    messages: [
      msg("e1", ME, "Hi Meera, I've submitted the bills for the Mumbai client visit.", "10:02 AM", { status: "seen" }),
      msg("e2", "meera", "Your expense claim for ₹2,480 is approved ✅ Please keep the original bills till the audit.", "11:18 AM"),
    ],
    replies: [
      ["meera", "Sure, will do."],
      ["meera", "Thanks. I'll check and confirm by evening."],
      ["meera", "Noted 👍"],
    ],
  },
  {
    id: "rohan",
    kind: "dm",
    who: "rohan",
    messages: [
      msg("r1", "rohan", "Can we move the release review to 4:30 PM?", "10:50 AM"),
      msg("r2", ME, "Works for me.", "10:52 AM", { status: "seen" }),
      msg("r3", "rohan", "Updated the invite. Bring the crash-free numbers from last week.", "10:53 AM", {
        reactions: [rx("👍", 1, true)],
      }),
    ],
    replies: [
      ["rohan", "👍"],
      ["rohan", "Great, thanks."],
      ["rohan", "Let's discuss it at the review."],
    ],
  },
];

const CONVO = Object.fromEntries(CONVOS.map((c) => [c.id, c]));

const QUICK = ["👍", "❤️", "😂", "😮"];
const PRESETS = ["Tomorrow at 9:00 AM", "Monday at 9:00 AM"];
const SCHEDULE_HINT = "Can we do a quick retro on the release?";

// The app's browser-style workspace tabs (the ones this demo can show).
const WORKSPACES = [
  { id: "all", label: "All", icon: "mdi:home-outline", iconOn: "mdi:home" },
  { id: "dms", label: "DMs", icon: "mdi:message-text-outline", iconOn: "mdi:message-text" },
  { id: "groups", label: "Groups", icon: "mdi:account-group-outline", iconOn: "mdi:account-group" },
  { id: "threads", label: "Threads", icon: "mdi:message-reply-text-outline", iconOn: "mdi:message-reply-text" },
  { id: "saved", label: "Saved", icon: "mdi:bookmark-outline", iconOn: "mdi:bookmark" },
  { id: "scheduled", label: "Scheduled", icon: "mdi:calendar-clock-outline", iconOn: "mdi:calendar-clock" },
  { id: "broadcast", label: "Broadcast", icon: "mdi:bullhorn-outline", iconOn: "mdi:bullhorn" },
];

// Tabs with their own pane (the rest share the chat view).
const PANE_TABS = ["threads", "saved", "scheduled", "broadcast"];

const READ_FILTERS = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "read", label: "Read" },
];

// The app's side rail, with its own icon colours. Decorative here.
const RAIL = [
  { label: "Chat", icon: "mdi:forum-outline", tone: "#7DD3FC", active: true },
  { label: "Activity", icon: "mdi:bell-ring-outline", tone: "#60A5FA" },
  { label: "Files", icon: "mdi:file-multiple-outline", tone: "#F59E0B" },
  { label: "Call history", icon: "mdi:phone-log-outline", tone: "#F97316" },
  { label: "Meetings", icon: "mdi:video-outline", tone: "#A78BFA" },
  { label: "Reminders", icon: "mdi:alarm", tone: "#FBBF24" },
  { label: "To-dos", icon: "mdi:checkbox-marked-circle-outline", tone: "#22C55E" },
];

// Composer tools as the app shows them (decorative in this demo).
const COMPOSER_TOOLS = [
  { title: "Attach or create", icon: "mdi:plus" },
  { title: "Formatting", icon: "mdi:format-letter-case" },
  { title: "Emoji", icon: "mdi:emoticon-outline" },
  { title: "Mention someone", icon: "mdi:at" },
  { title: "Create a poll", icon: "mdi:poll" },
];

const TABS = [
  { id: "messages", label: "Messages", icon: "mdi:message-text-outline" },
  { id: "files", label: "Files & links", icon: "mdi:file-document-outline" },
  { id: "pins", label: "Pins", icon: "mdi:pin-outline" },
];

const TRY = [
  { key: "send", label: "Send a message", short: "Send", icon: "mdi:send-outline" },
  { key: "react", label: "React", short: "React", icon: "mdi:emoticon-happy-outline" },
  { key: "search", label: "Search", short: "Search", icon: "mdi:magnify" },
  { key: "schedule", label: "Schedule", short: "Schedule", icon: "mdi:calendar-clock-outline" },
];

const FILE_TYPES = {
  pdf: { label: "PDF", icon: "mdi:file-pdf-box", cls: "border-rose-200/80 bg-rose-50 text-rose-600" },
  sheet: { label: "XLSX", icon: "mdi:file-excel-box", cls: "border-emerald-200/80 bg-emerald-50 text-emerald-600" },
};

const SECTION_TONE = {
  favorites: "border-amber-300/80 bg-amber-100/80 text-amber-700",
  default: "border-blue-200 bg-[#deeefa] text-[#0078d4]",
};

const STATUS_RANK = { sent: 0, delivered: 1, seen: 2 };

/* ------------------------------ helpers ------------------------------ */

const titleOf = (c) => (c.kind === "dm" ? PEOPLE[c.who].name : c.name);
const senderName = (from) => (from === ME ? "You" : PEOPLE[from].name);

const fmtClock = (mins) => {
  const h24 = Math.floor(mins / 60) % 24;
  const h = h24 % 12 || 12;
  return `${h}:${String(mins % 60).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
};

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const matchesQuery = (m, q) =>
  Boolean(q) && (m.text.toLowerCase().includes(q) || Boolean(m.file && m.file.name.toLowerCase().includes(q)));

const findLast = (list, test) => {
  for (let i = list.length - 1; i >= 0; i -= 1) if (test(list[i])) return list[i];
  return null;
};

function previewOf(t) {
  const last = t.messages[t.messages.length - 1];
  if (!last) return "";
  const body = last.text || (last.file ? last.file.name : "");
  return last.from === ME ? `You: ${body}` : body;
}

/* ------------------------------ state ------------------------------ */

const patch = (threads, id, p) => ({ ...threads, [id]: { ...threads[id], ...p } });
const mapMessages = (threads, id, fn) => patch(threads, id, { messages: threads[id].messages.map(fn) });

function initState() {
  return {
    active: "priya",
    favorites: CONVOS.filter((c) => c.favorite).map((c) => c.id),
    threads: Object.fromEntries(
      CONVOS.map((c) => [
        c.id,
        { messages: c.messages, unread: c.unread || 0, draft: "", scheduled: [], typing: null, divider: null },
      ]),
    ),
  };
}

function reducer(state, a) {
  const t = state.threads[a.id];
  switch (a.type) {
    case "open":
      if (state.active === a.id) return state;
      return {
        ...state,
        active: a.id,
        threads: patch(state.threads, a.id, {
          unread: 0,
          divider: t.unread ? t.messages.length - t.unread : null,
        }),
      };
    case "draft":
      return { ...state, threads: patch(state.threads, a.id, { draft: a.text }) };
    case "send":
      return { ...state, threads: patch(state.threads, a.id, { messages: [...t.messages, a.msg], draft: "" }) };
    case "status":
      return {
        ...state,
        threads: mapMessages(state.threads, a.id, (m) =>
          m.id === a.msgId && STATUS_RANK[a.status] > STATUS_RANK[m.status] ? { ...m, status: a.status } : m,
        ),
      };
    case "seen":
      return {
        ...state,
        threads: mapMessages(state.threads, a.id, (m) => (m.from === ME && m.status !== "seen" ? { ...m, status: "seen" } : m)),
      };
    case "typing":
      return t.typing === a.who ? state : { ...state, threads: patch(state.threads, a.id, { typing: a.who }) };
    case "receive":
      return {
        ...state,
        threads: patch(state.threads, a.id, {
          messages: [...t.messages.map((m) => (m.from === ME && m.status !== "seen" ? { ...m, status: "seen" } : m)), a.msg],
          typing: null,
          unread: state.active === a.id ? 0 : t.unread + 1,
        }),
      };
    case "react":
      return {
        ...state,
        threads: mapMessages(state.threads, a.id, (m) => {
          if (m.id !== a.msgId) return m;
          const had = m.reactions.find((r) => r.e === a.e);
          let reactions;
          if (!had) reactions = [...m.reactions, rx(a.e, 1, true)];
          else if (had.mine) reactions = m.reactions.map((r) => (r.e === a.e ? { ...r, n: r.n - 1, mine: false } : r)).filter((r) => r.n > 0);
          else reactions = m.reactions.map((r) => (r.e === a.e ? { ...r, n: r.n + 1, mine: true } : r));
          return { ...m, reactions };
        }),
      };
    case "pin":
      return { ...state, threads: mapMessages(state.threads, a.id, (m) => (m.id === a.msgId ? { ...m, pinned: !m.pinned } : m)) };
    case "schedule":
      return {
        ...state,
        threads: patch(state.threads, a.id, { scheduled: [...t.scheduled, a.item], draft: "" }),
      };
    case "unschedule":
      return {
        ...state,
        threads: patch(state.threads, a.id, { scheduled: t.scheduled.filter((s) => s.id !== a.itemId) }),
      };
    case "favorite":
      return {
        ...state,
        favorites: state.favorites.includes(a.id) ? state.favorites.filter((f) => f !== a.id) : [...state.favorites, a.id],
      };
    default:
      return state;
  }
}

/* ------------------------------ small pieces ------------------------------ */

function Highlight({ text, q, mine }) {
  if (!q) return text;
  const parts = text.split(new RegExp(`(${escapeRe(q)})`, "ig"));
  return parts.map((p, i) =>
    i % 2 ? (
      <mark key={i} className={mine ? "cl-mark-mine" : "cl-mark"}>
        {p}
      </mark>
    ) : (
      p
    ),
  );
}

// The app's avatar: a solid circle with one initial, and a presence dot for direct chats.
function Avatar({ who, size = "xs", showStatus = false }) {
  const p = PEOPLE[who];
  const box = size === "xs" ? "h-6 w-6 text-[10px]" : "h-8 w-8 text-[12px]";
  const dot = size === "xs" ? "h-2 w-2 border-[1.5px]" : "h-2.5 w-2.5 border-2";
  const presence = p.presence || "offline";
  const tone =
    presence === "online" ? "border-white bg-[#5cb400]" : presence === "away" ? "border-slate-500 bg-white" : "border-white bg-slate-400";
  return (
    <span className={`relative inline-flex shrink-0 ${box}`} aria-hidden>
      <span
        className="flex h-full w-full select-none items-center justify-center rounded-full font-semibold text-white"
        style={{ backgroundColor: p.color }}
      >
        {avatarInitial(p.name)}
      </span>
      {showStatus ? <span className={`absolute bottom-0 right-0 box-border rounded-full ${dot} ${tone}`} /> : null}
    </span>
  );
}

function ConvoAvatar({ c, size = "xs" }) {
  if (c.kind === "dm") return <Avatar who={c.who} size={size} showStatus />;
  const box = size === "xs" ? "h-6 w-6" : "h-8 w-8";
  return (
    <span
      className={`flex ${box} shrink-0 items-center justify-center rounded-full border border-blue-200/80 bg-blue-50 text-[#0078d4]`}
      aria-hidden
    >
      <Icon icon={c.icon} className={size === "xs" ? "text-[13px]" : "text-[16px]"} />
    </span>
  );
}

function Count({ n, tone = "total" }) {
  return (
    <span
      className={`inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full px-1 text-[9px] font-bold leading-none tabular-nums ${
        tone === "unread" ? "bg-[#0078d4] text-white" : "bg-[#deeefa] text-[#0078d4] ring-1 ring-[#B8D9F0]"
      }`}
    >
      {n}
    </span>
  );
}

function Ticks({ status, animateIn }) {
  const double = status !== "sent";
  const color = status === "seen" ? "#7dd3fc" : status === "delivered" ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.55)";
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={status === "seen" ? 2.6 : 2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ stroke: color, transition: "stroke 0.35s ease" }}
      aria-hidden
    >
      <motion.polyline
        points="2 11.5 7 16.5 17 6.5"
        initial={false}
        animate={{ x: double ? 0 : 2.5 }}
        transition={{ duration: 0.3, ease: HF_EASE }}
      />
      {double ? (
        <motion.polyline
          points="7 11.5 12 16.5 22 6.5"
          initial={animateIn ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      ) : null}
    </svg>
  );
}

function StatusLabel({ status }) {
  const text = status === "seen" ? "Seen" : status === "delivered" ? "Delivered" : "Sent";
  return (
    <span className="mt-1 block h-4 px-1 text-right text-[10.5px] font-medium text-slate-400">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={text}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={{ duration: 0.2 }}
          className={`inline-block ${status === "seen" ? "text-[#0078d4]" : ""}`}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FileCard({ file, q, mine, withText }) {
  const ft = FILE_TYPES[file.type];
  return (
    <span
      className={`flex min-w-[196px] items-center gap-2.5 rounded-xl border p-2 pr-3 ${withText ? "mb-1.5" : ""} ${
        mine ? "border-[rgba(255,255,255,0.28)]" : "border-slate-200 bg-slate-50/80"
      }`}
    >
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${ft.cls}`} aria-hidden>
        <Icon icon={ft.icon} className="text-[19px]" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[12.5px] font-semibold">
          <Highlight text={file.name} q={q} mine={mine} />
        </span>
        <span className={`block text-[11px] ${mine ? "text-[rgba(255,255,255,0.75)]" : "text-slate-500"}`}>
          {ft.label} · {file.size}
        </span>
      </span>
      <Icon icon="mdi:download-outline" className="ml-auto shrink-0 text-[16px] text-slate-400" aria-hidden />
    </span>
  );
}

// The app's bubble: rounded-2xl with a tucked corner, sender name inside (groups), time + ticks at the foot.
function Bubble({ m, mine, q, isNew, showSender }) {
  return (
    <div
      className={`rounded-2xl px-2 pb-1.5 pt-1.5 text-[13.5px] leading-[1.45] shadow-xs ${
        mine ? "rounded-br-md bg-[#0078d4] text-white" : "rounded-bl-md border border-gray-200 bg-white text-gray-800"
      }`}
    >
      {showSender ? <p className="mb-0.5 px-0.5 text-[12px] font-semibold text-slate-800">{PEOPLE[m.from].name}</p> : null}
      {m.file ? <FileCard file={m.file} q={q} mine={mine} withText={Boolean(m.text)} /> : null}
      {m.text ? (
        <p className="whitespace-pre-wrap break-words px-0.5">
          <Highlight text={m.text} q={q} mine={mine} />
        </p>
      ) : null}
      <p
        className={`mt-1 flex items-center justify-end gap-1.5 text-[10px] font-medium leading-none ${
          mine ? "text-[rgba(255,255,255,0.9)]" : "text-slate-500"
        }`}
      >
        {m.pinned ? (
          <>
            <Icon icon="mdi:pin" className={`text-[11px] ${mine ? "" : "text-amber-500"}`} aria-hidden />
            <span className="sr-only">Pinned.</span>
          </>
        ) : null}
        <span className="tabular-nums">{m.time}</span>
        {mine ? <Ticks status={m.status} animateIn={isNew} /> : null}
      </p>
    </div>
  );
}

function ReactionStrip({ mine, onPick, onClose, triggerRef, listRef }) {
  const ref = useRef(null);

  // Keep the strip inside the message list (scroll the list, never the page), then focus it.
  useLayoutEffect(() => {
    const el = ref.current;
    const list = listRef.current;
    if (el && list) {
      const top = el.getBoundingClientRect().top;
      const limit = list.getBoundingClientRect().top + 8;
      if (top < limit) list.scrollTop -= limit - top;
    }
    el?.querySelector("button")?.focus({ preventScroll: true });
  }, [listRef]);

  useEffect(() => {
    const onDown = (e) => {
      if (!ref.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) onClose(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [onClose, triggerRef]);

  const onKeyDown = (e) => {
    const btns = [...ref.current.querySelectorAll("button")];
    const i = btns.indexOf(document.activeElement);
    if (e.key === "Escape") {
      e.preventDefault();
      onClose(true);
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = e.key === "ArrowRight" ? (i + 1) % btns.length : (i - 1 + btns.length) % btns.length;
      btns[next].focus({ preventScroll: true });
    } else if (e.key === "Tab") {
      onClose(false);
    }
  };

  return (
    <motion.div
      ref={ref}
      role="group"
      aria-label="Quick reactions"
      onKeyDown={onKeyDown}
      initial={{ opacity: 0, y: 6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.98, transition: { duration: 0.12 } }}
      transition={{ duration: 0.22, ease: HF_EASE }}
      style={{ transformOrigin: mine ? "bottom right" : "bottom left" }}
      className={`absolute bottom-full z-20 mb-1.5 flex items-center gap-0.5 rounded-full border border-slate-200 bg-white px-1.5 py-1 shadow-[0_8px_24px_rgba(15,23,42,0.18)] ${
        mine ? "right-0" : "left-0"
      }`}
    >
      {QUICK.map((e) => (
        <button
          key={e}
          type="button"
          aria-label={`React with ${e}`}
          onClick={() => onPick(e)}
          className="cl-focus flex h-8 w-8 items-center justify-center rounded-full text-[18px] leading-none transition-colors hover:bg-slate-100"
        >
          {e}
        </button>
      ))}
    </motion.div>
  );
}

function Reactions({ m, mine, onToggle }) {
  return (
    <div className={`mt-1.5 flex flex-wrap gap-1 ${mine ? "justify-end" : ""}`}>
      <AnimatePresence initial={false} mode="popLayout">
        {m.reactions.map((r) => (
          <motion.button
            layout
            key={r.e}
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: HF_EASE }}
            onClick={() => onToggle(r.e)}
            aria-pressed={r.mine}
            aria-label={`${r.e} ${r.n}${r.mine ? ", you reacted. Remove your reaction" : ". Add your reaction"}`}
            className={`cl-focus inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[12px] transition-colors ${
              r.mine ? "border-[#7eb6e8] bg-[#eef4ff] text-[#005a9e]" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span aria-hidden className="text-[14px] leading-none">
              {r.e}
            </span>
            <motion.span
              key={r.n}
              initial={{ opacity: 0, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="font-semibold tabular-nums"
              aria-hidden
            >
              {r.n}
            </motion.span>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------ message list ------------------------------ */

const ACTION_BTN =
  "cl-focus inline-flex h-5 items-center gap-0.5 rounded-md px-1.5 text-[10px] font-medium text-[#0078d4] transition-colors hover:bg-[#deeefa]";

// `ref` comes from AnimatePresence (popLayout) and must reach the list item.
function MessageRow({ ref, m, convo, prevFrom, q, isNew, order, reduce, showStatus, pickerOpen, onPicker, onReact, onPin, listRef, isLastOther }) {
  const mine = m.from === ME;
  const group = convo.kind === "group";
  const firstOfRun = prevFrom !== m.from;
  const canPin = !convo.hostOnly;
  const triggerRef = useRef(null);

  const initial = reduce
    ? false
    : isNew
      ? mine
        ? { opacity: 0, y: 18, scale: 0.97 }
        : { opacity: 0, x: -14 }
      : { opacity: 0, y: 8 };
  const transition = isNew
    ? { duration: 0.5, ease: HF_EASE, layout: { duration: 0.3, ease: HF_EASE } }
    : { duration: 0.4, delay: Math.min(order, 9) * 0.035, ease: HF_EASE, layout: { duration: 0.3, ease: HF_EASE } };

  const close = useCallback(
    (refocus) => {
      onPicker(null);
      if (refocus) triggerRef.current?.focus({ preventScroll: true });
    },
    [onPicker],
  );

  const togglePicker = (e) => {
    triggerRef.current = e.currentTarget;
    onPicker(pickerOpen ? null : m.id);
  };

  return (
    <motion.li
      ref={ref}
      layout="position"
      initial={initial}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={transition}
      data-open={pickerOpen ? "true" : undefined}
      style={{ transformOrigin: mine ? "bottom right" : "bottom left" }}
      className={`cl-row flex gap-2 ${mine ? "justify-end" : "justify-start"} ${firstOfRun ? "mt-3" : "mt-1"}`}
    >
      {group && !mine ? <span className="mt-1 w-8 shrink-0">{firstOfRun ? <Avatar who={m.from} size="sm" /> : null}</span> : null}
      {/* Small screens leave room beside the bubble for its reaction button. */}
      <div
        className={`flex min-w-0 flex-col sm:max-w-[78%] lg:max-w-[70%] ${group && !mine ? "max-w-[calc(100%-4.75rem)]" : "max-w-[84%]"} ${
          mine ? "items-end" : "items-start"
        }`}
      >
        <span className="sr-only">
          {senderName(m.from)}, {m.time}:
        </span>
        {/* Large screens: the app's hover actions sit above the bubble. */}
        <div className="cl-act mb-0.5 hidden items-center gap-0.5 px-1 lg:flex">
          <button
            type="button"
            data-cl-react={isLastOther ? "last" : "any"}
            onClick={togglePicker}
            aria-haspopup="true"
            aria-expanded={pickerOpen}
            title="Add reaction"
            className={ACTION_BTN}
          >
            <Icon icon="mdi:emoticon-outline" className="text-[13px]" aria-hidden />
            React
          </button>
          {canPin ? (
            <button
              type="button"
              onClick={() => onPin(m.id, !m.pinned)}
              aria-pressed={Boolean(m.pinned)}
              title={m.pinned ? "Unpin message" : "Pin message"}
              className={ACTION_BTN}
            >
              <Icon icon={m.pinned ? "mdi:pin-off-outline" : "mdi:pin-outline"} className="text-[13px]" aria-hidden />
              {m.pinned ? "Unpin" : "Pin"}
            </button>
          ) : null}
        </div>
        <div className="relative max-w-full">
          <Bubble m={m} mine={mine} q={q} isNew={isNew} showSender={group && !mine && firstOfRun} />
          {/* Smaller screens: one reaction button beside the bubble. */}
          <button
            type="button"
            data-cl-react-sm={isLastOther ? "last" : "any"}
            aria-label="Add reaction"
            aria-haspopup="true"
            aria-expanded={pickerOpen}
            onClick={togglePicker}
            className={`cl-act cl-focus absolute top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-[0_1px_2px_rgba(15,23,42,0.08)] hover:border-slate-300 hover:text-[#0078d4] lg:hidden ${
              mine ? "right-full mr-1.5" : "left-full ml-1.5"
            }`}
          >
            <Icon icon="mdi:emoticon-plus-outline" className="text-[15px]" aria-hidden />
          </button>
          <AnimatePresence>
            {pickerOpen ? (
              <ReactionStrip
                mine={mine}
                onPick={(e) => {
                  onReact(m.id, e);
                  triggerRef.current?.focus({ preventScroll: true });
                }}
                onClose={close}
                triggerRef={triggerRef}
                listRef={listRef}
              />
            ) : null}
          </AnimatePresence>
        </div>
        {m.reactions.length ? <Reactions m={m} mine={mine} onToggle={(e) => onReact(m.id, e, true)} /> : null}
        {showStatus ? <StatusLabel status={m.status} /> : null}
      </div>
    </motion.li>
  );
}

function MessageList({ convo, thread, q, reduce, picker, onPicker, onReact, onPin }) {
  const listRef = useRef(null);
  const contentRef = useRef(null);
  const stick = useRef(true);
  const [initialIds] = useState(() => new Set(thread.messages.map((m) => m.id)));
  const rows = q ? thread.messages.filter((m) => matchesQuery(m, q)) : thread.messages;
  const lastMine = findLast(thread.messages, (m) => m.from === ME);
  const lastOther = findLast(rows, (m) => m.from !== ME);

  // Open at the newest message; stay pinned there while new messages arrive (only this list scrolls).
  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    stick.current = true;
  }, [q]);

  useEffect(() => {
    const el = listRef.current;
    const content = contentRef.current;
    if (!el || !content || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => {
      if (stick.current) el.scrollTop = el.scrollHeight;
    });
    ro.observe(el);
    ro.observe(content);
    return () => ro.disconnect();
  }, []);

  const count = thread.messages.length;
  const lastFrom = thread.messages[count - 1]?.from;
  useEffect(() => {
    if (lastFrom !== ME) return;
    const el = listRef.current;
    if (!el) return;
    stick.current = true;
    el.scrollTop = el.scrollHeight;
  }, [count, lastFrom]);

  const onScroll = () => {
    const el = listRef.current;
    if (el) stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 56;
  };

  const divider = !q && thread.divider != null && thread.divider < count ? thread.messages[thread.divider]?.id : null;

  return (
    <div ref={listRef} onScroll={onScroll} data-lenis-prevent className="cl-scroll h-full overflow-y-auto overflow-x-hidden px-3 pb-4 pt-1 sm:px-5">
      <motion.ol ref={contentRef} layoutScroll aria-label={`Messages with ${titleOf(convo)}`} className="relative">
        <li className="my-2 flex justify-center" aria-hidden>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            Today
          </span>
        </li>
        {q && !rows.length ? (
          <li className="mt-10 px-4 text-center text-[12.5px] text-slate-500">
            No messages match “{q}” in this chat.
          </li>
        ) : null}
        <AnimatePresence mode="popLayout">
          {rows.flatMap((m, i) => {
            const out = [];
            if (m.id === divider) {
              out.push(
                <motion.li
                  key="cl-new"
                  layout="position"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 flex items-center gap-3 text-[10.5px] font-semibold text-[#0078d4]"
                >
                  <span className="h-px flex-1 bg-sky-200" />
                  New messages
                  <span className="h-px flex-1 bg-sky-200" />
                </motion.li>,
              );
            }
            out.push(
              <MessageRow
                key={m.id}
                m={m}
                convo={convo}
                prevFrom={i === 0 || m.id === divider ? null : rows[i - 1].from}
                q={q}
                isNew={!initialIds.has(m.id)}
                order={i}
                reduce={reduce}
                showStatus={!q && lastMine?.id === m.id}
                pickerOpen={picker === m.id}
                onPicker={onPicker}
                onReact={onReact}
                onPin={onPin}
                listRef={listRef}
                isLastOther={lastOther?.id === m.id}
              />,
            );
            return out;
          })}
        </AnimatePresence>
      </motion.ol>
    </div>
  );
}

/* ------------------------------ files & pins ------------------------------ */

function Empty({ icon, title, text }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-400" aria-hidden>
        <Icon icon={icon} className="text-[20px]" />
      </span>
      <p className="mt-3 text-[13px] font-semibold text-slate-800">{title}</p>
      <p className="mt-1 max-w-[260px] text-[12px] text-slate-500">{text}</p>
    </div>
  );
}

function FilesPane({ thread }) {
  const files = thread.messages.filter((m) => m.file);
  if (!files.length) {
    return <Empty icon="mdi:file-document-outline" title="No files yet" text="Every file shared in this chat shows up here, ready to preview or download." />;
  }
  return (
    <ul data-lenis-prevent className="cl-scroll h-full space-y-2 overflow-y-auto p-3 sm:p-4">
      {files.map((m, i) => {
        const ft = FILE_TYPES[m.file.type];
        return (
          <motion.li
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05, ease: HF_EASE }}
            className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-3 py-2.5"
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${ft.cls}`} aria-hidden>
              <Icon icon={ft.icon} className="text-[19px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-semibold text-slate-800">{m.file.name}</span>
              <span className="block truncate text-[11px] text-slate-500">
                {ft.label} · {m.file.size} · {senderName(m.from)} · {m.time}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-2 text-slate-400" aria-hidden>
              <Icon icon="mdi:eye-outline" className="text-[16px]" />
              <Icon icon="mdi:download-outline" className="text-[16px]" />
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}

function PinsPane({ thread }) {
  const pins = thread.messages.filter((m) => m.pinned);
  if (!pins.length) {
    return <Empty icon="mdi:pin-outline" title="No pinned messages yet" text="Pin the messages people keep coming back to, so they stay one tap away." />;
  }
  return (
    <ul data-lenis-prevent className="cl-scroll h-full space-y-2 overflow-y-auto p-3 sm:p-4">
      <AnimatePresence initial={false}>
        {pins.map((m, i) => (
          <motion.li
            key={m.id}
            layout="position"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.35, delay: i * 0.05, ease: HF_EASE }}
            className="rounded-xl border border-slate-200/90 bg-white px-3 py-2.5"
          >
            <p className="flex items-center gap-2 text-[11.5px] text-slate-500">
              <Icon icon="mdi:pin" className="text-[13px] text-amber-500" aria-hidden />
              <span className="font-semibold text-slate-700">{senderName(m.from)}</span>
              <span className="ml-auto">{m.time}</span>
            </p>
            <p className="mt-1 text-[12.5px] leading-snug text-slate-700">{m.text || m.file?.name}</p>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

/* ------------------------------ composer ------------------------------ */

function TypingLine({ who }) {
  return (
    <div className="flex h-6 items-center px-1 text-[11.5px] text-slate-500" aria-hidden>
      <AnimatePresence>
        {who ? (
          <motion.p
            key={who}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25, ease: HF_EASE }}
            className="flex items-center gap-2 truncate"
          >
            <span className="flex items-center gap-[3px] text-[#0078d4]">
              <span className="cl-dot" />
              <span className="cl-dot" />
              <span className="cl-dot" />
            </span>
            <span className="truncate">
              <span className="font-semibold text-slate-700">{PEOPLE[who].name}</span> is typing…
            </span>
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ScheduledBanner({ count, onSeeAll }) {
  return (
    <AnimatePresence initial={false}>
      {count ? (
        <motion.div
          key="banner"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.3, ease: HF_EASE }}
          className="mb-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-[12.5px] text-gray-700 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
        >
          <Icon icon="mdi:clock-outline" className="shrink-0 text-[15px] text-slate-500" aria-hidden />
          <span>
            {count} message{count === 1 ? "" : "s"} scheduled to be sent.
          </span>
          <button type="button" onClick={onSeeAll} className="cl-focus rounded font-medium text-[#0078d4]">
            See all scheduled messages
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ScheduleMenu({ disabled, open, setOpen, onPick }) {
  const btnRef = useRef(null);
  const menuRef = useRef(null);
  const shown = open && !disabled;

  useEffect(() => {
    if (!shown) return undefined;
    menuRef.current?.querySelector("[role=menuitem]")?.focus({ preventScroll: true });
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target) && !btnRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [shown, setOpen]);

  const onKeyDown = (e) => {
    const items = [...menuRef.current.querySelectorAll("[role=menuitem]")];
    const i = items.indexOf(document.activeElement);
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      btnRef.current?.focus({ preventScroll: true });
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
      items[next].focus({ preventScroll: true });
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div className="relative flex">
      <button
        ref={btnRef}
        type="button"
        disabled={disabled}
        onClick={() => setOpen(!open)}
        title={disabled ? "Write a message to schedule it" : "Schedule message"}
        aria-label="Schedule message"
        aria-haspopup="menu"
        aria-expanded={shown}
        className="cl-focus-blue flex h-8 w-7 items-center justify-center rounded-r-lg transition-colors hover:bg-[rgba(0,0,0,0.12)] disabled:hover:bg-transparent"
      >
        <Icon icon="mdi:chevron-down" className={`text-[17px] transition-transform duration-200 ${shown ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <AnimatePresence>
        {shown ? (
          <motion.div
            ref={menuRef}
            role="menu"
            aria-label="Schedule message"
            onKeyDown={onKeyDown}
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: HF_EASE }}
            style={{ transformOrigin: "bottom right" }}
            className="absolute bottom-full right-0 z-30 mb-2 w-[224px] overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
          >
            <p className="px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-500">Schedule message</p>
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                role="menuitem"
                onClick={() => onPick(p)}
                className="flex w-full px-3 py-2 text-left text-[13px] text-gray-800 outline-hidden transition-colors hover:bg-[#deeefa] focus-visible:bg-[#deeefa] focus-visible:shadow-[inset_0_0_0_2px_#0078d4]"
              >
                {p}
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Composer({ convo, thread, inputRef, menuOpen, setMenuOpen, onDraft, onSend, onSchedule, onSeeScheduled }) {
  if (convo.hostOnly) {
    return (
      <div className="shrink-0 bg-white px-3 pb-3 pt-3 sm:px-4">
        <div className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-center sm:text-left">
          <p className="text-[13px] font-medium text-slate-800">You don&apos;t have permission to send messages in this group.</p>
          <p className="mt-0.5 text-[12px] text-slate-500">Ask the group admin if you need access.</p>
        </div>
      </div>
    );
  }
  const text = thread.draft;
  const can = text.trim().length > 0;
  const id = `cl-compose-${convo.id}`;
  const submit = () => {
    if (can) onSend(text.trim());
  };
  return (
    <div className="shrink-0 bg-white px-3 pb-3 sm:px-4">
      <TypingLine who={thread.typing} />
      <ScheduledBanner count={thread.scheduled.length} onSeeAll={onSeeScheduled} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="cl-composer rounded-[10px] border border-[#b8c0cc] bg-white"
      >
        <label htmlFor={id} className="sr-only">
          Message {titleOf(convo)}
        </label>
        <textarea
          ref={inputRef}
          id={id}
          rows={1}
          value={text}
          onChange={(e) => onDraft(e.target.value.replace(/\n/g, " "))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="Write a message..."
          maxLength={280}
          autoComplete="off"
          enterKeyHint="send"
          className="cl-bare block h-10 w-full resize-none overflow-hidden border-0 bg-transparent px-3 pt-2.5 text-[16px] leading-5 text-slate-800 placeholder:text-slate-400 sm:text-[13.5px]"
        />
        <div className="flex items-center justify-between gap-2 px-1.5 pb-1.5">
          <span className="flex min-w-0 items-center gap-0.5 overflow-hidden text-slate-400" aria-hidden>
            {COMPOSER_TOOLS.map((t) => (
              <span key={t.title} title={t.title} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                <Icon icon={t.icon} className="text-[18px]" />
              </span>
            ))}
          </span>
          <div
            className={`flex shrink-0 items-center rounded-lg transition-colors ${
              can ? "bg-[#0078d4] text-white" : "bg-slate-200 text-slate-400"
            }`}
          >
            <button
              type="submit"
              disabled={!can}
              aria-label="Send message"
              title="Send message"
              className="cl-focus-blue flex h-8 w-9 items-center justify-center rounded-l-lg transition-colors hover:bg-[rgba(0,0,0,0.12)] disabled:hover:bg-transparent"
            >
              <Icon icon="mdi:send" className="text-[16px]" aria-hidden />
            </button>
            <span className={`h-4 w-px ${can ? "bg-[rgba(255,255,255,0.35)]" : "bg-slate-300"}`} aria-hidden />
            <ScheduleMenu disabled={!can} open={menuOpen} setOpen={setMenuOpen} onPick={(when) => onSchedule(text.trim(), when)} />
          </div>
        </div>
      </form>
    </div>
  );
}

/* ------------------------------ thread ------------------------------ */

function ThreadHeader({ convo, fav, onFav, onBack }) {
  const p = convo.kind === "dm" ? PEOPLE[convo.who] : null;
  const presence = p?.presence || "offline";
  return (
    <div className="flex h-[58px] shrink-0 items-center gap-2.5 border-b border-slate-200 bg-white px-3 sm:px-4">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to inbox"
          data-cl-back
          className="cl-focus -ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <Icon icon="mdi:arrow-left" className="text-[19px]" aria-hidden />
        </button>
      ) : null}
      <ConvoAvatar c={convo} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="flex min-w-0 items-center gap-1.5">
          <span className="truncate text-[14.5px] font-semibold text-slate-900">{titleOf(convo)}</span>
          {p?.status ? (
            <span className="shrink-0 text-[13px] leading-none" title={p.status.text} aria-hidden>
              {p.status.emoji}
            </span>
          ) : null}
        </p>
        <p className="truncate text-[11.5px] text-slate-500">
          {p ? (
            <>
              <span className={presence === "online" ? "text-emerald-600" : presence === "away" ? "text-amber-600" : ""}>
                {presence === "online" ? "Online" : presence === "away" ? "Away" : "Offline"}
              </span>
              {p.status ? ` · ${p.status.text}` : ` · ${p.role}`}
            </>
          ) : (
            `${convo.members} members${convo.hostOnly ? " · Only host can message" : ""}`
          )}
        </p>
      </div>
      {/* The app's call pill: Connect (voice) | video. Calls run in the app, not on this page. */}
      <span
        aria-hidden
        title="Voice and video calls run in the Connect app"
        className="hidden h-8 shrink-0 items-stretch overflow-hidden rounded-lg border border-sky-200/80 bg-sky-50/80 text-[#0078d4] sm:inline-flex"
      >
        <span className="flex items-center gap-1.5 px-2.5 text-[12px] font-semibold">
          <Icon icon="mdi:headphones" className="text-[15px]" />
          Connect
        </span>
        <span className="w-px bg-sky-200/80" />
        <span className="flex items-center px-2">
          <Icon icon="mdi:video-outline" className="text-[16px]" />
        </span>
      </span>
      <button
        type="button"
        onClick={onFav}
        aria-pressed={fav}
        aria-label={fav ? "Remove from favorites" : "Add to favorites"}
        title={fav ? "Remove from favorites" : "Add to favorites"}
        className="cl-focus flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
      >
        <Icon icon={fav ? "mdi:star" : "mdi:star-outline"} className={`text-[19px] ${fav ? "text-amber-400" : ""}`} aria-hidden />
      </button>
    </div>
  );
}

function ThreadTabs({ tab, setTab, pins, convoId }) {
  const refs = useRef({});
  const onKeyDown = (e) => {
    const i = TABS.findIndex((t) => t.id === tab);
    let next = null;
    if (e.key === "ArrowRight") next = TABS[(i + 1) % TABS.length].id;
    else if (e.key === "ArrowLeft") next = TABS[(i - 1 + TABS.length) % TABS.length].id;
    else if (e.key === "Home") next = TABS[0].id;
    else if (e.key === "End") next = TABS[TABS.length - 1].id;
    if (!next) return;
    e.preventDefault();
    setTab(next);
    refs.current[next]?.focus({ preventScroll: true });
  };
  return (
    <LayoutGroup id={`cl-tabs-${convoId}`}>
      <div
        role="tablist"
        aria-label="Conversation views"
        onKeyDown={onKeyDown}
        className="relative z-[1] flex shrink-0 items-center gap-2 overflow-x-auto border-b border-slate-200/90 bg-white px-3 py-2 shadow-[0_2px_8px_rgba(15,23,42,0.06)] sm:px-4"
      >
        {TABS.map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[t.id] = el;
              }}
              type="button"
              role="tab"
              id={`cl-tab-${t.id}`}
              aria-selected={on}
              aria-controls="cl-tabpanel"
              tabIndex={on ? 0 : -1}
              onClick={() => setTab(t.id)}
              className={`cl-focus relative inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                on ? "border-transparent text-[#0078d4]" : "border-slate-200/90 bg-white text-gray-600 hover:border-slate-300 hover:text-gray-900"
              }`}
            >
              {on ? (
                <motion.span
                  layoutId="cl-tab-thumb"
                  transition={{ duration: 0.35, ease: HF_EASE }}
                  className="absolute -inset-px rounded-lg border border-sky-300 bg-white shadow-xs"
                  aria-hidden
                />
              ) : null}
              <Icon icon={t.icon} className={`relative text-[15px] ${on ? "text-[#0078d4]" : "text-gray-400"}`} aria-hidden />
              <span className="relative">{t.label}</span>
              {t.id === "pins" && pins ? <span className="relative tabular-nums text-slate-400">{pins}</span> : null}
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

/* ------------------------------ inbox ------------------------------ */

function ConvoItem({ c, t, active, fav, tabStop, onOpen, onKeyDown, onFocus, count, searching }) {
  const dm = c.kind === "dm";
  const p = dm ? PEOPLE[c.who] : null;
  const showDraft = !active && t.draft.trim();
  const unread = t.unread > 0;
  const last = t.messages[t.messages.length - 1];
  return (
    <motion.li layout="position" layoutId={`cl-conv-${c.id}`} transition={{ layout: { duration: 0.4, ease: HF_EASE } }}>
      <button
        type="button"
        data-cl-item={c.id}
        tabIndex={tabStop ? 0 : -1}
        aria-current={active ? "true" : undefined}
        aria-label={`${titleOf(c)}${unread ? `, ${t.unread} unread` : ""}${showDraft ? ", draft" : ""}${searching && count ? `, ${count} matching messages` : ""}`}
        onClick={() => onOpen(c.id)}
        onKeyDown={(e) => onKeyDown(e, c.id)}
        onFocus={() => onFocus(c.id)}
        className={`cl-item relative my-0.5 flex w-full items-center gap-2 rounded-lg px-2 text-left transition-colors ${
          dm ? "py-1.5" : "h-[42px] py-1"
        } ${active ? "text-[#0078d4]" : "text-gray-700 hover:bg-blue-50"}`}
      >
        {active ? (
          <motion.span
            layoutId="cl-active"
            transition={{ duration: 0.4, ease: HF_EASE }}
            className="absolute inset-0 rounded-lg bg-[#deeefa] shadow-[0_1px_2px_rgba(15,42,92,0.08)]"
            aria-hidden
          />
        ) : null}
        <span className="relative">
          <ConvoAvatar c={c} />
        </span>
        <span className="relative flex min-w-0 flex-1 flex-col justify-center">
          <span className="flex min-w-0 items-center gap-1.5">
            <span
              className={`truncate text-[13.5px] leading-[18px] ${
                active ? "font-semibold text-[#0078d4]" : unread ? "font-semibold text-gray-900" : "font-medium"
              }`}
            >
              {titleOf(c)}
            </span>
            {p?.status ? (
              <span className="shrink-0 text-[12px] leading-none" title={p.status.text} aria-hidden>
                {p.status.emoji}
              </span>
            ) : null}
            {p?.presence === "away" ? (
              <span className="shrink-0 rounded-full border border-gray-200/80 bg-gray-50 px-1.5 py-px text-[10px] font-semibold leading-4 text-gray-700">
                Away
              </span>
            ) : null}
            {showDraft ? <Icon icon="mdi:pencil-outline" className="shrink-0 text-[14px] text-gray-400" aria-hidden /> : null}
            {fav ? <Icon icon="mdi:star" className="shrink-0 text-[13px] text-amber-400" aria-hidden /> : null}
          </span>
          {dm ? (
            t.typing ? (
              <span className="truncate text-[12px] italic leading-tight text-[#0078d4]">typing…</span>
            ) : (
              <span className={`truncate text-[12px] font-normal leading-tight ${unread ? "text-gray-700" : "text-gray-500"}`}>{previewOf(t)}</span>
            )
          ) : null}
        </span>
        <span className="relative flex shrink-0 items-center gap-1.5">
          {searching ? (
            count ? (
              <span className="rounded-full bg-amber-100 px-1.5 text-[10.5px] font-semibold tabular-nums text-amber-800">{count}</span>
            ) : null
          ) : (
            <span className={`text-[11px] leading-none tabular-nums ${unread ? "font-semibold text-gray-700" : "text-gray-400"}`}>
              {last?.time}
            </span>
          )}
          {unread ? <Count n={t.unread} tone="unread" /> : null}
        </span>
      </button>
    </motion.li>
  );
}

function ReadFilter({ value, onChange, unreadChats }) {
  const refs = useRef({});
  const onKeyDown = (e) => {
    const i = READ_FILTERS.findIndex((f) => f.id === value);
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = READ_FILTERS[(i + 1) % READ_FILTERS.length].id;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = READ_FILTERS[(i - 1 + READ_FILTERS.length) % READ_FILTERS.length].id;
    if (!next) return;
    e.preventDefault();
    onChange(next);
    refs.current[next]?.focus({ preventScroll: true });
  };
  return (
    <div className="px-4 pb-2.5 pt-1">
      <LayoutGroup id="cl-read">
        <div role="radiogroup" aria-label="Show chats" onKeyDown={onKeyDown} className="inline-flex rounded-md border border-slate-200 bg-slate-200 p-0.5">
          {READ_FILTERS.map((f) => {
            const on = value === f.id;
            return (
              <button
                key={f.id}
                ref={(el) => {
                  refs.current[f.id] = el;
                }}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => onChange(f.id)}
                className={`cl-focus relative inline-flex h-6 items-center gap-1 rounded px-2.5 text-[12px] transition-colors sm:h-5 ${
                  on ? "font-semibold text-[#0078d4]" : "font-medium text-slate-600 hover:text-slate-900"
                }`}
              >
                {on ? (
                  <motion.span layoutId="cl-read-thumb" transition={{ duration: 0.3, ease: HF_EASE }} className="absolute inset-0 rounded bg-white shadow-xs" aria-hidden />
                ) : null}
                <span className="relative">{f.label}</span>
                {f.id === "unread" && unreadChats ? (
                  <span
                    className={`relative inline-flex h-3.5 min-w-3.5 items-center justify-center rounded-full px-1 text-[9px] font-bold tabular-nums ${
                      on ? "bg-sky-500 text-white" : "bg-slate-300 text-slate-700"
                    }`}
                  >
                    {unreadChats}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </LayoutGroup>
    </div>
  );
}

function Inbox({ state, workspace, filter, setFilter, searchOpen, toggleSearch, query, setQuery, q, counts, collapsed, toggleSection, searchRef, searchBtnRef, focusSearchRef, onOpen, onSearchDone }) {
  const [focusId, setFocusId] = useState(null);
  const listRef = useRef(null);
  const fav = state.favorites;
  const kindOk = (c) => (workspace === "dms" ? c.kind === "dm" : workspace === "groups" ? c.kind === "group" : true);
  const readOk = (c) => {
    const u = state.threads[c.id].unread;
    if (filter === "unread") return u > 0 || c.id === state.active;
    if (filter === "read") return u === 0;
    return true;
  };
  const searchOk = (c) => !q || counts[c.id] || titleOf(c).toLowerCase().includes(q);
  const sections = [
    { key: "favorites", label: "Favorites", icon: "mdi:star", tone: SECTION_TONE.favorites, items: CONVOS.filter((c) => fav.includes(c.id)) },
    { key: "groups", label: "Groups", icon: "mdi:pound", tone: SECTION_TONE.default, items: CONVOS.filter((c) => c.kind === "group" && !fav.includes(c.id)) },
    { key: "dms", label: "Direct messages", icon: "mdi:message-text-outline", tone: SECTION_TONE.default, items: CONVOS.filter((c) => c.kind === "dm" && !fav.includes(c.id)) },
  ]
    .map((s) => ({ ...s, items: s.items.filter((c) => kindOk(c) && (searchOpen ? searchOk(c) : readOk(c))) }))
    .filter((s) => s.items.length);
  const visible = sections.flatMap((s) => (collapsed[s.key] ? [] : s.items.map((c) => c.id)));
  const tabStop = focusId && visible.includes(focusId) ? focusId : visible.includes(state.active) ? state.active : visible[0];
  const unreadChats = CONVOS.filter((c) => kindOk(c) && state.threads[c.id].unread > 0).length;
  const title = workspace === "groups" ? "Groups" : workspace === "dms" ? "Direct Messages" : "Connect";

  const onKeyDown = (e, id) => {
    const i = visible.indexOf(id);
    let next = null;
    if (e.key === "ArrowDown") next = visible[Math.min(visible.length - 1, i + 1)];
    else if (e.key === "ArrowUp") next = visible[Math.max(0, i - 1)];
    else if (e.key === "Home") next = visible[0];
    else if (e.key === "End") next = visible[visible.length - 1];
    if (!next) return;
    e.preventDefault();
    setFocusId(next);
    listRef.current?.querySelector(`[data-cl-item="${next}"]`)?.focus();
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-white md:border-r md:border-gray-200">
      <div className="relative z-20 shrink-0 border-b border-gray-100 bg-white">
        <div className={`flex items-center justify-between gap-2 px-4 pt-3 ${searchOpen ? "pb-2" : "pb-1"}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h3
              key={title}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
              transition={{ duration: 0.25, ease: HF_EASE }}
              className="text-[16px] font-semibold tracking-tight text-slate-900"
            >
              {title}
            </motion.h3>
          </AnimatePresence>
          <button
            ref={searchBtnRef}
            type="button"
            onClick={toggleSearch}
            aria-pressed={searchOpen}
            aria-label={searchOpen ? "Close search" : "Search chats and messages"}
            title={searchOpen ? "Close search" : "Search"}
            className={`cl-focus inline-flex h-8 w-8 items-center justify-center rounded-xl text-[#0078d4] transition-colors ${
              searchOpen ? "bg-[#deeefa] ring-1 ring-sky-200/50" : "hover:bg-sky-100/80"
            }`}
          >
            <Icon icon={searchOpen ? "mdi:close" : "mdi:magnify"} className="text-[18px]" aria-hidden />
          </button>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          {searchOpen ? (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.25, ease: HF_EASE }}
              className="px-4 pb-3"
            >
              <label className="relative block">
                <span className="sr-only">Search chats and messages</span>
                <Icon icon="mdi:magnify" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-gray-400" aria-hidden />
                <input
                  ref={(el) => {
                    searchRef.current = el;
                    // Opened by the search button or the "Search" chip: take focus as it mounts.
                    if (el && focusSearchRef.current) {
                      focusSearchRef.current = false;
                      el.focus({ preventScroll: true });
                    }
                  }}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    onSearchDone(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      e.preventDefault();
                      toggleSearch();
                    }
                  }}
                  placeholder="Search messages…"
                  autoComplete="off"
                  className="block h-9 w-full rounded-xl border border-gray-200/80 bg-white pl-9 pr-9 text-[16px] text-gray-800 placeholder:text-gray-400 sm:text-[12.5px] [&::-webkit-search-cancel-button]:hidden"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      searchRef.current?.focus({ preventScroll: true });
                    }}
                    aria-label="Clear search text"
                    className="cl-focus absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 hover:bg-[#deeefa] hover:text-gray-800"
                  >
                    <Icon icon="mdi:close" className="text-[15px]" aria-hidden />
                  </button>
                ) : null}
              </label>
            </motion.div>
          ) : (
            <motion.div key="filter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
              <ReadFilter value={filter} onChange={setFilter} unreadChats={unreadChats} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <nav ref={listRef} aria-label="Conversations" data-lenis-prevent className="cl-scroll min-h-0 flex-1 overflow-y-auto pb-3">
        <LayoutGroup id="cl-side">
          {sections.length ? (
            sections.map((s) => {
              const open = !collapsed[s.key];
              const unread = s.items.reduce((n, c) => n + state.threads[c.id].unread, 0);
              return (
                <motion.div key={s.key} layout="position" transition={{ layout: { duration: 0.35, ease: HF_EASE } }}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => toggleSection(s.key)}
                    className="cl-item sticky top-0 z-10 flex h-9 w-full items-center gap-2 border-b border-gray-200/90 bg-slate-50 px-2.5 text-left transition-colors hover:bg-sky-50"
                  >
                    <Icon
                      icon="mdi:chevron-right"
                      className={`shrink-0 text-[16px] transition-transform duration-200 ${open ? "rotate-90 text-[#0078d4]" : "text-slate-600"}`}
                      aria-hidden
                    />
                    <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${s.tone}`} aria-hidden>
                      <Icon icon={s.icon} className="text-[14px]" />
                    </span>
                    <span className="flex min-w-0 flex-1 items-center gap-1.5">
                      <span className="truncate text-[14px] font-semibold tracking-tight text-slate-900">{s.label}</span>
                      <Count n={s.items.length} />
                    </span>
                    {unread ? <Count n={unread} tone="unread" /> : null}
                  </button>
                  {open ? (
                    <ul className="px-2 py-1">
                      {s.items.map((c) => (
                        <ConvoItem
                          key={c.id}
                          c={c}
                          t={state.threads[c.id]}
                          active={state.active === c.id}
                          fav={fav.includes(c.id)}
                          tabStop={tabStop === c.id}
                          onOpen={onOpen}
                          onKeyDown={onKeyDown}
                          onFocus={setFocusId}
                          count={counts[c.id]}
                          searching={Boolean(q)}
                        />
                      ))}
                    </ul>
                  ) : null}
                </motion.div>
              );
            })
          ) : (
            <p className="mt-8 px-4 text-center text-[12.5px] text-slate-500">
              {q ? `No chats or messages match “${q}”.` : filter === "unread" ? "You're all caught up. No unread chats." : "No chats here yet."}
            </p>
          )}
        </LayoutGroup>
      </nav>
    </div>
  );
}

/* ------------------------------ app chrome ------------------------------ */

const CONNECT_LOGO = "https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/CONNECT/1500x390.png";

// The real desktop app's labelled rail (icon + name), as on the Connect window.
const APP_RAIL = [
  { label: "Chat", icon: "lucide:messages-square", tone: "#7DD3FC", active: true },
  { label: "Activity", icon: "mdi:bell-ring-outline", tone: "#60A5FA", dot: 1 },
  { label: "Files", icon: "codicon:files", tone: "#F59E0B" },
  { label: "Calls", icon: "mdi:phone-log-outline", tone: "#F97316" },
  { label: "Meetings", icon: "mdi:video-outline", tone: "#A78BFA" },
  { label: "Reminders", icon: "mdi:alarm", tone: "#FBBF24" },
  { label: "To-dos", icon: "mdi:checkbox-marked-circle-outline", tone: "#22C55E" },
  { label: "Settings", icon: "mdi:cog-outline", tone: "#A3E635" },
];

function AppRail({ unread }) {
  return (
    <div
      aria-hidden
      className="hidden min-h-0 flex-col items-stretch gap-1 px-1.5 py-2.5 lg:flex"
      style={{
        background:
          "linear-gradient(165deg, rgba(0,120,212,0.1) 0%, transparent 38%), linear-gradient(180deg, #1a2642 0%, #152038 50%, #111a30 100%)",
        boxShadow: "inset -1px 0 0 rgba(15,23,42,0.35)",
      }}
    >
      {/* Multi-company switch, pinned above the nav (as in the app) */}
      <span className="mb-1 flex flex-col items-center rounded-xl bg-[rgba(255,255,255,0.05)] px-1 py-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-[10px] text-[11px] font-bold tracking-wide text-white"
          style={{ background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)" }}
        >
          EX
        </span>
        <span className="mt-1 flex items-center gap-0.5 text-[9.5px] font-medium leading-tight text-slate-200">
          Company
          <Icon icon="mdi:chevron-down" className="text-[11px] text-slate-400" />
        </span>
      </span>
      {APP_RAIL.map((r) => (
        <span
          key={r.label}
          className={`relative flex h-[50px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl text-white ${
            r.active ? "bg-[rgba(0,120,212,0.28)] shadow-[inset_0_0_0_1px_rgba(56,189,248,0.4)]" : ""
          }`}
        >
          <span className="relative flex">
            <Icon icon={r.icon} className="text-[19px]" style={{ color: r.tone }} />
            {r.active && unread ? (
              <motion.span
                key={unread}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 170, damping: 28 }}
                className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sky-500 px-1 text-[9.5px] font-bold leading-none text-white ring-[1.5px] ring-[#1a2642]"
              >
                {unread}
              </motion.span>
            ) : null}
            {r.dot ? (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9.5px] font-bold leading-none text-white ring-[1.5px] ring-[#1a2642]">
                {r.dot}
              </span>
            ) : null}
          </span>
          <span className="w-full truncate px-0.5 text-center text-[10px] font-medium leading-tight text-white/90">{r.label}</span>
        </span>
      ))}
    </div>
  );
}


function Rail({ unread }) {
  return (
    <div aria-hidden className="hidden min-h-0 flex-col items-center gap-1.5 bg-[#1a2642] py-3 lg:flex">
      {RAIL.map((r) => (
        <span
          key={r.label}
          title={r.label}
          className={`relative flex h-10 w-10 items-center justify-center rounded-xl ${
            r.active ? "bg-[rgba(255,255,255,0.12)] ring-1 ring-[rgba(255,255,255,0.14)]" : ""
          }`}
        >
          <Icon icon={r.icon} className="text-[20px]" style={{ color: r.tone }} />
          {r.active && unread ? (
            <motion.span
              key={unread}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 170, damping: 28 }}
              className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-sky-500 px-1 text-[10px] font-bold leading-none text-white ring-[1.5px] ring-[#1a2642]"
            >
              {unread}
            </motion.span>
          ) : null}
        </span>
      ))}
      <span title="Settings" className="mt-auto flex h-10 w-10 items-center justify-center rounded-xl">
        <Icon icon="mdi:cog-outline" className="text-[20px]" style={{ color: "#A3E635" }} />
      </span>
    </div>
  );
}

function ChromeTabs({ value, onChange, badges, full = false }) {
  const refs = useRef({});
  const onKeyDown = (e) => {
    const i = WORKSPACES.findIndex((w) => w.id === value);
    let next = null;
    if (e.key === "ArrowRight") next = WORKSPACES[(i + 1) % WORKSPACES.length].id;
    else if (e.key === "ArrowLeft") next = WORKSPACES[(i - 1 + WORKSPACES.length) % WORKSPACES.length].id;
    else if (e.key === "Home") next = WORKSPACES[0].id;
    else if (e.key === "End") next = WORKSPACES[WORKSPACES.length - 1].id;
    if (!next) return;
    e.preventDefault();
    onChange(next);
    refs.current[next]?.focus({ preventScroll: true });
  };
  // The white tab slides on layout offsets (not layoutId), so it stays exact when the app is zoomed or scaled.
  const [pill, setPill] = useState(null);
  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth, h: el.offsetHeight });
    };
    measure();
    // Re-measure when the tab itself changes size (fonts, badges loading).
    const el = refs.current[value];
    const ro = el && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [value]);
  return (
    <>
      <div role="tablist" aria-label="Chat workspace" onKeyDown={onKeyDown} className="cl-chrome relative flex shrink-0 items-end gap-0.5 overflow-x-auto px-2.5 pt-2 sm:px-3.5">
        {pill ? (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 z-[1] rounded-t-xl bg-white"
            initial={false}
            animate={{ x: pill.x, width: pill.w, height: pill.h }}
            transition={{ type: "spring", stiffness: 420, damping: 38, mass: 0.7 }}
          >
            <span className="cl-ear cl-ear-l" />
            <span className="cl-ear cl-ear-r" />
          </motion.span>
        ) : null}
        {WORKSPACES.map((w) => {
          const on = value === w.id;
          return (
            <button
              key={w.id}
              ref={(el) => {
                refs.current[w.id] = el;
              }}
              type="button"
              role="tab"
              id={`cl-ws-${w.id}`}
              aria-selected={on}
              aria-controls="cl-ws-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(w.id)}
              className={`cl-ctab relative h-9 flex-none rounded-t-xl transition-colors duration-300 sm:h-10 ${
                on ? "text-[#005a9e]" : "text-slate-600 hover:bg-[rgba(255,255,255,0.55)] hover:text-slate-900"
              }`}
            >
              <span className="relative z-[2] flex h-full items-center gap-1.5 px-3 pb-0.5 sm:gap-2 sm:px-4">
                <Icon icon={on ? w.iconOn : w.icon} className={`text-[16px] ${on ? "text-sky-600" : "text-slate-500"}`} aria-hidden />
                <span className={`whitespace-nowrap text-[12.5px] sm:text-[13px] ${on ? "font-semibold" : "font-medium"}`}>{w.label}</span>
                {badges[w.id] ? (
                  <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#0078d4] px-[5px] text-[10px] font-bold leading-none text-white">
                    {badges[w.id]}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

/* ------------------------- threads / saved / broadcast ------------------------- */

// You, as the real app draws you in lists.
function MeAvatar({ size = 28 }) {
  return (
    <span
      className="inline-flex shrink-0 select-none items-center justify-center rounded-full bg-[#0078d4] font-semibold text-white"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden
    >
      Y
    </span>
  );
}

function WhoAvatar({ who, size = 28 }) {
  if (who === ME) return <MeAvatar size={size} />;
  const p = PEOPLE[who];
  return (
    <span
      className="inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold text-white"
      style={{ width: size, height: size, fontSize: size * 0.4, backgroundColor: p.color }}
      aria-hidden
    >
      {avatarInitial(p.name)}
    </span>
  );
}

const nameOf = (who) => (who === ME ? "You" : PEOPLE[who].name);
const placeOf = (id) => `${CONVO[id].kind === "group" ? "#" : ""}${titleOf(CONVO[id])}`;

const THREADS = [
  {
    id: "t-web",
    convo: "web",
    time: "12:46 PM",
    root: { from: "sneha", text: "Release 2.8 goes out tonight at 9 PM. QA sign-off by 6, please.", time: "9:45 AM", day: "Today" },
    replies: [
      { from: "vivek", text: "Regression is green. I'll sign off by 5:30 and freeze staging at 5.", time: "11:51 AM" },
      { from: "rahul", text: "Date picker fix is merged 👍", time: "12:46 PM", alsoSent: true },
    ],
  },
  {
    id: "t-general",
    convo: "general",
    time: "11:52 AM",
    unread: true,
    root: { from: "aarav", text: "Year-end offsite: Lonavala or Goa? The poll closes on Friday.", time: "11:40 AM", day: "Today" },
    replies: [
      { from: "neha", text: "Goa, please! 🏖️", time: "11:46 AM" },
      { from: "kabir", text: "Lonavala is closer. +1 for a shorter drive.", time: "11:50 AM" },
      { from: "aarav", text: "Close fight so far. Results on Friday!", time: "11:52 AM" },
    ],
  },
  {
    id: "t-priya",
    convo: "priya",
    time: "10:40 AM",
    root: { from: "priya", text: "Could you check it on your phone before the 4:30 review?", time: "10:06 AM", day: "Today" },
    replies: [
      { from: ME, text: "Checked on Android, all good. iOS next.", time: "10:21 AM" },
      { from: "priya", text: "Great, thanks! Adding it to the review notes.", time: "10:40 AM" },
    ],
  },
  {
    id: "t-pune",
    convo: "pune",
    time: "Yesterday",
    root: { from: "neha", text: "Lunch for the new joiners at 1:30 PM in the cafeteria, 3rd floor.", time: "12:10 PM", day: "Yesterday" },
    replies: [{ from: "kabir", text: "Thanks! See you there.", time: "12:22 PM" }],
  },
  {
    id: "t-rohan",
    convo: "rohan",
    time: "Yesterday",
    root: { from: "rohan", text: "Bring the crash-free numbers from last week.", time: "10:53 AM", day: "Yesterday" },
    replies: [
      { from: ME, text: "Sharing the dashboard before 4.", time: "11:02 AM" },
      { from: "rohan", text: "👍", time: "11:05 AM" },
    ],
  },
];

function ThreadsPane({ isMd }) {
  const [threads, setThreads] = useState(THREADS);
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(THREADS[0].id);
  const [text, setText] = useState("");
  const [alsoSend, setAlsoSend] = useState(false);
  const bodyRef = useRef(null);
  const list = filter === "unread" ? threads.filter((t) => t.unread) : threads;
  const open = threads.find((t) => t.id === openId) ?? null;
  const showList = isMd || !open;
  const showDetail = isMd || !!open;
  const replyCount = open ? open.replies.length : 0;

  const pick = (id) => {
    setOpenId(id);
    setThreads((ts) => ts.map((t) => (t.id === id ? { ...t, unread: false } : t)));
  };
  const reply = () => {
    const v = text.trim();
    if (!v || !open) return;
    setThreads((ts) =>
      ts.map((t) =>
        t.id === open.id
          ? { ...t, time: "Now", replies: [...t.replies, { from: ME, text: v, time: "Now", alsoSent: alsoSend, fresh: true }] }
          : t,
      ),
    );
    setText("");
  };
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [replyCount, openId]);

  return (
    <div className="flex h-full min-h-0 bg-white">
      {showList ? (
        <div className={`flex min-h-0 flex-col border-r border-slate-200 ${isMd ? "w-[300px] shrink-0" : "w-full"}`}>
          <div className="flex shrink-0 items-start justify-between gap-2 border-b border-slate-200 px-4 py-3">
            <div className="min-w-0">
              <h3 className="text-[16px] font-semibold tracking-tight text-slate-900">Threads</h3>
              <p className="text-[12px] text-slate-500">Replies in your DMs and groups</p>
            </div>
            <div className="inline-flex shrink-0 rounded-md border border-slate-200 bg-white p-0.5">
              {["all", "unread"].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded px-2.5 py-0.5 text-[12px] font-semibold capitalize transition-colors duration-200 ${
                    filter === f ? "bg-[#0078d4] text-white" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <ul className="cl-scroll min-h-0 flex-1 overflow-y-auto">
            <AnimatePresence initial={false}>
              {list.map((t) => {
                const c = CONVO[t.convo];
                const last = t.replies[t.replies.length - 1];
                const on = t.id === openId;
                return (
                  <motion.li
                    key={t.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: HF_EASE }}
                  >
                    <button
                      type="button"
                      onClick={() => pick(t.id)}
                      className={`relative flex w-full items-start gap-2.5 border-b border-slate-100 px-4 py-2.5 text-left transition-colors ${
                        on ? "bg-[#eaf3fc]" : "hover:bg-slate-50"
                      }`}
                    >
                      {on ? <span className="absolute inset-y-0 left-0 w-[3px] bg-[#0078d4]" /> : null}
                      <span className="mt-0.5">
                        <ConvoAvatar c={c} size="sm" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className={`truncate text-[13px] ${t.unread ? "font-bold text-slate-900" : "font-semibold text-slate-800"}`}>
                            {titleOf(c)}
                          </span>
                          <span className="ml-auto shrink-0 text-[10.5px] text-slate-400">{t.time}</span>
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] text-slate-700">
                          {nameOf(t.root.from)}: {t.root.text}
                        </span>
                        <span className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                          <Icon icon="mdi:message-reply-text-outline" className="shrink-0 text-[12px] text-[#0078d4]" aria-hidden />
                          <span className="truncate">
                            {t.replies.length} {t.replies.length === 1 ? "reply" : "replies"} · {nameOf(last.from)}: {last.text}
                          </span>
                        </span>
                      </span>
                      {t.unread ? <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0078d4]" aria-label="Unread" /> : null}
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
            {list.length === 0 ? <li className="px-4 py-10 text-center text-[12.5px] text-slate-500">You&apos;re all caught up.</li> : null}
          </ul>
        </div>
      ) : null}

      {showDetail ? (
        open ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={open.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8, transition: { duration: 0.12 } }}
              transition={{ duration: 0.3, ease: HF_EASE }}
              className="flex min-h-0 min-w-0 flex-1 flex-col"
            >
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-4 py-2">
                <p className="truncate text-[12px] text-slate-600">
                  In <span className="font-semibold text-slate-900">{placeOf(open.convo)}</span>
                </p>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 px-2 py-0.5 text-[11.5px] font-semibold text-[#0078d4]">
                  Open in chat <Icon icon="mdi:arrow-right" className="text-[13px]" aria-hidden />
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-3 border-b border-slate-200 px-4 py-2">
                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  className="text-slate-400 transition-colors hover:text-slate-700"
                  aria-label="Close thread"
                >
                  <Icon icon="mdi:close" className="text-[16px]" />
                </button>
                <div>
                  <p className="text-[13.5px] font-semibold text-slate-900">Thread</p>
                  <p className="text-[11px] text-slate-500">
                    {open.replies.length} {open.replies.length === 1 ? "reply" : "replies"}
                  </p>
                </div>
              </div>
              <div ref={bodyRef} className="cl-scroll min-h-0 flex-1 overflow-y-auto bg-[#fdf4ec] px-4 py-3">
                <DayPill label={open.root.day} />
                <ThreadBubble m={open.root} />
                <div className="my-3 flex items-center gap-3">
                  <span className="h-px flex-1 bg-slate-200" />
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.12em] text-slate-500">
                    REPLIES
                  </span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>
                {open.replies.map((r, i) => (
                  <motion.div
                    key={`${r.time}-${i}`}
                    initial={r.fresh ? { opacity: 0, y: 14, scale: 0.97 } : false}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, ease: HF_EASE }}
                  >
                    <ThreadBubble m={r} also={r.alsoSent ? placeOf(open.convo) : null} />
                  </motion.div>
                ))}
              </div>
              <div className="shrink-0 border-t border-slate-200 bg-white p-3">
                <div className="rounded-lg border border-[#0078d4]/60 px-3 py-2 focus-within:ring-2 focus-within:ring-sky-100">
                  <label className="flex cursor-pointer items-center gap-2 text-[11.5px] text-slate-700">
                    <input
                      type="checkbox"
                      checked={alsoSend}
                      onChange={(e) => setAlsoSend(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#0078d4]"
                    />
                    Also send to {placeOf(open.convo)}
                  </label>
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        reply();
                      }
                    }}
                    placeholder="Reply…"
                    aria-label="Reply in thread"
                    className="mt-1.5 w-full bg-transparent text-[13px] text-slate-900 outline-none placeholder:text-slate-400"
                  />
                  <div className="mt-1.5 flex items-center gap-3 text-slate-500">
                    {["mdi:plus-circle-outline", "mdi:format-text", "mdi:emoticon-happy-outline", "mdi:at", "mdi:microphone-outline"].map((ic) => (
                      <Icon key={ic} icon={ic} className="text-[15px]" aria-hidden />
                    ))}
                    <button
                      type="button"
                      onClick={reply}
                      disabled={!text.trim()}
                      aria-label="Send reply"
                      className="ml-auto flex h-7 w-8 items-center justify-center rounded-md bg-[#0078d4] text-white transition-opacity disabled:opacity-35"
                    >
                      <Icon icon="mdi:send" className="text-[14px]" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <EmptyPane icon="mdi:message-reply-text-outline" title="Pick a thread" text="Select a thread on the left to read the replies and join in." />
        )
      ) : null}
    </div>
  );
}

function DayPill({ label }) {
  return (
    <div className="my-2 flex items-center gap-3">
      <span className="h-px flex-1 bg-slate-200" />
      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
        {label} <Icon icon="mdi:chevron-down" className="text-[12px]" aria-hidden />
      </span>
      <span className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

function ThreadBubble({ m, also = null }) {
  return (
    <div className="mb-2.5 flex items-start gap-2">
      <WhoAvatar who={m.from} size={26} />
      <div className="max-w-[85%] rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-[0_1px_2px_rgba(15,42,92,0.06)]">
        <div className="flex items-center gap-2">
          <p className="text-[11.5px] font-semibold text-[#0078d4]">{nameOf(m.from)}</p>
          <Icon icon="mdi:dots-vertical" className="ml-auto text-[13px] text-slate-400" aria-hidden />
        </div>
        {also ? (
          <p className="mt-0.5 flex items-center gap-1 text-[10.5px] text-slate-500">
            <Icon icon="mdi:arrow-left-bold" className="text-[11px] text-[#0078d4]" aria-hidden /> Also sent to {also}
          </p>
        ) : null}
        <p className="mt-0.5 text-[13px] leading-snug text-slate-900">{m.text}</p>
        <p className="mt-0.5 text-right text-[10px] text-slate-400">{m.time}</p>
      </div>
    </div>
  );
}

function EmptyPane({ icon, title, text }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-6 text-center">
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-200 bg-sky-50 text-[#0078d4]"
      >
        <Icon icon={icon} className="text-[24px]" aria-hidden />
      </motion.span>
      <p className="mt-3 text-[14px] font-semibold text-slate-900">{title}</p>
      <p className="mt-1 max-w-[280px] text-[12px] leading-relaxed text-slate-500">{text}</p>
    </div>
  );
}

const SAVED = [
  { id: "s1", from: "sneha", where: "web", date: "Dec 18, 2026, 11:09 AM", text: "Release notes for review. Comments by 3 PM, please.", kind: "text" },
  { id: "s2", from: "sneha", where: "web", date: "Dec 18, 2026, 11:08 AM", text: "release-notes-2.8.pdf", kind: "file", meta: "release-notes-2.8.pdf · 860 KB" },
  { id: "s3", from: "aarav", where: "general", date: "Dec 17, 2026, 9:30 AM", text: "Office closed on Friday, 25 Dec. We're back on Monday, 28 Dec.", kind: "text" },
  { id: "s4", from: "priya", where: "priya", date: "Dec 16, 2026, 10:15 AM", text: "attendance-v2-screens.pdf", kind: "file", meta: "attendance-v2-screens.pdf · 2.4 MB" },
  { id: "s5", from: "meera", where: "meera", date: "Dec 15, 2026, 11:18 AM", text: "Please keep the original bills till the audit.", kind: "text" },
  { id: "s6", from: "neha", where: "pune", date: "Dec 12, 2026, 4:02 PM", text: "team-offsite-photo.png", kind: "image", meta: "team-offsite-photo.png · 1.8 MB" },
  { id: "s7", from: ME, where: "rohan", date: "Dec 11, 2026, 6:40 PM", text: "Crash-free sessions last week: 99.2%. Dashboard is in the review invite.", kind: "text" },
];

function SavedPane() {
  const [items, setItems] = useState(SAVED);
  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div className="flex shrink-0 items-center gap-3 border-b border-slate-200 px-4 py-3 sm:px-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0078d4]">
          <Icon icon="mdi:bookmark-outline" className="text-[16px]" aria-hidden />
        </span>
        <div className="min-w-0">
          <h3 className="text-[16px] font-semibold tracking-tight text-slate-900">Saved</h3>
          <p className="text-[12px] text-slate-500">Messages you bookmarked across all chats</p>
        </div>
        <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-slate-600">{items.length}</span>
      </div>
      <ul className="cl-scroll min-h-0 flex-1 overflow-y-auto bg-[#f8fafc] p-3 sm:p-4">
        <AnimatePresence initial={false}>
          {items.map((s, i) => (
            <motion.li
              key={s.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.3, delay: Math.min(i, 8) * 0.04, ease: HF_EASE } }}
              exit={{ opacity: 0, x: 40, height: 0, paddingTop: 0, paddingBottom: 0, transition: { duration: 0.28, ease: HF_EASE } }}
              className="overflow-hidden pb-2"
            >
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 transition-shadow hover:shadow-[0_6px_16px_-10px_rgba(15,42,92,0.35)]">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0078d4]">
                  <Icon
                    icon={s.kind === "file" ? "mdi:paperclip" : s.kind === "image" ? "mdi:image-outline" : "mdi:message-text-outline"}
                    className="text-[16px]"
                    aria-hidden
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[12px] font-semibold text-[#0078d4]">{nameOf(s.from)}</span>
                    <span className="text-[10.5px] text-slate-400">
                      {s.date} · {placeOf(s.where)}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-slate-900">
                    {nameOf(s.from)}: {s.text}
                  </span>
                  {s.meta ? <span className="mt-0.5 block text-[11px] text-slate-500">{s.meta}</span> : null}
                </span>
                <button
                  type="button"
                  onClick={() => setItems((xs) => xs.filter((x) => x.id !== s.id))}
                  aria-label={`Remove from saved: ${s.text}`}
                  title="Remove from saved"
                  className="mt-0.5 shrink-0 rounded p-1 text-[#0078d4] transition-colors hover:bg-sky-50"
                >
                  <Icon icon="mdi:bookmark" className="text-[16px]" />
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
        {items.length === 0 ? (
          <li className="flex h-full items-center justify-center">
            <EmptyPane icon="mdi:bookmark-outline" title="Nothing saved yet" text="Bookmark any message and it waits here, across every chat." />
          </li>
        ) : null}
      </ul>
    </div>
  );
}

const BROADCASTS = [
  {
    id: "b-release",
    name: "Release updates",
    people: ["sneha", "vivek", "rahul", "priya", "rohan"],
    count: 38,
    date: "18 Dec",
    sends: [
      { text: "Release 2.7 is live. Thanks, everyone! 🎉", time: "Dec 4, 9:12 PM", read: 34 },
      { text: "Release 2.8 goes out tonight at 9 PM. Staging freezes at 5.", time: "Today, 9:46 AM", read: 21 },
    ],
  },
  {
    id: "b-pune",
    name: "Pune office notices",
    people: ["neha", "kabir", "aarav"],
    count: 46,
    date: "12 Dec",
    sends: [{ text: "The cafeteria is closed for maintenance on Saturday.", time: "Dec 12, 4:10 PM", read: 41 }],
  },
  {
    id: "b-leads",
    name: "Team leads",
    people: ["rohan", "sneha", "meera"],
    count: 9,
    date: "8 Dec",
    sends: [{ text: "Q4 appraisal forms are due by 20 Dec.", time: "Dec 8, 10:30 AM", read: 9 }],
  },
];

function BroadcastPane({ isMd }) {
  const [lists, setLists] = useState(BROADCASTS);
  const [openId, setOpenId] = useState(null);
  const [text, setText] = useState("");
  const open = lists.find((b) => b.id === openId) ?? null;
  const showList = isMd || !open;
  const showDetail = isMd || !!open;
  const send = () => {
    const v = text.trim();
    if (!v || !open) return;
    setLists((ls) =>
      ls.map((b) => (b.id === open.id ? { ...b, date: "Now", sends: [...b.sends, { text: v, time: "Just now", read: 0, fresh: true }] } : b)),
    );
    setText("");
  };

  return (
    <div className="flex h-full min-h-0 bg-white">
      {showList ? (
        <div className={`flex min-h-0 flex-col border-r border-slate-200 ${isMd ? "w-[280px] shrink-0" : "w-full"}`}>
          <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3">
            <h3 className="text-[16px] font-semibold tracking-tight text-slate-900">Broadcasts</h3>
            <span className="flex items-center gap-2.5 text-[#0078d4]">
              <Icon icon="mdi:plus" className="text-[18px]" aria-hidden />
              <Icon icon="mdi:magnify" className="text-[17px]" aria-hidden />
            </span>
          </div>
          <ul className="cl-scroll min-h-0 flex-1 overflow-y-auto py-1">
            {lists.map((b, i) => {
              const on = b.id === openId;
              return (
                <motion.li
                  key={b.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05, ease: HF_EASE }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(b.id)}
                    className={`relative flex w-full items-center gap-2.5 px-4 py-2.5 text-left transition-colors ${on ? "bg-[#eaf3fc]" : "hover:bg-slate-50"}`}
                  >
                    {on ? <span className="absolute inset-y-0 left-0 w-[3px] bg-[#0078d4]" /> : null}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-200/80 bg-blue-50 text-[#0078d4]">
                      <Icon icon="mdi:bullhorn-outline" className="text-[15px]" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold text-slate-900">{b.name}</span>
                      <span className="block text-[11px] text-slate-500">{b.count} people</span>
                    </span>
                    <span className="shrink-0 text-[10.5px] text-slate-400">{b.date}</span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {showDetail ? (
        open ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={open.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.3, ease: HF_EASE }}
              className="flex min-h-0 min-w-0 flex-1 flex-col"
            >
              <div className="flex shrink-0 items-center gap-3 border-b border-slate-200 px-4 py-2.5">
                {!isMd ? (
                  <button type="button" onClick={() => setOpenId(null)} aria-label="Back to broadcasts" className="text-slate-500">
                    <Icon icon="mdi:arrow-left" className="text-[18px]" />
                  </button>
                ) : null}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-200/80 bg-blue-50 text-[#0078d4]">
                  <Icon icon="mdi:bullhorn-outline" className="text-[17px]" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-slate-900">{open.name}</p>
                  <p className="text-[11px] text-slate-500">{open.count} people · each gets it as a direct message</p>
                </div>
                <span className="ml-auto flex -space-x-1.5">
                  {open.people.slice(0, 4).map((p) => (
                    <span key={p} className="rounded-full ring-2 ring-white">
                      <WhoAvatar who={p} size={24} />
                    </span>
                  ))}
                  <span className="flex h-6 items-center rounded-full bg-slate-100 px-1.5 text-[10px] font-semibold text-slate-600 ring-2 ring-white">
                    +{open.count - Math.min(4, open.people.length)}
                  </span>
                </span>
              </div>
              <div className="cl-scroll flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-y-auto bg-[#f8fafc] px-4 py-4">
                {open.sends.map((s, i) => (
                  <motion.div
                    key={`${s.time}-${i}`}
                    initial={s.fresh ? { opacity: 0, y: 16, scale: 0.96 } : false}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.32, ease: HF_EASE }}
                    className="ml-auto max-w-[80%]"
                  >
                    <div className="rounded-xl rounded-br-sm bg-[#0078d4] px-3 py-2 text-[13px] leading-snug text-white shadow-[0_6px_14px_-8px_rgba(0,120,212,0.8)]">
                      {s.text}
                      <p className="mt-0.5 text-right text-[10px] text-white/75">{s.time}</p>
                    </div>
                    <p className="mt-1 flex items-center justify-end gap-1 text-[10.5px] text-slate-500">
                      <Icon icon="mdi:bullhorn-outline" className="text-[11px]" aria-hidden />
                      Sent to {open.count} · {s.fresh ? "Delivered" : `${s.read} read`}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="shrink-0 border-t border-slate-200 bg-white p-3">
                <div className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 focus-within:border-[#0078d4] focus-within:ring-2 focus-within:ring-sky-100">
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        send();
                      }
                    }}
                    placeholder={`Message everyone on ${open.name}…`}
                    aria-label={`Message everyone on ${open.name}`}
                    className="min-w-0 flex-1 bg-transparent text-[13px] text-slate-900 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={send}
                    disabled={!text.trim()}
                    aria-label="Send broadcast"
                    className="flex h-7 w-8 items-center justify-center rounded-md bg-[#0078d4] text-white transition-opacity disabled:opacity-35"
                  >
                    <Icon icon="mdi:send" className="text-[14px]" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <EmptyPane icon="mdi:bullhorn-outline" title="Pick a broadcast list" text="Select a list on the left to view sends and message everyone on it." />
        )
      ) : null}
    </div>
  );
}

function ScheduledPane({ state, kind, setKind, onSendNow, onRemove }) {
  const scheduled = CONVOS.flatMap((c) => state.threads[c.id].scheduled.map((s) => ({ ...s, c })));
  const drafts = CONVOS.filter((c) => state.threads[c.id].draft.trim()).map((c) => ({ id: `d-${c.id}`, c, text: state.threads[c.id].draft.trim() }));
  const isDraft = kind === "drafts";
  const items = isDraft ? drafts : scheduled;
  const kinds = [
    { id: "scheduled", label: "Scheduled", n: scheduled.length },
    { id: "drafts", label: "Drafts", n: drafts.length },
  ];
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f8fafc]">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h3 className="text-[16px] font-semibold tracking-tight text-slate-900">Scheduled &amp; Drafts</h3>
          <p className="text-[12px] text-slate-500">Manage your queued messages and saved drafts</p>
        </div>
        <LayoutGroup id="cl-kind">
          <div role="radiogroup" aria-label="Show" className="inline-flex rounded-md border border-slate-200 bg-slate-200 p-0.5">
            {kinds.map((k) => {
              const on = kind === k.id;
              return (
                <button
                  key={k.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setKind(k.id)}
                  className={`cl-focus relative inline-flex h-7 items-center gap-1.5 rounded px-3 text-[12px] ${
                    on ? "font-semibold text-[#0078d4]" : "font-medium text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {on ? (
                    <motion.span layoutId="cl-kind-thumb" transition={{ duration: 0.3, ease: HF_EASE }} className="absolute inset-0 rounded bg-white shadow-xs" aria-hidden />
                  ) : null}
                  <span className="relative">{k.label}</span>
                  <span className="relative tabular-nums text-slate-400">{k.n}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>
      <div data-lenis-prevent className="cl-scroll min-h-0 flex-1 overflow-y-auto p-3 sm:p-5">
        {items.length ? (
          <ul className="mx-auto max-w-[760px] space-y-2.5">
            <AnimatePresence initial={false}>
              {items.map((it, i) => (
                <motion.li
                  key={it.id}
                  layout="position"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.14 } }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: HF_EASE }}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${isDraft ? "bg-amber-50 text-amber-600" : "bg-sky-50 text-[#0078d4]"}`}
                    aria-hidden
                  >
                    <Icon icon={isDraft ? "mdi:pencil-outline" : "mdi:calendar-clock-outline"} className="text-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {isDraft ? (
                        <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10.5px] font-semibold text-amber-800">Draft</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10.5px] font-semibold text-[#005a9e]">
                          <Icon icon="mdi:clock-outline" className="text-[12px]" aria-hidden />
                          {it.when}
                        </span>
                      )}
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-medium text-slate-700">
                        {it.c.kind === "group" ? "Group" : "DMs"}
                      </span>
                    </div>
                    <h4 className="mt-1 truncate text-[13.5px] font-bold text-gray-900">{titleOf(it.c)}</h4>
                    <p className="mt-0.5 line-clamp-2 text-[12px] leading-relaxed text-slate-500">{it.text}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onSendNow(it, isDraft)}
                      title="Send now"
                      aria-label={`Send now to ${titleOf(it.c)}`}
                      className="cl-focus flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-sky-50 hover:text-[#0078d4]"
                    >
                      <Icon icon="mdi:send-outline" className="text-[16px]" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(it, isDraft)}
                      title={isDraft ? "Delete draft" : "Cancel schedule"}
                      aria-label={`${isDraft ? "Delete draft" : "Cancel schedule"} for ${titleOf(it.c)}`}
                      className="cl-focus flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Icon icon="mdi:trash-can-outline" className="text-[16px]" aria-hidden />
                    </button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <Empty
            icon={isDraft ? "mdi:pencil-outline" : "mdi:calendar-clock-outline"}
            title={isDraft ? "No drafts saved" : "Nothing scheduled yet"}
            text={
              isDraft
                ? "Start a message in any chat and leave it. It waits here as a draft."
                : "Write a message in any chat, then pick a time from the arrow next to Send."
            }
          />
        )}
      </div>
    </div>
  );
}

/* ------------------------------ try chips ------------------------------ */

function TryChip({ item, done, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${item.label}${done ? " (done)" : ""}`}
      className={`cl-focus inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-colors duration-300 ${
        done ? "border-sky-200 bg-sky-50 text-[#005a9e]" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
      }`}
    >
      {done ? (
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0078d4]" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <motion.path d="M5 12.5l4.2 4.2L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, ease: "easeOut" }} />
          </svg>
        </span>
      ) : (
        <Icon icon={item.icon} className="text-[14px] text-slate-400" aria-hidden />
      )}
      <span className="sm:hidden">{item.short}</span>
      <span className="hidden sm:inline">{item.label}</span>
    </button>
  );
}

/* ------------------------------ section ------------------------------ */

const noSubscribe = () => () => {};

export function ConnectLive({ reveal = true, frame = "card" } = {}) {
  const app = frame === "app";
  const reduce = useReducedMotion();
  const isMd = useIsDesktop(768);
  // Hold the chat view until the breakpoint is resolved, so refresh never flashes the phone layout.
  const layoutReady = useSyncExternalStore(noSubscribe, () => true, () => false);
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const searchRef = useRef(null);
  const searchBtnRef = useRef(null);
  const focusSearchRef = useRef(false);
  const composerRef = useRef(null);
  const inView = useInView(frameRef, { once: true, amount: 0.45 });

  // Depth: the card rises and the app window opens from a soft inset as it scrolls in (scrubbed,
  // so it closes again on the way back up); two background glows drift at different speeds.
  const { scrollYProgress: enter } = useScroll({ target: frameRef, offset: ["start end", "start 0.5"] });
  const enterSmooth = useSpring(enter, { stiffness: 150, damping: 30, mass: 0.6 });
  const clip = useTransform(enterSmooth, [0, 1], ["inset(6% 4% 9% 4% round 26px)", "inset(0% 0% 0% 0% round 16px)"]);
  const lift = useTransform(enterSmooth, [0, 1], [56, 0]);
  const { scrollYProgress: through } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const glowA = useTransform(through, [0, 1], [-80, 100]);
  const glowB = useTransform(through, [0, 1], [120, -120]);

  const [state, dispatch] = useReducer(reducer, undefined, initState);
  const [workspace, setWorkspaceRaw] = useState("all");
  const [filter, setFilter] = useState("all");
  const [searchOpen, setSearchOpen] = useState(false);
  const [collapsed, setCollapsed] = useState({});
  const [kind, setKind] = useState("scheduled");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("messages");
  const [pane, setPane] = useState("list");
  const [picker, setPicker] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [done, setDone] = useState({});
  const [announce, setAnnounce] = useState("");

  const clock = useRef(12 * 60 + 34);
  const seq = useRef(0);
  const replyIdx = useRef({});
  const pending = useRef({});
  const timers = useRef(new Set());

  const q = query.trim().toLowerCase();
  const searching = searchOpen && q.length >= 2 ? q : "";
  const counts = useMemo(() => {
    if (!searching) return {};
    return Object.fromEntries(CONVOS.map((c) => [c.id, state.threads[c.id].messages.filter((m) => matchesQuery(m, searching)).length]));
  }, [searching, state.threads]);

  const badges = useMemo(() => {
    let dms = 0;
    let groups = 0;
    let scheduled = 0;
    CONVOS.forEach((c) => {
      const t = state.threads[c.id];
      if (c.kind === "dm") dms += t.unread;
      else groups += t.unread;
      scheduled += t.scheduled.length;
    });
    return { all: dms + groups, dms, groups, scheduled };
  }, [state.threads]);

  const convo = CONVO[state.active];
  const thread = state.threads[state.active];

  /* timers: everything scripted is cancelled on unmount */
  useEffect(() => {
    const all = timers.current;
    const byConvo = pending.current;
    return () => {
      all.forEach((t) => clearTimeout(t));
      Object.values(byConvo).forEach((list) => list.forEach((t) => clearTimeout(t)));
    };
  }, []);

  const later = useCallback((fn, ms) => {
    const t = setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  }, []);

  const queue = useCallback((cid, fn, ms) => {
    const t = setTimeout(fn, ms);
    (pending.current[cid] ||= []).push(t);
  }, []);

  const cancelPending = useCallback((cid) => {
    (pending.current[cid] || []).forEach((t) => clearTimeout(t));
    pending.current[cid] = [];
  }, []);

  const nextTime = useCallback(() => {
    const t = fmtClock(clock.current);
    clock.current += 1;
    return t;
  }, []);

  const mark = useCallback((key) => setDone((d) => (d[key] ? d : { ...d, [key]: true })), []);

  /* A colleague answers: Delivered → Seen → "… is typing…" → reply. */
  const send = useCallback(
    (cid, text) => {
      const c = CONVO[cid];
      seq.current += 1;
      const id = `s${seq.current}`;
      dispatch({ type: "send", id: cid, msg: { id, from: ME, text, time: nextTime(), status: "sent", reactions: [] } });
      mark("send");
      cancelPending(cid);
      dispatch({ type: "typing", id: cid, who: null });
      later(() => dispatch({ type: "status", id: cid, msgId: id, status: "delivered" }), 700);
      if (!c.replies.length) return;
      const away = c.kind === "dm" && PEOPLE[c.who].presence === "away";
      const seenAt = away ? 2800 : 1500;
      queue(cid, () => dispatch({ type: "seen", id: cid }), seenAt);
      const i = replyIdx.current[cid] || 0;
      replyIdx.current[cid] = i + 1;
      const [from, reply] = c.replies[i % c.replies.length];
      const typeAt = seenAt + 500;
      const typeFor = 1200 + Math.min(1600, reply.length * 30);
      queue(cid, () => dispatch({ type: "typing", id: cid, who: from }), typeAt);
      queue(
        cid,
        () => {
          seq.current += 1;
          dispatch({ type: "receive", id: cid, msg: { id: `r${seq.current}`, from, text: reply, time: nextTime(), reactions: [] } });
          setAnnounce(`${PEOPLE[from].name}: ${reply}`);
        },
        typeAt + typeFor,
      );
    },
    [cancelPending, dispatch, later, mark, nextTime, queue, setAnnounce],
  );

  /* The page comes alive once: Priya is already typing when the window opens. */
  const liveStarted = useRef(false);
  useEffect(() => {
    if (!inView || liveStarted.current) return;
    liveStarted.current = true;
    const [from, text] = CONVO.priya.live;
    const deliver = () => {
      seq.current += 1;
      dispatch({ type: "receive", id: "priya", msg: { id: `l${seq.current}`, from, text, time: nextTime(), reactions: [] } });
      setAnnounce(`${PEOPLE[from].name}: ${text}`);
    };
    if (reduce) {
      queue("priya", deliver, 0);
      return;
    }
    queue("priya", () => dispatch({ type: "typing", id: "priya", who: from }), 1300);
    queue("priya", deliver, 3600);
  }, [inView, reduce, queue, nextTime]);

  /* --------------------------- actions --------------------------- */

  const setWorkspace = useCallback(
    (id) => {
      setWorkspaceRaw(id);
      setPicker(null);
      setMenuOpen(false);
      if (!isMd) setPane("list");
    },
    [isMd],
  );

  const open = useCallback(
    (cid) => {
      dispatch({ type: "open", id: cid });
      if (cid !== state.active) {
        setTab("messages");
        setPicker(null);
        setMenuOpen(false);
      }
      if (!isMd) {
        setPane("thread");
        setTimeout(() => frameRef.current?.querySelector("[data-cl-back]")?.focus({ preventScroll: true }), 60);
      }
    },
    [dispatch, isMd, state.active],
  );

  const back = useCallback(() => {
    setPane("list");
    const id = state.active;
    setTimeout(() => frameRef.current?.querySelector(`[data-cl-item="${id}"]`)?.focus({ preventScroll: true }), 60);
  }, [state.active]);

  const react = useCallback(
    (msgId, e, fromChip = false) => {
      dispatch({ type: "react", id: state.active, msgId, e });
      mark("react");
      if (!fromChip) setPicker(null);
    },
    [dispatch, mark, state.active],
  );

  const pin = useCallback(
    (msgId, pinned) => {
      dispatch({ type: "pin", id: state.active, msgId });
      setAnnounce(pinned ? "Message pinned." : "Message unpinned.");
    },
    [dispatch, setAnnounce, state.active],
  );

  const schedule = useCallback(
    (text, when) => {
      seq.current += 1;
      dispatch({ type: "schedule", id: state.active, item: { id: `t${seq.current}`, text, when } });
      setMenuOpen(false);
      mark("schedule");
      setAnnounce(`Message scheduled for ${when}.`);
      composerRef.current?.focus({ preventScroll: true });
    },
    [dispatch, mark, setAnnounce, state.active],
  );

  const onSearchDone = useCallback(
    (value) => {
      const v = value.trim().toLowerCase();
      if (v.length < 2) return;
      const any = CONVOS.some((c) => state.threads[c.id].messages.some((m) => matchesQuery(m, v)));
      if (any) mark("search");
    },
    [mark, state.threads],
  );

  const toggleSearch = useCallback(() => {
    if (searchOpen) {
      setSearchOpen(false);
      setQuery("");
      setTimeout(() => searchBtnRef.current?.focus({ preventScroll: true }), 30);
    } else {
      // The search box mounts after the read filter has faded out; it takes focus as it mounts.
      focusSearchRef.current = true;
      setSearchOpen(true);
    }
  }, [searchOpen]);

  const tryIt = (key) => {
    // Coming from the Scheduled tab, the chat view mounts after the tab's fade.
    const wait = workspace === "scheduled" ? 280 : 70;
    if (workspace === "scheduled") setWorkspaceRaw("all");
    if (key === "search") {
      if (!isMd) setPane("list");
      const box = searchOpen && workspace !== "scheduled" ? searchRef.current : null;
      if (box && box.isConnected) {
        box.focus({ preventScroll: true });
      } else {
        focusSearchRef.current = true;
        setSearchOpen(true);
      }
      return;
    }
    let cid = state.active;
    if ((key === "send" || key === "schedule") && CONVO[cid].hostOnly) {
      cid = "priya";
      dispatch({ type: "open", id: cid });
    }
    if (!isMd) setPane("thread");
    setTab("messages");
    if (key === "react") {
      setQuery("");
      const list = state.threads[cid].messages;
      const target = findLast(list, (m) => m.from !== ME);
      setMenuOpen(false);
      setPicker(target ? target.id : null);
      return;
    }
    setPicker(null);
    if (key === "schedule") {
      if (!state.threads[cid].draft.trim()) dispatch({ type: "draft", id: cid, text: SCHEDULE_HINT });
      setMenuOpen(true);
      return;
    }
    setTimeout(() => composerRef.current?.focus({ preventScroll: true }), wait);
  };

  /* --------------------------- render --------------------------- */

  const inbox = (
    <Inbox
      state={state}
      workspace={workspace}
      filter={filter}
      setFilter={setFilter}
      searchOpen={searchOpen}
      toggleSearch={toggleSearch}
      query={query}
      setQuery={setQuery}
      q={searching}
      counts={counts}
      collapsed={collapsed}
      toggleSection={(key) => setCollapsed((s) => ({ ...s, [key]: !s[key] }))}
      searchRef={searchRef}
      searchBtnRef={searchBtnRef}
      focusSearchRef={focusSearchRef}
      onOpen={open}
      onSearchDone={onSearchDone}
    />
  );

  const threadView = (
    <div className="flex h-full min-h-0 min-w-0 flex-col bg-white">
      <ThreadHeader
        convo={convo}
        fav={state.favorites.includes(convo.id)}
        onFav={() => dispatch({ type: "favorite", id: convo.id })}
        onBack={isMd ? null : back}
      />
      <ThreadTabs tab={tab} setTab={setTab} pins={thread.messages.filter((m) => m.pinned).length} convoId={convo.id} />
      {searching && tab === "messages" ? (
        <div className="flex shrink-0 items-center gap-2 border-b border-amber-100 bg-amber-50/60 px-3 py-1.5 text-[11.5px] text-amber-900 sm:px-4">
          <Icon icon="mdi:magnify" className="text-[14px]" aria-hidden />
          <span className="min-w-0 flex-1 truncate">
            {counts[convo.id] || 0} result{counts[convo.id] === 1 ? "" : "s"} for “{searching}” in this chat
          </span>
          <button type="button" onClick={toggleSearch} className="cl-focus shrink-0 rounded-md px-1.5 py-0.5 font-semibold text-amber-900 hover:bg-amber-100">
            Clear
          </button>
        </div>
      ) : null}
      <div id="cl-tabpanel" role="tabpanel" aria-labelledby={`cl-tab-${tab}`} className="relative min-h-0 flex-1 bg-white">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${convo.id}-${tab}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
            transition={{ duration: 0.3, ease: HF_EASE }}
            className="absolute inset-0"
          >
            {tab === "messages" ? (
              <MessageList
                convo={convo}
                thread={thread}
                q={searching}
                reduce={reduce}
                picker={picker}
                onPicker={setPicker}
                onReact={react}
                onPin={pin}
              />
            ) : tab === "files" ? (
              <FilesPane thread={thread} />
            ) : (
              <PinsPane thread={thread} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      {tab === "messages" ? (
        <Composer
          convo={convo}
          thread={thread}
          inputRef={composerRef}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          onDraft={(text) => dispatch({ type: "draft", id: convo.id, text })}
          onSend={(text) => send(convo.id, text)}
          onSchedule={schedule}
          onSeeScheduled={() => {
            setKind("scheduled");
            setWorkspace("scheduled");
          }}
        />
      ) : null}
    </div>
  );

  const chatView = isMd ? (
    <div className="absolute inset-0 grid grid-cols-[236px_minmax(0,1fr)] lg:grid-cols-[272px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
      <div className="min-h-0">{inbox}</div>
      {threadView}
    </div>
  ) : (
    <AnimatePresence initial={false} mode="popLayout">
      {pane === "list" ? (
        <motion.div
          key="list"
          initial={reduce ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24, transition: { duration: 0.18 } }}
          transition={{ duration: 0.32, ease: HF_EASE }}
          className="absolute inset-0"
        >
          {inbox}
        </motion.div>
      ) : (
        <motion.div
          key="thread"
          initial={reduce ? false : { opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 28, transition: { duration: 0.18 } }}
          transition={{ duration: 0.32, ease: HF_EASE }}
          className="absolute inset-0"
        >
          {threadView}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div ref={sectionRef} id="connect-live" className="connect-ui relative">
        <MotionConfig reducedMotion="user">
          <motion.div
            style={reduce || !reveal ? undefined : { y: lift }}
            className={
              app
                ? "overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_50px_100px_-50px_rgba(15,42,92,0.55),0_2px_8px_-2px_rgba(15,23,42,0.08)] sm:rounded-[20px]"
                : "hf-rim rounded-[28px] bg-white p-3 shadow-[0_40px_80px_-56px_rgba(15,42,92,0.55)] sm:p-6"
            }
          >
            {app ? (
              /* Window title bar, as on the Connect desktop app */
              <div className="flex h-9 items-center justify-between border-b border-slate-200/80 bg-white px-3.5 sm:h-10">
                <img src={CONNECT_LOGO} alt="Empayro Connect" className="h-[22px] w-auto select-none" draggable={false} />
                <span className="flex items-center gap-4 text-[15px] text-slate-400" aria-hidden>
                  <Icon icon="mdi:minus" />
                  <Icon icon="mdi:checkbox-blank-outline" className="text-[13px]" />
                  <Icon icon="mdi:close" />
                </span>
              </div>
            ) : null}
            {app ? null : (
            <>
            {/* Card bar: what this is + things to try (each one ticks itself off) */}
            <div className="mb-3 flex flex-col gap-3 border-b border-slate-100 px-1 pb-3 sm:mb-5 sm:pb-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="flex items-center gap-2.5 text-[13px] font-semibold text-slate-800">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0078d4] ring-1 ring-sky-100">
                  <Icon icon="mdi:forum-outline" className="text-[17px]" aria-hidden />
                </span>
                Empayro Connect
                <span className="font-normal text-slate-400">· Demo workspace</span>
              </p>
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Things to try">
                <span className="mr-1 text-[12px] font-medium text-slate-400">Try:</span>
                {TRY.map((item) => (
                  <TryChip key={item.key} item={item} done={Boolean(done[item.key])} onClick={() => tryIt(item.key)} />
                ))}
              </div>
            </div>
            </>
            )}

            <motion.div
              ref={frameRef}
              style={reduce || !reveal ? undefined : { clipPath: clip }}
              className={
                app
                  ? "relative h-[600px] overflow-hidden bg-white md:h-[620px] lg:grid lg:h-[640px] lg:grid-cols-[76px_minmax(0,1fr)]"
                  : "relative h-[600px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white md:h-[620px] lg:grid lg:h-[660px] lg:grid-cols-[60px_minmax(0,1fr)]"
              }
            >
              {app ? <AppRail unread={badges.all} /> : <Rail unread={badges.all} />}
              <div className="flex h-full min-h-0 min-w-0 flex-col">
                <ChromeTabs value={workspace} onChange={setWorkspace} badges={badges} full={app} />
                <div id="cl-ws-panel" role="tabpanel" aria-labelledby={`cl-ws-${workspace}`} className="relative min-h-0 flex-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={PANE_TABS.includes(workspace) ? workspace : "chat"}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.14 } }}
                      transition={{ duration: 0.3, ease: HF_EASE }}
                      className="absolute inset-0"
                    >
                      {workspace === "threads" ? (
                        <ThreadsPane isMd={isMd} />
                      ) : workspace === "saved" ? (
                        <SavedPane />
                      ) : workspace === "broadcast" ? (
                        <BroadcastPane isMd={isMd} />
                      ) : workspace === "scheduled" ? (
                        <ScheduledPane
                          state={state}
                          kind={kind}
                          setKind={setKind}
                          onSendNow={(it, isDraft) => {
                            if (!isDraft) dispatch({ type: "unschedule", id: it.c.id, itemId: it.id });
                            send(it.c.id, it.text);
                            setAnnounce(`Sent to ${titleOf(it.c)}.`);
                          }}
                          onRemove={(it, isDraft) => {
                            if (isDraft) dispatch({ type: "draft", id: it.c.id, text: "" });
                            else dispatch({ type: "unschedule", id: it.c.id, itemId: it.id });
                          }}
                        />
                      ) : layoutReady ? (
                        chatView
                      ) : null}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
            {app ? null : <p className="mt-3 px-1 text-[11.5px] text-slate-400">
              A demo built from the real app&apos;s inbox, read receipts, reactions, pins, search and scheduling. Nothing you type leaves this page.
            </p>}
          </motion.div>
        </MotionConfig>
        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
    </div>
  );
}
