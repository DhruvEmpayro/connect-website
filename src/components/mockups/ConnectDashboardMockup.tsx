"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Bell,
  FileText,
  Phone,
  Search,
  Video,
  Paperclip,
  Smile,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Variant =
  | "home"
  | "messaging"
  | "voice-video"
  | "group-calls"
  | "meetings"
  | "file-sharing"
  | "productivity";

const conversations = [
  { name: "Product Launch", preview: "Deck looks ready for review", time: "2m", unread: 3, online: true },
  { name: "Priya Sharma", preview: "Can we hop on a quick call?", time: "8m", unread: 0, online: true },
  { name: "Support Desk", preview: "Ticket #4821 updated", time: "21m", unread: 1, online: false },
  { name: "Design Crit", preview: "Pinned: brand guidelines", time: "1h", unread: 0, online: true },
];

const messages = [
  {
    from: "them",
    name: "Arjun",
    text: "Sharing the latest launch checklist in this channel.",
  },
  {
    from: "me",
    name: "You",
    text: "Perfect — I’ll review the messaging section now.",
  },
  {
    from: "them",
    name: "Arjun",
    text: "Also dropped the updated media kit in Files.",
  },
];

const files = [
  { name: "Launch-Checklist.pdf", meta: "Shared today" },
  { name: "Media-Kit.zip", meta: "2.4 MB" },
  { name: "Brand-Guidelines.pdf", meta: "Pinned" },
];

