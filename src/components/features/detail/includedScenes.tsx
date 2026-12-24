"use client";

import type { ComponentType, CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import {
  AtSign, BellRing, Check, CheckCheck, Clock, FileSpreadsheet, FileText, Hand, Image as ImageIcon, Megaphone, Mic, MicOff, Moon, PencilLine, Phone, PhoneMissed,
  PhoneOff, PhoneOutgoing, Pin, Play, Search, Smile, Star, UserPlus, Users, Video, type LucideIcon,
} from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import type { FeatureId } from "@/config/features";
import { avatarInitial } from "@/lib/avatar";
import { cn } from "@/lib/utils";

/* A small moment from Connect for every module. Its parts come in once, one after the other, and then rest. */

const FACE: Record<string, string> = { Riya: "#be185d", Aman: "#1d4ed8", Neha: "#15803d", Kabir: "#7c3aed" };
/** `--accent` is set on the picture around the scene. */
const ACCENT: CSSProperties = { background: "var(--accent)" };
const PANEL = "rounded-xl border border-line bg-[#fff] shadow-[0_10px_24px_-16px_rgba(31,29,26,0.5)]";

function In({ at = 0, className, children }: { at?: number; className?: string; children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.5, ease: EASE, delay: 0.2 + at * 0.16 }} className={className}>
      {children}
    </motion.div>
  );
}

