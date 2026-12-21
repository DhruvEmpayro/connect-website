"use client";

import { useContext, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { Av, Bubble, ChatColumn, ChatHeader, Composer, DayDivider, Tick } from "./chatKit";
import { DemoStill, useLoop } from "./primitives";
import { FillPage } from "./shell";

/*
 * Messaging pages drawn after Connect-Frontend:
 *  - ThreadPanelDemo: the chat with "N replies · View thread" and the Thread side panel
 *    (ChatThreadPanel: Thread / N replies header, "Replies" divider, "Reply…" composer and
 *    "Also send to #channel").
 *  - MessageMenuDemo: the hover toolbar, the quick-reaction strip and the three-dot menu
 *    (messageActionItems order), Pin, and "Remind me about this message".
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const pop = {
  initial: { opacity: 0, y: 10, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.98 },
  transition: { duration: 0.4, ease: EASE },
};

/** Types `text` out once when shown (whole text when frozen). */
export function Typed({ text, speed = 38, caret = true }: { text: string; speed?: number; caret?: boolean }) {
  const still = useContext(DemoStill);
  const [n, setN] = useState(still ? text.length : 0);
  useEffect(() => {
    if (still) return;
    if (n >= text.length) return;
    const t = setTimeout(() => setN((v) => v + 1), speed);
    return () => clearTimeout(t);
  }, [n, text, speed, still]);
  return (
    <span>
      {text.slice(0, n)}
      {caret && n < text.length ? <span className="ml-px inline-block h-[1em] w-[1.5px] translate-y-[2px] animate-pulse bg-[#0078d4]" /> : null}
    </span>
  );
}

function TypingRow({ who, label }: { who: "neha" | "rahul" | "priya"; label: string }) {
  return (
    <motion.div {...pop} className="flex items-center gap-2 text-[10.5px] text-slate-500">
      <Av who={who} size={18} />
      <span className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1">
        {[0, 1, 2].map((d) => (
          <span key={d} className="h-1 w-1 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d * 0.15}s` }} />
        ))}
      </span>
      {label} is typing…
    </motion.div>
  );
}

function Toast({ children, icon = "mdi:check-circle", tone = "text-emerald-500" }: { children: ReactNode; icon?: string; tone?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: -12, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      className="absolute top-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-slate-100 bg-white px-3.5 py-1.5 text-[11.5px] font-medium whitespace-nowrap text-slate-800 shadow-[0_12px_26px_-12px_rgba(15,42,92,0.5)]"
    >
      <Icon icon={icon} className={cn("text-[14px]", tone)} aria-hidden />
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Threads                                                             */
/* ------------------------------------------------------------------ */

function RepliesLink({ count, unread }: { count: number; unread: boolean }) {
  return (
    <motion.span
      key={`${count}-${unread}`}
      initial={{ opacity: 0.4, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      className="mt-1 inline-flex items-center gap-1.5 rounded-r-md border-l-2 border-[#0078d4]/40 bg-[#deeefa]/50 py-0.5 pr-1.5 pl-2 text-[11px] font-semibold text-[#0078d4]"
    >
      <Icon icon="mdi:message-reply-text-outline" className="text-[13px] text-[#0078d4]/80" aria-hidden />
      {unread ? (
        <>
          {count} new replies
          <span className="h-1.5 w-1.5 rounded-full bg-rose-600" />
          <span className="font-medium text-rose-600">Unread</span>
        </>
      ) : (
        <>
          {count} replies<span className="font-medium"> · View thread</span>
        </>
      )}
    </motion.span>
  );
}

const PARENT = "Release 2.8 goes out tonight at 9 PM. QA sign-off by 6, please.";
const MY_REPLY = "Great work, team — shipping at 9 PM 🚀";

export function ThreadPanelDemo() {
  // 0 open · 1 Neha typing · 2 Neha replies · 3 I type · 4 "Also send to" ticked · 5 sent (thread + channel)
  const { ref, step } = useLoop(6, 1700, 3200);
  const replies = 2 + (step >= 2 ? 1 : 0) + (step >= 5 ? 1 : 0);
  return (
    <FillPage label="Thread · # product-launch">
      <div ref={ref} className="flex min-h-0 flex-1">
        {/* Main chat */}
        <ChatColumn
          header={<ChatHeader title="# product-launch" sub="18 members · 11 online" />}
          composer={<Composer placeholder="Message # product-launch" />}
          className="border-r border-slate-200"
        >
          <DayDivider />
          <Bubble who="vikram" time="5:12 PM">
            Staging build is up — link pinned in the channel 📌
          </Bubble>
          <Bubble
            who="sneha"
            time="5:20 PM"
            meta={
              <span className="flex items-center gap-1.5 text-[9.5px] font-semibold text-[#0078d4]">
                <Icon icon="mdi:pin" className="text-[11px] text-amber-500" aria-hidden /> Pinned
              </span>
            }
            below={<RepliesLink count={replies} unread={step < 1} />}
            className="ring-2 ring-[#0078d4]/25"
          >
            {PARENT}
          </Bubble>
          <AnimatePresence>
            {step >= 5 ? (
              <motion.div {...pop}>
                <Bubble
                  who="me"
                  mine
                  time="5:48 PM"
                  ticks={<Tick status="delivered" />}
                  above={
                    <span className="mb-1 flex items-center gap-1 text-[10px] text-slate-500">
                      <Icon icon="mdi:message-reply-text-outline" className="text-[12px]" aria-hidden /> Replied to a thread: <span className="max-w-[140px] truncate font-medium text-slate-700">{PARENT}</span>
                    </span>
                  }
                >
                  {MY_REPLY}
                </Bubble>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </ChatColumn>

        {/* Thread panel */}
        <aside className="flex shrink-0 flex-col bg-white" style={{ width: "clamp(250px, 46%, 318px)" }}>
          <div className="flex items-center gap-2 border-b border-gray-200 px-3 py-3">
            <span className="rounded-md p-1.5 text-[#939393]">
              <Icon icon="mdi:close" className="text-[17px]" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold text-gray-800">Thread</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={replies} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="block text-[11px] text-[#939393]">
                  {replies} replies
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-[#0078d4]">
              <Icon icon="mdi:pound" className="text-[11px]" aria-hidden /> product-launch
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden bg-[#f5f8fc] px-3 pb-3">
            <Bubble who="sneha" time="5:20 PM">
              {PARENT}
            </Bubble>
            <div className="flex items-center gap-2">
              <span className="h-px flex-1 bg-slate-300/70" />
              <span className="rounded-full border border-slate-200/80 bg-white/95 px-3 py-0.5 text-[10px] font-semibold tracking-wider text-slate-600 uppercase shadow-xs">Replies</span>
              <span className="h-px flex-1 bg-slate-300/70" />
            </div>
            <Bubble who="vivek" time="5:31 PM">
              Smoke tests are green on staging.
            </Bubble>
            <Bubble who="rahul" time="5:36 PM" meta={<span className="rounded-full border border-slate-200 px-1.5 text-[10px]">✅ 3</span>}>
              Date picker fix is merged.
            </Bubble>
            <AnimatePresence mode="popLayout">
              {step === 1 ? <TypingRow key="t" who="neha" label="Neha" /> : null}
              {step >= 2 ? (
                <motion.div key="n" {...pop}>
                  <Bubble who="neha" time="5:44 PM">
                    QA signed off 🎉 Ready to ship.
                  </Bubble>
                </motion.div>
              ) : null}
              {step >= 5 ? (
                <motion.div key="me" {...pop}>
                  <Bubble who="me" mine time="5:48 PM" ticks={<Tick status="seen" />}>
                    {MY_REPLY}
                  </Bubble>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="border-t border-slate-200 bg-white px-3 py-2.5">
            <div className="rounded-[10px] border border-slate-200 px-3 pt-2 pb-1.5" style={{ borderColor: step === 3 || step === 4 ? "#0078d4" : undefined }}>
              <div className="min-h-[20px] text-[12px] text-slate-800">
                {step === 3 || step === 4 ? <Typed text={MY_REPLY} /> : <span className="text-slate-400">Reply…</span>}
              </div>
              <div className="mt-1 flex items-center gap-2.5 text-[14px] text-slate-500">
                {["mdi:format-letter-case", "mdi:emoticon-outline", "mdi:at", "mdi:microphone"].map((i) => (
                  <Icon key={i} icon={i} aria-hidden />
                ))}
                <span className="ml-auto flex h-[22px] w-[26px] items-center justify-center rounded-[7px] bg-[#0078d4] text-white">
                  <Icon icon="mdi:send" className="text-[12px]" aria-hidden />
                </span>
              </div>
            </div>
            <label className="mt-2 flex items-center gap-2 px-0.5 text-[11px] text-gray-700">
              <motion.span
                className="flex h-3.5 w-3.5 items-center justify-center rounded border"
                animate={{ backgroundColor: step === 4 ? "#0078d4" : "#ffffff", borderColor: step === 4 ? "#0078d4" : "#d1d5db" }}
              >
                {step === 4 ? <Icon icon="mdi:check" className="text-[10px] text-white" aria-hidden /> : null}
              </motion.span>
              <span className="font-medium text-slate-700">{step >= 5 ? "Also sent to #product-launch" : "Also send to #product-launch"}</span>
            </label>
          </div>
        </aside>
      </div>
    </FillPage>
  );
}

/* ------------------------------------------------------------------ */
/* Message actions                                                     */
/* ------------------------------------------------------------------ */

const HOVER = [
  { label: "Info", icon: "mdi:information-outline" },
  { label: "React", icon: "mdi:emoticon-outline" },
  { label: "Edit", icon: "mdi:pencil-outline" },
  { label: "Reply", icon: "mdi:reply-outline" },
  { label: "Thread", icon: "mdi:message-reply-outline" },
  { label: "Forward", icon: "mdi:share-outline" },
  { label: "Pin", icon: "mdi:pin-outline" },
  { label: "Save", icon: "mdi:bookmark-outline" },
];

/** The three-dot menu for your own message, in messageActionItems order. */
const MENU = [
  { label: "Reply", icon: "mdi:reply-outline" },
  { label: "Thread", icon: "mdi:message-reply-text-outline" },
  { label: "React", icon: "mdi:emoticon-outline" },
  { label: "Edit", icon: "mdi:pencil-outline" },
  { label: "Forward", icon: "mdi:share-outline" },
  { label: "Copy", icon: "mdi:content-copy" },
  { label: "Pin", icon: "mdi:pin-outline" },
  { label: "Save", icon: "mdi:bookmark-outline" },
  { label: "Remind me", icon: "mdi:alarm" },
  { label: "Info", icon: "mdi:information-outline" },
  { label: "Select", icon: "mdi:checkbox-marked-circle-outline" },
  { label: "Delete", icon: "mdi:trash-can-outline", danger: true },
];

function HoverBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      className="mb-1 flex gap-0.5 rounded-lg border border-slate-200 bg-white px-1 py-0.5 shadow-[0_8px_20px_-12px_rgba(15,23,42,0.35)]"
    >
      {HOVER.map((h) => (
        <span key={h.label} className="inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-[#0078d4]">
          <Icon icon={h.icon} className="text-[12px]" aria-hidden />
          {h.label}
        </span>
      ))}
      <span className="rounded-md p-1 text-red-500">
        <Icon icon="mdi:delete-outline" className="text-[13px]" aria-hidden />
      </span>
    </motion.div>
  );
}

function ReactionStrip({ picked }: { picked: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className="absolute -top-11 right-0 z-30 flex items-center gap-0.5 rounded-full border border-slate-200 bg-white px-1.5 py-1 shadow-[0_8px_24px_rgba(15,23,42,0.18)]"
    >
      {["👍", "❤️", "😂", "😮"].map((e, i) => (
        <motion.span
          key={e}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[19px]"
          animate={picked && i === 0 ? { scale: [1, 1.35, 1], backgroundColor: "#f1f5f9" } : { scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          {e}
        </motion.span>
      ))}
      <span className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500">
        <Icon icon="mdi:plus" className="text-[17px]" aria-hidden />
      </span>
    </motion.div>
  );
}

function DotsMenu({ hi }: { hi: string | null }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -4 }}
      transition={{ duration: 0.22, ease: EASE }}
      style={{ transformOrigin: "top right" }}
      className="absolute top-8 right-0 z-30 w-[176px] overflow-hidden rounded-xl border border-zinc-200 bg-white py-1 shadow-[0_12px_32px_rgba(40,30,20,0.18)]"
    >
      {MENU.map((m, i) => (
        <motion.span
          key={m.label}
          initial={{ opacity: 0, x: 6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.03 * i }}
          className={cn(
            "relative flex w-full items-center gap-2 px-3 py-[5px] text-[12px] font-medium",
            m.danger ? "text-red-600" : "text-zinc-600",
            hi === m.label && "bg-zinc-100 text-zinc-900",
          )}
        >
          <Icon icon={m.icon} className="text-[15px]" aria-hidden />
          {m.label}
          {hi === m.label ? <Icon icon="mdi:cursor-default" className="absolute right-3 text-[15px] text-slate-900" aria-hidden /> : null}
        </motion.span>
      ))}
    </motion.div>
  );
}

function ReminderModal() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-40 flex items-center justify-center bg-slate-900/25 backdrop-blur-[1px]">
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="w-[330px] rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_30px_60px_-30px_rgba(15,42,92,0.6)]"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Icon icon="mdi:alarm" className="text-[16px]" aria-hidden />
          </span>
          <p className="flex-1 text-[13.5px] font-bold text-slate-900">Remind me about this message</p>
          <Icon icon="mdi:close" className="text-[16px] text-slate-400" aria-hidden />
        </div>
        <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] text-slate-600">Release notes for v4.2 are ready for review 📄</p>
        <p className="mt-3 mb-1 text-[11px] font-semibold text-slate-700">Note (optional)</p>
        <div className="rounded-lg border border-slate-200 px-2.5 py-2 text-[11.5px] text-slate-800">
          <Typed text="Check feedback before standup" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            ["Date", "Tue, 22 Dec", "mdi:calendar-outline"],
            ["Time", "9:00 AM", "mdi:clock-outline"],
          ].map(([l, v, i]) => (
            <div key={l}>
              <p className="mb-1 text-[11px] font-semibold text-slate-700">{l}</p>
              <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11.5px] text-slate-800">
                <Icon icon={i} className="text-[13px] text-slate-400" aria-hidden />
                {v}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <span className="rounded-lg border border-slate-200 px-3 py-1.5 text-[11.5px] font-semibold text-slate-600">Cancel</span>
          <motion.span
            className="rounded-lg bg-[#0078d4] px-3 py-1.5 text-[11.5px] font-semibold text-white"
            animate={{ scale: [1, 1, 0.94, 1] }}
            transition={{ duration: 1.6, times: [0, 0.7, 0.85, 1] }}
          >
            Set reminder
          </motion.span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function MessageMenuDemo() {
  // 0 idle · 1 hover toolbar · 2 reaction strip · 3 👍 added · 4 menu · 5 → Pin · 6 pinned
  // 7 menu → Remind me · 8 reminder modal · 9 reminder set
  const { ref, step } = useLoop(10, 1400, 2600);
  const menuOpen = step === 4 || step === 5 || step === 7;
  const hi = step === 5 ? "Pin" : step === 7 ? "Remind me" : null;
  const pinned = step >= 6;
  return (
    <FillPage label="Message actions · # product-launch">
      <div ref={ref} className="relative flex min-h-0 flex-1">
        <ChatColumn
          header={<ChatHeader title="# product-launch" sub="18 members · 11 online" tab={0} tabs={["Messages", "Files & links", pinned ? "Pins · 2" : "Pins · 1"]} />}
          composer={<Composer placeholder="Message # product-launch" />}
          bodyClassName="z-20 justify-start overflow-visible"
        >
          <div className="flex flex-col gap-3">

            {/* The message being worked on */}
            <div className="relative flex flex-col items-end">
              <AnimatePresence>{step === 1 ? <HoverBar key="bar" /> : null}</AnimatePresence>
              <div className="relative w-full">
                <AnimatePresence>{step === 2 || step === 3 ? <ReactionStrip key="strip" picked={step === 3} /> : null}</AnimatePresence>
                <Bubble
                  who="me"
                  mine
                  time="10:06 AM"
                  ticks={<Tick status="seen" />}
                  className={cn("pr-9 transition-shadow", step >= 1 && step <= 8 && "ring-2 ring-sky-300/70")}
                  meta={
                    pinned ? (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-1 rounded-full bg-white/20 px-1.5 text-[9.5px] font-semibold text-white">
                        <Icon icon="mdi:pin" className="text-[11px] text-amber-300" aria-hidden /> Pinned
                      </motion.span>
                    ) : null
                  }
                  below={
                    <span className="mt-1 flex gap-1">
                      <AnimatePresence>
                        {step >= 3 ? (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 14 }}
                            className="inline-flex items-center gap-1 rounded-full border border-[#7eb6e8] bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-[rgb(15,76,129)]"
                          >
                            👍 <span className="tabular-nums">3</span>
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        🎉 <span className="tabular-nums">2</span>
                      </span>
                      {step >= 9 ? (
                        <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-amber-700">
                          <Icon icon="mdi:alarm" className="text-[12px]" aria-hidden /> Tomorrow, 9:00 AM
                        </motion.span>
                      ) : null}
                    </span>
                  }
                >
                  Release notes for v4.2 are ready for review 📄
                </Bubble>
                {/* Three-dot button and its menu */}
                <span className={cn("absolute top-1 right-1 z-20 flex h-6 w-6 items-center justify-center rounded-full text-white transition-colors", menuOpen && "bg-white/25")}>
                  <Icon icon="mdi:dots-vertical" className="text-[16px]" aria-hidden />
                </span>
                <AnimatePresence>{menuOpen ? <DotsMenu key="menu" hi={hi} /> : null}</AnimatePresence>
              </div>
            </div>

            <Bubble who="neha" time="10:08 AM">
              Morning! Design QA for v4.2 is done ✔️
            </Bubble>
            <Bubble who="rahul" time="10:09 AM">
              Reading now — will drop comments in a thread 👀
            </Bubble>
          </div>
        </ChatColumn>

        <AnimatePresence>{step === 8 ? <ReminderModal key="rem" /> : null}</AnimatePresence>
        <AnimatePresence>
          {step === 6 ? (
            <Toast key="pin" icon="mdi:pin" tone="text-amber-500">
              Message pinned to # product-launch
            </Toast>
          ) : null}
          {step === 9 ? <Toast key="rem">I&apos;ll remind you Tue, 22 Dec at 9:00 AM</Toast> : null}
        </AnimatePresence>
      </div>
    </FillPage>
  );
}
