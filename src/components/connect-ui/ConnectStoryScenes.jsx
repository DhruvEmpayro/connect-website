"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { motion, useMotionValue, useTransform } from "framer-motion";

/*
 * The "one conversation" stage for the Connect page: Priya's phone and Rahul's desktop showing the
 * same launch conversation. Nothing here runs on a timer — every message, tick, panel and menu is a
 * function of `p`, a MotionValue from 0 to 6 (moment i plays over [i, i + 1]), so the whole scene
 * plays forward and backward with the page scroll. A constant `p` gives a still snapshot.
 *
 * The look and the words are the Empayro Connect app's own (EMPAYRO-Connect-Frontend): the dark nav
 * rail (Chat · Activity · Files · Call History · Meetings · Reminders · To-dos), the Chrome-style tabs
 * (All · DMs · Groups · Threads · Saved · Scheduled · Broadcast), the inbox (Groups / Direct messages),
 * Messages · Files & links · Pins, grey direct bubbles and brand-blue group bubbles, Sent / Delivered /
 * Seen ticks, "… is typing…", polls, Pinned, "1 reply · View thread", the Schedule message menu, the
 * Meetings card (Pending invite → Accepted) and the Reminders page.
 */

/* Logo colours, one per moment, in the house order. */
const MOMENT_COLORS = ["#ED6D19", "#F2A20C", "#40B35C", "#47A1B0", "#2F6EAE", "#0078D4"];

/* When things happen, in `p` units. */
const T = {
  // 1 · Direct message
  typeA: [0.04, 0.18],
  typeAOut: [0.2, 0.23],
  dmSend: [0.2, 0.28],
  sent: [0.22, 0.26],
  arcSend: [0.27, 0.39],
  dmArrive: [0.34, 0.42],
  delivered: [0.4, 0.42],
  seen: [0.5, 0.54],
  deskType: [0.56, 0.64],
  deskTypeOut: [0.65, 0.67],
  phoneTyping: [0.57, 0.61],
  phoneTypingOut: [0.67, 0.69],
  replyDesk: [0.65, 0.71],
  arcReply: [0.65, 0.73],
  replyPhone: [0.69, 0.75],
  // 2 · Group + poll
  toGroup: [1.04, 1.16],
  arcGroup: [1.06, 1.16],
  sys1: [1.18, 1.26],
  sys2: [1.26, 1.34],
  neha: [1.4, 1.5],
  poll: [1.54, 1.64],
  voteRahul: [1.66, 1.7],
  votePriya: [1.74, 1.8],
  voteNeha: [1.84, 1.9],
  // 3 · Announcement, pinned
  typeB: [2.05, 2.19],
  typeBOut: [2.2, 2.23],
  annPhone: [2.2, 2.3],
  arcAnn: [2.26, 2.36],
  annDesk: [2.3, 2.4],
  mention: [2.4, 2.46],
  pinned: [2.5, 2.58],
  react: [2.64, 2.72],
  thread: [2.78, 2.86],
  ringOut: [2.96, 3.06],
  // 4 · Meeting
  railMeetings: [3.04, 3.16],
  meetingIn: [3.06, 3.2],
  meetingCard: [3.16, 3.26],
  arcInvite: [3.26, 3.36],
  push: [3.3, 3.38],
  pushOut: [3.45, 3.5],
  sheet: [3.46, 3.56],
  acceptPress: [3.6, 3.64],
  accepted: [3.64, 3.7],
  priyaAccepted: [3.68, 3.74],
  nehaAccepted: [3.76, 3.82],
  sheetOut: [4.0, 4.1],
  meetingOut: [4.0, 4.12],
  // 5 · Files & links
  fileDrag: [4.13, 4.3],
  fileDragOut: [4.31, 4.35],
  dropZone: [4.17, 4.23],
  dropZoneOut: [4.33, 4.37],
  fileDesk: [4.34, 4.44],
  arcFile: [4.38, 4.48],
  filePhone: [4.42, 4.52],
  filesIn: [4.56, 4.7],
  filesOut: [5.0, 5.12],
  // 6 · Scheduled message (phone) + reminder (desktop)
  typeC: [5.08, 5.22],
  deskMenu: [5.14, 5.22],
  schedMenu: [5.25, 5.33],
  remindPick: [5.27, 5.31],
  schedPick: [5.35, 5.39],
  deskMenuOut: [5.35, 5.41],
  remindToast: [5.4, 5.46],
  schedMenuOut: [5.42, 5.48],
  typeCOut: [5.43, 5.47],
  schedToast: [5.48, 5.56],
  remindToastOut: [5.52, 5.56],
  railReminders: [5.54, 5.66],
  reminderIn: [5.56, 5.7],
  reminderRow: [5.66, 5.74],
};

const NEVER_IN = [-3, -2];
const NEVER_OUT = [98, 99];

/* The app's own colours. */
const BRAND = "#0078d4";
const RAIL_BG =
  "linear-gradient(165deg, rgba(0,120,212,0.1) 0%, transparent 38%), linear-gradient(180deg, #1a2642 0%, #152038 50%, #111a30 100%)";
const CHROME_BG = "linear-gradient(180deg, #bfdbfe 0%, #dbeafe 100%)";

/* ------------------------------------------------------------------ */
/* Scrub primitives                                                    */
/* ------------------------------------------------------------------ */

/**
 * An element that appears over `at` and (optionally) leaves over `out`, following `p` both ways.
 * Opacity always; a small slide in (x / y / scale) and out (yOut) when asked. `fade` < 1 makes the
 * opacity settle within that share of the range (sheets: opaque early, then slide).
 */
export function Scrub({ p, at, out, y = 0, x = 0, s = 1, yOut = 0, fade = 1, className = "", style, children, ...rest }) {
  const a = at || NEVER_IN;
  const o = out || NEVER_OUT;
  const input = [a[0], a[1], o[0], o[1]];
  const fadeInput = [a[0], a[0] + (a[1] - a[0]) * fade, o[1] - (o[1] - o[0]) * fade, o[1]];
  const opacity = useTransform(p, fadeInput, [at ? 0 : 1, 1, 1, out ? 0 : 1]);
  const ty = useTransform(p, input, [at ? y : 0, 0, 0, out ? yOut : 0]);
  const tx = useTransform(p, input, [at ? x : 0, 0, 0, 0]);
  const sc = useTransform(p, input, [at ? s : 1, 1, 1, 1]);
  return (
    <motion.div className={className} style={{ ...style, opacity, x: tx, y: ty, scale: sc }} {...rest}>
      {children}
    </motion.div>
  );
}

/** Opacity from explicit keyframes (for things that leave and come back). */
function Frames({ p, input, output, className = "", style, children }) {
  const opacity = useTransform(p, input, output);
  return (
    <motion.div className={className} style={{ ...style, opacity }}>
      {children}
    </motion.div>
  );
}

/** Masked reveal: a clip-path inset wipe in over `at` (and back out over `out`). */
export function Wipe({ p, at, out, from = "left", round = 0, className = "", style, children }) {
  const a = at || NEVER_IN;
  const o = out || NEVER_OUT;
  const k = useTransform(p, [a[0], a[1], o[0], o[1]], [at ? 0 : 1, 1, 1, out ? 0 : 1]);
  const clipPath = useTransform(k, (v) => {
    const h = `${((1 - v) * 100).toFixed(2)}%`;
    const r = round ? ` round ${round}px` : "";
    if (from === "right") return `inset(0 0 0 ${h}${r})`;
    if (from === "top") return `inset(0 0 ${h} 0${r})`;
    return `inset(0 ${h} 0 0${r})`;
  });
  const opacity = useTransform(k, [0, 0.015], [0, 1]);
  return (
    <motion.div className={className} style={{ ...style, clipPath, WebkitClipPath: clipPath, opacity }}>
      {children}
    </motion.div>
  );
}

/** Reading "ink": each word goes from 25% to full as `p` crosses `range` (calm, word by word). */
export function InkWords({ text, p, range, className = "" }) {
  const words = text.split(" ");
  const n = words.length;
  const [a, b] = range;
  const span = b - a;
  return (
    <p className={className}>
      {words.map((w, i) => (
        <InkWord key={`${w}-${i}`} p={p} from={a + (span * i) / n} to={a + (span * Math.min(n, i + 2.5)) / n}>
          {w}
        </InkWord>
      ))}
    </p>
  );
}

function InkWord({ p, from, to, children }) {
  const opacity = useTransform(p, [from, to], [0.25, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}

/** Two states in one grid cell: `a` gives way to `b` over `at`. */
function Swap({ p, at, a, b, className = "" }) {
  return (
    <span className={`inline-grid ${className}`}>
      <Scrub p={p} out={at} className="[grid-area:1/1]">
        {a}
      </Scrub>
      <Scrub p={p} at={at} s={0.92} className="[grid-area:1/1]">
        {b}
      </Scrub>
    </span>
  );
}

/** Scales a fixed-size design canvas to fit its box (or, with `aspect`, to the box width). */
export function StageScaler({ w, h, max = 1, aspect = false, className = "", children }) {
  const boxRef = useRef(null);
  const [fit, setFit] = useState(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const measure = () => {
      const bw = box.clientWidth;
      const bh = box.clientHeight;
      if (!bw || !bh) return;
      const s = Math.min(bw / w, bh / h, max);
      setFit((cur) => (cur && cur.bw === bw && cur.bh === bh && Math.abs(cur.s - s) < 0.0005 ? cur : { s, bw, bh }));
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(box);
    return () => ro?.disconnect();
  }, [w, h, max]);

  const s = fit?.s ?? 1;
  const dx = fit ? (fit.bw - w * s) / 2 : 0;
  const dy = fit ? (fit.bh - h * s) / 2 : 0;
  return (
    <div
      ref={boxRef}
      className={`relative w-full ${aspect ? "mx-auto" : "h-full"} ${className}`.trim()}
      style={aspect ? { aspectRatio: `${w} / ${h}`, maxWidth: w * max } : undefined}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: w, height: h, transform: `translate(${dx}px, ${dy}px) scale(${s})`, visibility: fit ? undefined : "hidden" }}
      >
        {children}
      </div>
    </div>
  );
}

/** Distance from the top of `root` to the top of `el` (layout offsets: transforms don't skew it). */
function offsetWithin(el, root) {
  let y = 0;
  let node = el;
  while (node && node !== root) {
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return node === root ? y : null;
}

/**
 * Chat columns scroll like a real chat: when a stop's message appears, the column glides up so
 * that message sits at the bottom of the viewport. Stops are measured from the DOM (re-measured
 * on resize / font load); the glide itself is a transform scrubbed by `p`.
 */
function useColumnScroll(p, viewportRef, columnRef, stops, pad = 10) {
  const [frames, setFrames] = useState(null);
  useLayoutEffect(() => {
    const vp = viewportRef.current;
    const col = columnRef.current;
    if (!vp || !col) return undefined;
    const measure = () => {
      const vh = vp.clientHeight;
      if (!vh) return;
      const input = [];
      const output = [];
      let prev = 0;
      stops.forEach(({ id, at }) => {
        const el = col.querySelector(`[data-stop="${id}"]`);
        if (!el) return;
        const top = offsetWithin(el, col);
        if (top == null) return;
        const target = Math.min(0, Math.round(vh - (top + el.offsetHeight) - pad));
        const last = input.length ? input[input.length - 1] : -Infinity;
        const s = Math.max(at[0], last + 0.0001);
        const e = Math.max(at[1], s + 0.0001);
        input.push(s, e);
        output.push(prev, target);
        prev = target;
      });
      if (!input.length) return;
      setFrames((cur) =>
        cur && cur.input.join() === input.join() && cur.output.join() === output.join() ? cur : { input, output },
      );
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(vp);
    ro?.observe(col);
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) measure();
    });
    return () => {
      cancelled = true;
      ro?.disconnect();
    };
  }, [viewportRef, columnRef, stops, pad]);
  return useTransform(p, frames ? frames.input : [0, 1], frames ? frames.output : [0, 0]);
}

