"use client";

import { useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { Av, Bubble, ChatHeader, GroupAv, type Who } from "./chatKit";
import { DemoStill, useLoop } from "./primitives";
import { PillTabs } from "@/components/connect-ui/SecurityParts";
import { FillPage } from "./shell";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/*
 * Pages drawn after Connect-Frontend:
 *  - ActivityDemo: ActivityWorkspace — "Activity" with All / Unread, the seven filter chips with
 *    unread counts, Select all · Mark read · Clear, and the rows. It is interactive: click a filter,
 *    All / Unread, a row (opens it and marks it read) or Mark read. Until someone clicks, it tours
 *    the filters on its own.
 *  - PresenceDemo: Settings → Availability & Status (Live Work Presence, Custom Status Message,
 *    Quick Activity Presets) and the "Set a status" modal.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Activity                                                            */
/* ------------------------------------------------------------------ */

type Kind = "dm" | "mention" | "thread" | "reaction" | "group" | "added";
const FILTERS: { id: "all" | Kind; label: string; icon: string; empty: string }[] = [
  { id: "all", label: "All", icon: "mdi:bell-outline", empty: "New direct and group messages, mentions, thread replies, reactions and groups you are added to show up here." },
  { id: "dm", label: "DMs", icon: "mdi:message-text-outline", empty: "New direct messages show up here." },
  { id: "mention", label: "Mentions", icon: "mdi:at", empty: "When someone @mentions you, it shows up here." },
  { id: "thread", label: "Threads", icon: "mdi:message-reply-text-outline", empty: "Replies in threads you started or joined show up here." },
  { id: "reaction", label: "Reactions", icon: "mdi:emoticon-happy-outline", empty: "Reactions to your messages show up here." },
  { id: "group", label: "Groups", icon: "mdi:account-group-outline", empty: "New messages in your groups show up here (muted groups are left out)." },
  { id: "added", label: "Added to group", icon: "mdi:account-multiple-plus-outline", empty: "Groups you are added to show up here." },
];

type Item = {
  id: number;
  kind: Kind;
  who: Who;
  group?: string;
  label?: string;
  text: string;
  time: string;
  count?: number;
  unread: boolean;
  /** The message as it sits in its chat (shown in the right pane). */
  context: { who: Who; text: ReactNode; mine?: boolean }[];
};

const ITEMS: Item[] = [
  { id: 1, kind: "dm", who: "priya", text: "Can you review the Q4 deck before 5?", time: "2:05 PM", count: 2, unread: true, context: [{ who: "priya", text: "Hey! Quick one 👋" }, { who: "priya", text: "Can you review the Q4 deck before 5?" }] },
  { id: 2, kind: "mention", who: "sneha", group: "Web platform", label: "Mentioned you", text: "@Dhruv can you take the payslip PDF fix?", time: "1:58 PM", unread: true, context: [{ who: "vivek", text: "Payslip PDF cuts off the last row on A4." }, { who: "sneha", text: <><b className="text-[#0078d4]">@Dhruv</b> can you take the payslip PDF fix?</> }] },
  { id: 3, kind: "thread", who: "rahul", group: "Web platform", label: "Replied in a thread", text: "Fixed. Can you re-check on staging?", time: "1:48 PM", unread: true, context: [{ who: "me", mine: true, text: "Date picker jumps a month on Safari 🤔" }, { who: "rahul", text: "Fixed. Can you re-check on staging?" }] },
  { id: 4, kind: "reaction", who: "neha", group: "Product Team", label: "Reacted 👍 to your message", text: "Release notes are live", time: "1:40 PM", unread: true, context: [{ who: "me", mine: true, text: "Release notes are live 🚀" }] },
  { id: 5, kind: "group", who: "vikram", group: "Product Team", text: "Sprint demo moved to 4 PM today", time: "1:31 PM", count: 5, unread: true, context: [{ who: "vikram", text: "Sprint demo moved to 4 PM today" }, { who: "aarav", text: "Works for design 👍" }] },
  { id: 6, kind: "added", who: "meera", group: "Pune office", label: "Added you to the group", text: "Pune office", time: "Yesterday", unread: true, context: [{ who: "meera", text: "Welcome to Pune office, Dhruv! 🎉" }] },
  { id: 7, kind: "mention", who: "vivek", group: "Release war-room", label: "Mentioned you in a thread", text: "@Dhruv merge when CI is green", time: "Yesterday", unread: false, context: [{ who: "vivek", text: <><b className="text-[#0078d4]">@Dhruv</b> merge when CI is green</> }] },
  { id: 8, kind: "reaction", who: "aarav", group: "Design Team", label: "Reacted ❤️ to your message", text: "Welcome aboard, Kabir!", time: "Monday", unread: false, context: [{ who: "me", mine: true, text: "Welcome aboard, Kabir!" }] },
  { id: 9, kind: "dm", who: "rohan", text: "Sharing the signed contract now 📎", time: "Monday", unread: false, context: [{ who: "rohan", text: "Sharing the signed contract now 📎" }] },
  { id: 10, kind: "thread", who: "sneha", group: "Product Team", label: "Replied in a thread", text: "QA sign-off done ✅", time: "Oct 9", unread: false, context: [{ who: "sneha", text: "QA sign-off done ✅" }] },
  { id: 11, kind: "group", who: "aarav", group: "Design Team", text: "New mockups are in Files 🎨", time: "Oct 9", unread: false, context: [{ who: "aarav", text: "New mockups are in Files 🎨" }] },
  { id: 12, kind: "added", who: "vikram", group: "Release war-room", label: "Added you to the group", text: "Release war-room", time: "Oct 9", unread: false, context: [{ who: "vikram", text: "Added Dhruv to the group" }] },
];

/** Auto tour: filter, then whether a row gets opened. Stops for good once someone clicks. */
const TOUR: ("all" | Kind)[] = ["all", "mention", "thread", "reaction", "dm", "group", "added"];

function useTour(len: number, ms: number, stopped: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const still = useContext(DemoStill);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (stopped || !inView || reduce || still) return;
    const t = setTimeout(() => setI((v) => (v + 1) % len), ms);
    return () => clearTimeout(t);
  }, [i, inView, reduce, still, stopped, len, ms]);
  return { ref, i };
}

