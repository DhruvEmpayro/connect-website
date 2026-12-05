"use client";

import { MessageCircle, Users } from "lucide-react";
import { initials } from "@/components/mockups/connectMockupData";
import { cn } from "@/lib/utils";

type ChatItem = {
  id: string;
  name: string;
  preview: string;
  time: string;
  online: boolean;
  unread: number;
};

export function MockupSidebar({
  tab,
  list,
  selected,
  onTabChange,
  onSelect,
}: {
  tab: "DMs" | "Groups";
  list: readonly ChatItem[];
  selected: string;
  onTabChange: (tab: "DMs" | "Groups") => void;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="connect-mockup-scroll h-full overflow-y-auto border-r border-border bg-gradient-to-b from-secondary/35 to-secondary/10 p-3">
      <div className="mb-3 flex gap-1 rounded-full border border-border/70 bg-surface p-1 shadow-sm">
        {(["DMs", "Groups"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onTabChange(item)}
            className={cn(
              "flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 py-2 text-xs font-semibold transition",
              tab === item
                ? "bg-zinc-900 text-white shadow-sm"
                : "text-navy/70 hover:bg-secondary hover:text-navy",
            )}
          >
            {item === "DMs" ? (
              <MessageCircle className="h-3.5 w-3.5" />
            ) : (
              <Users className="h-3.5 w-3.5" />
            )}
            {item}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        {list.map((chat) => {
          const isActive = selected === chat.id;
          return (
            <button
              key={chat.id}
              type="button"
              onClick={() => onSelect(chat.id)}
              className={cn(
                "relative flex w-full cursor-pointer items-start gap-2.5 rounded-2xl px-2.5 py-2.5 text-left transition",
                isActive
                  ? "bg-surface shadow-[var(--shadow-soft)] ring-1 ring-orange-200"
                  : "hover:bg-surface/70",
              )}
            >
              {isActive ? (
                <span className="absolute top-3 bottom-3 left-0 w-0.5 rounded-full bg-orange-500" />
              ) : null}
              <span className="relative mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 text-[10px] font-bold text-navy ring-1 ring-border/60">
                {initials(chat.name)}
                {chat.online ? (
                  <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-emerald-500" />
                ) : null}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-semibold text-navy">
                    {chat.name}
                  </span>
                  <span className="shrink-0 text-[10px] text-muted">
                    {chat.time}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center gap-2">
                  <span className="block min-w-0 flex-1 truncate text-[11px] text-muted">
                    {chat.preview}
                  </span>
                  {chat.unread ? (
                    <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {chat.unread}
                    </span>
                  ) : null}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
