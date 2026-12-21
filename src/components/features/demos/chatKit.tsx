"use client";

import type { ReactNode } from "react";
import { Icon } from "@iconify/react";
import { avatarInitial } from "@/lib/avatar";
import { cn } from "@/lib/utils";

/*
 * Pieces of a Connect conversation, drawn after Connect-Frontend (and the replica in
 * connect-ui/ConnectStoryScenes): the chat header with Messages · Files & links · Pins, group
 * bubbles (own = brand blue, theirs = white with the sender's name), Sent / Delivered / Seen ticks,
 * day dividers and the composer. Sized for a page inside the demo shell.
 */

export const BRAND = "#0078d4";

export const PEOPLE = {
  priya: { name: "Priya Shah", tone: "bg-pink-500" },
  rahul: { name: "Rahul Mehta", tone: "bg-blue-500" },
  neha: { name: "Neha Patel", tone: "bg-emerald-500" },
  vikram: { name: "Vikram Rao", tone: "bg-amber-500" },
  sneha: { name: "Sneha Pillai", tone: "bg-rose-600" },
  vivek: { name: "Vivek Kulkarni", tone: "bg-slate-700" },
  aarav: { name: "Aarav Sharma", tone: "bg-orange-500" },
  meera: { name: "Meera Iyer", tone: "bg-violet-500" },
  rohan: { name: "Rohan Desai", tone: "bg-teal-500" },
  me: { name: "Dhruv Patel", tone: "bg-[#0078d4]" },
} as const;
export type Who = keyof typeof PEOPLE;

export function Av({ who, size = 28, dot, className }: { who: Who; size?: number; dot?: string; className?: string }) {
  const p = PEOPLE[who];
  return (
    <span className={cn("relative inline-flex shrink-0", className)} style={{ width: size, height: size }}>
      <span
        className={cn("flex h-full w-full items-center justify-center rounded-full font-semibold text-white", p.tone)}
        style={{ fontSize: Math.max(8, Math.round(size * 0.4)) }}
      >
        {avatarInitial(p.name)}
      </span>
      {dot ? (
        <span
          className="absolute -right-px -bottom-px rounded-full border-2 border-white"
          style={{ width: Math.max(8, size * 0.32), height: Math.max(8, size * 0.32), background: dot }}
        />
      ) : null}
    </span>
  );
}

