"use client";

import { useContext, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Room, type RoomKind } from "../calling/callKit";
import { AppFaces, Face, PEOPLE, Pop, type Person } from "../messaging/boardKit";

/*
 * The Connect app itself, a little larger than life so it can be read in a small window. Colours, icons
 * and words are the app's own (Connect-Frontend: ConnectInCallFooter, HuddleDock, HuddlePeopleDrawer…).
 */

export const BRAND = "#0078d4";
export const SURNAMES: Record<string, string> = { Arjun: "Arjun Nair", Priya: "Priya Shah", Neha: "Neha Patel", Kabir: "Kabir Khan", Rahul: "Rahul Mehta", Meera: "Meera Iyer", Zoya: "Zoya Ansari", Dev: "Dev Joshi", Vikram: "Vikram Rao" };
export const full = (who: Person) => SURNAMES[who.name] ?? who.name;
const PRESS = { type: "spring", stiffness: 420, damping: 17 } as const;

export const Ic = ({ i, size = 20, className }: { i: string; size?: number; className?: string }) => <Icon icon={i} width={size} height={size} className={cn("shrink-0", className)} />;

/** The mouse, coming in to press what it is placed in. */
export function Mouse({ on, down = false, className }: { on: boolean; down?: boolean; className?: string }) {
  return (
    <motion.span initial={false} animate={on ? { x: 0, y: 0, opacity: 1, scale: down ? 0.78 : 1 } : { x: 70, y: 80, opacity: 0, scale: 1 }} transition={on ? { type: "spring", stiffness: 130, damping: 18, scale: PRESS } : { duration: 0.2 }} className={cn("pointer-events-none absolute top-1/2 left-1/2 z-50 block", className)}>
      <svg width="34" height="40" viewBox="0 0 34 40">
        <path d="M3 2v29l8-7 5 13 6-2-5-13h11Z" fill="#111827" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    </motion.span>
  );
}

/** Something that is pressed: it gives way under the mouse. */
export function Pressed({ on, down = false, className, mouse, children }: { on: boolean; down?: boolean; className?: string; mouse?: string; children: ReactNode }) {
  return (
    <span className="relative inline-flex">
      <motion.span initial={false} animate={{ scale: down ? 0.9 : 1 }} transition={PRESS} className={className}>
        {children}
      </motion.span>
      <Mouse on={on} down={down} className={mouse} />
    </span>
  );
}

const RAIL = [
  ["Chat", "lucide:messages-square", "#7DD3FC"],
  ["Activity", "mdi:bell-ring-outline", "#60A5FA"],
  ["Files", "codicon:files", "#F59E0B"],
  ["Calls", "mdi:phone-log-outline", "#F97316"],
  ["Meetings", "mdi:video-outline", "#A78BFA"],
  ["Reminders", "mdi:alarm", "#FBBF24"],
  ["To-dos", "mdi:checkbox-marked-circle-outline", "#22C55E"],
];