/* ------------------------------------------------------------------ */
/* People and message parts, drawn the way Connect draws them           */
/* ------------------------------------------------------------------ */

const PEOPLE = {
  priya: { name: "Priya Shah", first: "Priya", initials: "PS", tone: "bg-pink-500" },
  rahul: { name: "Rahul Mehta", first: "Rahul", initials: "RM", tone: "bg-blue-500" },
  neha: { name: "Neha Patel", first: "Neha", initials: "NP", tone: "bg-emerald-500" },
  vikram: { name: "Vikram Rao", first: "Vikram", initials: "VR", tone: "bg-amber-500" },
};

function Av({ who, size = 20, online = false, className = "" }) {
  const person = PEOPLE[who];
  return (
    <span className={`relative inline-flex shrink-0 ${className}`} style={{ width: size, height: size }}>
      <span
        className={`flex h-full w-full items-center justify-center rounded-full font-semibold text-white ${person.tone}`}
        style={{ fontSize: Math.max(7, Math.round(size * 0.38)) }}
      >
        {person.initials}
      </span>
      {online ? (
        <span className="absolute -bottom-px -right-px h-[7px] w-[7px] rounded-full border-[1.5px] border-white bg-emerald-500" />
      ) : null}
    </span>
  );
}

/** Group avatar: the app's round slate chip with a group (or # for General) icon. */
function GroupAv({ size = 20, icon = "mdi:account-group-outline" }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full border border-slate-200/70 bg-slate-100 text-[#0078d4]"
      style={{ width: size, height: size }}
    >
      <Icon icon={icon} style={{ fontSize: Math.round(size * 0.56) }} aria-hidden />
    </span>
  );
}

/* Tick colours from the app (MessageSeenTicks): grey on grey direct bubbles, light on blue group ones. */
const TICK_COLORS = {
  direct: { sent: "#94a3b8", delivered: "#64748b", seen: "#0078D4" },
  group: { sent: "rgba(255,255,255,0.38)", delivered: "rgba(255,255,255,0.62)", seen: "#7dd3fc" },
};

function Tick({ status = "seen", tone = "direct", size = 11 }) {
  const c = TICK_COLORS[tone][status];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth={status === "seen" ? 2.6 : 2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden
    >
      {status === "sent" ? (
        <polyline points="4.5 11.5 9.5 16.5 19.5 6.5" />
      ) : (
        <>
          <polyline points="2 11.5 7 16.5 17 6.5" />
          <polyline points="7 11.5 12 16.5 22 6.5" />
        </>
      )}
    </svg>
  );
}

/** Sent → Delivered → Seen on Priya's new message, each tick state cross-fading into the next. */
function ScrubTicks({ p }) {
  return (
    <span className="relative inline-flex h-[11px] w-[11px]">
      <Scrub p={p} at={T.sent} out={T.delivered} className="absolute inset-0">
        <Tick status="sent" />
      </Scrub>
      <Scrub p={p} at={T.delivered} out={T.seen} className="absolute inset-0">
        <Tick status="delivered" />
      </Scrub>
      <Scrub p={p} at={T.seen} className="absolute inset-0">
        <Tick status="seen" />
      </Scrub>
    </span>
  );
}

/**
 * A message as Connect draws it. Direct chats: own = grey card, theirs = white card. Groups: own =
 * brand-blue bubble with white text, theirs = white bubble. The sender's name sits in their bubble;
 * time and ticks bottom-right. `name` / `meta` add things to the name row / the time row (left).
 */
function Msg({ who, mine = false, group = false, time, ticks = null, name = null, meta = null, below = null, ring = null, avatar = true, children }) {
  const shell = group
    ? mine
      ? "rounded-[11px] rounded-br-[4px] bg-[#0078d4] text-white shadow-[0_1px_2px_rgba(15,23,42,0.1)]"
      : "rounded-[11px] rounded-bl-[4px] border border-gray-200 bg-white text-gray-800 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
    : mine
      ? "rounded-[9px] border border-gray-300 bg-zinc-200 text-gray-900 shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
      : "rounded-[9px] border border-gray-200 bg-white text-gray-900 shadow-[0_1px_2px_rgba(0,0,0,0.04)]";
  return (
    <div className={`flex w-full gap-1.5 ${mine ? "justify-end" : "justify-start"}`}>
      {!mine && avatar ? <Av who={who} size={18} className="mt-0.5" /> : null}
      <div className={`flex min-w-0 max-w-[84%] flex-col ${mine ? "items-end" : "items-start"}`}>
        <div className={`relative min-w-[60px] px-2 pb-1 pt-1.5 ${shell}`}>
          {ring}
          {!mine ? (
            <div className="flex items-center justify-between gap-2 pb-px text-[8px] font-semibold leading-tight text-[#0078d4]">
              {PEOPLE[who].name}
              {name}
            </div>
          ) : null}
          <div className="text-[9.5px] leading-[1.45]">{children}</div>
          <div className="mt-0.5 flex items-center justify-between gap-2">
            <span>{meta}</span>
            <span
              className={`flex items-center gap-1 text-[7px] font-medium tabular-nums ${group && mine ? "text-white/80" : "text-slate-500"}`}
            >
              {time}
              {ticks}
            </span>
          </div>
        </div>
        {below}
      </div>
    </div>
  );
}

function SystemLine({ children }) {
  return (
    <p className="mx-auto w-fit rounded-full border border-gray-200 bg-white px-2 py-[3px] text-center text-[7.5px] text-[#939393] shadow-xs">
      {children}
    </p>
  );
}

function DayDivider({ children = "Today" }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-px flex-1 bg-gray-200" />
      <span className="rounded-full border border-gray-200 bg-white px-2 py-[2px] text-[7.5px] font-semibold text-gray-700 shadow-xs">
        {children}
      </span>
      <span className="h-px flex-1 bg-gray-200" />
    </div>
  );
}

const Mention = ({ children, onBlue = false }) => (
  <span className={`font-semibold ${onBlue ? "text-[#d7ecff]" : "text-[#0078d4]"}`}>{children}</span>
);

/** A thin ring in the moment colour around the message the moment is about. */
function FocusRing({ p, at, out, color, round = 12 }) {
  return (
    <Scrub
      p={p}
      at={at}
      out={out}
      s={1.04}
      className="pointer-events-none absolute -inset-[3px] border-[1.5px]"
      style={{ borderColor: color, borderRadius: round }}
    />
  );
}

function PinnedChip() {
  return (
    <span className="inline-flex items-center gap-0.5 rounded-[4px] border border-sky-200/80 bg-sky-50/90 px-1 py-[2px] text-[6.5px] font-semibold leading-none text-sky-700">
      <Icon icon="mdi:pin" className="text-[7.5px] text-sky-600" aria-hidden />
      Pinned
    </span>
  );
}

/** Reaction chip; `mine` = I reacted too (the app's blue chip). */
function Reaction({ emoji = "👍", count = 2, mine = false }) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full border px-1.5 py-px text-[8px] ${
        mine ? "border-[#7eb6e8] bg-indigo-50 text-[#0f4c81]" : "border-slate-200 bg-white text-slate-700"
      }`}
    >
      <span aria-hidden>{emoji}</span>
      <span className="font-semibold tabular-nums">{count}</span>
    </span>
  );
}

/** "1 reply · View thread", tied to the bubble above it. */
function ThreadLink() {
  return (
    <span className="inline-flex items-center gap-1 border-l-2 border-[#0078d4]/40 py-px pl-1.5 text-[8px] font-semibold text-[#0078d4]">
      <Icon icon="mdi:message-reply-text-outline" className="text-[9px] text-[#0078d4]/80" aria-hidden />
      1 reply
      <span className="font-medium"> · View thread</span>
    </span>
  );
}

const FILE_KIND = {
  PDF: { icon: "mdi:file-pdf-box", box: "border-rose-200/80 bg-rose-50 text-rose-600", badge: "border-rose-200/80 bg-rose-50 text-rose-700" },
  SHEET: { icon: "mdi:file-excel-box", box: "border-emerald-200/80 bg-emerald-50 text-emerald-600", badge: "border-emerald-200/80 bg-emerald-50 text-emerald-700" },
  PNG: { icon: "mdi:image-outline", box: "border-sky-200/80 bg-sky-50 text-sky-600", badge: "border-sky-200/80 bg-sky-50 text-sky-700" },
  DOC: { icon: "mdi:file-word-box", box: "border-blue-200/80 bg-blue-50 text-blue-600", badge: "border-blue-200/80 bg-blue-50 text-blue-700" },
};

/** The file inside a message. */
function FileCard() {
  return (
    <div className="mt-1 flex w-[150px] items-center gap-1.5 rounded-[7px] border border-slate-200/90 bg-white p-1.5 text-left">
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${FILE_KIND.PDF.box}`}>
        <Icon icon={FILE_KIND.PDF.icon} className="text-[15px]" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[8.5px] font-semibold text-slate-800">careers-page-final.pdf</span>
        <span className="block text-[7px] text-slate-500">PDF · 2.4 MB</span>
      </span>
      <Icon icon="mdi:download" className="shrink-0 text-[11px] text-slate-400" aria-hidden />
    </div>
  );
}

/** The app's typing line ("Rahul is typing…"), shown above the composer. */
function TypingLine({ who }) {
  return (
    <p className="truncate text-[8px] text-gray-500">
      <span className="font-semibold text-gray-800">{PEOPLE[who].first}</span> is typing…
    </p>
  );
}

/** Invite status chip from the meeting card: Pending (sky) → Accepted (green). */
function InviteChip({ who, accepted = false }) {
  return accepted ? (
    <span className="inline-flex items-center gap-0.5 whitespace-nowrap rounded-full bg-emerald-50 px-1.5 py-[2px] text-[7.5px] font-medium text-emerald-700 ring-1 ring-emerald-300/60">
      <Icon icon="mdi:check-circle" className="text-[8px] text-emerald-600" aria-hidden />
      {PEOPLE[who].name} · Accepted
    </span>
  ) : (
    <span className="inline-flex items-center gap-0.5 whitespace-nowrap rounded-full bg-sky-50 px-1.5 py-[2px] text-[7.5px] font-medium text-sky-700 ring-1 ring-sky-300/60">
      {PEOPLE[who].name} · Pending
    </span>
  );
}

/* --- Poll (the app's poll card: POLL chip, votes, question, options with fill bars) --- */

/* Votes, in order: Rahul → Mon, Priya → Mon, Neha → Tue. */
const VOTE_STEPS = [T.voteRahul[0], T.voteRahul[1], T.votePriya[0], T.votePriya[1], T.voteNeha[0], T.voteNeha[1]];
const MON_PCT = [0, 100, 100, 100, 100, 67];
const TUE_PCT = [0, 0, 0, 0, 0, 33];