export function GroupAv({ size = 30 }: { size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full border border-slate-200/70 bg-slate-100 text-[#0078d4]" style={{ width: size, height: size }}>
      <Icon icon="mdi:account-group-outline" style={{ fontSize: Math.round(size * 0.56) }} aria-hidden />
    </span>
  );
}

const TICK = {
  direct: { sent: "#94a3b8", delivered: "#64748b", seen: "#0078D4" },
  group: { sent: "rgba(255,255,255,0.45)", delivered: "rgba(255,255,255,0.7)", seen: "#7dd3fc" },
};

export function Tick({ status = "seen", tone = "group", size = 13 }: { status?: "sent" | "delivered" | "seen"; tone?: "direct" | "group"; size?: number }) {
  const c = TICK[tone][status];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={status === "seen" ? 2.6 : 2.2} strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden>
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

/** A group message. Own = brand-blue bubble; theirs = white bubble with the sender's name. */
export function Bubble({
  who,
  mine = false,
  direct = false,
  time,
  ticks,
  meta,
  below,
  above,
  className,
  children,
}: {
  who: Who;
  mine?: boolean;
  /** Direct chat: own = grey card, theirs = white card, no names or avatars. */
  direct?: boolean;
  time: string;
  ticks?: ReactNode;
  meta?: ReactNode;
  below?: ReactNode;
  above?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const blue = mine && !direct;
  return (
    <div className={cn("flex w-full gap-2", mine ? "justify-end" : "justify-start")}>
      {!mine && !direct ? <Av who={who} size={26} className="mt-0.5" /> : null}
      <div className={cn("flex max-w-[78%] min-w-0 flex-col", mine ? "items-end" : "items-start")}>
        {above}
        <div
          className={cn(
            "relative min-w-[90px] px-3 pt-2 pb-1.5",
            direct
              ? mine
                ? "rounded-[11px] border border-gray-300 bg-zinc-200 text-gray-900 shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                : "rounded-[11px] border border-gray-200 bg-white text-gray-900 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              : mine
                ? "rounded-[13px] rounded-br-[4px] bg-[#0078d4] text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)]"
                : "rounded-[13px] rounded-bl-[4px] border border-gray-200 bg-white text-gray-800 shadow-[0_1px_2px_rgba(15,23,42,0.05)]",
            className,
          )}
        >
          {!mine && !direct ? <div className="pb-0.5 text-[11px] leading-tight font-semibold text-[#0078d4]">{PEOPLE[who].name}</div> : null}
          <div className="text-[12.5px] leading-[1.5]">{children}</div>
          <div className="mt-0.5 flex items-center justify-between gap-3">
            <span>{meta}</span>
            <span className={cn("flex items-center gap-1 text-[9.5px] font-medium tabular-nums", blue ? "text-white/80" : "text-slate-500")}>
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

export function DayDivider({ children = "Today" }: { children?: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-px flex-1 bg-gray-200" />
      <span className="rounded-full border border-gray-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-gray-700 shadow-xs">{children}</span>
      <span className="h-px flex-1 bg-gray-200" />
    </div>
  );
}

/** Chat header: avatar, name, sub line, the Connect call button group, bell and menu, then the tabs. */
export function ChatHeader({
  title,
  sub,
  avatar,
  tab = 0,
  tabs = ["Messages", "Files & links", "Pins"],
  extra,
}: {
  title: string;
  sub: ReactNode;
  avatar?: ReactNode;
  tab?: number;
  tabs?: string[];
  extra?: ReactNode;
}) {
  const icons = ["mdi:message-text-outline", "mdi:paperclip", "mdi:pin-outline"];
  return (
    <div className="shrink-0 border-b border-slate-200/80 bg-white">
      <div className="flex items-center gap-2.5 px-4 pt-3 pb-2">
        {avatar ?? <GroupAv />}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold text-slate-900">{title}</span>
          <span className="block truncate text-[10.5px] text-slate-500">{sub}</span>
        </span>
        {extra}
        <span className="flex h-[26px] items-stretch overflow-hidden rounded-[7px] border border-sky-200/80 bg-sky-50/80 text-sky-700">
          <span className="flex items-center gap-1 px-2 text-[10px] font-semibold">
            <Icon icon="mdi:headphones" className="text-[13px] text-sky-600" aria-hidden />
            Connect
          </span>
          <span className="my-1.5 w-px bg-sky-200/80" aria-hidden />
          <span className="flex w-[24px] items-center justify-center text-sky-600">
            <Icon icon="mdi:video" className="text-[13px]" aria-hidden />
          </span>
        </span>
        {["mdi:bell-outline", "mdi:dots-vertical"].map((i) => (
          <span key={i} className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] border border-slate-200/90 bg-white text-slate-600">
            <Icon icon={i} className="text-[13px]" aria-hidden />
          </span>
        ))}
      </div>
      <div className="flex gap-1.5 px-4 pb-2">
        {tabs.map((t, i) => (
          <span
            key={t}
            className={cn(
              "flex items-center gap-1 rounded-[7px] border px-2 py-[3px] text-[10px] font-semibold",
              i === tab ? "border-sky-200 bg-sky-50 text-[#0078d4]" : "border-slate-200 text-slate-500",
            )}
          >
            <Icon icon={icons[i] ?? "mdi:circle-small"} className="text-[12px]" aria-hidden />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Composer toolbar in the app order (renderComposerActions): formatting, emoji, mention, voice, poll, AI. */
export const COMPOSER_TOOLS = ["mdi:format-letter-case", "mdi:emoticon-outline", "mdi:at", "mdi:microphone", "mdi:poll", "mdi:creation"];

/** The composer box with its tool row and send split button. `tools` replaces the tool row. */
export function Composer({
  placeholder,
  children,
  tools,
  above,
  className,
}: {
  placeholder?: string;
  children?: ReactNode;
  tools?: ReactNode;
  above?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative shrink-0 border-t border-slate-200/80 bg-white px-3 py-2.5", className)}>
      {above}
      <div className="rounded-[10px] border border-slate-200 bg-white px-3 pt-2 pb-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="min-h-[20px] text-[12.5px] leading-[1.5] text-slate-800">{children ?? <span className="text-slate-400">{placeholder}</span>}</div>
        <div className="mt-1.5 flex items-center gap-2.5 text-[15px] text-slate-500">
          {tools ?? COMPOSER_TOOLS.map((i) => <Icon key={i} icon={i} aria-hidden />)}
          <span className="ml-auto flex h-[24px] items-stretch overflow-hidden rounded-[7px] bg-[#0078d4] text-white">
            <span className="flex w-[28px] items-center justify-center">
              <Icon icon="mdi:send" className="text-[13px]" aria-hidden />
            </span>
            <span className="w-px bg-white/30" />
            <span className="flex w-[18px] items-center justify-center">
              <Icon icon="mdi:chevron-down" className="text-[12px]" aria-hidden />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** A full conversation column: header, scrolling message area on the chat canvas, composer. */
export function ChatColumn({
  header,
  composer,
  children,
  className,
  bodyClassName,
}: {
  header: ReactNode;
  composer?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={cn("flex min-h-0 min-w-0 flex-1 flex-col bg-[#f5f8fc]", className)}>
      {header}
      <div className={cn("relative flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden px-4 py-3", bodyClassName)}>{children}</div>
      {composer}
    </div>
  );
}
