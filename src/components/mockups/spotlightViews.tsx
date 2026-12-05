"use client";

import { motion } from "framer-motion";
import {
  Bell,
  Calendar,
  Check,
  CheckSquare,
  Clock,
  FileText,
  FolderOpen,
  Hash,
  MessageSquare,
  Mic,
  MonitorUp,
  Paperclip,
  PhoneOff,
  Search,
  Send,
  Users,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";

const RAIL_ITEMS = [
  { icon: MessageSquare, label: "Messages" },
  { icon: Users, label: "Groups" },
  { icon: Video, label: "Calls" },
  { icon: Calendar, label: "Meetings" },
  { icon: FolderOpen, label: "Files" },
  { icon: CheckSquare, label: "Tasks" },
  { icon: Bell, label: "Reminders" },
] as const;

export function SpotlightFrame({
  children,
  title,
}: {
  accent?: string;
  soft?: string;
  children: React.ReactNode;
  title: string;
}) {
  return (
    <div className="relative w-full">
      {/* Subtle warm ambient glow behind the big screen */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-orange-500/12 via-amber-400/10 to-transparent blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[1.5rem] border border-border/90 bg-white shadow-[0_32px_80px_-32px_rgba(9,9,11,0.22)] ring-1 ring-black/5">
        {/* Desktop Window Top Chrome */}
        <div className="flex items-center justify-between border-b border-border/80 bg-zinc-50/90 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
            <span className="ml-2 text-xs font-bold text-navy">
              EMPAYRO Connect
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live Workspace
            </span>
            <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {title}
            </span>
          </div>
        </div>

        {/* Big Screen App Body: Left App Rail + Main Content */}
        <div className="grid min-h-[25rem] sm:grid-cols-[3.5rem_1fr]">
          {/* App Navigation Rail */}
          <div className="hidden flex-col items-center gap-2 border-r border-border/70 bg-zinc-50/70 py-4 sm:flex">
            {RAIL_ITEMS.map((item) => {
              const RailIcon = item.icon;
              const isActive = item.label === title;
              return (
                <span
                  key={item.label}
                  title={item.label}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-xl transition-colors",
                    isActive
                      ? "bg-zinc-900 text-orange-400 shadow-sm"
                      : "text-muted",
                  )}
                >
                  <RailIcon className="h-4 w-4" />
                </span>
              );
            })}
          </div>

          {/* Active Feature Screen */}
          <div className="flex flex-col justify-between p-4 sm:p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

type ViewProps = { accent: string; soft: string };

export function ChatView(_props: ViewProps) {
  return (
    <SpotlightFrame title="Messages">
      <div className="grid h-full gap-4 md:grid-cols-[0.85fr_1.15fr]">
        {/* Left Conversation List */}
        <div className="space-y-2 border-b border-border/70 pb-3 md:border-r md:border-b-0 md:pr-4 md:pb-0">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-zinc-50 px-3 py-2 text-xs text-muted">
            <Search className="h-3.5 w-3.5 text-orange-500" />
            <span>Search chats...</span>
          </div>

          {[
            { name: "Priya Sharma", text: "Can we review the deck?", unread: 2, bg: "bg-orange-500", active: false },
            { name: "Product Launch", text: "Deck looks ready ✅", unread: 0, bg: "bg-zinc-900", active: true },
            { name: "Arjun Patel", text: "Shared the media kit", unread: 1, bg: "bg-emerald-600", active: false },
          ].map((chat, i) => (
            <motion.div
              key={chat.name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className={cn(
                "flex items-center gap-2.5 rounded-xl p-2.5",
                chat.active ? "border border-orange-200 bg-orange-50/70" : "bg-white",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white",
                  chat.bg,
                )}
              >
                {chat.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-xs font-bold text-navy">{chat.name}</span>
                  {chat.unread > 0 && (
                    <span className="rounded-full bg-orange-500 px-1.5 text-[10px] font-bold text-white">
                      {chat.unread}
                    </span>
                  )}
                </div>
                <p className="truncate text-[11px] text-muted">{chat.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Active Thread */}
        <div className="flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-border/60 pb-2">
              <span className="text-xs font-bold text-navy"># Product Launch</span>
              <span className="text-[10px] font-medium text-emerald-600">4 online</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl rounded-tl-sm border border-border/70 bg-zinc-50 p-3 text-xs text-navy"
            >
              <p className="font-semibold text-orange-600">Priya Sharma · 10:12 AM</p>
              <p className="mt-1 leading-relaxed text-muted">
                Uploaded the final Q4 launch deck. Ready for sign-off?
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-zinc-900 p-3 text-xs text-white shadow-sm"
            >
              <p className="leading-relaxed">
                Looks great! Sharing it with the client team now. 🚀
              </p>
            </motion.div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-zinc-50 px-3 py-2">
            <span className="text-xs text-muted">Reply in #product-launch...</span>
            <div className="flex items-center gap-2">
              <Paperclip className="h-3.5 w-3.5 text-muted" />
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-orange-500 text-white">
                <Send className="h-3 w-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </SpotlightFrame>
  );
}

export function GroupsView(_props: ViewProps) {
  return (
    <SpotlightFrame title="Groups">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
          <div>
            <p className="text-xs font-bold text-navy">Team Spaces & Channels</p>
            <p className="text-[11px] text-muted">Organized by department and project</p>
          </div>
          <span className="rounded-xl bg-zinc-900 px-3 py-1.5 text-[11px] font-semibold text-white">
            + New Group
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {[
            { name: "engineering", members: "24 members", desc: "Release builds, PRs & alerts", role: "Admin", bg: "bg-orange-500" },
            { name: "product-launch", members: "18 members", desc: "Campaign assets & milestones", role: "Lead", bg: "bg-zinc-900" },
            { name: "client-success", members: "14 members", desc: "Onboarding & enterprise accounts", role: "Member", bg: "bg-amber-500" },
            { name: "announcements", members: "86 members", desc: "Company-wide updates", role: "Broadcast", bg: "bg-emerald-600" },
          ].map((group, i) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="rounded-2xl border border-border/80 bg-zinc-50/70 p-3.5 transition hover:border-orange-300"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg text-white", group.bg)}>
                    <Hash className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-bold text-navy">{group.name}</span>
                </div>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-muted shadow-xs">
                  {group.role}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-muted">{group.desc}</p>
              <p className="mt-2 text-[10px] font-semibold text-orange-600">{group.members}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SpotlightFrame>
  );
}

export function VcView(_props: ViewProps) {
  return (
    <SpotlightFrame title="Calls">
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-xs font-bold text-navy">Product Design Huddle</span>
          </div>
          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-600">
            14:32 · HD Audio & Video
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { name: "Priya", status: "Speaking", bg: "bg-orange-500", speaking: true },
            { name: "Aarav", status: "Mic on", bg: "bg-zinc-900", speaking: false },
            { name: "Neha", status: "Muted", bg: "bg-amber-500", speaking: false },
            { name: "You", status: "Presenting", bg: "bg-emerald-600", speaking: false },
          ].map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
              className={cn(
                "flex flex-col items-center justify-center rounded-2xl border p-4 text-center",
                p.speaking
                  ? "border-orange-400 bg-orange-50/50 shadow-sm"
                  : "border-border/80 bg-zinc-50/70",
              )}
            >
              <span className={cn("flex h-12 w-12 items-center justify-center rounded-full text-xs font-bold text-white", p.bg)}>
                {p.name.slice(0, 2).toUpperCase()}
              </span>
              <span className="mt-2.5 text-xs font-bold text-navy">{p.name}</span>
              <span className="text-[10px] text-muted">{p.status}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-zinc-900 px-4 py-3 text-white">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-200">
            <MonitorUp className="h-4 w-4 text-orange-400" />
            Screen share active · Design_v3.fig
          </span>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10">
              <Mic className="h-4 w-4" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10">
              <Video className="h-4 w-4" />
            </span>
            <span className="flex h-8 items-center gap-1.5 rounded-xl bg-rose-500 px-3 text-xs font-semibold">
              <PhoneOff className="h-3.5 w-3.5" />
              Leave
            </span>
          </div>
        </div>
      </div>
    </SpotlightFrame>
  );
}

export function MeetingsView(_props: ViewProps) {
  return (
    <SpotlightFrame title="Meetings">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div>
            <p className="text-xs font-bold text-navy">Today’s Schedule</p>
            <p className="text-[11px] text-muted">Join directly from Connect—no external links</p>
          </div>
          <span className="rounded-xl bg-orange-500 px-3 py-1.5 text-[11px] font-semibold text-white">
            + Schedule
          </span>
        </div>

        {[
          { time: "10:30 AM", title: "Weekly Product & Ops Sync", rsvp: "8 Going", live: true },
          { time: "02:00 PM", title: "Client Proposal Walkthrough", rsvp: "4 Going", live: false },
          { time: "04:30 PM", title: "Design & QA Sign-Off", rsvp: "6 Going", live: false },
        ].map((meeting, i) => (
          <motion.div
            key={meeting.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={cn(
              "flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5",
              meeting.live
                ? "border-orange-200 bg-orange-50/50"
                : "border-border/80 bg-zinc-50/70",
            )}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-orange-600 shadow-xs">
                <Calendar className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-navy sm:text-sm">{meeting.title}</p>
                <p className="text-[11px] text-muted">
                  {meeting.time} · {meeting.rsvp}
                </p>
              </div>
            </div>

            <span
              className={cn(
                "rounded-xl px-3 py-1.5 text-[11px] font-semibold",
                meeting.live
                  ? "bg-zinc-900 text-white"
                  : "border border-border bg-white text-navy",
              )}
            >
              {meeting.live ? "Join Room" : "RSVP"}
            </span>
          </motion.div>
        ))}
      </div>
    </SpotlightFrame>
  );
}

export function FilesView(_props: ViewProps) {
  return (
    <SpotlightFrame title="Files">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-border bg-zinc-50 px-3 py-2 text-xs text-muted">
            <Search className="h-3.5 w-3.5 text-orange-500" />
            <span>Search shared files across channels...</span>
          </div>
          <div className="flex gap-1.5">
            {["All", "PDF", "Docs"].map((f, i) => (
              <span
                key={f}
                className={cn(
                  "rounded-lg px-2.5 py-1.5 text-[11px] font-semibold",
                  i === 0 ? "bg-zinc-900 text-white" : "bg-zinc-100 text-muted",
                )}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {[
            { name: "Q4_Launch_Deck_v3.pdf", meta: "2.4 MB · #product-launch · Priya", tag: "Latest" },
            { name: "Enterprise_Proposal.docx", meta: "840 KB · #client-success · Aarav", tag: "Approved" },
            { name: "Brand_Guidelines_2026.zip", meta: "14.2 MB · #design · Neha", tag: "Synced" },
          ].map((file, i) => (
            <motion.div
              key={file.name}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-zinc-50/70 p-3.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-navy sm:text-sm">{file.name}</p>
                  <p className="truncate text-[11px] text-muted">{file.meta}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-navy shadow-xs">
                {file.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SpotlightFrame>
  );
}

export function TodosView(_props: ViewProps) {
  return (
    <SpotlightFrame title="Tasks">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div>
            <p className="text-xs font-bold text-navy">Workspace Action Items</p>
            <p className="text-[11px] text-muted">Turn chat decisions into tracked tasks</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            2 of 3 Done
          </span>
        </div>

        {[
          { label: "Share Q4 launch deck with client", owner: "Priya", due: "Done", done: true },
          { label: "Confirm enterprise security checklist", owner: "Aarav", due: "Done", done: true },
          { label: "Prepare sprint demo walkthrough", owner: "Neha", due: "Today 4:00 PM", done: false },
        ].map((task, i) => (
          <motion.div
            key={task.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={cn(
              "flex items-center justify-between gap-3 rounded-2xl border p-3.5",
              task.done ? "border-border/70 bg-zinc-50/70" : "border-orange-200 bg-orange-50/50",
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border",
                  task.done
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-orange-400 bg-white",
                )}
              >
                {task.done && <Check className="h-3.5 w-3.5" />}
              </span>
              <div>
                <p className={cn("text-xs font-bold sm:text-sm", task.done ? "text-muted line-through" : "text-navy")}>
                  {task.label}
                </p>
                <p className="text-[11px] text-muted">Assigned to {task.owner}</p>
              </div>
            </div>
            <span
              className={cn(
                "shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                task.done ? "bg-emerald-50 text-emerald-700" : "bg-orange-500 text-white",
              )}
            >
              {task.due}
            </span>
          </motion.div>
        ))}
      </div>
    </SpotlightFrame>
  );
}

export function RemindersView(_props: ViewProps) {
  return (
    <SpotlightFrame title="Reminders">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div>
            <p className="text-xs font-bold text-navy">Smart Follow-Up Alerts</p>
            <p className="text-[11px] text-muted">Never miss a message, call, or deadline</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-semibold text-orange-600">
            <Bell className="h-3 w-3" />3 Active
          </span>
        </div>

        {[
          { title: "Follow up with Acme Corp on proposal", time: "In 15 mins", urgent: true },
          { title: "Send weekly team summary in #ops", time: "Today · 5:00 PM", urgent: false },
          { title: "1:1 sync with Priya Sharma", time: "Tomorrow · 11:00 AM", urgent: false },
        ].map((rem, i) => (
          <motion.div
            key={rem.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={cn(
              "flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5",
              rem.urgent ? "border-orange-200 bg-orange-50/50" : "border-border/80 bg-zinc-50/70",
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                  rem.urgent ? "bg-orange-500 text-white" : "bg-white text-navy shadow-xs",
                )}
              >
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-navy sm:text-sm">{rem.title}</p>
                <p className="text-[11px] text-muted">{rem.time}</p>
              </div>
            </div>
            <span className="rounded-lg border border-border bg-white px-2.5 py-1 text-[10px] font-semibold text-navy">
              Snooze
            </span>
          </motion.div>
        ))}
      </div>
    </SpotlightFrame>
  );
}
