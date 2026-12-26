"use client";

import { useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { StageScaler } from "@/components/connect-ui/ConnectStoryScenes";
import { avatarInitial } from "@/lib/avatar";
import { cn } from "@/lib/utils";
import { DemoStill, InShell } from "./primitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/*
 * The Connect desktop app around a feature demo: the dark nav rail, the section's own
 * side list (inbox, calls, meetings, to-dos or the settings sections) and the demo as the open
 * page. Drawn after Connect-Frontend, so every capability reads as a screen of the real product
 * instead of a lone card. Inside the shell, DemoFrame renders flush as that page.
 */

const RAIL_BG =
  "linear-gradient(165deg, rgba(0,120,212,0.1) 0%, transparent 38%), linear-gradient(180deg, #1a2642 0%, #152038 50%, #111a30 100%)";

export const SHELL_W = 800;
export const SHELL_H = 570;

type RailId = "chat" | "activity" | "files" | "calls" | "meetings" | "reminders" | "todos" | "settings";

const RAIL: { id: RailId; label: string; icon: string; tone: string }[] = [
  { id: "chat", label: "Chat", icon: "lucide:messages-square", tone: "#7DD3FC" },
  { id: "activity", label: "Activity", icon: "mdi:bell-ring-outline", tone: "#60A5FA" },
  { id: "files", label: "Files", icon: "codicon:files", tone: "#F59E0B" },
  { id: "calls", label: "Calls", icon: "mdi:phone-log-outline", tone: "#F97316" },
  { id: "meetings", label: "Meetings", icon: "mdi:video-outline", tone: "#A78BFA" },
  { id: "reminders", label: "Reminders", icon: "mdi:alarm", tone: "#FBBF24" },
  { id: "todos", label: "To-dos", icon: "mdi:checkbox-marked-circle-outline", tone: "#22C55E" },
  { id: "settings", label: "Settings", icon: "mdi:cog-outline", tone: "#A3E635" },
];

export type ShellPane =
  | { kind: "inbox"; active: string }
  | { kind: "calls"; active: number }
  | { kind: "meetings"; active: number }
  | { kind: "todos"; active: number }
  | { kind: "settings"; active: SettingsId }
  | { kind: "none" };

/**
 * fill: the demo draws the whole page itself at the main area size (no page header, no scaling).
 * tabs: Connect's chat tab strip (All, DMs, Groups…) across the list and the page, as in the app.
 */
export type ShellSpec = { rail: RailId; pane: ShellPane; fill?: boolean; tabs?: boolean };

const CHROME_TABS = [
  { label: "All", icon: "mdi:home" },
  { label: "DMs", icon: "mdi:message-text-outline" },
  { label: "Groups", icon: "mdi:account-group-outline" },
  { label: "Threads", icon: "mdi:message-reply-text-outline" },
  { label: "Saved", icon: "mdi:bookmark-outline" },
  { label: "Scheduled", icon: "mdi:calendar-clock-outline" },
  { label: "Broadcast", icon: "mdi:bullhorn-outline" },
];

/** The browser-style tab strip on top of Connect's chat screen. */
function ChromeTabs() {
  return (
    <div className="flex h-[38px] shrink-0 items-end gap-px border-b border-[#bfdbfe] px-2" style={{ background: "linear-gradient(180deg, #bfdbfe 0%, #dbeafe 100%)" }}>
      {CHROME_TABS.map((t, i) => {
        const active = i === 0;
        return (
          <span
            key={t.label}
            className={cn(
              "relative flex h-[31px] w-[92px] shrink-0 items-center gap-1.5 rounded-t-[10px] pl-3 pr-1.5 text-[11px]",
              active ? "bg-white font-semibold text-[#0f4c81] shadow-[0_-2px_8px_rgba(15,23,42,0.04)]" : "font-medium text-slate-600",
            )}
          >
            {i > 1 ? <span className="absolute -left-px top-[9px] bottom-[9px] w-px bg-slate-900/10" aria-hidden /> : null}
            <Icon icon={t.icon} className={cn("text-[13px]", active ? "text-sky-600" : "text-slate-500")} aria-hidden />
            {t.label}
          </span>
        );
      })}
    </div>
  );
}

type SettingsId = "profile" | "status" | "appearance" | "security" | "permissions" | "policies" | "platform-access";

/** Ticks while the shell is on screen (drives the side list's small live moments). */
function useBeat(ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const still = useContext(DemoStill);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduce || still) return;
    const t = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(t);
  }, [inView, reduce, still, ms]);
  return { ref, n };
}

