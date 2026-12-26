"use client";

import type { ReactNode } from "react";
import type { Person } from "../messaging/boardKit";
import { Talk, Writer } from "../messaging/screens/chatParts";
import { AppTabs, SideHead, SideRow, SideSection, type SideChat } from "../messaging/screens/sidebar";
import { AppWindow, full, Mouse } from "./appKit";

export type { SideChat };
const title = ({ name, who }: { name?: string; who?: Person }) => name ?? (who ? full(who) : "");

type Props = {
  chats: readonly SideChat[];
  /** The chat that is open. */
  open: string;
  /** The chat the mouse is about to open. */
  mouse?: string;
  down?: boolean;
  head: ReactNode;
  bar?: ReactNode;
  side?: ReactNode;
  /** Something stands beside the chat, so its message box has fewer buttons. */
  narrow?: boolean;
  /** Takes the place of the empty message box. */
  writer?: ReactNode;
  children: ReactNode;
};

/** The chat page as the message screens show it: the same tabs, list of chats and message box. */
export function ChatPage({ chats, open, mouse, down, head, bar, side, narrow = false, writer, children }: Props) {
  const parts = [
    ["Favorites", chats.filter(({ favorite }) => favorite)],
    ["Groups", chats.filter(({ favorite, who }) => !favorite && !who)],
    ["Direct messages", chats.filter(({ favorite, who }) => !favorite && who)],
  ] as const;
  return (
    <AppWindow tabs={<AppTabs />} bar={bar}>
      <div className="flex w-[296px] shrink-0 flex-col border-r border-slate-200">
        <SideHead />
        {parts.map(([name, list]) => (
          <div key={name}>
            <SideSection name={name} count={list.length} />
            {list.map((chat) => {
              const here = title(chat) === open;
              return (
                <span key={title(chat)} className="relative block">
                  <SideRow open={here} chat={here ? { ...chat, unread: undefined } : chat} />
                  <Mouse on={mouse === title(chat)} down={down} />
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        {head}
        <Talk>{children}</Talk>
        {writer ?? <Writer without={narrow ? ["mic", "poll", "ai"] : undefined} />}
      </div>
      {side}
    </AppWindow>
  );
}
