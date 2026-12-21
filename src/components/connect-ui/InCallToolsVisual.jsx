import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Av, useShown } from "./ConnectBento";
import { CALL_FRAME, CallTopBar, CameraFeed, FloatingDock, callDockItems } from "./callDrawerParts";

const PEOPLE = [
  { name: "Sneha Pillai" },
  { name: "Rohan Desai", host: true },
  { name: "Priya Shah", muted: true, raises: true },
  { name: "Aarav Sharma", self: true },
];
const QUICK = ["👍", "❤️", "😂", "😮", "🎉", "👏"];
const PICKED = "🎉";
const BURSTS = [
  { emoji: PICKED, name: "You", left: 5, sway: 9 },
  { emoji: "❤️", name: "Sneha Pillai", left: 14, sway: -11 },
  { emoji: "👍", name: "Rohan Desai", left: 9, sway: 12 },
];
const MESSAGES = [
  { from: "Sneha Pillai", text: "Sharing the Q4 launch board in a sec", at: "10:42 AM" },
  { from: "Aarav Sharma", mine: true, text: "Perfect, the timeline reads clearly 👍", at: "10:43 AM" },
  { from: "Priya Shah", text: "Raised my hand: quick question on pricing", at: "10:43 AM" },
];

const BASE = { speaker: 0, react: false, picked: false, bursts: 0, hand: false, unread: 0, drawer: null, msgs: 0, typing: false };
const STILL = { ...BASE, hand: true, drawer: "thread", msgs: MESSAGES.length };
const TIMELINE = [
  [1000, { react: true }],
  [1700, { picked: true }],
  [1950, { bursts: 1 }],
  [2350, { react: false, picked: false, speaker: 1 }],
  [2550, { bursts: 2 }],
  [3000, { bursts: 3 }],
  [3800, { hand: true }],
  [4500, { unread: 1 }],
  [5100, { drawer: "thread", unread: 0, msgs: 1 }],
  [5700, { msgs: 2, speaker: 0 }],
  [6300, { typing: true }],
  [7000, { typing: false, msgs: 3 }],
  [8200, { drawer: "people" }],
  [10500, { drawer: null }],
];
const LOOP_MS = 11200;
/* React sits 70px right of the dock's centre (6th of 7 buttons, 32px wide, 8px apart). */
const REACT_OFFSET = 70;

/** Plays TIMELINE while `active`, then starts over; returns the merged state of the steps reached. */
function useCallStory(active) {
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    const timers = [setTimeout(() => setStep(0), 0), ...TIMELINE.map(([at], i) => setTimeout(() => setStep(i + 1), at))];
    timers.push(
      setTimeout(() => {
        setStep(0);
        setCycle((c) => c + 1);
      }, LOOP_MS),
    );
    return () => timers.forEach(clearTimeout);
  }, [active, cycle]);
  return [TIMELINE.slice(0, step).reduce((acc, [, patch]) => ({ ...acc, ...patch }), BASE), cycle];
}