function FloatingChip({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(
        "absolute z-20 rounded-2xl border border-white/70 bg-white/95 px-3 py-2 text-xs font-semibold text-navy shadow-[var(--shadow-lift)] backdrop-blur",
        className,
      )}
      animate={
        reduceMotion
          ? undefined
          : { y: [0, -8, 0] }
      }
      transition={{
        duration: 4.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export function ConnectDashboardMockup({
  variant = "home",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  const showMeeting = variant === "home" || variant === "meetings" || variant === "group-calls";
  const showCall =
    variant === "voice-video" || variant === "group-calls" || variant === "home";
  const showFiles =
    variant === "file-sharing" || variant === "productivity" || variant === "home";

  return (
    <div className={cn("relative mx-auto w-full max-w-5xl", className)}>
      <FloatingChip className="-left-2 top-8 sm:left-0" delay={0.2}>
        <span className="inline-flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Bell className="h-3.5 w-3.5" />
          </span>
          New message
        </span>
      </FloatingChip>
      {showCall ? (
        <FloatingChip className="right-0 top-16 sm:-right-2" delay={0.8}>
          <span className="inline-flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal/15 text-teal">
              <Video className="h-3.5 w-3.5" />
            </span>
            Incoming video call
          </span>
        </FloatingChip>
      ) : null}
      {showMeeting ? (
        <FloatingChip className="-left-1 bottom-24 sm:left-4" delay={1.2}>
          <span className="inline-flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple/15 text-purple">
              <Phone className="h-3.5 w-3.5" />
            </span>
            Meeting in 15 min
          </span>
        </FloatingChip>
      ) : null}
      {showFiles ? (
        <FloatingChip className="bottom-10 right-2 sm:right-6" delay={1.6}>
          <span className="inline-flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary/30 text-navy">
              <FileText className="h-3.5 w-3.5" />
            </span>
            Shared document
          </span>
        </FloatingChip>
      ) : null}

      <div className="relative overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-[var(--shadow-lift)]">
        <div className="flex items-center gap-2 border-b border-border bg-slate-50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <div className="ml-3 flex flex-1 items-center gap-2 rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-muted">
            <Search className="h-3.5 w-3.5" />
            Search conversations, files, and people
          </div>
        </div>

        <div className="grid min-h-[22rem] grid-cols-1 md:grid-cols-[13rem_minmax(0,1fr)_12rem]">
          <aside className="hidden border-r border-border bg-[#FAFAFA] p-3 md:block">
            <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              Workspace
            </p>
            <div className="space-y-1">
              {["Home", "Messages", "Meetings", "Files", "Activity"].map(
                (item) => {
                  const activeNav =
                    (variant === "messaging" && item === "Messages") ||
                    ((variant === "voice-video" ||
                      variant === "group-calls" ||
                      variant === "meetings") &&
                      item === "Meetings") ||
                    ((variant === "file-sharing" ||
                      variant === "productivity") &&
                      item === "Files") ||
                    (variant === "home" && item === "Messages");
                  return (
                    <div
                      key={item}
                      className={cn(
                        "rounded-lg px-2.5 py-2 text-xs font-medium",
                        activeNav
                          ? "bg-primary text-white"
                          : "text-navy/80 hover:bg-white",
                      )}
                    >
                      {item}
                    </div>
                  );
                },
              )}
            </div>
            <div className="mt-6 px-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Online
              </p>
              <div className="mt-2 space-y-2">
                {["Priya Sharma", "Arjun Patel", "Rohan Mehta"].map((name) => (
                  <div key={name} className="flex items-center gap-2 text-xs text-navy">
                    <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-secondary/40 text-[10px] font-bold">
                      {name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                      <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white bg-emerald-500" />
                    </span>
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex min-w-0 flex-col">
            <div className="grid grid-cols-[minmax(0,11rem)_minmax(0,1fr)] border-b border-border">
              <div className="hidden border-r border-border p-3 sm:block">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Conversations
                </p>
                <div className="space-y-1.5">
                  {conversations.map((chat) => (
                    <div
                      key={chat.name}
                      className={cn(
                        "rounded-xl px-2.5 py-2",
                        chat.name === "Product Launch"
                          ? "bg-primary/8"
                          : "hover:bg-slate-50",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-semibold text-navy">
                          {chat.name}
                        </p>
                        <span className="text-[10px] text-muted">{chat.time}</span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <p className="truncate text-[11px] text-muted">
                          {chat.preview}
                        </p>
                        {chat.unread ? (
                          <span className="rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">
                            {chat.unread}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex min-w-0 flex-col">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-navy">Product Launch</p>
                    <p className="text-[11px] text-muted">12 members · 5 online</p>
                  </div>
                  <div className="flex items-center gap-2 text-primary">
                    <Phone className="h-4 w-4" />
                    <Video className="h-4 w-4" />
                    <MoreHorizontal className="h-4 w-4 text-muted" />
                  </div>
                </div>
                <div className="flex-1 space-y-3 px-4 py-4">
                  {messages.map((message) => (
                    <div
                      key={`${message.name}-${message.text}`}
                      className={cn(
                        "max-w-[90%] rounded-2xl px-3 py-2 text-xs leading-relaxed",
                        message.from === "me"
                          ? "ml-auto bg-primary text-white"
                          : "bg-slate-100 text-navy",
                      )}
                    >
                      {message.from !== "me" ? (
                        <p className="mb-1 text-[10px] font-semibold opacity-70">
                          {message.name}
                        </p>
                      ) : null}
                      {message.text}
                    </div>
                  ))}
                  {variant === "meetings" || variant === "group-calls" ? (
                    <div className="rounded-2xl border border-primary/20 bg-primary/5 px-3 py-2 text-xs text-navy">
                      Meeting reminder: Launch sync starts in 15 minutes. RSVP confirmed for 8 teammates.
                    </div>
                  ) : null}
                </div>
                <div className="border-t border-border px-4 py-3">
                  <div className="flex items-center gap-2 rounded-xl border border-border bg-slate-50 px-3 py-2 text-xs text-muted">
                    <Smile className="h-4 w-4" />
                    <span className="flex-1">Write a message…</span>
                    <Paperclip className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="hidden border-l border-border bg-[#FCFCFC] p-3 md:block">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              Details
            </p>
            <div className="mt-3 space-y-3">
              <div className="rounded-xl border border-border bg-white p-3">
                <p className="text-xs font-semibold text-navy">Shared files</p>
                <div className="mt-2 space-y-2">
                  {files.map((file) => (
                    <div key={file.name} className="flex items-start gap-2">
                      <FileText className="mt-0.5 h-3.5 w-3.5 text-primary" />
                      <div>
                        <p className="text-[11px] font-medium text-navy">
                          {file.name}
                        </p>
                        <p className="text-[10px] text-muted">{file.meta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-white p-3">
                <p className="text-xs font-semibold text-navy">Meeting</p>
                <p className="mt-1 text-[11px] text-muted">
                  Launch sync · Today 4:00 PM
                </p>
                <div className="mt-2 inline-flex rounded-full bg-teal/10 px-2 py-1 text-[10px] font-semibold text-teal">
                  8 accepted
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