export function ActivityPageDemo() {
  const [touched, setTouched] = useState(false);
  const [filter, setFilter] = useState<"all" | Kind>("all");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [read, setRead] = useState<Set<number>>(new Set());
  const [openId, setOpenId] = useState<number | null>(2);
  const { ref, i } = useTour(TOUR.length * 2, 1900, touched);

  // The tour: each filter is shown, then its first row opens (and turns read).
  const tourFilter = TOUR[Math.floor(i / 2)];
  const f = touched ? filter : tourFilter;
  const isUnread = (it: Item) => it.unread && !read.has(it.id);
  const list = ITEMS.filter((it) => (f === "all" || it.kind === f) && (!unreadOnly || isUnread(it)));
  const opened = touched ? ITEMS.find((it) => it.id === openId) : i % 2 === 1 ? list[0] : undefined;
  const shownOpen = opened ?? (touched ? undefined : ITEMS[1]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const fl of FILTERS) c[fl.id] = ITEMS.filter((it) => (fl.id === "all" || it.kind === fl.id) && it.unread && !read.has(it.id)).length;
    return c;
  }, [read]);

  // The filter row scrolls sideways; keep the active filter in view while the tour moves through them.
  const filtersRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = filtersRef.current;
    const btn = row?.querySelector<HTMLElement>(`[data-filter="${f}"]`);
    if (row && btn) row.scrollTo?.({ left: btn.offsetLeft - 12, behavior: "smooth" });
  }, [f]);

  const take = () => setTouched(true);
  const markRead = (ids: number[]) => setRead((r) => new Set([...r, ...ids]));
  const fdef = FILTERS.find((x) => x.id === f)!;

  return (
    <FillPage label="Activity">
      <div ref={ref} className="flex min-h-0 flex-1 bg-white">
        {/* List */}
        <section className="flex w-[340px] shrink-0 flex-col border-r border-slate-200">
          <header className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-[15px] font-semibold tracking-tight text-slate-900">
                Activity
                <motion.span key={counts.all} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="rounded-full bg-[#0078d4] px-1.5 text-[10px] font-bold text-white">
                  {counts.all}
                </motion.span>
              </span>
              <span className="block text-[11px] text-slate-500">Messages, mentions, replies and reactions</span>
            </span>
            <span className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {["All", "Unread"].map((t, k) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    take();
                    setFilter(f);
                    setUnreadOnly(k === 1);
                  }}
                  className={cn("cursor-pointer rounded-md px-3 py-1 text-[11px] font-semibold transition-colors", unreadOnly === (k === 1) ? "bg-[#0078d4] text-white shadow-xs" : "text-gray-600 hover:text-slate-900")}
                >
                  {t}
                </button>
              ))}
            </span>
          </header>

          <div ref={filtersRef} className="flex flex-nowrap gap-1.5 demo-scroll overflow-x-auto border-b border-slate-100 px-3 py-2.5">
            {FILTERS.map((fl) => {
              const on = f === fl.id;
              return (
                <button
                  key={fl.id}
                  type="button"
                  data-filter={fl.id}
                  onClick={() => {
                    take();
                    setFilter(fl.id);
                    setOpenId(null);
                  }}
                  className={cn(
                    "relative inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-[11px] font-semibold transition-colors",
                    on ? "border-[#0078d4]/30 bg-indigo-50 text-[#0078d4]" : "border-slate-200 bg-white text-gray-600 hover:border-sky-200 hover:bg-sky-50/60",
                  )}
                >
                  <Icon icon={fl.icon} className="text-[13px]" aria-hidden />
                  {fl.label}
                  {counts[fl.id] ? <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0078d4] px-1 text-[9.5px] font-bold text-white">{counts[fl.id]}</span> : null}
                </button>
              );
            })}
          </div>

          <div className="flex min-h-[38px] items-center gap-2 border-b border-slate-200 bg-slate-50/70 px-3 py-1.5 text-[11px]">
            <span className="flex h-3.5 w-3.5 rounded border border-slate-300 bg-white" />
            <span className="flex-1 text-slate-600">Select all</span>
            <button
              type="button"
              onClick={() => {
                take();
                setFilter(f);
                markRead(list.map((it) => it.id));
              }}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-semibold text-[#0078d4] hover:bg-sky-50"
            >
              <Icon icon="mdi:check-all" className="text-[13px]" aria-hidden /> Mark read
            </button>
            <span className="inline-flex h-7 items-center gap-1 rounded-md border border-rose-300 bg-white px-2 text-[11px] font-semibold text-rose-600">
              <Icon icon="mdi:eraser" className="text-[13px]" aria-hidden /> Clear
            </span>
          </div>

          <div className="demo-scroll min-h-0 flex-1 overflow-y-auto">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.length ? (
                list.map((it, k) => {
                  const un = isUnread(it);
                  const active = shownOpen?.id === it.id;
                  return (
                    <motion.button
                      key={`${f}-${unreadOnly}-${it.id}`}
                      type="button"
                      layout="position"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: k * 0.04, duration: 0.3, ease: EASE }}
                      onClick={() => {
                        take();
                        setFilter(f);
                        setOpenId(it.id);
                        markRead([it.id]);
                      }}
                      className={cn(
                        "flex w-full cursor-pointer items-center gap-2.5 border-b border-slate-200 py-2.5 pr-3 pl-3 text-left transition-colors",
                        active ? "bg-indigo-50 shadow-[inset_3px_0_0_0_#0076D7]" : "hover:bg-slate-50",
                      )}
                    >
                      <span className="flex h-3.5 w-3.5 shrink-0 rounded border border-slate-300 bg-white" />
                      <Av who={it.who} size={30} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5">
                          <span className={cn("truncate text-[12.5px]", un ? "font-bold text-gray-900" : "font-semibold text-gray-800")}>{PERSON[it.who]}</span>
                          {it.group ? (
                            <span className="flex min-w-0 items-center gap-0.5 truncate text-[11px] text-gray-500">
                              <Icon icon="mdi:account-group-outline" className="shrink-0 text-[12px]" aria-hidden />
                              {it.group}
                            </span>
                          ) : null}
                          <span className="ml-auto shrink-0 text-[10.5px] text-gray-400">{it.time}</span>
                        </span>
                        <span className={cn("mt-0.5 flex items-center gap-1.5 text-[11.5px]", un ? "font-semibold text-gray-800" : "text-gray-500")}>
                          <span className="min-w-0 flex-1 truncate">
                            {it.label ? <span className="font-semibold text-[#0078d4]">{it.label}: </span> : null}
                            {it.text}
                          </span>
                          {un ? (
                            it.count ? (
                              <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#0078d4] px-1 text-[10px] font-bold text-white">{it.count}</span>
                            ) : (
                              <span className="h-2 w-2 shrink-0 rounded-full bg-[#0078d4]" />
                            )
                          ) : (
                            <Icon icon="mdi:check-circle" className="shrink-0 text-[13px] text-gray-300" aria-hidden />
                          )}
                        </span>
                      </span>
                    </motion.button>
                  );
                })
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center px-8 pt-14 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0078d4]">
                    <Icon icon={unreadOnly ? "mdi:check-all" : "mdi:bell-outline"} className="text-[22px]" aria-hidden />
                  </span>
                  <p className="mt-3 text-[13px] font-semibold text-slate-800">{unreadOnly ? "You're all caught up" : "Nothing here yet"}</p>
                  <p className="mt-1 text-[11.5px] text-slate-500">{unreadOnly ? "New activity will show up here." : fdef.empty}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Opened item, in its chat */}
        <section className="relative flex min-w-0 flex-1 flex-col bg-[#f5f8fc]">
          <AnimatePresence mode="wait">
            {shownOpen ? (
              <motion.div key={shownOpen.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.35, ease: EASE }} className="flex min-h-0 flex-1 flex-col">
                <ChatHeader
                  title={shownOpen.group ?? PERSON[shownOpen.who]}
                  sub={shownOpen.group ? "Group · 18 members" : <span className="font-medium text-emerald-600">Online</span>}
                  avatar={shownOpen.group ? <GroupAv size={32} /> : <Av who={shownOpen.who} size={32} dot="#22c55e" />}
                  tabs={["Messages", "Files & links"]}
                />
                <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 px-4 py-3">
                  {shownOpen.context.map((c, k) => (
                    <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + k * 0.1 }}>
                      <Bubble
                        who={c.who}
                        mine={c.mine}
                        direct={!shownOpen.group}
                        time={shownOpen.time}
                        className={k === shownOpen.context.length - 1 ? "ring-2 ring-amber-300/80" : undefined}
                        below={
                          k === shownOpen.context.length - 1 && shownOpen.kind === "reaction" ? (
                            <span className="mt-1 rounded-full border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-semibold">{shownOpen.label?.includes("❤️") ? "❤️" : "👍"} 1</span>
                          ) : k === shownOpen.context.length - 1 && shownOpen.kind === "thread" ? (
                            <span className="mt-1 inline-flex items-center gap-1 rounded-r-md border-l-2 border-[#0078d4]/40 pl-2 text-[11px] font-semibold text-[#0078d4]">
                              <Icon icon="mdi:message-reply-text-outline" aria-hidden /> 4 replies · View thread
                            </span>
                          ) : null
                        }
                      >
                        {c.text}
                      </Bubble>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5 text-[11px]">
                  <span className="flex items-center gap-1 text-emerald-600">
                    <Icon icon="mdi:check-circle" className="text-[13px]" aria-hidden /> Marked as read
                  </span>
                  <span className="flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1 font-semibold text-[#0078d4]">
                    Open in chat <Icon icon="mdi:arrow-right" aria-hidden />
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-1 flex-col items-center justify-center px-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0078d4] shadow-sm ring-1 ring-slate-200">
                  <Icon icon={fdef.icon} className="text-[24px]" aria-hidden />
                </span>
                <p className="mt-3 text-[13px] font-semibold text-slate-800">{fdef.label}</p>
                <p className="mt-1 text-[11.5px] text-slate-500">Pick an item to jump to the message. Opening it marks it as read.</p>
              </motion.div>
            )}
          </AnimatePresence>
          {!touched ? (
            <span className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-semibold text-white">
              <Icon icon="mdi:gesture-tap" className="text-[12px]" aria-hidden /> Try the filters
            </span>
          ) : null}
        </section>
      </div>
    </FillPage>
  );
}

