"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Person } from "../boardKit";
import { Face, full, Hand, Ic } from "./chatParts";

/* The app's list of chats and the tabs above it, as in Connect-Frontend (ChatInboxSidebar, ChatChromeTabs). */

const TABS = [["All", "mdi:home"], ["DMs", "mdi:message-text-outline"], ["Groups", "mdi:account-group-outline"], ["Threads", "mdi:message-reply-text-outline"], ["Saved", "mdi:bookmark-outline"], ["Scheduled", "mdi:calendar-clock-outline"], ["Broadcast", "mdi:bullhorn-outline"]] as const;
export type TabName = (typeof TABS)[number][0];

/** The tabs on top; the open one grows out of the page below it. */
export function AppTabs({ open = "All" }: { open?: TabName }) {
  const at = TABS.findIndex(([label]) => label === open);
  return (
    <div className="flex h-[50px] shrink-0 items-end border-b border-[#bfdbfe] px-3 [background:linear-gradient(180deg,#bfdbfe,#dbeafe)]">
      {TABS.map(([label, icon], i) => (
        <span key={label} className={cn("relative -mb-px flex h-[42px] items-center gap-2 rounded-t-xl px-[17px] text-[15px] transition-colors duration-300", i === at ? "bg-[#fff] font-semibold text-[#0f4c81]" : "font-medium text-slate-600")}>
          {i === at ? (
            <>
              <span className="absolute bottom-0 -left-3 h-3 w-3 [background:radial-gradient(circle_at_top_left,transparent_70%,#fff_71%)]" />
              <span className="absolute -right-3 bottom-0 h-3 w-3 [background:radial-gradient(circle_at_top_right,transparent_70%,#fff_71%)]" />
            </>
          ) : i > 0 && i !== at + 1 ? (
            <span className="absolute inset-y-3 left-0 w-px bg-slate-900/15" />
          ) : null}
          <Ic i={icon} size={19} className={i === at ? "text-sky-600" : "text-slate-500"} /> {label}
        </span>
      ))}
      <span className="mb-1.5 ml-auto grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-[#fff]/55 text-[#0f4c81]">
        <Ic i="mdi:magnify" size={20} />
      </span>
    </div>
  );
}

/** "Connect", the search, and All / Unread / Read. */
export function SideHead({ filter = "All", press }: { filter?: string; press?: string }) {
  return (
    <div className="shrink-0 border-b border-gray-100 px-4 pt-3 pb-2.5">
      <span className="flex items-center justify-between text-[19px] font-semibold text-slate-900">
        Connect <Ic i="mdi:magnify" size={22} className="text-[#0078d4]" />
      </span>
      <span className="mt-2 inline-flex rounded-[10px] bg-slate-200/80 p-[3px] text-[14.5px] font-semibold">
        {["All", "Unread", "Read"].map((name) => (
          <span key={name} className={cn("relative rounded-lg px-4 py-1 transition-colors duration-200", name === filter ? "bg-[#fff] text-[#0068b8] shadow-sm" : "text-slate-600")}>
            {name}
            <Hand on={press === name} />
          </span>
        ))}
      </span>
    </div>
  );
}

const SECTIONS = {
  Favorites: ["mdi:star", "border-[#fcd34d] bg-[#fef3c7] text-[#b45309]"],
  Groups: ["mdi:pound", "border-[#bfdbfe] bg-[#dff0fd] text-[#0078d4]"],
  "Direct messages": ["mdi:message-text-outline", "border-[#bfdbfe] bg-[#dff0fd] text-[#0078d4]"],
  Archive: ["mdi:archive-outline", "border-slate-300 bg-slate-100 text-slate-700"],
} as const;
export type SectionName = keyof typeof SECTIONS;

/** The line above a part of the list. */
export function SideSection({ name, count, open = true, className }: { name: SectionName; count: number; open?: boolean; className?: string }) {
  const [icon, tone] = SECTIONS[name];
  return (
    <span className={cn("flex h-[36px] shrink-0 items-center gap-2 border-y border-[#d1d5db] bg-[#e5e7eb] px-2.5 text-[15.5px] font-semibold text-slate-900", className)}>
      <Ic i={open ? "mdi:chevron-down" : "mdi:chevron-right"} size={19} className={open ? "text-[#005a9e]" : "text-slate-700"} />
      <span className={cn("grid h-[25px] w-[25px] place-items-center rounded-md border", tone)}>
        <Ic i={icon} size={15} />
      </span>
      {name}
      <span className="grid h-[19px] min-w-[19px] place-items-center rounded-full bg-[#fff] px-1 text-[11.5px] font-bold text-[#005a9e] ring-1 ring-[#c3c8d0]">{count}</span>
      {name === "Direct messages" ? <Ic i="mdi:plus" size={21} className="ml-auto text-slate-700" /> : null}
    </span>
  );
}

/** A chat in the list. A group has only its name; a person also has their last message. */
export type SideChat = { name?: string; who?: Person; icon?: string; text?: string; typing?: boolean; time: string; unread?: number; pinned?: boolean; favorite?: boolean; muted?: boolean };
export function SideRow({ chat: { who, name = who ? full(who) : "", icon = "mdi:account-group-outline", text, typing, time, unread, pinned, favorite, muted }, open = false, big = false, end, className }: { chat: SideChat; open?: boolean; big?: boolean; end?: ReactNode; className?: string }) {
  const face = big ? 44 : 36;
  return (
    <span className={cn("mx-1.5 flex shrink-0 items-center gap-2.5 rounded-lg px-2 transition-colors duration-300", big ? (who ? "h-[60px]" : "h-[52px]") : who ? "h-[50px]" : "h-[42px]", open && "bg-[#dff0fd]", className)}>
      {who ? (
        <Face who={who} size={face} online />
      ) : (
        <span className="grid shrink-0 place-items-center rounded-full border border-[#bfdbfe] bg-[#eef7fe] text-[#0078d4]" style={{ width: face - 4, height: face - 4, margin: 2 }}>
          <Ic i={icon} size={face * 0.5} />
        </span>
      )}
      <span className="min-w-0 flex-1 leading-tight">
        <span className="flex items-center gap-1.5">
          <span className={cn("truncate", big ? "text-[17px]" : "text-[15.5px]", open ? "font-semibold text-[#0078d4]" : unread ? "font-semibold text-slate-900" : "font-medium text-slate-700")}>{name}</span>
          {favorite ? <Ic i="mdi:star" size={big ? 19 : 16} className="text-[#fbbf24]" /> : null}
          {pinned ? <Ic i="mdi:pin" size={big ? 19 : 16} className="text-sky-500" /> : null}
          {muted ? <Ic i="mdi:bell-off-outline" size={big ? 18 : 15} className="text-slate-500" /> : null}
        </span>
        {text ? <span className={cn("mt-0.5 block truncate", big ? "text-[15px]" : "text-[13.5px]", typing ? "font-medium text-[#0078d4]" : "text-slate-500")}>{text}</span> : null}
      </span>
      <span className={cn("flex shrink-0 items-center gap-1.5 text-slate-500", big ? "text-[14px]" : "text-[12.5px]")}>
        {time}
        {unread ? <span className="grid h-[19px] min-w-[19px] place-items-center rounded-full bg-[#0078d4] px-1 text-[12px] font-bold text-[#fff]">{unread}</span> : null}
        {end}
      </span>
    </span>
  );
}