function PollOption({ p, label, pct, picked = null }) {
  const scaleX = useTransform(p, VOTE_STEPS, pct.map((v) => v / 100));
  const text = useTransform(p, VOTE_STEPS, pct, { clamp: true });
  const pctText = useTransform(text, (v) => `${Math.round(v)}%`);
  return (
    <div className="relative overflow-hidden rounded-[7px] border border-slate-200/80 bg-slate-50/40 px-2 py-[5px]">
      <motion.span aria-hidden className="absolute inset-y-0 left-0 w-full origin-left bg-sky-200/40" style={{ scaleX }} />
      {picked ? <Scrub p={p} at={picked} className="absolute inset-0 rounded-[7px] border border-[#0078d4] bg-sky-50/30" /> : null}
      <div className="relative flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="relative flex h-[9px] w-[9px] shrink-0 rounded-[2.5px] border border-slate-300 bg-white">
            {picked ? (
              <Scrub p={p} at={picked} className="absolute -inset-px flex items-center justify-center rounded-[2.5px] bg-[#0078d4] text-white">
                <Icon icon="mdi:check" className="text-[7px]" aria-hidden />
              </Scrub>
            ) : null}
          </span>
          <span className="truncate text-[8.5px] font-semibold text-slate-800">{label}</span>
        </span>
        <motion.span className="text-[7.5px] font-bold tabular-nums text-slate-700">{pctText}</motion.span>
      </div>
    </div>
  );
}

function PollCard({ p, mine = false, myVote }) {
  return (
    <div className={`flex w-full gap-1.5 ${mine ? "justify-end" : "justify-start"}`}>
      {!mine ? <Av who="rahul" size={18} className="mt-0.5" /> : null}
      <div className="w-[170px] overflow-hidden rounded-[11px] border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 bg-[#d4effc]/50 px-2 pb-1.5 pt-1.5">
          {!mine ? <p className="pb-1 text-[8px] font-semibold text-[#0078d4]">Rahul Mehta</p> : null}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-0.5 rounded-[5px] bg-white px-1.5 py-[2px] ring-1 ring-slate-200/90">
              <Icon icon="mdi:poll" className="text-[9px] text-[#0078d4]" aria-hidden />
              <span className="text-[6.5px] font-bold uppercase tracking-wider text-[#0078d4]">Poll</span>
            </span>
            <span className="relative grid rounded-full bg-white px-1.5 py-[2px] text-[7px] font-semibold text-slate-600 ring-1 ring-slate-200/90">
              <Frames p={p} input={[T.voteRahul[0], T.voteRahul[1]]} output={[1, 0]} className="[grid-area:1/1]">
                0 votes
              </Frames>
              <Scrub p={p} at={T.voteRahul} out={T.votePriya} className="[grid-area:1/1]">
                1 vote
              </Scrub>
              <Scrub p={p} at={T.votePriya} out={T.voteNeha} className="[grid-area:1/1]">
                2 votes
              </Scrub>
              <Scrub p={p} at={T.voteNeha} className="[grid-area:1/1]">
                3 votes
              </Scrub>
            </span>
          </div>
          <p className="mt-1.5 text-[9.5px] font-bold leading-snug text-slate-900">Which day do we launch?</p>
        </div>
        <div className="space-y-1 p-1.5">
          <PollOption p={p} label="Mon, 21 Dec" pct={MON_PCT} picked={myVote} />
          <PollOption p={p} label="Tue, 22 Dec" pct={TUE_PCT} />
        </div>
      </div>
    </div>
  );
}

/** The split send button with its schedule chevron (the app's send group). */
function SendGroup({ pressAt = null, p = null, h = 18 }) {
  return (
    <span className="relative flex shrink-0 items-stretch overflow-hidden rounded-[5px] bg-[#0078d4] text-white" style={{ height: h }}>
      <span className="flex w-[20px] items-center justify-center">
        <Icon icon="mdi:send" className="text-[9px]" aria-hidden />
      </span>
      <span className="relative flex w-[13px] items-center justify-center border-l border-white/35">
        {pressAt ? <Scrub p={p} at={pressAt.in} out={pressAt.out} className="absolute inset-0 bg-black/15" /> : null}
        <Icon icon="mdi:chevron-down" className="relative text-[9px]" aria-hidden />
      </span>
    </span>
  );
}