function Badge({ className, icon, title }) {
  return (
    <span title={title} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${className}`}>
      <Icon icon={icon} className="text-[15px]" />
    </span>
  );
}

function HostTag() {
  return (
    <span className="inline-flex shrink-0 items-center rounded-md bg-[#f9ab00] px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-zinc-900">
      Host
    </span>
  );
}

function ParticipantTile({ p, speaking, hand, reduce }) {
  return (
    <div
      className={`relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded-2xl bg-[#3c4043] shadow-lg ring-2 transition-shadow duration-300 ${
        speaking ? "ring-[#8ab4f8] ring-offset-2 ring-offset-[#202124] shadow-[0_0_24px_rgba(138,180,248,0.35)]" : "ring-white/10"
      }`}
    >
      {p.self ? <CameraFeed /> : <Av name={p.name} size="h-16 w-16 text-[24px]" />}
      <div className="absolute right-2 top-2 flex gap-1.5">
        <AnimatePresence>
          {hand ? (
            <motion.span
              initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -25 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ type: "spring", stiffness: 380, damping: 16 }}
            >
              <Badge className="bg-[#f9ab00] text-zinc-800" icon="mdi:hand-back-left" title="Hand raised" />
            </motion.span>
          ) : null}
        </AnimatePresence>
        {p.self ? null : <Badge className="bg-[#ea4335] text-white" icon="material-symbols:videocam-off-rounded" title="Camera off" />}
        <Badge
          className={p.muted ? "bg-[#ea4335] text-white" : "bg-black/55 text-white"}
          icon={p.muted ? "material-symbols:mic-off-rounded" : "material-symbols:mic-rounded"}
          title={p.muted ? "Muted" : "Unmuted"}
        />
      </div>
      <div className="absolute bottom-2 left-2 right-2 flex min-w-0 items-center gap-0.5">
        <span className="truncate rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white">
          {p.name}
          {p.self ? " (You)" : ""}
        </span>
        {p.host ? <HostTag /> : null}
      </div>
    </div>
  );
}

function ReactMenu({ picked }) {
  return (
    <div className="absolute bottom-[62px] left-1/2 z-30 -translate-x-1/2" style={{ marginLeft: REACT_OFFSET }}>
      <motion.div
        initial={{ opacity: 0, y: 6, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 4 }}
        transition={{ duration: 0.2 }}
        className="flex items-center gap-0.5 rounded-full border border-slate-200 bg-white py-1 pl-1.5 pr-1 shadow-[0_8px_24px_rgba(15,23,42,0.18)]"
      >
        {QUICK.map((e) => (
          <span
            key={e}
            className={`flex h-8 w-8 items-center justify-center rounded-full text-[19px] leading-none transition duration-200 ${
              picked && e === PICKED ? "scale-110 bg-slate-100" : ""
            }`}
          >
            {e}
          </span>
        ))}
        <span className="mx-0.5 h-5 w-px shrink-0 bg-slate-200" />
        <span className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500" title="Close reactions">
          <Icon icon="mdi:close" className="text-[17px]" />
        </span>
      </motion.div>
    </div>
  );
}

/** Rises from the lower-left lane, sways, and fades out with the sender's name. */
function FloatingReaction({ emoji, name, left, sway }) {
  return (
    <motion.div
      className="pointer-events-none absolute bottom-16 z-30"
      style={{ left: `${left}%` }}
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: -250, opacity: [0, 1, 1, 0] }}
      transition={{ y: { duration: 3.6, ease: [0.33, 0.1, 0.25, 1] }, opacity: { duration: 3.6, times: [0, 0.12, 0.7, 1] } }}
    >
      <motion.div
        animate={{ x: [-sway, sway] }}
        transition={{ duration: 1.3, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        className="flex flex-col items-center gap-1"
      >
        <motion.span initial={{ scale: 0.3 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 14 }} className="text-[34px] leading-none">
          {emoji}
        </motion.span>
        <span className="max-w-[9rem] truncate rounded-full bg-black/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">{name}</span>
      </motion.div>
    </motion.div>
  );
}

function ThreadBubble({ m, reduce }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl bg-white/[0.02] p-0.5"
    >
      <div className={`flex w-full py-1 ${m.mine ? "justify-end" : "items-start gap-2"}`}>
        {m.mine ? null : (
          <span className="mt-0.5">
            <Av name={m.from} size="h-7 w-7 text-[11px]" />
          </span>
        )}
        <div
          className={`min-w-[70px] max-w-[calc(100%-2.5rem)] rounded-xl border bg-white px-2.5 pb-1.5 pt-2 text-gray-900 ${
            m.mine ? "border-gray-300 shadow-[0_1px_2px_rgba(0,0,0,0.06)]" : "border-gray-200 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
          }`}
        >
          {m.mine ? null : <p className="pb-0.5 text-[11.5px] font-semibold text-slate-800">{m.from}</p>}
          <p className="text-[12px] leading-snug">{m.text}</p>
          <p className="mt-0.5 text-right text-[9.5px] text-gray-500">{m.at}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ThreadDrawer({ msgs, typing, reduce }) {
  return (
    <motion.aside
      initial={reduce ? false : { width: 0 }}
      animate={{ width: 268 }}
      exit={{ width: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="shrink-0 overflow-hidden border-l border-[#3c4043] bg-[#1a1b1e] text-white shadow-[-12px_0_40px_rgba(0,0,0,0.45)]"
      aria-hidden
    >
      <div className="flex h-full w-[268px] flex-col">
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-[#3c4043] px-3.5">
          <div className="min-w-0 flex-1 pr-2">
            <p className="text-[13px] font-semibold">Thread</p>
            <p className="truncate text-[10.5px] text-white/45">Chat stays in this Connect’s thread after you leave</p>
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-xl text-white/70" title="Close thread">
            <Icon icon="mdi:close" className="text-[17px]" />
          </span>
        </div>
        <div className="min-h-0 flex-1 space-y-1 overflow-hidden bg-[#1A1D21] px-2.5 py-2.5">
          {MESSAGES.slice(0, msgs).map((m) => (
            <ThreadBubble key={m.text} m={m} reduce={reduce} />
          ))}
        </div>
        <div className="shrink-0 border-t border-[#3c4043] bg-[#15181C] px-3 py-2.5">
          {typing ? (
            <p className="mb-1 flex items-center gap-1.5 px-1 text-[10.5px] text-white/60">
              <span className="flex gap-0.5">
                <span className="cl-dot" />
                <span className="cl-dot" />
                <span className="cl-dot" />
              </span>
              Priya is typing…
            </p>
          ) : null}
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[11.5px] text-white/40">
            <span className="flex-1">Reply…</span>
            <Icon icon="mdi:send" className="text-[15px] text-white/30" />
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

function PersonRow({ p, hand }) {
  const raised = p.raises && hand;
  return (
    <li className="flex items-center gap-2.5 px-3 py-2">
      <Av name={p.name} size="h-8 w-8 text-[12px]" />
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <p className="truncate text-[12.5px] font-medium text-white">
            {p.name}
            {p.self ? " (You)" : ""}
          </p>
          {p.host ? <HostTag /> : null}
        </div>
        <p className="truncate text-[10.5px] text-white/50">
          {p.host ? "Meeting host" : "In Connect"}
          {raised ? " · Hand raised" : ""}
        </p>
      </div>
      <div className="flex h-7 shrink-0 items-center gap-0.5">
        {raised ? (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f9ab00] text-zinc-800" title="Hand raised">
            <Icon icon="mdi:hand-back-left" className="text-[13px]" />
          </span>
        ) : null}
        <span className={`flex h-7 w-7 items-center justify-center ${p.self ? "text-white/75" : "text-white/90"}`}>
          <Icon icon={p.self ? "material-symbols:videocam-outline-rounded" : "material-symbols:videocam-off-outline-rounded"} className="text-[15px]" />
        </span>
        <span className={`flex h-6 w-6 items-center justify-center rounded-full ${p.muted ? "bg-[#ea4335] text-white" : "text-white/75"}`}>
          <Icon icon={p.muted ? "material-symbols:mic-off-outline-rounded" : "material-symbols:mic-outline-rounded"} className="text-[13px]" />
        </span>
      </div>
    </li>
  );
}

function PeopleDrawer({ hand }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex justify-end p-3 pb-[68px]">
      <motion.aside
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-h-full w-[280px] flex-col overflow-hidden rounded-3xl border border-[#3c4043] bg-[#292a2d] text-white shadow-[0_8px_40px_rgba(0,0,0,0.55)]"
        aria-hidden
      >
        <div className="flex shrink-0 items-center gap-1.5 border-b border-[#3c4043] px-3 pb-2.5 pt-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full text-white/80" title="Close people">
            <Icon icon="mdi:close" className="text-[19px]" />
          </span>
          <h3 className="text-[19px] font-normal tracking-tight">People</h3>
        </div>
        <div className="shrink-0 space-y-2.5 px-3 pb-3 pt-2.5">
          <div className="flex items-center gap-2 rounded-xl border border-[#3c4043] bg-[#1F242C] px-3 py-1.5 text-[11px] text-white/40">
            <Icon icon="mdi:magnify" className="text-[15px]" />
            Search for people
          </div>
          <span className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-1.5 text-[11px] font-bold text-white shadow-sm">
            <Icon icon="mdi:account-plus-outline" className="text-[15px]" />
            Add people
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden px-3 pb-3">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-white/40">In the Meeting</p>
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1F242C]">
            <div className="flex items-center justify-between gap-2 px-3 py-2 text-[12.5px]">
              <span className="font-medium">Contributors</span>
              <span className="flex items-center gap-1.5 text-white/60">
                {PEOPLE.length}
                <Icon icon="mdi:chevron-up" className="text-[18px]" />
              </span>
            </div>
            <ul className="border-t border-white/[0.06]">
              {PEOPLE.map((p) => (
                <PersonRow key={p.name} p={p} hand={hand} />
              ))}
            </ul>
          </div>
        </div>
      </motion.aside>
    </div>
  );
}

/** React, raise hand & chat: floating reactions, a raised hand, the in-call Thread and the People list. */
export function InCallToolsVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const [story, cycle] = useCallStory(show && onScreen && !reduce);
  const s = reduce ? STILL : story;

  return (
    <div ref={ref} className={CALL_FRAME}>
      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <CallTopBar title="Q4 launch sync" count={PEOPLE.length} threadOpen={s.drawer === "thread"} unread={s.unread} />
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <div className="grid h-full grid-cols-2 grid-rows-2 gap-3 p-3 pb-[68px]">
              {PEOPLE.map((p, i) => (
                <ParticipantTile key={p.name} p={p} speaking={s.speaker === i} hand={p.raises && s.hand} reduce={reduce} />
              ))}
            </div>
            {BURSTS.slice(0, s.bursts).map((b) => (
              <FloatingReaction key={`${cycle}-${b.name}`} {...b} />
            ))}
            <AnimatePresence>{s.react ? <ReactMenu picked={s.picked} /> : null}</AnimatePresence>
            <AnimatePresence>{s.drawer === "people" ? <PeopleDrawer hand={s.hand} /> : null}</AnimatePresence>
            <FloatingDock items={callDockItems()} />
          </div>
        </div>
        <AnimatePresence initial={false}>
          {s.drawer === "thread" ? <ThreadDrawer msgs={s.msgs} typing={s.typing} reduce={reduce} /> : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