const PERSON: Record<Who, string> = {
  priya: "Priya Shah",
  rahul: "Rahul Mehta",
  neha: "Neha Patel",
  vikram: "Vikram Rao",
  sneha: "Sneha Pillai",
  vivek: "Vivek Kulkarni",
  aarav: "Aarav Sharma",
  meera: "Meera Iyer",
  rohan: "Rohan Desai",
  me: "Dhruv Patel",
};

/* ------------------------------------------------------------------ */
/* Presence                                                            */
/* ------------------------------------------------------------------ */

/** The real app's Quick Activity Presets (ChatGeneralSettingsPanel QUICK_PRESETS). */
const PRESETS = [
  ["📅", "In a meeting", "1 hr"],
  ["🎯", "Focusing", "2 hrs"],
  ["🥪", "Out for lunch", "1 hr"],
  ["🚌", "Commuting", "30 min"],
  ["🏠", "Working remotely", "Today"],
  ["🤒", "Out sick", "Today"],
];
const DURATIONS = ["Don't clear", "30 minutes", "1 hour", "4 hours", "Today", "This week", "Until a specific date & time…"];

function SectionHead({ icon, tone, title, sub, right }: { icon: string; tone: string; title: string; sub: string; right?: ReactNode }) {
  return (
    <div className="mb-2.5 flex items-center gap-2.5">
      <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg border", tone)}>
        <Icon icon={icon} className="text-[16px]" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold tracking-wider text-slate-700 uppercase">{title}</span>
        <span className="block truncate text-[10.5px] text-slate-400">{sub}</span>
      </span>
      {right}
    </div>
  );
}