/** The Connect window: menu on the left, tabs on top, and the call bar below while a call is made small. */
export function AppWindow({ page = "Chat", tabs, bar, children }: { page?: string; tabs?: ReactNode; bar?: ReactNode; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex bg-[#fff] text-slate-800">
      <div className="flex w-[84px] shrink-0 flex-col items-center gap-1.5 px-1.5 pt-4 [background:linear-gradient(180deg,#1a2642,#111a30)]">
        <span className="mb-2 grid h-10 w-10 place-items-center rounded-xl text-[15px] font-bold text-[#fff] [background:linear-gradient(135deg,#0ea5e9,#6366f1)]">EX</span>
        {RAIL.map(([label, icon, colour]) => (
          <span key={label} className={cn("flex h-[66px] w-full flex-col items-center justify-center gap-1 rounded-xl text-[13px] font-medium text-[#fff]", label === page && "bg-[#0078d4]/30 shadow-[inset_0_0_0_1.5px_rgba(56,189,248,0.45)]")}>
            <span style={{ color: colour }}>
              <Ic i={icon} size={25} />
            </span>
            {label}
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        {tabs}
        <div className="flex min-h-0 flex-1">{children}</div>
        {bar}
      </div>
    </div>
  );
}

/** The bar a small call goes on in. */
export function CallBar({ on, name, back = false }: { on: boolean; name: string; back?: boolean }) {
  return (
    <motion.div initial={false} animate={{ height: on ? 66 : 0 }} transition={{ type: "spring", stiffness: 210, damping: 26 }} className="shrink-0 overflow-hidden">
      <div className="flex h-[66px] items-center gap-3 px-5 text-[#fff] [background:linear-gradient(90deg,#0078d4,#005a9e)]">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff]/15">
          <Ic i="mdi:headphones" size={23} />
        </span>
        <span className="text-[19px] font-semibold">Connect with {name}</span>
        <span className="ml-auto">
          <Pressed on={back} className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff]/20">
            <Ic i="mdi:arrow-expand" size={22} />
          </Pressed>
        </span>
        <span className="rounded-xl bg-[#e11d48] px-5 py-2 text-[17px] font-semibold">Leave</span>
      </div>
    </motion.div>
  );
}

export const GroupMark = ({ size = 44 }: { size?: number }) => (
  <span className="grid shrink-0 place-items-center rounded-full bg-[#dff0fd] text-[#0078d4]" style={{ width: size, height: size }}>
    <Ic i="mdi:account-group-outline" size={size * 0.58} />
  </span>
);

/** The top of an open chat. `action` replaces the two call buttons; `mouse` is on Connect. */
export function ChatHead({ who, group, sub, action, mouse = false, down = false }: { who?: Person; group?: string; sub: ReactNode; action?: ReactNode; mouse?: boolean; down?: boolean }) {
  return (
    <div className="flex h-[70px] shrink-0 items-center gap-3 border-b border-slate-200 px-5">
      {who ? <Face who={who} size={46} online /> : <GroupMark size={46} />}
      <span className="leading-tight">
        <span className="block text-[19px] font-semibold text-slate-900">{who ? full(who) : group}</span>
        <span className="mt-0.5 block text-[14.5px] font-medium text-slate-500">{sub}</span>
      </span>
      <span className="ml-auto flex items-center gap-2.5">
        {action ?? (
          <span className="flex h-[42px] items-stretch rounded-xl border border-sky-200 bg-sky-50 text-[16px] font-semibold text-sky-700">
            <Pressed on={mouse} down={down} className="flex items-center gap-2 px-3.5">
              <Ic i="mdi:headphones" size={21} /> Connect
            </Pressed>
            <span className="my-2 w-px bg-sky-200" />
            <span className="flex items-center px-3">
              <Ic i="mdi:video" size={22} />
            </span>
          </span>
        )}
        <span className="grid h-[42px] w-[42px] place-items-center rounded-xl border border-slate-200 text-slate-500">
          <Ic i="mdi:star-outline" size={22} />
        </span>
      </span>
    </div>
  );
}

export function Message({ who, me = false, group = false, time, children }: { who: Person; me?: boolean; group?: boolean; time: string; children: ReactNode }) {
  const blue = me && group;
  return (
    <span className={cn("flex gap-2.5", me && "flex-row-reverse")}>
      {me ? null : <Face who={who} size={42} />}
      <span className={cn("block max-w-[380px] rounded-2xl border px-4 pt-2.5 pb-2 shadow-[0_1px_3px_rgba(15,23,42,0.08)]", blue ? "rounded-br-md border-transparent bg-[#0078d4] text-[#fff]" : me ? "border-[#d1d5db] bg-[#e4e4e7]" : "border-gray-200 bg-[#fff]")}>
        {me ? null : <span className="block text-[14.5px] font-semibold text-[#0078d4]">{full(who)}</span>}
        <span className="block text-[17.5px] leading-snug">{children}</span>
        <span className={cn("mt-1 flex items-center justify-end gap-1 text-[12.5px] font-medium", blue ? "text-[#fff]" : "text-slate-500")}>
          {time} {me ? <Ic i="mdi:check-all" size={16} className={blue ? undefined : "text-[#0078d4]"} /> : null}
        </span>
      </span>
    </span>
  );
}

export const Composer = ({ dark = false, children = "Type a message..." }: { dark?: boolean; children?: ReactNode }) => (
  <span className={cn("flex h-[54px] shrink-0 items-center gap-3 rounded-2xl border px-4 text-[17px]", dark ? "border-[#3c4043] bg-[#1f242c] text-[#fff]/60" : "border-slate-200 bg-[#fff] text-slate-500")}>
    <Ic i="mdi:plus-circle-outline" size={24} />
    <span className="min-w-0 flex-1 truncate">{children}</span>
    <Ic i="mdi:emoticon-outline" size={23} />
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0078d4] text-[#fff]">
      <Ic i="mdi:send" size={20} />
    </span>
  </span>
);

const WALLS: Record<string, string> = { Arjun: "#ffe3b8,#f5b04c", Priya: "#bfe3f7,#5fb0da", Neha: "#c9f0e6,#4dbfab", Kabir: "#dcd9fb,#8f86e6", Rahul: "#d3e6f5,#7fb2dc", Meera: "#ffd6dc,#f08a9b", Zoya: "#cdeef2,#5cb7c4", Dev: "#ffe0c2,#eaa35d", Vikram: "#e2e6ee,#94a3b8" };

const CHIP = "grid h-8 w-8 place-items-center rounded-full";
/** One person in the call. `behind` takes the place of the wall behind them; without `camera` only their picture is seen. `small`: a tile in a narrow column. */
export function CallTile({ who, you = false, talking = false, muted = false, host = false, camera = true, hand = false, small = false, room, behind, className, children }: { who: Person; small?: boolean; you?: boolean; talking?: boolean; muted?: boolean; host?: boolean; camera?: boolean; hand?: boolean; room?: RoomKind; behind?: ReactNode; className?: string; children?: ReactNode }) {
  // In a copy of the app only a chosen background needs the camera; everyone else is their letter.
  const seen = useContext(AppFaces) ? camera && Boolean(behind) : camera;
  return (
    <span className={cn("relative block min-h-0 min-w-0 overflow-hidden rounded-2xl transition-shadow duration-300", talking ? "shadow-[0_0_0_4px_#202124,0_0_0_7px_#8ab4f8,0_0_30px_rgba(138,180,248,0.5)]" : "shadow-[0_0_0_2px_rgba(255,255,255,0.1)]", className)} style={{ background: `linear-gradient(160deg,${WALLS[who.name]})` }}>
      {behind ?? (room ? <Room kind={room} /> : null)}
      <Buddy look={who.look} talking={talking} className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2" />
      <motion.span initial={false} animate={{ opacity: seen ? 0 : 1 }} transition={{ duration: 0.35 }} className="absolute inset-0 grid place-items-center bg-[#3c4043]">
        <Face who={who} size={small ? 58 : 124} />
      </motion.span>
      <span className="absolute top-2.5 right-2.5 flex gap-2 text-[#fff]">
        {hand ? (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={PRESS} className={cn(CHIP, "bg-[#f9ab00] text-[#27272a]")}>
            <Ic i="mdi:hand-back-left" size={19} />
          </motion.span>
        ) : null}
        {seen ? null : (
          <span className={cn(CHIP, "bg-[#ea4335]")}>
            <Ic i="material-symbols:videocam-off-rounded" size={20} />
          </span>
        )}
        <span className={cn(CHIP, muted ? "bg-[#ea4335]" : "bg-[#000]/55")}>
          <Ic i={muted ? "material-symbols:mic-off-rounded" : "material-symbols:mic-rounded"} size={20} />
        </span>
      </span>
      <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 text-[15px] font-medium text-[#fff]">
        <span className="rounded-lg bg-[#000]/60 px-2.5 py-1">
          {full(who)}
          {you ? " (You)" : ""}
        </span>
        {host ? <span className="rounded-md bg-[#f9ab00] px-2 py-1 text-[12px] font-bold text-zinc-900 uppercase">Host</span> : null}
      </span>
      {children}
    </span>
  );
}

const ROUND = "relative grid h-11 w-11 place-items-center rounded-full bg-[#3c4043] text-[#fff]";
export type Spot = "people" | "thread" | "small" | "mic" | "camera" | "effects" | "share" | "draw" | "hand" | "react" | "leave";
const DOCK: [Spot, string][] = [
  ["mic", "material-symbols:mic-rounded"],
  ["camera", "material-symbols:videocam-rounded"],
  ["effects", "mdi:image-filter-center-focus"],
  ["share", "mdi:monitor-share"],
  ["draw", "mdi:pencil"],
  ["hand", "mdi:hand-back-left"],
  ["react", "mdi:emoticon-outline"],
  ["leave", "mdi:phone-hangup"],
];
const LIT: Partial<Record<Spot, string>> = { hand: "bg-[#f9ab00] text-[#27272a]", react: "bg-[#fff] text-[#27272a]", draw: "bg-[#ea4335]" };

/** The call, filling the window: its name and time on top, the people, and the buttons below. `spot`: what the mouse is on. `net`: the connection, shown before the time. `draws`: a screen is shared, so it can be drawn on. */
export function CallScreen({ title, time, count, spot, down = false, open, hand = false, camera = true, draws = false, net, side, float, children }: { title: string; draws?: boolean; time: string; count: number; spot?: Spot; down?: boolean; open?: Spot; hand?: boolean; camera?: boolean; net?: ReactNode; side?: ReactNode; float?: ReactNode; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex bg-[#202124] text-[#fff]">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-[66px] shrink-0 items-center gap-3 border-b border-[#3c4043] bg-[#1a1b1e] px-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/connect-mark.webp" alt="" className="h-9 w-auto" />
          <span className="truncate text-[18px] font-semibold">{title}</span>
          <span className="ml-3 flex items-center gap-2 rounded-full border border-[#3c4043] bg-[#292a2d] px-3.5 py-1 text-[15px] font-medium tabular-nums">
            {net ?? <Ic i="lucide:wifi" size={19} className="text-emerald-400" />}
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> {time}
          </span>
          <span className="ml-auto flex gap-2.5">
            <Pressed on={spot === "people"} down={down} className={cn(ROUND, open === "people" && "bg-[#fff] text-zinc-800")}>
              <Ic i="mdi:account-multiple" size={23} />
              <span className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#8ab4f8] px-1 text-[12px] font-bold text-zinc-800">{count}</span>
            </Pressed>
            <Pressed on={spot === "thread"} down={down} className={cn(ROUND, open === "thread" && "bg-[#fff] text-zinc-800")}>
              <Ic i="mdi:message-reply-text-outline" size={22} />
            </Pressed>
            <Pressed on={spot === "small"} down={down} className={cn(ROUND, "transition-colors", spot === "small" && "bg-[#8ab4f8] text-zinc-800")}>
              <Ic i="mdi:arrow-collapse" size={21} />
            </Pressed>
          </span>
        </div>
        <div className="relative min-h-0 flex-1 p-5 pb-[92px]">
          {children}
          {float}
          <span className="absolute inset-x-0 bottom-[18px] z-20 flex justify-center gap-3">
            {DOCK.filter(([at]) => draws || at !== "draw").map(([at, icon]) => {
              const off = at === "camera" && !camera;
              const lit = open === at || (at === "hand" && hand);
              return (
                <Pressed key={at} on={spot === at} down={down} className={cn("grid h-[54px] w-[54px] place-items-center rounded-full transition-colors duration-200", at === "leave" || off ? "bg-[#ea4335]" : lit ? (LIT[at] ?? "bg-[#8ab4f8] text-[#27272a]") : "bg-[#3c4043]")}>
                  <Ic i={off ? "material-symbols:videocam-off-rounded" : icon} size={26} />
                </Pressed>
              );
            })}
          </span>
        </div>
      </div>
      {side}
    </div>
  );
}

/** A whole screen on top of the app that folds down into the call bar when `on` ends. */
export function Folding({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <motion.div initial={false} animate={on ? { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 } : { clipPath: "inset(91% 0% 0% 8% round 12px)", opacity: 0 }} transition={{ clipPath: { duration: 0.55, ease: [0.4, 0, 0.2, 1] }, opacity: { duration: 0.18, delay: on ? 0 : 0.42 } }} className="absolute inset-0 z-30">
      {children}
    </motion.div>
  );
}

/** What stays in the chat after a call. */
export function CallCard({ video = true, time, text, replies, mouse = false, down = false }: { video?: boolean; time: string; text: string; replies: number; mouse?: boolean; down?: boolean }) {
  return (
    <span className="inline-flex flex-col items-start">
      <span className="flex items-center gap-3.5 rounded-2xl border border-sky-200 py-3 pr-5 pl-3.5 shadow-sm [background:linear-gradient(135deg,#f0f9ff,#fff_55%,#eef2ff)]">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-[#fff]" style={{ background: video ? "linear-gradient(135deg,#8b5cf6,#4f46e5)" : "linear-gradient(135deg,#0ea5e9,#2563eb)" }}>
          <Ic i={video ? "mdi:video" : "mdi:headphones"} size={26} />
        </span>
        <span className="leading-snug">
          <span className="block text-[17.5px] font-semibold text-slate-900">
            A Connect happened <span className="ml-1.5 text-[14px] font-normal text-slate-500">{time}</span>
          </span>
          <span className="block text-[15.5px] text-slate-600">{text}</span>
        </span>
      </span>
      <Pressed on={mouse} down={down} className={cn("mt-2 flex items-center gap-2 border-l-[3px] border-[#0078d4]/50 py-1 pr-3 pl-2.5 text-[16px] font-semibold text-[#0078d4]", mouse && "bg-[#e6f2fc]")}>
        <Ic i="mdi:message-reply-text-outline" size={19} /> {replies} replies · View thread
      </Pressed>
    </span>
  );
}

/** A reply in the dark thread next to the call. */
export function Reply({ who, me = false, time, children }: { who: Person; me?: boolean; time: string; children: ReactNode }) {
  return (
    <span className={cn("flex gap-2.5", me && "flex-row-reverse")}>
      {me ? null : <Face who={who} size={38} />}
      <span className={cn("relative rounded-2xl px-3.5 pt-2 pb-1.5", me ? "bg-[#0b5c9e]" : "bg-[#2b3037]")}>
        {me ? null : <span className="block text-[14px] font-semibold text-[#8ab4f8]">{full(who)}</span>}
        <span className="block text-[16.5px] leading-snug">{children}</span>
        <span className="block text-right text-[12.5px] text-[#fff]/65">{time}</span>
      </span>
    </span>
  );
}

/** The dark thread beside a running call. `note`: what stands in its message box. */
export function ThreadSide({ note = "Reply…", children }: { note?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex h-full w-[380px] shrink-0 flex-col border-l border-[#3c4043] bg-[#1a1d21] text-[#fff]">
      <span className="flex h-[66px] shrink-0 items-center justify-between border-b border-[#3c4043] px-4">
        <span className="leading-tight">
          <span className="block text-[18px] font-semibold">Thread</span>
          <span className="block text-[13px] text-[#fff]/60">Chat stays in this Connect&apos;s thread after you leave</span>
        </span>
        <Ic i="mdi:close" size={23} className="text-[#fff]/70" />
      </span>
      <div className="flex flex-1 flex-col justify-end gap-4 p-4">{children}</div>
      <div className="border-t border-[#3c4043] bg-[#15181c] p-3">
        <Composer dark>{note}</Composer>
      </div>
    </div>
  );
}

/** A file inside a message. */
export function FileChip({ name, size, sheet = false, dark = false }: { name: string; size: string; sheet?: boolean; dark?: boolean }) {
  return (
    <span className={cn("mt-1 flex items-center gap-3 rounded-xl border px-3 py-2", dark ? "border-[#fff]/15 bg-[#fff]/10" : "border-slate-200 bg-slate-50")}>
      <Ic i={sheet ? "mdi:file-excel-box" : "mdi:file-pdf-box"} size={36} className={sheet ? (dark ? "text-emerald-400" : "text-emerald-600") : dark ? "text-rose-400" : "text-rose-600"} />
      <span className="leading-tight">
        <span className="block text-[16px] font-semibold">{name}</span>
        <span className={cn("block text-[13.5px]", dark ? "text-[#fff]/65" : "text-slate-500")}>{size}</span>
      </span>
    </span>
  );
}

export { PEOPLE, Pop, Face };