function Face({ name, online, className }: { name: string; online?: boolean; className?: string }) {
  return (
    <span className={cn("relative grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold text-[#fff]", className)} style={{ background: FACE[name] }}>
      {avatarInitial(name)}
      {online ? <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-[#fff] bg-emerald-500" /> : null}
    </span>
  );
}

function From({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex items-end gap-2">
      <Face name={name} />
      <span className={cn(PANEL, "rounded-bl-sm px-3 py-2")}>{children}</span>
    </div>
  );
}

function Mine({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <span className="flex items-center gap-1.5 rounded-xl rounded-br-sm px-3 py-2 text-[#fff]" style={ACCENT}>
        {children}
      </span>
    </div>
  );
}

function Line({ icon: Icon, face, title, text, end }: { icon?: LucideIcon; face?: string; title: string; text?: string; end?: ReactNode }) {
  return (
    <div className={cn(PANEL, "flex items-center gap-2.5 px-3 py-2")}>
      {face ? <Face name={face} /> : null}
      {Icon ? <Icon className="h-4 w-4 shrink-0 text-(--accent)" /> : null}
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate font-semibold text-navy">{title}</span>
        {text ? <span className="block truncate text-xs text-zinc-600">{text}</span> : null}
      </span>
      {end}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold text-[#fff]" style={ACCENT}>
      {children}
    </span>
  );
}

function Switch({ on }: { on: boolean }) {
  return (
    <span className={cn("flex h-5 w-9 shrink-0 items-center rounded-full p-0.5", on ? "justify-end" : "bg-zinc-300")} style={on ? ACCENT : undefined}>
      <span className="h-4 w-4 rounded-full bg-[#fff]" />
    </span>
  );
}

function CallTile({ name, speaking, children }: { name: string; speaking?: boolean; children?: ReactNode }) {
  return (
    <span className={cn("relative grid flex-1 place-items-center rounded-lg bg-[#3c4043]", speaking && "ring-2 ring-[#8ab4f8]")}>
      <Face name={name} />
      <span className="absolute bottom-1 left-1.5 text-[11px] font-medium text-[#fff]">{name}</span>
      {children ? <span className="absolute top-1 right-1 grid h-5 w-5 place-items-center rounded-full bg-[#fff] text-[#202124]">{children}</span> : null}
    </span>
  );
}

const Unread = () => <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={ACCENT} />;

const Messaging = () => (
  <>
    <In>
      <From name="Aman">The new design is ready 🎉</From>
    </In>
    <In at={1}>
      <Mine>
        Great, sharing it now <CheckCheck className="h-4 w-4" />
      </Mine>
    </In>
  </>
);

const Threads = () => (
  <>
    <In>
      <From name="Neha">Which logo do we use?</From>
    </In>
    <In at={1} className="ml-4 border-l-2 border-(--accent) pl-4">
      <Line face="Riya" title="The blue one" text="Reply in the thread" end={<Tag>2 new</Tag>} />
    </In>
  </>
);

const Broadcast = () => (
  <>
    <In>
      <Line icon={Megaphone} title="Office is closed on Friday" text="Sent once, by you" />
    </In>
    <div className="flex gap-2">
      {["Riya", "Aman", "Neha"].map((name, i) => (
        <In key={name} at={i + 1} className={cn(PANEL, "flex flex-1 items-center justify-center gap-1.5 py-2")}>
          <Face name={name} className="h-7 w-7" /> <CheckCheck className="h-4 w-4 text-(--accent)" />
        </In>
      ))}
    </div>
  </>
);

const Activity = () => (
  <>
    <In>
      <Line icon={AtSign} title="Aman mentioned you" text="Can you check this?" end={<Unread />} />
    </In>
    <In at={1}>
      <Line icon={Smile} title="Neha reacted 👍" text="To your message" end={<Unread />} />
    </In>
  </>
);

const Availability = () => (
  <>
    <In className="flex justify-center">
      <Face name="Riya" online className="!h-14 !w-14 !text-xl" />
    </In>
    <In at={1} className="flex justify-center">
      <span className={cn(PANEL, "rounded-full px-4 py-2 font-semibold text-navy")}>🎯 Focusing · clears in 2 hrs</span>
    </In>
  </>
);

const WAVE = [6, 12, 18, 10, 22, 14, 8, 18, 24, 12, 16, 8, 20, 12, 6];
const RichMessages = () => (
  <>
    <In className="flex items-end gap-2">
      <Face name="Kabir" />
      <span className={cn(PANEL, "flex items-center gap-2.5 rounded-bl-sm px-3 py-2")}>
        <span className="grid h-8 w-8 place-items-center rounded-full text-[#fff]" style={ACCENT}>
          <Play className="h-3.5 w-3.5 fill-current" />
        </span>
        <span className="flex items-center gap-[3px]">
          {WAVE.map((height, i) => (
            <span key={i} className={cn("w-[3px] rounded-full bg-(--accent)", i > 8 && "opacity-35")} style={{ height }} />
          ))}
        </span>
        <span className="text-xs text-zinc-600">0:12</span>
      </span>
    </In>
    <In at={1} className="ml-10 flex gap-1.5">
      {["👍 3", "❤️ 2", "🎉 5"].map((reaction) => (
        <span key={reaction} className={cn(PANEL, "rounded-full px-2.5 py-1 text-xs font-semibold")}>
          {reaction}
        </span>
      ))}
    </In>
  </>
);

const SmartInbox = () => (
  <>
    <In>
      <Line icon={Pin} title="Launch is on 12 January" text="Pinned in the project group" />
    </In>
    <In at={1}>
      <Line icon={Star} title="Client price list" text="Saved for later" end={<Tag>Saved</Tag>} />
    </In>
  </>
);

const VoiceVideo = () => (
  <In className="flex h-36 w-full flex-col gap-2 rounded-2xl bg-[#202124] p-2">
    <span className="flex min-h-0 flex-1 gap-2">
      <CallTile name="Riya" speaking />
      <CallTile name="Aman" />
    </span>
    <span className="flex justify-center gap-2 text-[#fff]">
      {[Mic, Video].map((Icon, i) => (
        <span key={i} className="grid h-7 w-7 place-items-center rounded-full bg-[#3c4043]">
          <Icon className="h-3.5 w-3.5" />
        </span>
      ))}
      <span className="grid h-7 w-10 place-items-center rounded-full bg-[#ea4335]">
        <PhoneOff className="h-3.5 w-3.5" />
      </span>
    </span>
  </In>
);

const CallHistory = () => (
  <>
    <In>
      <Line
        icon={PhoneMissed}
        title="Riya"
        text="Missed · 11:20"
        end={
          <Tag>
            <Phone className="mr-1 inline h-3 w-3" />
            Call back
          </Tag>
        }
      />
    </In>
    <In at={1}>
      <Line icon={PhoneOutgoing} title="Aman" text="Outgoing · 12 min" />
    </In>
  </>
);

const GroupCalls = () => (
  <In className="grid h-60 w-full grid-cols-2 gap-2 rounded-2xl bg-[#202124] p-2.5">
    <CallTile name="Riya" speaking />
    <CallTile name="Aman">
      <MicOff className="h-3 w-3" />
    </CallTile>
    <CallTile name="Neha">
      <Hand className="h-3 w-3" />
    </CallTile>
    <CallTile name="Kabir" />
  </In>
);

const Meetings = () => (
  <>
    <In className={cn(PANEL, "flex items-center gap-4 p-4")}>
      <span className="overflow-hidden rounded-xl border border-line text-center">
        <span className="block px-4 py-1 text-xs font-bold text-[#fff]" style={ACCENT}>
          JAN
        </span>
        <span className="heading-display block py-1 text-2xl font-bold text-navy">12</span>
      </span>
      <span className="flex-1">
        <span className="block text-base font-bold text-navy">Project review</span>
        <span className="flex items-center gap-1.5 text-zinc-600">
          <Clock className="h-3.5 w-3.5" /> 11:00 · 45 min
        </span>
      </span>
    </In>
    <In at={1}>
      <Line face="Riya" title="Riya" text="Teammate" end={<Tag>Accepted</Tag>} />
    </In>
    <In at={2}>
      <Line icon={UserPlus} title="Guest from outside" text="Email code confirmed" end={<Tag>In the lobby</Tag>} />
    </In>
  </>
);

const FileSharing = () => (
  <>
    <In className={cn(PANEL, "flex items-center gap-2.5 rounded-full px-4 py-2.5")}>
      <Search className="h-4 w-4 text-(--accent)" />
      <span className="rounded-md bg-paper-2 px-2 py-0.5 text-xs font-bold text-navy">from: Riya</span>
      <span className="rounded-md bg-paper-2 px-2 py-0.5 text-xs font-bold text-navy">last week</span>
    </In>
    <In at={1}>
      <Line icon={FileText} title="Contract.pdf" text="Riya · Tuesday" end={<Tag>Open</Tag>} />
    </In>
    <In at={2}>
      <Line icon={ImageIcon} title="Banner.png" text="Riya · Wednesday" />
    </In>
    <In at={3}>
      <Line icon={FileSpreadsheet} title="Budget.xlsx" text="Riya · Friday" />
    </In>
  </>
);

const Todos = () => (
  <>
    <In>
      <div className={cn(PANEL, "flex items-center gap-2.5 px-3 py-2.5")}>
        <span className="grid h-5 w-5 place-items-center rounded-md text-[#fff]" style={ACCENT}>
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
        <span className="text-zinc-500 line-through">Call the client</span>
      </div>
    </In>
    <In at={1}>
      <Line icon={BellRing} title="Send the invoice" text="Reminder today at 4:00 PM" end={<Tag>Due today</Tag>} />
    </In>
  </>
);

const Drafts = () => (
  <>
    <In>
      <Line icon={PencilLine} title="Hi, about the contract…" text="Draft, saved by itself" />
    </In>
    <In at={1}>
      <Line icon={Clock} title="Good morning, team!" text="Goes out tomorrow at 9:00 AM" end={<Tag>Scheduled</Tag>} />
    </In>
  </>
);

const PersonalSettings = () => (
  <>
    <In>
      <Line icon={Moon} title="Do Not Disturb" text="On every device" end={<Switch on />} />
    </In>
    <In at={1} className={cn(PANEL, "flex items-center justify-between px-3 py-2.5")}>
      <span className="font-semibold text-navy">Chat theme</span>
      <span className="flex gap-1.5">
        {["#0078d4", "#10a37f", "#7c5cfc", "#e64980", "#1f1d1a"].map((colour, i) => (
          <span key={colour} className={cn("h-6 w-6 rounded-full", i === 0 && "ring-2 ring-ink ring-offset-2")} style={{ background: colour }} />
        ))}
      </span>
    </In>
  </>
);

const AdminControls = () => (
  <>
    <In>
      <Line icon={Users} title="Aman can create groups" text="Set by the admin" end={<Switch on />} />
    </In>
    <In at={1}>
      <Line icon={UserPlus} title="Kabir can invite guests" text="Set by the admin" end={<Switch on={false} />} />
    </In>
  </>
);

export const includedScenes: Record<FeatureId, ComponentType> = {
  messaging: Messaging,
  threads: Threads,
  broadcast: Broadcast,
  activity: Activity,
  availability: Availability,
  "rich-messages": RichMessages,
  "voice-video": VoiceVideo,
  "group-calls": GroupCalls,
  "call-controls": CallHistory,
  meetings: Meetings,
  "file-sharing": FileSharing,
  drafts: Drafts,
  todos: Todos,
  "smart-inbox": SmartInbox,
  "personal-settings": PersonalSettings,
  "admin-controls": AdminControls,
};