/* ------------------------------------------------------------------ */
/* Shell                                                               */
/* ------------------------------------------------------------------ */

/** w: a wider window gives the page more room. max: how far past its design size it may grow. */
export function ConnectShell({ spec, w = SHELL_W, max = 1, children }: { spec: ShellSpec; w?: number; max?: number; children: ReactNode }) {
  const { ref, n } = useBeat(2600);
  return (
    <StageScaler w={w} h={SHELL_H} aspect max={max}>
      <div
        ref={ref}
        className="connect-ui relative flex h-full w-full flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white text-slate-900 shadow-[0_44px_80px_-44px_rgba(15,42,92,0.55),0_2px_6px_-2px_rgba(15,23,42,0.08)]"
      >
        <div className="relative flex min-h-0 flex-1">
          <Rail active={spec.rail} beat={n} />
          <div className="flex min-w-0 flex-1 flex-col">
            {spec.tabs ? <ChromeTabs /> : null}
            <div className="relative flex min-h-0 flex-1">
              {spec.pane.kind === "none" ? null : <Pane pane={spec.pane} beat={n} />}
              <main className="hf-bento-visual relative flex min-w-0 flex-1 flex-col">
                <InShell.Provider value={true}>
                  {spec.fill ? <div className="relative flex min-h-0 flex-1 flex-col">{children}</div> : <FitBox>{children}</FitBox>}
                </InShell.Provider>
              </main>
            </div>
          </div>
        </div>
      </div>
    </StageScaler>
  );
}

const RAIL_H = 44;