/**
 * Settings → Availability & Status, as in the app: Live Work Presence (Active / Set as Away),
 * Custom Status Message and Quick Activity Presets. Do not disturb lives in Security → General.
 */
export function PresencePageDemo() {
  // 0 Active · 1 Set as Away · 2 back to Active + "Focusing" preset · 3 Set a status modal
  // 4 duration "This week" · 5 saved "Vacationing"
  const { ref, step } = useLoop(6, 1700, 3000);
  const away = step === 1;
  const status = step >= 5 ? { e: "🌴", t: "Vacationing", d: "Clears Dec 27 at 11:59 PM" } : step >= 2 ? { e: "🎯", t: "Focusing", d: "Clears at 3:42 PM today" } : null;
  return (
    <FillPage label="Availability & Status">
      <div ref={ref} className="relative flex min-h-0 flex-1 flex-col bg-white">
        <div className="px-3 pt-3">
          <PillTabs active="status" />
        </div>
        <div className="flex items-center border-b border-slate-200 px-5 py-2.5">
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-slate-900">Availability &amp; Status</span>
            <span className="block text-[11px] text-slate-500">Presence, status &amp; presets</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Active Session
          </span>
        </div>

        <div className="min-h-0 flex-1 divide-y divide-slate-200 px-5">
          {/* Live Work Presence */}
          <section className="py-3.5">
            <SectionHead icon="mdi:access-point" tone="border-emerald-100 bg-emerald-50 text-emerald-600" title="Live Work Presence" sub="Switch between active and away states visible to your team" />
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-slate-50/70 p-3">
              <span className="relative">
                <Av who="me" size={36} />
                <span className={cn("absolute -right-px -bottom-px h-3 w-3 rounded-full border-2", away ? "border-slate-500 bg-white" : "border-white bg-[#22c55e]")} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-[13px] font-bold text-slate-800">Dhruv Patel</span>
                  <motion.span
                    key={String(away)}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={cn("inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold", away ? "border-amber-200 bg-amber-50 text-amber-700" : "border-emerald-200 bg-emerald-50 text-emerald-700")}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", away ? "bg-amber-500 ring-2 ring-amber-200" : "animate-pulse bg-emerald-500 ring-2 ring-emerald-200")} />
                    {away ? "Away" : "Active"}
                  </motion.span>
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-slate-500">dhruv.patel@company.com</span>
              </span>
              <span className="flex shrink-0 rounded-xl border border-slate-300 bg-slate-200/70 p-1 text-[11px]">
                {(["Active", "Set as Away"] as const).map((label, k) => {
                  const on = away === (k === 1);
                  return (
                    <span
                      key={label}
                      className={cn(
                        "flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition-colors duration-300",
                        on ? cn("bg-white font-bold shadow-xs ring-1", k ? "text-amber-700 ring-amber-500/20" : "text-emerald-700 ring-emerald-500/20") : "text-slate-600",
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", k ? "bg-amber-500" : "bg-emerald-500")} /> {label}
                    </span>
                  );
                })}
              </span>
            </div>
          </section>

          {/* Custom Status Message */}
          <section className="py-3.5">
            <SectionHead
              icon="mdi:message-text-outline"
              tone="border-sky-100 bg-sky-50 text-[#0078d4]"
              title="Custom Status Message"
              sub="Display an emoji and short notice next to your name"
              right={
                status ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Custom Status Active
                  </span>
                ) : null
              }
            />
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-slate-50/50 p-3">
              <AnimatePresence mode="wait">
                <motion.span key={status?.t ?? "none"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="min-w-0 flex-1">
                  {status ? (
                    <span className="inline-flex items-center gap-2 rounded-lg border border-sky-200/80 bg-white px-3 py-1.5 text-[11.5px]">
                      <span className="text-[15px]">{status.e}</span>
                      <span className="font-semibold text-slate-800">{status.t}</span>
                      <span className="border-l border-sky-200 pl-2 text-[10.5px] text-slate-500">{status.d}</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[11.5px] text-slate-500">
                      <Icon icon="mdi:emoticon-outline" className="text-[15px] text-slate-400" aria-hidden /> No custom status set currently
                    </span>
                  )}
                </motion.span>
              </AnimatePresence>
              <span className="flex shrink-0 gap-1.5 text-[10.5px] font-semibold">
                {status ? (
                  <span className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-slate-600">
                    <Icon icon="mdi:close-circle-outline" aria-hidden /> Clear
                  </span>
                ) : null}
                <span className="flex items-center gap-1 rounded-lg bg-[#0078d4] px-2 py-1 text-white">
                  <Icon icon={status ? "mdi:pencil-outline" : "mdi:plus-circle-outline"} aria-hidden /> {status ? "Edit Status" : "Set Custom Status"}
                </span>
              </span>
            </div>
          </section>

          {/* Quick Activity Presets */}
          <section className="py-3.5">
            <SectionHead
              icon="mdi:flash-outline"
              tone="border-purple-100 bg-purple-50 text-purple-600"
              title="Quick Activity Presets"
              sub="One-click status templates with automatic expiration"
              right={
                <span className="flex items-center gap-1 text-[11px] font-semibold text-[#0078d4]">
                  <Icon icon="mdi:tune-variant" className="text-[13px]" aria-hidden /> Customize…
                </span>
              }
            />
            <div className="flex flex-wrap gap-2">
              {PRESETS.map(([e, t, d]) => {
                const on = status?.t === t;
                return (
                  <motion.span
                    key={t}
                    animate={on ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                    className={cn("flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px]", on ? "border-sky-300 bg-sky-50 font-bold text-[#0078d4] ring-1 ring-sky-300" : "border-slate-300 bg-slate-50 font-medium text-slate-700")}
                  >
                    <span className="text-[13px]">{e}</span> {t} <span className="text-[10px] font-normal text-slate-400">• {d}</span>
                  </motion.span>
                );
              })}
            </div>
          </section>
        </div>

        {/* Set a status */}
        <AnimatePresence>
          {step === 3 || step === 4 ? (
            <motion.div key="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-40 flex items-center justify-center bg-slate-900/25">
              <motion.div initial={{ y: 16, scale: 0.96 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.35, ease: EASE }} className="w-[340px] rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_30px_60px_-30px_rgba(15,42,92,0.6)]">
                <div className="flex items-center">
                  <p className="flex-1 text-[14px] font-bold text-slate-900">Set a status</p>
                  <Icon icon="mdi:close" className="text-[16px] text-slate-400" aria-hidden />
                </div>
                <p className="mt-3 mb-1 text-[11px] font-semibold text-slate-700">
                  Status <span className="text-rose-500">*</span>
                </p>
                <span className="flex items-center gap-2 rounded-xl border border-[#0078d4] px-2.5 py-1.5 text-[12px] ring-1 ring-[#0078d4]">
                  <span className="text-[16px]">🌴</span>
                  <span className="flex-1 text-slate-900">{step === 3 ? <TypedLite text="Vacationing" /> : "Vacationing"}</span>
                  <Icon icon="mdi:close-circle" className="text-[14px] text-slate-300" aria-hidden />
                </span>
                <p className="mt-3 mb-1 text-[11px] font-semibold text-slate-700">Duration</p>
                <div className="overflow-hidden rounded-xl border border-slate-200 text-[11.5px]">
                  {DURATIONS.map((d) => {
                    const on = step === 4 && d === "This week";
                    return (
                      <span key={d} className={cn("flex items-center px-3 py-[5px] transition-colors", on ? "bg-blue-50 font-semibold text-[#0078d4]" : "text-slate-700")}>
                        <span className="flex-1">{d}</span>
                        {on ? <Icon icon="mdi:check" className="text-[13px]" aria-hidden /> : null}
                      </span>
                    );
                  })}
                </div>
                <div className="mt-3 flex justify-end gap-2">
                  <span className="rounded-lg border border-slate-200 px-3 py-1.5 text-[11.5px] font-semibold text-slate-600">Cancel</span>
                  <span className="rounded-lg bg-[#0078d4] px-3 py-1.5 text-[11.5px] font-semibold text-white">Save</span>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </FillPage>
  );
}

/** Small typewriter (kept local so this file has no cycle with richChat). */
function TypedLite({ text }: { text: string }) {
  const still = useContext(DemoStill);
  const [n, setN] = useState(still ? text.length : 0);
  useEffect(() => {
    if (still || n >= text.length) return;
    const t = setTimeout(() => setN((v) => v + 1), 60);
    return () => clearTimeout(t);
  }, [n, text, still]);
  return <>{text.slice(0, n)}</>;
}