/** Composer action row: + · Aa · emoji · @ | mic · poll (groups only). */
function ComposerActions({ p, groupFrom = null, size = 10.5 }) {
  const iconCls = "flex h-[15px] w-[15px] items-center justify-center";
  return (
    <span className="flex items-center gap-px text-slate-500" style={{ fontSize: size }} aria-hidden>
      <span className={iconCls}>
        <Icon icon="mdi:plus-circle-outline" />
      </span>
      <span className={iconCls}>
        <Icon icon="mdi:format-letter-case" />
      </span>
      <span className={iconCls}>
        <Icon icon="mdi:emoticon-outline" />
      </span>
      <span className={iconCls}>
        <Icon icon="mdi:at" />
      </span>
      <span className="mx-0.5 h-[10px] w-px bg-slate-200" />
      <span className={iconCls}>
        <Icon icon="mdi:microphone" />
      </span>
      {groupFrom ? (
        <Scrub p={p} at={groupFrom} className={iconCls}>
          <Icon icon="mdi:poll" />
        </Scrub>
      ) : null}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Priya's phone (the app's mobile layout)                             */
/* ------------------------------------------------------------------ */

export const PHONE_W = 214;
export const PHONE_H = 440;

const PHONE_DM_STOPS = [
  { id: "send", at: T.dmSend },
  { id: "reply", at: T.replyPhone },
];
const PHONE_GROUP_STOPS = [
  { id: "sys1", at: T.sys1 },
  { id: "sys2", at: T.sys2 },
  { id: "neha", at: [T.neha[0] + 0.02, T.neha[1] + 0.02] },
  { id: "poll", at: T.poll },
  { id: "ann", at: T.annPhone },
  { id: "file", at: T.filePhone },
];

/** Composer placeholder hides while a message is being typed. */
const PHONE_PLACEHOLDER = {
  input: [T.typeA[0] - 0.01, T.typeA[0], T.typeAOut[1], T.typeAOut[1] + 0.01, T.typeB[0] - 0.01, T.typeB[0], T.typeBOut[1], T.typeBOut[1] + 0.01, T.typeC[0] - 0.01, T.typeC[0], T.typeCOut[1], T.typeCOut[1] + 0.01],
  output: [1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1],
};

function PhoneTyped({ p, at, out, children }) {
  return (
    <Scrub p={p} out={out} className="absolute inset-0 flex items-center overflow-hidden px-2">
      <Wipe p={p} at={at} className="whitespace-nowrap text-[9px] text-slate-800">
        {children}
      </Wipe>
    </Scrub>
  );
}

/** Messages · Files & links · Pins (the conversation's own tabs). */
function ChannelTab({ icon, label, active = null, extra = null, small = false }) {
  return (
    <span
      className={`relative flex shrink-0 items-center gap-1 rounded-[6px] border border-slate-200/90 bg-white font-semibold text-gray-600 ${
        small ? "px-1.5 py-[3px] text-[7px]" : "px-2 py-[3px] text-[7.5px]"
      }`}
    >
      {active}
      <Icon icon={icon} className={`relative text-gray-400 ${small ? "text-[8px]" : "text-[9px]"}`} aria-hidden />
      <span className="relative">{label}</span>
      {extra}
    </span>
  );
}

/** Selected tab: sky border, brand ink (drawn over the plain tab, so it can cross-fade). */
function ActiveTab({ icon, label, small = false }) {
  return (
    <span
      className={`absolute -inset-px flex items-center gap-1 rounded-[6px] border border-sky-300 bg-white font-semibold text-[#0078d4] shadow-xs ${
        small ? "px-1.5 text-[7px]" : "px-2 text-[7.5px]"
      }`}
    >
      <Icon icon={icon} className={small ? "text-[8px]" : "text-[9px]"} aria-hidden />
      {label}
    </span>
  );
}

function PinCount({ p }) {
  return (
    <Scrub p={p} at={T.pinned} s={0.6} className="relative">
      <span className="flex h-[10px] min-w-[10px] items-center justify-center rounded-full bg-[#0078d4] px-0.5 text-[6px] font-bold text-white">1</span>
    </Scrub>
  );
}

export function Phone({ p }) {
  const vpRef = useRef(null);
  const dmRef = useRef(null);
  const groupRef = useRef(null);
  const dmY = useColumnScroll(p, vpRef, dmRef, PHONE_DM_STOPS);
  const groupY = useColumnScroll(p, vpRef, groupRef, PHONE_GROUP_STOPS);

  return (
    <div className="relative h-full w-full rounded-[34px] bg-slate-900 p-[6px] shadow-[0_40px_70px_-34px_rgba(15,42,92,0.6),0_2px_8px_-2px_rgba(15,23,42,0.25)]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white">
        {/* Status bar */}
        <div className="relative flex h-6 shrink-0 items-center justify-between px-5 text-[8.5px] font-semibold text-slate-800">
          <span>10:02</span>
          <span className="absolute left-1/2 top-[5px] h-[14px] w-[58px] -translate-x-1/2 rounded-full bg-slate-900" aria-hidden />
          <span className="flex items-center gap-0.5 text-[10px]" aria-hidden>
            <Icon icon="mdi:signal-cellular-3" />
            <Icon icon="mdi:wifi" />
            <Icon icon="mdi:battery-80" className="rotate-90" />
          </span>
        </div>

        {/* Conversation header: the DM with Rahul, then the new group */}
        <div className="relative h-[42px] shrink-0 border-b border-slate-200/80 bg-white">
          <Scrub p={p} out={T.toGroup} className="absolute inset-0 flex items-center gap-1 px-2">
            <Icon icon="mdi:arrow-left" className="text-[13px] text-slate-500" aria-hidden />
            <Av who="rahul" size={22} online />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-semibold tracking-[-0.01em] text-slate-900">Rahul Mehta</p>
              <p className="text-[7.5px] font-medium text-emerald-600">Online</p>
            </div>
            <PhoneCallButtons />
          </Scrub>
          <Scrub p={p} at={T.toGroup} y={6} className="absolute inset-0 flex items-center gap-1 px-2">
            <Icon icon="mdi:arrow-left" className="text-[13px] text-slate-500" aria-hidden />
            <GroupAv size={22} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[9.5px] font-semibold tracking-[-0.01em] text-slate-900">Careers Launch</p>
              <p className="text-[7.5px] font-medium text-slate-500">3 members</p>
            </div>
            <PhoneCallButtons />
          </Scrub>
        </div>

        {/* Messages · Files & links · Pins */}
        <div className="flex h-[24px] shrink-0 items-center gap-1 border-b border-slate-200/90 bg-white px-2 shadow-[0_2px_8px_rgba(15,23,42,0.05)]">
          <ChannelTab small icon="mdi:message-text-outline" label="Messages" active={<ActiveTab small icon="mdi:message-text-outline" label="Messages" />} />
          <ChannelTab small icon="mdi:file-document-outline" label="Files & links" />
          <ChannelTab small icon="mdi:pin-outline" label="Pins" extra={<PinCount p={p} />} />
        </div>

        {/* Messages */}
        <div ref={vpRef} className="relative min-h-0 flex-1 overflow-hidden bg-zinc-100">
          <Scrub p={p} out={T.toGroup} className="absolute inset-0">
            <motion.div ref={dmRef} style={{ y: dmY }} className="absolute inset-x-0 top-0 space-y-2 px-2 py-2.5">
              <DayDivider />
              <Msg who="rahul" time="9:40 AM">
                Morning! Is the careers page copy final?
              </Msg>
              <Msg mine time="9:42 AM" ticks={<Tick />}>
                Yes — legal signed it off last night.
              </Msg>
              <Scrub p={p} at={T.dmSend} y={12} data-stop="send">
                <Msg mine time="10:02 AM" ticks={<ScrubTicks p={p} />}>
                  Can we lock the launch date?
                </Msg>
              </Scrub>
              <Scrub p={p} at={T.replyPhone} y={8} data-stop="reply">
                <Msg who="rahul" time="10:03 AM">
                  Yes — let&apos;s pull Neha in for the design.
                </Msg>
              </Scrub>
            </motion.div>
          </Scrub>

          <Scrub p={p} at={T.toGroup} className="absolute inset-0">
            <motion.div ref={groupRef} style={{ y: groupY }} className="absolute inset-x-0 top-0 space-y-2 px-2 py-2.5">
              <DayDivider />
              <Scrub p={p} at={T.sys1} y={6} data-stop="sys1">
                <SystemLine>Rahul Mehta created the group</SystemLine>
              </Scrub>
              <Scrub p={p} at={T.sys2} y={6} data-stop="sys2">
                <SystemLine>Rahul Mehta added Neha Patel</SystemLine>
              </Scrub>
              <Scrub p={p} at={[T.neha[0] + 0.02, T.neha[1] + 0.02]} y={12} data-stop="neha">
                <Msg group who="neha" time="10:06 AM">
                  Hi both! Final designs are nearly done — I&apos;ll share them here.
                </Msg>
              </Scrub>
              <Scrub p={p} at={T.poll} y={12} data-stop="poll">
                <PollCard p={p} myVote={T.votePriya} />
              </Scrub>
              <Scrub p={p} at={T.annPhone} y={12} data-stop="ann">
                <Msg
                  group
                  mine
                  time="10:14 AM"
                  ticks={<Tick tone="group" />}
                  ring={<FocusRing p={p} at={T.pinned} out={T.ringOut} color={MOMENT_COLORS[2]} />}
                  meta={
                    <Scrub p={p} at={T.pinned} s={0.8}>
                      <PinnedChip />
                    </Scrub>
                  }
                  below={
                    <div className="mt-1 flex flex-col items-end gap-1">
                      <Scrub p={p} at={T.react} y={4} s={0.85}>
                        <Reaction />
                      </Scrub>
                      <Scrub p={p} at={T.thread} y={4}>
                        <ThreadLink />
                      </Scrub>
                    </div>
                  }
                >
                  Launch: <strong className="font-semibold">Mon, 21 Dec at 10:00 AM</strong>. <Mention onBlue>@Rahul</Mention>{" "}
                  <Mention onBlue>@Neha</Mention> please confirm.
                </Msg>
              </Scrub>
              <Scrub p={p} at={T.filePhone} y={12} data-stop="file">
                <Msg group who="rahul" time="10:20 AM">
                  Final design is here.
                  <FileCard />
                </Msg>
              </Scrub>
            </motion.div>
          </Scrub>
        </div>

        {/* Who is typing (the app keeps a strip for it above the composer) */}
        <div className="relative h-[15px] shrink-0 bg-zinc-100 px-2.5">
          <Scrub p={p} at={T.phoneTyping} out={T.phoneTypingOut} className="absolute inset-x-2.5 top-[2px]">
            <TypingLine who="rahul" />
          </Scrub>
        </div>

        {/* Composer */}
        <div className="shrink-0 border-t border-gray-100 bg-zinc-100 px-2 pb-3 pt-1">
          <div className="rounded-[8px] border border-[#b8c0cc] bg-white">
            <div className="relative h-[22px]">
              <Frames p={p} input={PHONE_PLACEHOLDER.input} output={PHONE_PLACEHOLDER.output} className="absolute inset-0">
                <Scrub p={p} out={T.toGroup} className="absolute inset-0 flex items-center px-2 text-[9px] text-slate-400">
                  Message Rahul Mehta
                </Scrub>
                <Scrub p={p} at={T.toGroup} className="absolute inset-0 flex items-center px-2 text-[9px] text-slate-400">
                  Message Careers Launch
                </Scrub>
              </Frames>
              <PhoneTyped p={p} at={T.typeA} out={T.typeAOut}>
                Can we lock the launch date?
              </PhoneTyped>
              <PhoneTyped p={p} at={T.typeB} out={T.typeBOut}>
                Launch: Mon, 21 Dec at 10:00 AM.
              </PhoneTyped>
              <PhoneTyped p={p} at={T.typeC} out={T.typeCOut}>
                Launch day! We go live at 10:00 AM.
              </PhoneTyped>
            </div>
            <div className="flex items-center justify-between px-1 pb-1">
              <ComposerActions p={p} groupFrom={T.toGroup} />
              <SendGroup p={p} pressAt={{ in: T.schedMenu, out: T.schedMenuOut }} />
            </div>
          </div>
        </div>

        {/* "Schedule message" menu from the send chevron (the app's presets) */}
        <Scrub p={p} at={T.schedMenu} out={T.schedMenuOut} y={8} yOut={8} fade={0.4} className="absolute bottom-[50px] right-2 z-40 w-[138px]">
          <div className="overflow-hidden rounded-[8px] border border-gray-200 bg-white py-1 shadow-[0_14px_30px_-12px_rgba(15,42,92,0.45)]">
            <p className="px-2.5 py-1 text-[7px] font-medium uppercase tracking-wide text-[#939393]">Schedule message</p>
            <p className="px-2.5 py-[5px] text-[9px] text-gray-800">Tomorrow at 9:00 AM</p>
            <div className="relative px-2.5 py-[5px] text-[9px] text-gray-800">
              <Scrub p={p} at={T.schedPick} className="absolute inset-0 bg-[#deeefa]" />
              <span className="relative">Monday at 9:00 AM</span>
            </div>
            <span className="my-1 block border-t border-gray-100" aria-hidden />
            <p className="px-2.5 py-[5px] text-[9px] text-gray-800">Custom time</p>
          </div>
        </Scrub>

        {/* Toast once the message is queued */}
        <Scrub p={p} at={T.schedToast} y={-12} className="absolute inset-x-0 top-[96px] z-30 flex justify-center">
          <span className="flex items-center gap-1.5 rounded-full border border-slate-100 bg-white px-2.5 py-1.5 text-[8.5px] font-medium text-slate-800 shadow-[0_12px_26px_-12px_rgba(15,42,92,0.45)]">
            <Icon icon="mdi:check-circle" className="text-[11px] text-emerald-500" aria-hidden />
            Message scheduled
          </span>
        </Scrub>

        {/* Meeting invite: notification → the meeting card with Accept / Decline */}
        <Scrub p={p} at={T.push} out={T.pushOut} y={-40} yOut={-40} className="absolute inset-x-1.5 top-7 z-30">
          <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_16px_30px_-16px_rgba(15,42,92,0.55)] backdrop-blur">
            <p className="flex items-center gap-1 text-[7.5px] text-slate-500">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded bg-[#0078d4] text-white">
                <Icon icon="lucide:messages-square" className="text-[8px]" aria-hidden />
              </span>
              Empayro Connect · now
            </p>
            <p className="mt-1 text-[8.5px] leading-snug text-slate-700">
              <span className="font-semibold text-slate-900">Rahul Mehta</span> invited you to “Careers page launch review” · Tue, 15 Dec,
              4:00 PM
            </p>
          </div>
        </Scrub>

        <Frames
          p={p}
          input={[T.sheet[0], T.sheet[1], T.sheetOut[0], T.sheetOut[1]]}
          output={[0, 1, 1, 0]}
          className="pointer-events-none absolute inset-0 z-30 bg-slate-900/25"
        />

        <Scrub p={p} at={T.sheet} out={T.sheetOut} y={200} yOut={200} fade={0.3} className="absolute inset-x-0 bottom-0 z-40">
          <div className="rounded-t-[20px] bg-white px-2.5 pb-4 pt-2 shadow-[0_-12px_30px_-18px_rgba(15,42,92,0.5)]">
            <span className="mx-auto block h-1 w-8 rounded-full bg-slate-200" aria-hidden />
            <p className="mt-2 px-0.5 text-[9.5px] font-semibold text-slate-900">Meetings</p>
            <div className="mt-1.5 rounded-[12px] border border-slate-200 bg-white px-2.5 py-2 shadow-xs">
              <div className="flex items-start justify-between gap-1.5">
                <p className="min-w-0 text-[9.5px] font-semibold leading-snug text-gray-900">Careers page launch review</p>
                <Swap
                  p={p}
                  at={T.accepted}
                  className="shrink-0"
                  a={
                    <span className="inline-flex items-center gap-0.5 whitespace-nowrap rounded-full border border-amber-200 bg-amber-50 px-1.5 py-px text-[7px] font-semibold text-amber-700">
                      <Icon icon="mdi:email-outline" className="text-[8px] text-amber-600" aria-hidden />
                      Pending invite
                    </span>
                  }
                  b={
                    <span className="inline-flex whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-1.5 py-px text-[7px] font-semibold text-sky-700">
                      Scheduled
                    </span>
                  }
                />
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[7.5px]">
                <span className="inline-flex items-center gap-0.5 rounded-[4px] bg-slate-100 px-1 py-px font-medium text-slate-700">
                  <Icon icon="mdi:calendar-outline" className="text-[8px]" aria-hidden />
                  15 Dec 2026
                </span>
                <span className="inline-flex items-center gap-0.5 font-medium text-gray-700">
                  <Icon icon="mdi:clock-outline" className="text-[8px] text-[#939393]" aria-hidden />
                  4:00 PM – 4:30 PM
                </span>
              </div>
              <p className="mt-1.5 flex items-center gap-1 text-[7.5px] text-[#939393]">
                <Icon icon="mdi:account-outline" className="text-[9px]" aria-hidden />
                Host: <strong className="font-semibold text-gray-800">Rahul Mehta</strong>
              </p>
              <div className="relative mt-2 h-[22px]">
                <Scrub p={p} out={T.accepted} className="absolute inset-0 flex gap-1.5">
                  <span className="relative flex flex-1 items-center justify-center gap-0.5 rounded-[7px] border border-emerald-200 bg-emerald-50 text-[8.5px] font-semibold text-emerald-700">
                    <Icon icon="mdi:check" className="text-[10px]" aria-hidden />
                    Accept
                    <Scrub p={p} at={T.acceptPress} className="absolute -inset-px rounded-[7px] ring-2 ring-emerald-500" />
                  </span>
                  <span className="flex flex-1 items-center justify-center gap-0.5 rounded-[7px] border border-rose-200 bg-rose-50 text-[8.5px] font-semibold text-rose-700">
                    <Icon icon="mdi:close" className="text-[10px]" aria-hidden />
                    Decline
                  </span>
                </Scrub>
                <Scrub p={p} at={T.accepted} s={0.94} className="absolute inset-0 flex items-center">
                  <InviteChip who="priya" accepted />
                </Scrub>
              </div>
            </div>
          </div>
        </Scrub>
      </div>
    </div>
  );
}

function PhoneCallButtons() {
  return (
    <span className="flex items-center gap-1">
      <span className="flex h-[20px] items-stretch overflow-hidden rounded-[6px] border border-sky-200/80 bg-sky-50/80 text-sky-600">
        <span className="flex w-[16px] items-center justify-center">
          <Icon icon="mdi:headphones" className="text-[10px]" aria-hidden />
        </span>
        <span className="my-1 w-px bg-sky-200/80" aria-hidden />
        <span className="flex w-[16px] items-center justify-center">
          <Icon icon="mdi:video" className="text-[10px]" aria-hidden />
        </span>
      </span>
      <span className="flex h-[20px] w-[17px] items-center justify-center rounded-[6px] border border-slate-200/90 bg-white text-slate-600">
        <Icon icon="mdi:dots-vertical" className="text-[10px]" aria-hidden />
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Rahul's desktop app                                                 */
/* ------------------------------------------------------------------ */

/* Left nav (compact rail): Chat, Activity, Files, Call History, Meetings, Reminders, To-dos. */
const RAIL = [
  { id: "chat", label: "Chat", icon: "lucide:messages-square", tone: "#7DD3FC" },
  { id: "activity", label: "Activity", icon: "mdi:bell-ring-outline", tone: "#60A5FA" },
  { id: "files", label: "Files", icon: "codicon:files", tone: "#F59E0B" },
  { id: "calls", label: "Calls", icon: "mdi:phone-log-outline", tone: "#F97316" },
  { id: "meetings", label: "Meetings", icon: "mdi:video-outline", tone: "#A78BFA" },
  { id: "reminders", label: "Reminders", icon: "mdi:alarm", tone: "#FBBF24" },
  { id: "todos", label: "To-dos", icon: "mdi:checkbox-marked-circle-outline", tone: "#22C55E" },
  { id: "settings", label: "Settings", icon: "mdi:cog-outline", tone: "#A3E635" },
];
const RAIL_H = 38;

function Rail({ p }) {
  // The selected item glides Chat → Meetings → Chat → Reminders with the story.
  const y = useTransform(
    p,
    [T.railMeetings[0], T.railMeetings[1], T.meetingOut[0], T.meetingOut[1], T.railReminders[0], T.railReminders[1]],
    [0, 4 * RAIL_H, 4 * RAIL_H, 0, 0, 5 * RAIL_H],
  );
  return (
    <aside className="relative w-[56px] shrink-0 overflow-hidden" style={{ background: RAIL_BG, boxShadow: "inset -1px 0 0 rgba(15,23,42,0.35)" }}>
      {/* Multi-company switch, pinned above the nav */}
      <div className="mx-1 mt-1.5 flex flex-col items-center rounded-[8px] bg-[rgba(255,255,255,0.05)] py-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[5px] text-[6.5px] font-bold text-white" style={{ background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)" }}>
          EX
        </span>
        <span className="mt-[2px] text-[6px] font-medium leading-tight text-slate-200">Company</span>
      </div>
      <div className="relative px-1 pt-1">
        <motion.span
          aria-hidden
          className="absolute left-1 right-1 top-1 rounded-[9px]"
          style={{
            height: RAIL_H,
            y,
            background: "linear-gradient(180deg, rgba(0,120,212,0.3) 0%, rgba(0,120,212,0.12) 100%)",
            boxShadow: "inset 0 0 0 1px rgba(56,189,248,0.35)",
          }}
        />
        {RAIL.map((item) => (
          <div key={item.id} className="relative flex flex-col items-center justify-center" style={{ height: RAIL_H }}>
            <span className="relative flex text-white">
              <Icon icon={item.icon} className="text-[14px]" style={{ color: item.tone }} aria-hidden />
              {item.id === "activity" ? (
                <Scrub p={p} at={T.mention} s={0.6} className="absolute -right-2 -top-1.5">
                  <span className="flex h-[11px] min-w-[11px] items-center justify-center rounded-full bg-rose-500 px-0.5 text-[6.5px] font-bold text-white ring-1 ring-[#1a2642]">
                    1
                  </span>
                </Scrub>
              ) : null}
            </span>
            <span className="mt-[3px] w-full truncate px-0.5 text-center text-[6.5px] font-medium leading-tight text-white/90">{item.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

/* Connect's Chrome-style tabs. */
const CHROME_TABS = [
  { label: "All", icon: "mdi:home" },
  { label: "DMs", icon: "mdi:message-text-outline" },
  { label: "Groups", icon: "mdi:account-group-outline" },
  { label: "Threads", icon: "mdi:message-reply-text-outline" },
  { label: "Saved", icon: "mdi:bookmark-outline" },
  { label: "Scheduled", icon: "mdi:calendar-clock-outline" },
  { label: "Broadcast", icon: "mdi:bullhorn-outline" },
];

function ChromeTabs() {
  return (
    <div className="flex h-[30px] shrink-0 items-end gap-px border-b border-[#bfdbfe] px-1.5" style={{ background: CHROME_BG }}>
      {CHROME_TABS.map((t, i) => {
        const active = i === 0;
        return (
          <span
            key={t.label}
            className={`relative flex h-[24px] w-[64px] shrink-0 items-center gap-1 rounded-t-[8px] pl-2 pr-1 text-[8px] ${
              active ? "bg-white font-semibold text-[#0f4c81] shadow-[0_-2px_8px_rgba(15,23,42,0.04)]" : "font-medium text-slate-600"
            }`}
          >
            {i > 1 ? <span className="absolute -left-px bottom-[7px] top-[7px] w-px bg-slate-900/10" aria-hidden /> : null}
            <Icon icon={t.icon} className={`text-[10px] ${active ? "text-sky-600" : "text-slate-500"}`} aria-hidden />
            {t.label}
          </span>
        );
      })}
    </div>
  );
}

function InboxSection({ icon, label, count }) {
  return (
    <div className="flex h-[22px] items-center gap-1 border-b border-gray-200/90 bg-slate-50 px-1.5">
      <Icon icon="mdi:chevron-right" className="rotate-90 text-[10px] text-[#0078d4]" aria-hidden />
      <span className="flex h-[14px] w-[14px] items-center justify-center rounded-[4px] border border-sky-200 bg-sky-50 text-sky-600">
        <Icon icon={icon} className="text-[8.5px]" aria-hidden />
      </span>
      <span className="text-[8.5px] font-semibold tracking-tight text-slate-900">{label}</span>
      {count}
    </div>
  );
}

const CountBadge = ({ children }) => (
  <span className="rounded-full border border-gray-200/80 bg-gray-50 px-1 text-[6.5px] font-semibold leading-[10px] text-gray-700">{children}</span>
);

/** One inbox row. `active` = the selected fill (a Scrub, so it can come and go). */
function InboxRow({ avatar, name, preview, time, active = null, bold = false }) {
  return (
    <div className="relative mx-1 my-px flex h-[27px] items-center gap-1.5 rounded-[6px] px-1.5">
      {active}
      <span className="relative">{avatar}</span>
      <span className="relative min-w-0 flex-1">
        <span className={`block truncate text-[8.5px] leading-tight ${bold ? "font-semibold text-[#0078d4]" : "font-medium text-gray-700"}`}>{name}</span>
        <span className="relative block h-[10px] truncate text-[7px] leading-[10px] text-gray-500">{preview}</span>
      </span>
      <span className="relative self-start pt-[5px] text-[6.5px] tabular-nums text-gray-400">{time}</span>
    </div>
  );
}

/** A preview line that changes over the story: [{ at, out, text, live }]. */
function Preview({ p, states }) {
  return states.map((s) => (
    <Scrub key={s.text} p={p} at={s.at} out={s.out} className={`absolute inset-0 truncate ${s.live ? "font-medium text-[#0078d4]" : ""}`}>
      {s.text}
    </Scrub>
  ));
}

const ActiveFill = (props) => <Scrub {...props} className="absolute inset-0 rounded-[6px] bg-[#deeefa] shadow-[0_1px_1px_rgba(15,23,42,0.04)]" />;

function Inbox({ p }) {
  return (
    <aside className="flex w-[150px] shrink-0 flex-col border-r border-slate-200/80 bg-white">
      <div className="flex items-center justify-between px-2.5 pt-2">
        <p className="text-[11px] font-semibold tracking-tight text-slate-900">Connect</p>
        <span className="flex items-center gap-1.5 text-[11px] text-slate-500" aria-hidden>
          <Icon icon="mdi:magnify" />
          <Icon icon="mdi:dots-vertical" />
        </span>
      </div>
      <div className="px-2 pb-2 pt-1.5">
        <div className="flex h-[20px] items-center gap-1 rounded-[7px] border border-gray-200/80 px-1.5 text-[7.5px] text-gray-400">
          <Icon icon="mdi:magnify" className="text-[9px]" aria-hidden />
          Search by name...
        </div>
      </div>

      <InboxSection
        icon="mdi:pound"
        label="Groups"
        count={<Swap p={p} at={T.toGroup} a={<CountBadge>3</CountBadge>} b={<CountBadge>4</CountBadge>} />}
      />
      <div className="py-0.5">
        <InboxRow avatar={<GroupAv size={16} icon="mdi:pound" />} name="General" time="9:30 AM" preview="Anjali: Office closed on 25 Dec" />
        <InboxRow avatar={<GroupAv size={16} />} name="HR Team" time="Yesterday" preview="Karan: Policy doc updated" />
        <InboxRow avatar={<GroupAv size={16} />} name="Product Team" time="Sat" preview="Vikram: Sprint notes are in" />
        <Scrub p={p} at={T.toGroup} x={-10}>
          <InboxRow
            bold
            active={
              <>
                <ActiveFill p={p} at={T.toGroup} />
                <Scrub
                  p={p}
                  at={[T.toGroup[1], T.toGroup[1] + 0.04]}
                  out={[1.85, 1.95]}
                  className="absolute inset-0 rounded-[6px] border"
                  style={{ borderColor: MOMENT_COLORS[1] }}
                />
              </>
            }
            avatar={<GroupAv size={16} />}
            name="Careers Launch"
            time="10:20 AM"
            preview={
              <Preview
                p={p}
                states={[
                  { text: "You created the group", at: T.toGroup, out: T.neha },
                  { text: "Neha: Hi both! Final designs…", at: T.neha, out: T.poll },
                  { text: "You: Poll · Which day do we launch?", at: T.poll, out: T.typeB },
                  { text: "Priya is typing…", at: T.typeB, out: T.annDesk, live: true },
                  { text: "Priya: Launch: Mon, 21 Dec…", at: T.annDesk, out: T.fileDesk },
                  { text: "You: careers-page-final.pdf", at: T.fileDesk },
                ]}
              />
            }
          />
        </Scrub>
      </div>

      <InboxSection icon="mdi:message-text-outline" label="Direct messages" count={<CountBadge>3</CountBadge>} />
      <div className="py-0.5">
        <InboxRow
          active={<ActiveFill p={p} out={T.toGroup} />}
          avatar={<Av who="priya" size={16} online />}
          name="Priya Shah"
          time="10:03 AM"
          preview={
            <Preview
              p={p}
              states={[
                { text: "Yes — legal signed it off last…", out: T.typeA },
                { text: "typing…", at: T.typeA, out: T.dmArrive, live: true },
                { text: "Can we lock the launch date?", at: T.dmArrive, out: T.replyDesk },
                { text: "You: Yes — let's pull Neha in…", at: T.replyDesk },
              ]}
            />
          }
        />
        <InboxRow avatar={<Av who="neha" size={16} online />} name="Neha Patel" time="Yesterday" preview="See you at the review" />
        <InboxRow avatar={<Av who="vikram" size={16} />} name="Vikram Rao" time="Fri" preview="You: Thanks, Vikram!" />
      </div>
    </aside>
  );
}

const DESK_DM_STOPS = [
  { id: "arrive", at: T.dmArrive },
  { id: "reply", at: T.replyDesk },
];
const DESK_GROUP_STOPS = [
  { id: "sys1", at: T.sys1 },
  { id: "sys2", at: T.sys2 },
  { id: "neha", at: T.neha },
  { id: "poll", at: T.poll },
  { id: "ann", at: T.annDesk },
  { id: "file", at: T.fileDesk },
];

function HeaderButtons({ members = false }) {
  return (
    <span className="flex items-center gap-1">
      {members ? (
        <span className="flex h-[20px] items-center gap-1 rounded-[6px] border border-slate-200/90 bg-white px-1">
          <span className="flex -space-x-1">
            <Av who="rahul" size={12} className="rounded-full ring-1 ring-white" />
            <Av who="priya" size={12} className="rounded-full ring-1 ring-white" />
            <Av who="neha" size={12} className="rounded-full ring-1 ring-white" />
          </span>
          <span className="text-[7.5px] font-bold tabular-nums text-slate-700">3</span>
        </span>
      ) : null}
      <span className="flex h-[20px] items-stretch overflow-hidden rounded-[6px] border border-sky-200/80 bg-sky-50/80 text-sky-700">
        <span className="flex items-center gap-0.5 px-1.5 text-[7.5px] font-semibold">
          <Icon icon="mdi:headphones" className="text-[10px] text-sky-600" aria-hidden />
          Connect
        </span>
        <span className="my-1 w-px bg-sky-200/80" aria-hidden />
        <span className="flex w-[18px] items-center justify-center text-sky-600">
          <Icon icon="mdi:video" className="text-[10px]" aria-hidden />
        </span>
      </span>
      <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[6px] border border-slate-200/90 bg-white text-slate-600">
        <Icon icon="mdi:bell-outline" className="text-[10px]" aria-hidden />
      </span>
      <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[6px] border border-slate-200/90 bg-white text-slate-600">
        <Icon icon="mdi:dots-vertical" className="text-[10px]" aria-hidden />
      </span>
    </span>
  );
}

/** The message menu on Rahul's file message, with "Remind me". */
const MENU = [
  { label: "Reply", icon: "mdi:reply-outline" },
  { label: "Thread", icon: "mdi:message-reply-text-outline" },
  { label: "Forward", icon: "mdi:share-outline" },
  { label: "Pin", icon: "mdi:pin-outline" },
  { label: "Save", icon: "mdi:bookmark-outline" },
  { label: "Remind me", icon: "mdi:alarm", pick: true },
  { label: "Info", icon: "mdi:information-outline" },
];

function MessageMenu({ p }) {
  return (
    <Scrub p={p} at={T.deskMenu} out={T.deskMenuOut} y={6} yOut={6} className="absolute bottom-[58px] right-[18px] z-20 w-[104px]">
      <div className="rounded-[9px] border border-gray-200 bg-white p-0.5 shadow-[0_16px_34px_-14px_rgba(15,42,92,0.45)]">
        {MENU.map((m) => (
          <div key={m.label} className="relative flex h-[17px] items-center gap-1.5 rounded-[6px] px-1.5 text-[7.5px] font-medium text-gray-800">
            {m.pick ? <Scrub p={p} at={T.remindPick} className="absolute inset-0 rounded-[6px] bg-blue-50" /> : null}
            <Icon icon={m.icon} className="relative text-[9px] text-[#0078d4]" aria-hidden />
            <span className="relative">{m.label}</span>
          </div>
        ))}
      </div>
    </Scrub>
  );
}

function Conversation({ p }) {
  const vpRef = useRef(null);
  const dmRef = useRef(null);
  const groupRef = useRef(null);
  const dmY = useColumnScroll(p, vpRef, dmRef, DESK_DM_STOPS, 10);
  const groupY = useColumnScroll(p, vpRef, groupRef, DESK_GROUP_STOPS, 10);

  return (
    <div className="relative flex min-w-0 flex-1 flex-col bg-zinc-100">
      {/* Conversation header */}
      <div className="relative h-[38px] shrink-0 border-b border-slate-200/80 bg-white">
        <Scrub p={p} out={T.toGroup} className="absolute inset-0 flex items-center gap-2 px-2.5">
          <Av who="priya" size={22} online />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-semibold tracking-[-0.01em] text-slate-900">Priya Shah</p>
            <p className="text-[7.5px] font-medium text-emerald-600">Online</p>
          </div>
          <HeaderButtons />
        </Scrub>
        <Scrub p={p} at={T.toGroup} y={6} className="absolute inset-0 flex items-center gap-2 px-2.5">
          <GroupAv size={22} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-semibold tracking-[-0.01em] text-slate-900">Careers Launch</p>
            <p className="text-[7.5px] font-medium text-slate-500">3 members</p>
          </div>
          <HeaderButtons members />
        </Scrub>
      </div>

      {/* Messages · Files & links · Pins */}
      <div className="relative z-[1] flex h-[26px] shrink-0 items-center gap-1 border-b border-slate-200/90 bg-white px-2.5 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
        <ChannelTab
          icon="mdi:message-text-outline"
          label="Messages"
          active={
            <Frames
              p={p}
              input={[T.filesIn[0], T.filesIn[0] + 0.04, T.filesOut[0], T.filesOut[0] + 0.04]}
              output={[1, 0, 0, 1]}
              className="absolute inset-0"
            >
              <ActiveTab icon="mdi:message-text-outline" label="Messages" />
            </Frames>
          }
        />
        <ChannelTab
          icon="mdi:file-document-outline"
          label="Files & links"
          active={
            <Scrub p={p} at={[T.filesIn[0], T.filesIn[0] + 0.04]} out={[T.filesOut[0], T.filesOut[0] + 0.04]} className="absolute inset-0">
              <ActiveTab icon="mdi:file-document-outline" label="Files & links" />
            </Scrub>
          }
        />
        <ChannelTab icon="mdi:pin-outline" label="Pins" extra={<PinCount p={p} />} />
      </div>

      {/* Message columns */}
      <div ref={vpRef} className="relative min-h-0 flex-1 overflow-hidden">
        <Scrub p={p} out={T.toGroup} className="absolute inset-0">
          <motion.div ref={dmRef} style={{ y: dmY }} className="absolute inset-x-0 top-0 space-y-2 px-3 py-2.5">
            <DayDivider />
            <Msg mine time="9:40 AM" ticks={<Tick />}>
              Morning! Is the careers page copy final?
            </Msg>
            <Msg who="priya" time="9:42 AM">
              Yes — legal signed it off last night.
            </Msg>
            <Scrub p={p} at={T.dmArrive} y={12} data-stop="arrive">
              <Msg who="priya" time="10:02 AM">
                Can we lock the launch date?
              </Msg>
            </Scrub>
            <Scrub p={p} at={T.replyDesk} y={10} data-stop="reply">
              <Msg mine time="10:03 AM" ticks={<Tick />}>
                Yes — let&apos;s pull Neha in for the design.
              </Msg>
            </Scrub>
          </motion.div>
        </Scrub>

        <Scrub p={p} at={T.toGroup} className="absolute inset-0">
          <motion.div ref={groupRef} style={{ y: groupY }} className="absolute inset-x-0 top-0 space-y-2 px-3 py-2.5">
            <DayDivider />
            <Scrub p={p} at={T.sys1} y={6} data-stop="sys1">
              <SystemLine>You created the group</SystemLine>
            </Scrub>
            <Scrub p={p} at={T.sys2} y={6} data-stop="sys2">
              <SystemLine>You added Neha Patel</SystemLine>
            </Scrub>
            <Scrub p={p} at={T.neha} y={12} data-stop="neha">
              <Msg group who="neha" time="10:06 AM">
                Hi both! Final designs are nearly done — I&apos;ll share them here.
              </Msg>
            </Scrub>
            <Scrub p={p} at={T.poll} y={12} data-stop="poll">
              <PollCard p={p} mine myVote={T.voteRahul} />
            </Scrub>
            <Scrub p={p} at={T.annDesk} y={12} data-stop="ann">
              <Msg
                group
                who="priya"
                time="10:14 AM"
                ring={<FocusRing p={p} at={T.pinned} out={T.ringOut} color={MOMENT_COLORS[2]} />}
                name={
                  <Scrub p={p} at={T.pinned} s={0.8}>
                    <PinnedChip />
                  </Scrub>
                }
                below={
                  <div className="mt-1 flex flex-col items-start gap-1">
                    <Scrub p={p} at={T.react} y={4} s={0.85}>
                      <Reaction mine />
                    </Scrub>
                    <Scrub p={p} at={T.thread} y={4}>
                      <ThreadLink />
                    </Scrub>
                  </div>
                }
              >
                Launch: <strong className="font-semibold">Mon, 21 Dec at 10:00 AM</strong>. <Mention>@Rahul</Mention>{" "}
                <Mention>@Neha</Mention> please confirm.
              </Msg>
            </Scrub>
            <Scrub p={p} at={T.fileDesk} y={12} data-stop="file">
              <Msg group mine time="10:20 AM" ticks={<Tick tone="group" />}>
                Final design is here.
                <FileCard />
              </Msg>
            </Scrub>
          </motion.div>
        </Scrub>

        <MessageMenu p={p} />
        <FilesView p={p} />
      </div>

      {/* Who is typing */}
      <div className="relative h-[14px] shrink-0 px-3">
        {[
          [T.typeA, T.dmArrive],
          [T.typeB, T.annDesk],
        ].map(([at, out]) => (
          <Scrub key={at[0]} p={p} at={at} out={out} className="absolute inset-x-3 top-[1px]">
            <TypingLine who="priya" />
          </Scrub>
        ))}
      </div>

      {/* Composer */}
      <div className="relative shrink-0 border-t border-gray-100 px-2.5 pb-2 pt-1.5">
        <div className="relative rounded-[8px] border border-[#b8c0cc] bg-white">
          <div className="relative h-[20px] text-[9px]">
            <Frames
              p={p}
              input={[T.deskType[0] - 0.01, T.deskType[0], T.deskTypeOut[1], T.deskTypeOut[1] + 0.01, T.toGroup[0], T.toGroup[1]]}
              output={[1, 0, 0, 1, 1, 0]}
              className="absolute inset-0 flex items-center px-2 text-slate-400"
            >
              Message Priya Shah
            </Frames>
            <Scrub p={p} at={T.toGroup} className="absolute inset-0 flex items-center px-2 text-slate-400">
              Message Careers Launch
            </Scrub>
            <Scrub p={p} out={T.deskTypeOut} className="absolute inset-0 flex items-center px-2">
              <Wipe p={p} at={T.deskType} className="whitespace-nowrap text-slate-800">
                Yes — let&apos;s pull Neha in for the design.
              </Wipe>
            </Scrub>
          </div>
          <div className="flex items-center justify-between px-1 pb-1">
            <ComposerActions p={p} groupFrom={T.toGroup} />
            <SendGroup />
          </div>
          {/* Dropping a file on the composer */}
          <Scrub
            p={p}
            at={T.dropZone}
            out={T.dropZoneOut}
            className="absolute inset-0 flex items-center justify-center gap-1.5 rounded-[8px] border border-dashed border-sky-500 bg-sky-50/95 text-[8.5px] font-semibold text-sky-700"
          >
            <Icon icon="mdi:tray-arrow-up" className="text-[11px]" aria-hidden />
            Drop files to attach
          </Scrub>
        </div>
        {/* The file being dragged in from the desktop */}
        <Scrub p={p} at={T.fileDrag} out={T.fileDragOut} x={110} y={-170} s={1.04} className="absolute bottom-7 right-[30%] z-20">
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white py-1 pl-1 pr-2 shadow-[0_14px_28px_-14px_rgba(15,42,92,0.6)]">
            <span className={`flex h-6 w-6 items-center justify-center rounded-md border ${FILE_KIND.PDF.box}`}>
              <Icon icon={FILE_KIND.PDF.icon} className="text-[13px]" aria-hidden />
            </span>
            <span className="text-[8.5px] font-semibold text-slate-700">careers-page-final.pdf</span>
          </div>
        </Scrub>
      </div>
    </div>
  );
}

const FILES = [
  { kind: "PDF", name: "careers-page-final.pdf", meta: "2.4 MB · Rahul Mehta", fresh: true },
  { kind: "SHEET", name: "launch-checklist.xlsx", meta: "48 KB · Priya Shah" },
  { kind: "PNG", name: "careers-hero.png", meta: "820 KB · Neha Patel" },
  { kind: "DOC", name: "job-descriptions.docx", meta: "96 KB · Priya Shah" },
];

/** Files & links, wiped in over the message list when the tab is chosen (the app's card grid). */
function FilesView({ p }) {
  return (
    <Wipe p={p} at={T.filesIn} out={T.filesOut} from="left" className="absolute inset-0 z-10 flex flex-col bg-zinc-100">
      <div className="flex items-center gap-1.5 border-b border-slate-200/90 bg-white px-2.5 py-2 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
        <span className="flex h-[20px] w-[78px] items-center justify-between rounded-[7px] border border-slate-200 px-1.5 text-[7.5px] font-medium text-slate-700">
          All types
          <Icon icon="mdi:chevron-down" className="text-[9px] text-slate-400" aria-hidden />
        </span>
        <span className="flex h-[20px] flex-1 items-center gap-1 rounded-[7px] border border-slate-200 px-1.5 text-[7.5px] text-slate-400">
          <Icon icon="mdi:magnify" className="text-[9px]" aria-hidden />
          Search files by name...
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 p-2.5">
        {FILES.map((f) => {
          const kind = FILE_KIND[f.kind];
          return (
            <div key={f.name} className="relative overflow-hidden rounded-[9px] border border-slate-200/90 bg-white">
              {f.fresh ? (
                <span className="absolute inset-0 z-[1] rounded-[9px] border-[1.5px]" style={{ borderColor: MOMENT_COLORS[4] }} aria-hidden />
              ) : null}
              <div className={`relative flex h-[34px] items-center justify-center border-b border-slate-100 ${kind.box.replace(/border-\S+/, "")}`}>
                <Icon icon={kind.icon} className="text-[16px]" aria-hidden />
                <span className={`absolute left-1 top-1 rounded-[3px] border px-1 text-[5.5px] font-bold uppercase ${kind.badge}`}>{f.kind}</span>
              </div>
              <div className="px-1.5 pb-1.5 pt-1">
                <p className="truncate text-[7.5px] font-semibold text-slate-800">{f.name}</p>
                <p className="truncate text-[6.5px] text-slate-500">{f.meta}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Wipe>
  );
}

/* --- Meetings page (rail → Meetings) --- */

/* December 2026 starts on a Tuesday; the review is on the 15th, today is Monday the 14th. */
const DEC_LEAD = 2;
const DEC_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

const PageTabs = ({ tabs }) => (
  <div className="flex items-center gap-1">
    {tabs.map((t, i) => (
      <span
        key={t.label}
        className={`flex items-center gap-1 rounded-[6px] border px-1.5 py-[3px] text-[7.5px] font-semibold ${
          i === 0 ? "border-sky-300 bg-white text-[#0078d4] shadow-xs" : "border-slate-200/90 bg-white text-gray-600"
        }`}
      >
        {t.icon ? <Icon icon={t.icon} className="text-[9px]" aria-hidden /> : null}
        {t.label}
      </span>
    ))}
  </div>
);

function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-3 px-3 pt-2.5">
      <div className="min-w-0">
        <p className="text-[12px] font-semibold tracking-tight text-slate-900">{title}</p>
        <p className="mt-0.5 truncate text-[7.5px] text-slate-500">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

const PrimaryButton = ({ icon, children }) => (
  <span className="flex shrink-0 items-center gap-1 rounded-[6px] bg-[#0078d4] px-2 py-[5px] text-[8px] font-semibold text-white">
    <Icon icon={icon} className="text-[10px]" aria-hidden />
    {children}
  </span>
);

function MeetingsPage({ p }) {
  return (
    <Wipe p={p} at={T.meetingIn} out={T.meetingOut} from="left" className="absolute inset-0 z-20 flex flex-col bg-[#f6f6f6]">
      <div className="bg-white pb-2">
        <PageHeader
          title="Meetings"
          subtitle="Schedule, join and look back on your meetings."
          action={
            <span className="flex items-center gap-1">
              <span className="flex items-center gap-1 rounded-[6px] border border-slate-200 px-1.5 py-[5px] text-[8px] font-semibold text-slate-600">
                <Icon icon="mdi:refresh" className="text-[10px]" aria-hidden />
                Refresh
              </span>
              <PrimaryButton icon="mdi:calendar-plus">Schedule Meeting</PrimaryButton>
            </span>
          }
        />
        <div className="mt-2 px-3">
          <PageTabs
            tabs={[
              { label: "Calendar", icon: "mdi:calendar-month-outline" },
              { label: "Upcoming", icon: "mdi:calendar-clock-outline" },
              { label: "Past", icon: "mdi:calendar-check-outline" },
            ]}
          />
        </div>
      </div>
      <div className="flex min-h-0 flex-1 gap-2.5 border-t border-slate-200/80 p-2.5">
        <div className="w-[160px] shrink-0 self-start rounded-[11px] border border-slate-200 bg-white p-2">
          <p className="flex items-center justify-between text-[8.5px] font-semibold text-slate-800">
            December 2026
            <span className="flex gap-1 text-[10px] text-slate-400" aria-hidden>
              <Icon icon="mdi:chevron-left" />
              <Icon icon="mdi:chevron-right" />
            </span>
          </p>
          <div className="mt-1.5 grid grid-cols-7 gap-y-[3px] text-center text-[6.5px] text-slate-500">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={`${d}-${i}`} className="font-semibold text-slate-400">
                {d}
              </span>
            ))}
            {Array.from({ length: DEC_LEAD }, (_, i) => (
              <span key={`lead-${i}`} />
            ))}
            {DEC_DAYS.map((d) => (
              <span key={d} className="flex justify-center">
                <span
                  className={`relative flex h-[14px] w-[14px] items-center justify-center rounded-full ${
                    d === 15 ? "bg-[#0078d4] font-semibold text-white" : d === 14 ? "font-semibold text-sky-700 ring-1 ring-sky-300" : ""
                  }`}
                >
                  {d}
                </span>
              </span>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-semibold text-slate-700">Tuesday, 15 Dec 2026</p>
          <Scrub p={p} at={T.meetingCard} y={10} className="relative mt-1.5">
            <div className="overflow-hidden rounded-[12px] border bg-white shadow-xs" style={{ borderColor: `${MOMENT_COLORS[3]}99` }}>
              <div className="flex items-start justify-between gap-2 px-2.5 pb-2 pt-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-[9.5px] font-semibold text-gray-900">Careers page launch review</p>
                    <span className="shrink-0 rounded-full border border-sky-200 bg-sky-50 px-1.5 py-px text-[6.5px] font-semibold text-sky-700">
                      Scheduled
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[7.5px]">
                    <span className="inline-flex items-center gap-0.5 rounded-[4px] bg-slate-100 px-1 py-px font-medium text-slate-700">
                      <Icon icon="mdi:calendar-outline" className="text-[8px]" aria-hidden />
                      15 Dec 2026
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-medium text-gray-700">
                      <Icon icon="mdi:clock-outline" className="text-[8px] text-[#939393]" aria-hidden />
                      4:00 PM – 4:30 PM
                    </span>
                  </div>
                </div>
                <Icon icon="mdi:chevron-up" className="shrink-0 text-[11px] text-gray-400" aria-hidden />
              </div>
              <div className="border-t border-slate-100 px-2.5 pb-2.5 pt-2 text-[7.5px] text-[#939393]">
                <p className="flex items-center gap-1">
                  <Icon icon="mdi:account-outline" className="text-[9px]" aria-hidden />
                  Host: <strong className="font-semibold text-gray-800">Rahul Mehta</strong>
                </p>
                <div className="mt-1.5 rounded-[7px] border border-black/5 bg-white px-2 py-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                  <p className="font-semibold text-gray-700">Agenda</p>
                  <p className="mt-px text-gray-600">Final walkthrough of the careers page before Monday&apos;s launch.</p>
                </div>
                <p className="mt-1.5 font-semibold text-gray-700">Participants</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  <Swap p={p} at={T.priyaAccepted} a={<InviteChip who="priya" />} b={<InviteChip who="priya" accepted />} />
                  <Swap p={p} at={T.nehaAccepted} a={<InviteChip who="neha" />} b={<InviteChip who="neha" accepted />} />
                </div>
                <span className="mt-2 flex items-center justify-center gap-1 rounded-[7px] border border-slate-200 bg-slate-50 py-[5px] text-[8px] font-semibold text-slate-600">
                  <Icon icon="mdi:clock-outline" className="text-[10px]" aria-hidden />
                  Start available from 3:45 PM
                </span>
                <div className="mt-1.5 flex gap-1">
                  {[
                    ["mdi:message-text-outline", "Meeting chat"],
                    ["mdi:pencil-outline", "Edit"],
                    ["mdi:account-switch-outline", "Hand over"],
                    ["mdi:close", "Cancel"],
                  ].map(([icon, label]) => (
                    <span
                      key={label}
                      className="flex flex-1 items-center justify-center gap-0.5 rounded-[6px] border border-slate-200 py-[3px] text-[7px] font-semibold text-slate-600"
                    >
                      <Icon icon={icon} className="text-[8.5px]" aria-hidden />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Scrub>
        </div>
      </div>
    </Wipe>
  );
}

/* --- Reminders page (rail → Reminders) --- */

function ReminderRow({ title, desc, due, tone = "sky", children }) {
  const chip = tone === "sky" ? "border-sky-200 bg-sky-50 text-sky-800" : "border-slate-200 bg-slate-50 text-slate-600";
  return (
    <div className="relative flex items-center gap-2.5 rounded-[11px] border border-slate-200 bg-white px-2.5 py-2">
      {children}
      <div className="relative min-w-0 flex-1">
        <p className="truncate text-[9px] font-semibold text-slate-900">{title}</p>
        <p className="mt-px truncate text-[7.5px] text-slate-500">{desc}</p>
      </div>
      <span className={`relative inline-flex shrink-0 items-center gap-0.5 rounded-[6px] border px-1 py-px text-[7px] font-medium ${chip}`}>
        <Icon icon="mdi:calendar-clock-outline" className="text-[8px]" aria-hidden />
        {due}
      </span>
      <span className="relative inline-flex shrink-0 items-center gap-0.5 text-[7.5px] font-semibold text-sky-700">
        <Icon icon="mdi:message-arrow-right-outline" className="text-[9px]" aria-hidden />
        Open message
      </span>
      <span className="relative flex shrink-0 items-center gap-1 text-[10px] text-slate-400" aria-hidden>
        <Icon icon="mdi:check-circle-outline" />
        <Icon icon="mdi:pencil-outline" />
        <Icon icon="mdi:delete-outline" />
      </span>
    </div>
  );
}

function RemindersPage({ p }) {
  return (
    <Wipe p={p} at={T.reminderIn} from="top" className="absolute inset-0 z-20 flex flex-col bg-[#f6f6f6]">
      <div className="bg-white pb-2">
        <PageHeader
          title="Reminders"
          subtitle="Create, edit, and keep track of your task reminders and due dates."
          action={<PrimaryButton icon="mdi:bell-plus-outline">Create Reminder</PrimaryButton>}
        />
        <div className="mt-2 px-3">
          <PageTabs tabs={[{ label: "In progress" }, { label: "Completed" }]} />
        </div>
      </div>
      <div className="space-y-1.5 border-t border-slate-200/80 p-2.5">
        <Scrub p={p} at={T.reminderRow} y={8}>
          <ReminderRow title="Review the final design before launch" desc="Careers Launch · careers-page-final.pdf" due="Mon, 21 Dec · 11:00 AM">
            <span className="absolute -inset-px rounded-[11px] border-[1.5px]" style={{ borderColor: `${MOMENT_COLORS[5]}99` }} aria-hidden />
          </ReminderRow>
        </Scrub>
        <ReminderRow title="Share Q4 hiring plan" desc="Product Team · Vikram Rao" due="Fri, 18 Dec · 5:00 PM" tone="slate" />
      </div>
    </Wipe>
  );
}

/** Top hairline of the desktop window in the current moment's colour (cross-fading). */
function AccentLine({ p, i }) {
  const first = i === 0;
  const last = i === MOMENT_COLORS.length - 1;
  const opacity = useTransform(
    p,
    [first ? -2 : i - 0.1, first ? -1 : i + 0.1, last ? 98 : i + 0.9, last ? 99 : i + 1.1],
    [first ? 1 : 0, 1, 1, last ? 1 : 0],
  );
  const c = MOMENT_COLORS[i];
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[2px]"
      style={{ opacity, background: `linear-gradient(90deg, transparent, ${c} 25%, ${c} 75%, transparent)` }}
    />
  );
}

export const DESK_W = 560;
export const DESK_H = 440;

export function Desktop({ p }) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_44px_80px_-44px_rgba(15,42,92,0.55),0_2px_6px_-2px_rgba(15,23,42,0.08)]">
      {MOMENT_COLORS.map((c, i) => (
        <AccentLine key={c} p={p} i={i} />
      ))}
      {/* Window title bar (the Connect desktop app) */}
      <div className="flex h-6 shrink-0 items-center justify-between border-b border-slate-200/70 bg-white px-2.5">
        <img src="https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/CONNECT/1500x390.png" alt="" className="h-[13px] w-auto select-none" draggable={false} />
        <span className="flex items-center gap-2.5 text-[10px] text-slate-400" aria-hidden>
          <Icon icon="mdi:minus" />
          <Icon icon="mdi:checkbox-blank-outline" className="text-[9px]" />
          <Icon icon="mdi:close" />
        </span>
      </div>
      <div className="relative flex min-h-0 flex-1">
        <Rail p={p} />
        <div className="relative flex min-w-0 flex-1 flex-col">
          <ChromeTabs />
          <div className="relative flex min-h-0 flex-1">
            <Inbox p={p} />
            <Conversation p={p} />
          </div>
          <MeetingsPage p={p} />
          <RemindersPage p={p} />
        </div>
      </div>
      {/* "I'll remind you …" toast after "Remind me" */}
      <Scrub p={p} at={T.remindToast} out={T.remindToastOut} y={-10} className="absolute inset-x-0 top-9 z-30 flex justify-center">
        <span className="flex items-center gap-1.5 rounded-full border border-slate-100 bg-white px-3 py-1.5 text-[8.5px] font-medium text-slate-800 shadow-[0_12px_26px_-12px_rgba(15,42,92,0.45)]">
          <Icon icon="mdi:check-circle" className="text-[11px] text-emerald-500" aria-hidden />
          I&apos;ll remind you Mon, 21 Dec at 11:00 AM
        </span>
      </Scrub>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The stage: both devices, the sync arc between them, depth           */
/* ------------------------------------------------------------------ */

export const STAGE_W = 800;
export const STAGE_H = 540;
const PHONE_AT = { x: 0, y: 92 };
const DESK_AT = { x: 240, y: 44 };

// The arc a message travels between the devices: from above the phone to above Rahul's chat.
const ARC = [
  [107, 80],
  [150, 4],
  [520, -16],
  [618, 34],
];
const ARC_D = `M${ARC[0]} C${ARC[1]} ${ARC[2]} ${ARC[3]}`;
const ARC_D_REV = `M${ARC[3]} C${ARC[2]} ${ARC[1]} ${ARC[0]}`;

/** Arc-length lookup so the travelling dot sits exactly on the drawn head of the line. */
const ARC_LUT = (() => {
  const bez = (t, k) => {
    const u = 1 - t;
    return u * u * u * ARC[0][k] + 3 * u * u * t * ARC[1][k] + 3 * u * t * t * ARC[2][k] + t * t * t * ARC[3][k];
  };
  const pts = [];
  let len = 0;
  for (let i = 0; i <= 160; i += 1) {
    const t = i / 160;
    const x = bez(t, 0);
    const y = bez(t, 1);
    if (pts.length) len += Math.hypot(x - pts[pts.length - 1].x, y - pts[pts.length - 1].y);
    pts.push({ x, y, len });
  }
  return pts.map((pt) => ({ ...pt, f: len ? pt.len / len : 0 }));
})();

function pointAt(f) {
  const v = Math.min(1, Math.max(0, f));
  let i = 1;
  while (i < ARC_LUT.length - 1 && ARC_LUT[i].f < v) i += 1;
  const a = ARC_LUT[i - 1];
  const b = ARC_LUT[i];
  const k = b.f - a.f ? (v - a.f) / (b.f - a.f) : 0;
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}

function ArcPulse({ p, at, reverse = false, color }) {
  const k = useTransform(p, at, [0, 1]);
  const vis = useTransform(p, [at[0] - 0.01, at[0], at[1], at[1] + 0.06], [0, 1, 1, 0]);
  const hx = useTransform(k, (v) => pointAt(reverse ? 1 - v : v).x);
  const hy = useTransform(k, (v) => pointAt(reverse ? 1 - v : v).y);
  const d = reverse ? ARC_D_REV : ARC_D;
  return (
    <motion.g style={{ opacity: vis }}>
      <path d={ARC_D} fill="none" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="2 5" strokeLinecap="round" />
      <motion.path d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" style={{ pathLength: k }} />
      <motion.circle r="7" fill={color} opacity="0.16" style={{ x: hx, y: hy }} />
      <motion.circle r="3.2" fill={color} style={{ x: hx, y: hy }} />
    </motion.g>
  );
}

const ARCS = [
  { at: T.arcSend, color: MOMENT_COLORS[0] },
  { at: T.arcReply, color: MOMENT_COLORS[0], reverse: true },
  { at: T.arcGroup, color: MOMENT_COLORS[1], reverse: true },
  { at: T.arcAnn, color: MOMENT_COLORS[2] },
  { at: T.arcInvite, color: MOMENT_COLORS[3], reverse: true },
  { at: T.arcFile, color: MOMENT_COLORS[4], reverse: true },
];

/** Soft wash behind the devices in the current moment's colour. */
function Glow({ p, i }) {
  const first = i === 0;
  const last = i === MOMENT_COLORS.length - 1;
  const opacity = useTransform(
    p,
    [first ? -2 : i - 0.15, first ? -1 : i + 0.15, last ? 98 : i + 0.85, last ? 99 : i + 1.15],
    [first ? 1 : 0, 1, 1, last ? 1 : 0],
  );
  return (
    <motion.div
      aria-hidden
      className="absolute inset-0"
      style={{
        opacity,
        background: `radial-gradient(46% 52% at 58% 52%, ${MOMENT_COLORS[i]}26, transparent 72%)`,
      }}
    />
  );
}

/**
 * Phone in front, desktop behind, a wash of colour further back: three layers that drift at
 * different speeds (depth), plus an arrival parallax driven by `entry` (0 → 1 as the stage arrives).
 */
export function ConnectStage({ p, entry = null }) {
  const still = useMotionValue(1);
  const arrive = entry || still;
  const phoneIn = useTransform(arrive, [0, 1], [130, 0]);
  const deskIn = useTransform(arrive, [0, 1], [56, 0]);
  const glowIn = useTransform(arrive, [0, 1], [0, 1]);
  const phoneDrift = useTransform(p, [0, 6], [10, -10]);
  const deskDrift = useTransform(p, [0, 6], [4, -4]);
  const glowDrift = useTransform(p, [0, 6], [-18, 18]);

  return (
    <div className="relative" style={{ width: STAGE_W, height: STAGE_H }}>
      <motion.div aria-hidden className="absolute -inset-x-16 -inset-y-10" style={{ y: glowDrift, opacity: glowIn }}>
        {MOMENT_COLORS.map((c, i) => (
          <Glow key={c} p={p} i={i} />
        ))}
      </motion.div>

      <motion.div className="absolute" style={{ left: DESK_AT.x, top: DESK_AT.y, width: DESK_W, height: DESK_H, y: deskIn }}>
        <motion.div className="h-full w-full" style={{ y: deskDrift }}>
          <Desktop p={p} />
        </motion.div>
      </motion.div>

      <motion.div className="absolute z-10" style={{ left: PHONE_AT.x, top: PHONE_AT.y, width: PHONE_W, height: PHONE_H, y: phoneIn }}>
        <motion.div className="h-full w-full" style={{ y: phoneDrift }}>
          <Phone p={p} />
        </motion.div>
      </motion.div>

      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 overflow-visible"
        width={STAGE_W}
        height={STAGE_H}
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
      >
        {ARCS.map((a) => (
          <ArcPulse key={`${a.at[0]}`} p={p} at={a.at} reverse={a.reverse} color={a.color} />
        ))}
      </svg>
    </div>
  );
}