function Rail({ active, beat }: { active: RailId; beat: number }) {
  const idx = RAIL.findIndex((r) => r.id === active);
  // A new activity pops in every few beats, so the rail feels alive.
  const activity = 2 + (Math.floor(beat / 3) % 4);
  return (
    <aside className="relative w-[64px] shrink-0 overflow-hidden" style={{ background: RAIL_BG, boxShadow: "inset -1px 0 0 rgba(15,23,42,0.35)" }}>
      <div className="mx-1.5 mt-2 flex flex-col items-center rounded-[9px] bg-white/5 py-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
        <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[6px] text-[8px] font-bold text-white" style={{ background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)" }}>
          EX
        </span>
        <span className="mt-[3px] text-[7px] leading-tight font-medium text-slate-200">Company</span>
      </div>
      <div className="relative px-1.5 pt-1.5">
        <motion.span
          aria-hidden
          className="absolute top-1.5 right-1.5 left-1.5 rounded-[10px]"
          initial={false}
          animate={{ y: idx * RAIL_H }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          style={{
            height: RAIL_H,
            background: "linear-gradient(180deg, rgba(0,120,212,0.32) 0%, rgba(0,120,212,0.12) 100%)",
            boxShadow: "inset 0 0 0 1px rgba(56,189,248,0.4)",
          }}
        />
        {RAIL.map((item) => (
          <div key={item.id} className="relative flex flex-col items-center justify-center" style={{ height: RAIL_H }}>
            <span className="relative flex">
              <Icon icon={item.icon} className="text-[17px]" style={{ color: item.tone }} aria-hidden />
              {item.id === "activity" ? (
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={activity}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.3, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 18 }}
                    className="absolute -top-1.5 -right-2.5 flex h-[13px] min-w-[13px] items-center justify-center rounded-full bg-rose-500 px-0.5 text-[7.5px] font-bold text-white ring-[1.5px] ring-[#1a2642]"
                  >
                    {activity}
                  </motion.span>
                </AnimatePresence>
              ) : null}
            </span>
            <span className={cn("mt-1 w-full truncate px-0.5 text-center text-[7.5px] leading-tight font-medium", item.id === active ? "text-white" : "text-white/75")}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Side panes                                                          */
/* ------------------------------------------------------------------ */

function Pane({ pane, beat }: { pane: ShellPane; beat: number }) {
  return (
    <aside className="flex w-[184px] shrink-0 flex-col overflow-hidden border-r border-slate-200/80 bg-white">
      {pane.kind === "inbox" ? <InboxPane active={pane.active} beat={beat} /> : null}
      {pane.kind === "calls" ? <CallsPane active={pane.active} beat={beat} /> : null}
      {pane.kind === "meetings" ? <MeetingsPane active={pane.active} beat={beat} /> : null}
      {pane.kind === "todos" ? <TodosPane active={pane.active} beat={beat} /> : null}
      {pane.kind === "settings" ? <SettingsPane active={pane.active} /> : null}
    </aside>
  );
}

function PaneHeader({ title, icon = "mdi:dots-vertical", search }: { title: string; icon?: string; search?: string }) {
  return (
    <div className="shrink-0">
      <div className="flex items-center justify-between px-3 pt-2.5">
        <p className="text-[13px] font-semibold tracking-tight text-slate-900">{title}</p>
        <span className="flex items-center gap-2 text-[13px] text-slate-500" aria-hidden>
          <Icon icon="mdi:square-edit-outline" />
          <Icon icon={icon} />
        </span>
      </div>
      {search ? (
        <div className="px-2.5 pt-2 pb-2">
          <div className="flex h-[24px] items-center gap-1.5 rounded-[8px] border border-gray-200/80 px-2 text-[9px] text-gray-400">
            <Icon icon="mdi:magnify" className="text-[11px]" aria-hidden />
            {search}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Section({ icon, label, count }: { icon: string; label: string; count?: number }) {
  return (
    <div className="flex h-[24px] items-center gap-1.5 border-y border-gray-200/80 bg-slate-50 px-2">
      <Icon icon="mdi:chevron-down" className="text-[11px] text-[#0078d4]" aria-hidden />
      <span className="flex h-[15px] w-[15px] items-center justify-center rounded-[4px] border border-sky-200 bg-sky-50 text-sky-600">
        <Icon icon={icon} className="text-[9px]" aria-hidden />
      </span>
      <span className="text-[9.5px] font-semibold tracking-tight text-slate-900">{label}</span>
      {count != null ? (
        <span className="rounded-full border border-gray-200/80 bg-gray-50 px-1 text-[7.5px] leading-[11px] font-semibold text-gray-700">{count}</span>
      ) : null}
    </div>
  );
}

const AV = ["from-[#0078d4] to-sky-400", "from-violet-500 to-fuchsia-400", "from-emerald-500 to-teal-400", "from-rose-500 to-pink-400", "from-amber-500 to-orange-400", "from-sky-600 to-cyan-400"];

function Av({ name, i, online, group }: { name: string; i: number; online?: boolean; group?: boolean }) {
  return (
    <span className="relative inline-flex shrink-0">
      <span className={cn("flex h-[24px] w-[24px] items-center justify-center bg-gradient-to-br text-[9.5px] font-bold text-white", group ? "rounded-[7px]" : "rounded-full", AV[i % AV.length])}>
        {group ? <Icon icon="mdi:account-group-outline" className="text-[12px]" aria-hidden /> : avatarInitial(name)}
      </span>
      {online ? <span className="absolute -right-px -bottom-px h-2 w-2 rounded-full bg-emerald-400 ring-[1.5px] ring-white" /> : null}
    </span>
  );
}

function Row({
  active,
  avatar,
  name,
  sub,
  right,
  bold,
  index,
}: {
  active: boolean;
  avatar: ReactNode;
  name: string;
  sub: ReactNode;
  right?: ReactNode;
  bold?: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.08 + index * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-1.5 my-px flex h-[34px] items-center gap-2 rounded-[8px] px-2"
    >
      {active ? (
        <motion.span
          className="absolute inset-0 rounded-[8px] bg-[#deeefa] shadow-[0_1px_1px_rgba(15,23,42,0.04)]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, type: "spring", stiffness: 300, damping: 26 }}
        />
      ) : null}
      <span className="relative">{avatar}</span>
      <span className="relative min-w-0 flex-1">
        <span className={cn("block truncate text-[10px] leading-tight", bold || active ? "font-semibold text-[#0f4c81]" : "font-medium text-gray-700")}>{name}</span>
        <span className="relative block h-[12px] truncate text-[8.5px] leading-[12px] text-gray-500">{sub}</span>
      </span>
      {right ? <span className="relative flex flex-col items-end gap-0.5 self-center">{right}</span> : null}
    </motion.div>
  );
}

const Time = ({ children }: { children: ReactNode }) => <span className="text-[7.5px] text-gray-400 tabular-nums">{children}</span>;

function Unread({ n }: { n: number }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={n}
        initial={{ scale: 0.2 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.2, opacity: 0 }}
        transition={{ type: "spring", stiffness: 520, damping: 16 }}
        className="flex h-[13px] min-w-[13px] items-center justify-center rounded-full bg-[#0078d4] px-1 text-[7.5px] font-bold text-white"
      >
        {n}
      </motion.span>
    </AnimatePresence>
  );
}

function Typing() {
  return (
    <span className="flex items-center gap-1 font-medium text-[#0078d4]">
      typing
      <span className="flex gap-[2px]">
        {[0, 1, 2].map((d) => (
          <span key={d} className="h-[3px] w-[3px] animate-bounce rounded-full bg-[#0078d4]" style={{ animationDelay: `${d * 0.15}s` }} />
        ))}
      </span>
    </span>
  );
}

const GROUPS = [
  { name: "product-launch", sub: "Neha: Final deck is pinned 📌", time: "10:42" },
  { name: "design-team", sub: "Aarav: New mockups uploaded", time: "10:18" },
  { name: "sales-west", sub: "Poll · Q1 offsite city?", time: "09:55" },
];
const DMS = [
  { name: "Priya Sharma", sub: "Sounds good, call at 3?", time: "11:02", online: true },
  { name: "Rahul Mehta", sub: "📎 Contract_v4.pdf", time: "10:31", online: true },
  { name: "Neha Kapoor", sub: "Thanks! 🙌", time: "Yesterday", online: false },
  { name: "Aarav Shah", sub: "See you at standup", time: "Yesterday", online: true },
  { name: "Meera Iyer", sub: "Voice message · 0:42", time: "Mon", online: false },
];

function InboxPane({ active, beat }: { active: string; beat: number }) {
  // Someone is typing in a different chat every few beats; an unread count climbs elsewhere.
  const typingIdx = beat % 4 === 1 || beat % 4 === 2 ? 0 : 3;
  const unread = 1 + (Math.floor(beat / 2) % 3);
  let i = 0;
  return (
    <>
      <PaneHeader title="Connect" search="Search by name..." />
      <Section icon="mdi:account-group-outline" label="Groups" count={GROUPS.length} />
      <div className="py-1">
        {GROUPS.map((g, k) => {
          const name = `# ${g.name}`;
          return (
            <Row
              key={g.name}
              index={i++}
              active={active === name}
              avatar={<Av name={g.name} i={k + 1} group />}
              name={name}
              sub={g.sub}
              bold={k === 0 && active !== name}
              right={
                <>
                  <Time>{g.time}</Time>
                  {k === 0 && active !== name ? <Unread n={unread + 2} /> : null}
                </>
              }
            />
          );
        })}
      </div>
      <Section icon="mdi:message-text-outline" label="Direct messages" count={DMS.length} />
      <div className="py-1">
        {DMS.map((d, k) => (
          <Row
            key={d.name}
            index={i++}
            active={active === d.name}
            avatar={<Av name={d.name} i={k} online={d.online} />}
            name={d.name}
            sub={k === typingIdx && active !== d.name ? <Typing /> : d.sub}
            bold={k === 1 && active !== d.name}
            right={
              <>
                <Time>{d.time}</Time>
                {k === 1 && active !== d.name ? <Unread n={unread} /> : null}
              </>
            }
          />
        ))}
      </div>
    </>
  );
}

const CALLS = [
  { name: "Priya Sharma", kind: "video", dir: "Incoming · 12:04", time: "11:20", tone: "text-emerald-600", icon: "mdi:video-outline" },
  { name: "Rahul Mehta", kind: "missed", dir: "Missed call", time: "10:47", tone: "text-rose-500", icon: "mdi:phone-missed-outline" },
  { name: "Team sync", kind: "group", dir: "Group · 4 people · 38:12", time: "09:30", tone: "text-violet-600", icon: "mdi:account-group-outline" },
  { name: "Neha Kapoor", kind: "out", dir: "Outgoing · 05:41", time: "Yesterday", tone: "text-sky-600", icon: "mdi:phone-outgoing-outline" },
  { name: "Aarav Shah", kind: "in", dir: "Incoming · 02:15", time: "Yesterday", tone: "text-emerald-600", icon: "mdi:phone-incoming-outline" },
  { name: "Meera Iyer", kind: "missed", dir: "Missed call", time: "Mon", tone: "text-rose-500", icon: "mdi:phone-missed-outline" },
];

function CallsPane({ active, beat }: { active: number; beat: number }) {
  const tab = beat % 6 < 4 ? 0 : 1;
  return (
    <>
      <PaneHeader title="Calls" icon="mdi:phone-plus-outline" search="Search call history..." />
      <div className="relative mx-2.5 mb-2 flex shrink-0 rounded-[8px] bg-slate-100 p-[3px]">
        <motion.span
          className="absolute top-[3px] bottom-[3px] w-[calc(50%-3px)] rounded-[6px] bg-white shadow-sm"
          animate={{ x: tab === 0 ? 0 : "100%" }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
        {["All calls", "Missed"].map((t, k) => (
          <span key={t} className={cn("relative flex-1 py-[3px] text-center text-[9px] font-semibold", tab === k ? "text-slate-900" : "text-slate-500")}>
            {t}
            {k === 1 ? <span className="ml-1 rounded-full bg-rose-500 px-1 text-[7px] text-white">2</span> : null}
          </span>
        ))}
      </div>
      <Section icon="mdi:phone-log-outline" label="Recent" count={CALLS.length} />
      <div className="py-1">
        {CALLS.map((c, k) => (
          <motion.div key={c.name} animate={{ opacity: tab === 1 && c.kind !== "missed" && k !== active ? 0.35 : 1 }}>
            <Row
              index={k}
              active={k === active}
              avatar={<Av name={c.name} i={k} group={c.kind === "group"} online={k === active} />}
              name={c.name}
              sub={
                <span className={cn("flex items-center gap-1", c.tone)}>
                  <Icon icon={c.icon} className="text-[9px]" aria-hidden />
                  <span className={c.kind === "missed" ? "" : "text-gray-500"}>{k === active ? "On call now" : c.dir}</span>
                </span>
              }
              right={
                k === active ? (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                ) : (
                  <Time>{c.time}</Time>
                )
              }
            />
          </motion.div>
        ))}
      </div>
    </>
  );
}

const MEETINGS = [
  { title: "Design review", time: "10:00 – 10:45", people: 6, live: true },
  { title: "Client demo · Acme", time: "14:30 – 15:15", people: 4, guest: true },
  { title: "Sprint planning", time: "16:00 – 17:00", people: 9 },
];
const TOMORROW = [
  { title: "Weekly all-hands", time: "09:30 – 10:00", people: 42 },
  { title: "1:1 with Priya", time: "12:00 – 12:30", people: 2 },
];

function MeetingsPane({ active, beat }: { active: number; beat: number }) {
  const joined = 6 + (beat % 3);
  const list = (items: typeof MEETINGS, offset: number) =>
    items.map((m, k) => {
      const idx = offset + k;
      return (
        <Row
          key={m.title}
          index={idx}
          active={idx === active}
          avatar={
            <span className={cn("flex h-[24px] w-[24px] flex-col items-center justify-center rounded-[7px] text-[7px] leading-none font-bold", m.live ? "bg-rose-50 text-rose-600" : "bg-violet-50 text-violet-600")}>
              <Icon icon={m.live ? "mdi:broadcast" : "mdi:calendar-blank-outline"} className="text-[12px]" aria-hidden />
            </span>
          }
          name={m.title}
          sub={
            <span className="flex items-center gap-1">
              {m.time}
              {"guest" in m && m.guest ? <span className="rounded bg-amber-50 px-1 text-[7px] font-bold text-amber-600">GUEST</span> : null}
            </span>
          }
          right={
            m.live ? (
              <span className="flex items-center gap-1 rounded-full bg-rose-500 px-1.5 py-[1px] text-[7px] font-bold text-white">
                <span className="h-1 w-1 animate-pulse rounded-full bg-white" /> LIVE · {joined}
              </span>
            ) : (
              <span className="flex items-center gap-0.5 text-[7.5px] text-gray-400">
                <Icon icon="mdi:account-multiple-outline" aria-hidden /> {m.people}
              </span>
            )
          }
        />
      );
    });
  return (
    <>
      <PaneHeader title="Meetings" icon="mdi:calendar-plus" search="Search meetings..." />
      <div className="mx-2.5 mb-2 flex shrink-0 items-center justify-center gap-1 rounded-[8px] bg-[#0078d4] py-[5px] text-[9px] font-semibold text-white shadow-[0_6px_14px_-8px_rgba(0,120,212,0.9)]">
        <Icon icon="mdi:plus" aria-hidden /> Schedule meeting
      </div>
      <Section icon="mdi:calendar-today" label="Today" count={MEETINGS.length} />
      <div className="py-1">{list(MEETINGS, 0)}</div>
      <Section icon="mdi:calendar-arrow-right" label="Tomorrow" count={TOMORROW.length} />
      <div className="py-1">{list(TOMORROW, MEETINGS.length)}</div>
    </>
  );
}

const TODO_LISTS = [
  { label: "My day", icon: "mdi:white-balance-sunny", tone: "text-amber-500", count: 3 },
  { label: "Upcoming", icon: "mdi:calendar-clock-outline", tone: "text-sky-600", count: 5 },
  { label: "Assigned to me", icon: "mdi:account-check-outline", tone: "text-violet-600", count: 2 },
  { label: "Completed", icon: "mdi:check-circle-outline", tone: "text-emerald-600", count: 12 },
];

function TodosPane({ active, beat }: { active: number; beat: number }) {
  const done = 12 + (beat % 4);
  const pct = Math.min(100, 40 + (beat % 4) * 15);
  return (
    <>
      <PaneHeader title="To-dos" icon="mdi:plus" search="Search to-dos..." />
      <Section icon="mdi:format-list-checks" label="Lists" count={TODO_LISTS.length} />
      <div className="py-1">
        {TODO_LISTS.map((l, k) => (
          <Row
            key={l.label}
            index={k}
            active={k === active}
            avatar={
              <span className="flex h-[24px] w-[24px] items-center justify-center rounded-[7px] bg-slate-50">
                <Icon icon={l.icon} className={cn("text-[13px]", l.tone)} aria-hidden />
              </span>
            }
            name={l.label}
            sub={k === 3 ? `${done} done this week` : `${l.count} open`}
            right={<span className="rounded-full bg-slate-100 px-1.5 text-[7.5px] font-bold text-slate-600">{k === 3 ? done : l.count}</span>}
          />
        ))}
      </div>
      <div className="mx-2.5 mt-auto mb-3 rounded-[10px] border border-emerald-100 bg-emerald-50/70 p-2.5">
        <p className="flex items-center justify-between text-[9px] font-semibold text-emerald-800">
          Weekly progress <span className="tabular-nums">{pct}%</span>
        </p>
        <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-emerald-100">
          <motion.span className="block h-full rounded-full bg-emerald-500" animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
        </span>
      </div>
    </>
  );
}

const SETTINGS_PERSONAL: { id: SettingsId; label: string; sub: string; icon: string }[] = [
  { id: "profile", label: "Profile", sub: "Personal information & photo", icon: "mdi:account-outline" },
  { id: "status", label: "Availability & Status", sub: "Presence, status & presets", icon: "mdi:account-badge-outline" },
  { id: "appearance", label: "Appearance & Wallpaper", sub: "Chat background, bubbles & preview", icon: "mdi:palette-outline" },
  { id: "security", label: "General Settings", sub: "Password, privacy, DND & 2FA", icon: "mdi:shield-lock-outline" },
];
const SETTINGS_ADMIN: { id: SettingsId; label: string; sub: string; icon: string; badge?: number }[] = [
  { id: "permissions", label: "Member Permissions", sub: "Group & employee access rights", icon: "mdi:shield-account-outline", badge: 24 },
  { id: "policies", label: "Message Policies", sub: "Edit/delete time limits", icon: "mdi:tune-variant" },
  { id: "platform-access", label: "Device & Platform Access", sub: "Software, browser & mobile limits", icon: "mdi:devices" },
];

function SettingsItem({ item, active, index }: { item: (typeof SETTINGS_ADMIN)[number]; active: boolean; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.08 + index * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative mx-2 my-[3px] flex items-center gap-2 rounded-[10px] border px-2 py-[6px]",
        active ? "border-sky-300 bg-sky-50 ring-1 ring-sky-200/70" : "border-transparent",
      )}
    >
      <span className={cn("flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[7px]", active ? "bg-[#0078d4] text-white" : "bg-slate-100 text-slate-500")}>
        <Icon icon={item.icon} className="text-[13px]" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block truncate text-[9.5px] leading-tight font-semibold", active ? "text-[#0f4c81]" : "text-slate-700")}>{item.label}</span>
        <span className="block truncate text-[7.5px] leading-tight text-slate-400">{item.sub}</span>
      </span>
      {item.badge ? <span className="rounded-full bg-[#0078d4] px-1 text-[7px] font-bold text-white">{item.badge}</span> : null}
      {active ? <Icon icon="mdi:chevron-right" className="text-[12px] text-[#0078d4]" aria-hidden /> : null}
    </motion.div>
  );
}

function SettingsPane({ active }: { active: SettingsId }) {
  return (
    <>
      <PaneHeader title="Settings" icon="mdi:cog-outline" />
      <div className="mx-2.5 mt-2 mb-2 flex shrink-0 items-center gap-2 rounded-[10px] border border-slate-200 bg-gradient-to-br from-sky-50 to-white p-2">
        <span className="relative">
          <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-gradient-to-br from-[#0078d4] to-sky-400 text-[11px] font-bold text-white">D</span>
          <span className="absolute -right-px -bottom-px h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[10px] font-semibold text-slate-800">Dhruv Patel</span>
          <span className="block truncate text-[8px] text-slate-500">Super admin · Exalron</span>
        </span>
      </div>
      <p className="px-3 pt-1 pb-0.5 text-[7.5px] font-bold tracking-[0.12em] text-slate-400 uppercase">Personal</p>
      {SETTINGS_PERSONAL.map((it, k) => (
        <SettingsItem key={it.id} item={it} active={it.id === active} index={k} />
      ))}
      <p className="px-3 pt-2 pb-0.5 text-[7.5px] font-bold tracking-[0.12em] text-slate-400 uppercase">Admin</p>
      {SETTINGS_ADMIN.map((it, k) => (
        <SettingsItem key={it.id} item={it} active={it.id === active} index={k + 4} />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Fit the page into the main area                                     */
/* ------------------------------------------------------------------ */

/**
 * Lays the page out at the main area's width, then scales it so it fills the height: short pages
 * are enlarged (up to MAX_UP), tall ones shrink to fit. Nothing is left floating in empty space.
 */
const MAX_UP = 1.3;

function FitBox({ children }: { children: ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ s: number; w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const probe = probeRef.current;
    if (!box || !probe) return;
    const measure = () => {
      const bw = box.offsetWidth;
      const bh = box.offsetHeight;
      if (!bw || !bh) return;
      // Width shrinks as the page scales up, so find the scale where the re-wrapped page fits.
      let s = 1;
      for (let k = 0; k < 4; k++) {
        probe.style.width = `${bw / s}px`;
        const h = probe.offsetHeight || 1;
        s = Math.max(0.6, Math.min(MAX_UP, bh / h));
      }
      setFit((cur) => (cur && Math.abs(cur.s - s) < 0.005 && cur.w === bw && cur.h === bh ? cur : { s, w: bw, h: bh }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    ro.observe(probe);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="relative min-h-0 flex-1 overflow-hidden">
      <div ref={probeRef} aria-hidden inert className="invisible absolute top-0 left-0">
        {/* Frozen on the fullest step, so the scale never jumps while the demo loops. */}
        <DemoStill.Provider value={true}>{children}</DemoStill.Provider>
      </div>
      {fit ? (
        <div
          className="absolute top-0 left-0 flex origin-top-left flex-col"
          style={{ width: fit.w / fit.s, height: fit.h / fit.s, transform: `scale(${fit.s})` }}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Full-page demos                                                     */
/* ------------------------------------------------------------------ */

/** The main area's size when the shell has no side list. */
export const PAGE_W = SHELL_W - 64;
export const PAGE_H = SHELL_H;

/**
 * A demo that draws a whole Connect page. In the shell it fills the main area; on its own (phones)
 * it is the same page in a window, scaled to fit.
 */
export function FillPage({ label, children }: { label: string; children: ReactNode }) {
  const inShell = useContext(InShell);
  if (inShell)
    return (
      <div role="group" aria-label={label} className="connect-ui relative flex h-full min-h-0 flex-1 flex-col overflow-hidden text-slate-900">
        {children}
      </div>
    );
  return (
    <StageScaler w={PAGE_W} h={PAGE_H} aspect>
      <div
        role="group"
        aria-label={label}
        className="connect-ui relative flex h-full w-full flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white text-slate-900 shadow-[0_40px_80px_-40px_rgba(15,42,92,0.45)]"
      >
        {children}
      </div>
    </StageScaler>
  );
}
