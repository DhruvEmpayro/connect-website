"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { FileThumbnail } from "@/components/connect-ui/FileThumbnail";
import { KINDS } from "@/components/connect-ui/filesPageData";
import { cn } from "@/lib/utils";
import { Pointer } from "../../../hero/ui/heroKit";

/*
 * The Connect app as the file screens show it, drawn after Connect-Frontend. A screen is drawn at the
 * app's own sizes on 1000 × 500 and enlarged to its board, with one line above it that says what is happening.
 */

export type FileItem = { name: string; kind: keyof typeof KINDS; size: string; scene?: number };
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Where the pointer waits while it is not shown. */
const REST = { x: 820, y: 360 };
export type Cursor = { x: number; y: number; tap?: boolean } | null;

/** `says`: the line for each step; steps with the same line count as one. `cursor`: in the window's own pixels. */
export function Screen({ says, step, cursor = null, dark = false, children }: { says: string[]; step: number; cursor?: Cursor; dark?: boolean; children: ReactNode }) {
  const lines = [...new Set(says)];
  const now = lines.indexOf(says[step]);
  const at = cursor ?? REST;
  return (
    <div className="connect-ui absolute top-0 left-1/2 h-[500px] w-[1000px] origin-top text-left text-slate-900" style={{ transform: "translateX(-50%) scale(1.4)" }}>
      <div className="absolute inset-x-5 top-3 flex h-10 items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-(--tone) text-[15px] font-bold text-[#fff]">{now + 1}</span>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={now} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12, transition: { duration: 0.12 } }} transition={{ duration: 0.35, ease: EASE }} className="text-[19px] font-bold whitespace-nowrap text-navy">
            {lines[now]}
          </motion.span>
        </AnimatePresence>
        <span className="ml-auto flex gap-1.5">
          {lines.map((line, i) => (
            <span key={line} className={cn("h-2 rounded-full bg-(--tone) transition-all duration-300", i === now ? "w-7" : "w-2 opacity-30")} />
          ))}
        </span>
      </div>
      <div className={cn("absolute top-[62px] left-5 h-[424px] w-[960px] rounded-2xl shadow-[0_24px_50px_-22px_rgba(15,42,92,0.55),0_0_0_1px_rgba(15,23,42,0.08)]", dark ? "bg-slate-900" : "bg-[#fff]")}>
        <div className="absolute inset-0 overflow-hidden rounded-2xl">{children}</div>
        <Pointer x={at.x} y={at.y} show={!!cursor} tap={!!cursor?.tap} />
      </div>
    </div>
  );
}

const RAIL = [
  { id: "chat", label: "Chat", icon: "lucide:messages-square", tone: "#7DD3FC" },
  { id: "activity", label: "Activity", icon: "mdi:bell-ring-outline", tone: "#60A5FA" },
  { id: "files", label: "Files", icon: "codicon:files", tone: "#F59E0B" },
  { id: "calls", label: "Calls", icon: "mdi:phone-log-outline", tone: "#F97316" },
  { id: "meetings", label: "Meetings", icon: "mdi:video-outline", tone: "#A78BFA" },
  { id: "todos", label: "To-dos", icon: "mdi:checkbox-marked-circle-outline", tone: "#22C55E" },
  { id: "settings", label: "Settings", icon: "mdi:cog-outline", tone: "#A3E635" },
];
/** The dark bar on the left, with the company on top. */
export function Rail({ active, company = "EX", colour = "linear-gradient(135deg,#0ea5e9,#6366f1)" }: { active: string; company?: string; colour?: string }) {
  return (
    <div className="flex w-[64px] shrink-0 flex-col px-1.5 pt-2" style={{ background: "linear-gradient(180deg,#1a2642,#152038 50%,#111a30)" }}>
      <span className="mb-1 flex flex-col items-center rounded-lg bg-[#fff]/5 py-1.5 ring-1 ring-[#fff]/10">
        <span className="grid h-6 w-6 place-items-center rounded-md text-[9px] font-bold text-[#fff]" style={{ background: colour }}>{company}</span>
        <span className="mt-0.5 text-[9px] text-slate-200">Company</span>
      </span>
      {RAIL.map(({ id, label, icon, tone }) => (
        <span key={id} className={cn("flex h-[48px] flex-col items-center justify-center rounded-xl", id === active && "bg-[#0078d4]/30 ring-1 ring-sky-400/35")}>
          <Icon icon={icon} className="text-[19px]" style={{ color: tone }} aria-hidden />
          <span className="mt-1 text-[9px] font-medium text-[#fff]/90">{label}</span>
        </span>
      ))}
    </div>
  );
}

const TONES: Record<string, string> = { Priya: "#d9480f", Neha: "#0f8a5f", Rahul: "#2f6fd0", Kabir: "#7a5bd0", You: "#0f4c81", Meera: "#c2416b" };
export function Av({ name, size = 32, group = false }: { name: string; size?: number; group?: boolean }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-full font-semibold", group ? "border border-slate-200 bg-slate-100 text-[#0078d4]" : "text-[#fff]")} style={{ width: size, height: size, fontSize: size * 0.42, background: group ? undefined : TONES[name] }}>
      {group ? <Icon icon="mdi:account-group-outline" aria-hidden /> : name[0]}
    </span>
  );
}

const TABS = [
  ["Messages", "mdi:message-text-outline"],
  ["Files & links", "mdi:file-document-outline"],
  ["Pins", "mdi:pin-outline"],
];
/** One open chat. `attached` sits in the message box, `over` lies on top of the whole chat. */
export function Chat({ with: who = "Priya", group = false, tab = 0, attached, typed, sendHot = false, over, rail = true, children }: { with?: string; group?: boolean; tab?: number; attached?: ReactNode; typed?: ReactNode; sendHot?: boolean; over?: ReactNode; rail?: boolean; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex">
      {rail ? <Rail active="chat" /> : null}
      <div className="relative flex min-w-0 flex-1 flex-col bg-[#f8fafc]">
        <div className="flex h-[52px] shrink-0 items-center gap-2.5 border-b border-slate-200 bg-[#fff] px-4">
          <Av name={who} group={group} />
          <span className="leading-tight">
            <span className="block text-[14px] font-semibold">{who}</span>
            <span className="block text-[11px] text-emerald-600">{group ? "12 members" : "Online"}</span>
          </span>
          <span className="ml-auto flex gap-4 text-[19px] text-slate-500">
            <Icon icon="mdi:phone-outline" aria-hidden />
            <Icon icon="mdi:video-outline" aria-hidden />
          </span>
        </div>
        {rail ? (
          <div className="flex h-[42px] shrink-0 items-center gap-2 border-b border-slate-200 bg-[#fff] px-4">
            {TABS.map(([label, icon], i) => (
              <span key={label} className={cn("flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-semibold", i === tab ? "border-sky-300 text-[#0f4c81] shadow-sm" : "border-slate-200 text-slate-600")}>
                <Icon icon={icon} className="text-[15px]" aria-hidden /> {label}
              </span>
            ))}
          </div>
        ) : null}
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden px-4 pb-3">{children}</div>
        {tab === 0 ? (
          <div className="mx-4 mb-3 shrink-0 rounded-xl border border-slate-300 bg-[#fff] px-3 py-2">
            {attached}
            <div className="flex items-center gap-3 text-[18px] text-slate-500">
              <Icon icon="mdi:plus" aria-hidden />
              <span className="min-w-0 flex-1 truncate text-[13.5px] text-slate-800">{typed ?? <span className="text-slate-500">Write a message…</span>}</span>
              <Icon icon="mdi:emoticon-outline" aria-hidden />
              <Icon icon="mdi:microphone" aria-hidden />
              <span className={cn("grid h-8 w-8 place-items-center rounded-lg bg-[#0078d4] text-[#fff] transition-all duration-200", sendHot && "ring-4 ring-sky-300/60")}>
                <Icon icon="mdi:send" aria-hidden />
              </span>
            </div>
          </div>
        ) : null}
        {over}
      </div>
    </div>
  );
}

export function Msg({ mine = false, who = "Priya", time, seen = false, wide = false, children }: { mine?: boolean; who?: string; /** Left out for a message right after another one. */ time?: string; seen?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <motion.div layout="position" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }} className={cn("flex shrink-0 items-end gap-2", mine && "justify-end")}>
      {mine ? null : <Av name={who} size={26} />}
      <span className={cn("block rounded-2xl px-3 py-2 text-[13.5px]", wide ? "w-[340px]" : "max-w-[420px]", mine ? "rounded-br-md bg-[#dcebf8]" : "rounded-bl-md bg-[#fff] ring-1 ring-slate-200")}>
        {children}
        {time ? (
          <span className="mt-1 flex items-center justify-end gap-1 text-[10.5px] text-slate-500">
            {time}
            {mine ? <Icon icon={seen ? "mdi:check-all" : "mdi:check"} className={cn("text-[14px]", seen && "text-[#0078d4]")} aria-hidden /> : null}
          </span>
        ) : null}
      </span>
    </motion.div>
  );
}

export function KindChip({ kind, size = 36 }: { kind: FileItem["kind"]; size?: number }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-lg", KINDS[kind].box)} style={{ width: size, height: size, fontSize: size * 0.58 }}>
      <Icon icon={KINDS[kind].icon} aria-hidden />
    </span>
  );
}

/** A file inside a message. */
export function FileCard({ file, hot = false }: { file: FileItem; hot?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5 rounded-xl border bg-[#fff] px-2.5 py-1.5 transition-colors duration-200", hot ? "border-sky-400 bg-sky-50" : "border-slate-200")}>
      <KindChip kind={file.kind} />
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate text-[13.5px] font-semibold text-slate-800">{file.name}</span>
        <span className="text-[11px] text-slate-500">{file.size}</span>
      </span>
      <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-200 text-[14px] text-slate-600">
        <Icon icon="mdi:download" aria-hidden />
      </span>
    </span>
  );
}

export function Thumb({ file, className }: { file: FileItem; className?: string }) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden", className)}>
      {file.kind === "image" ? (
        <FileThumbnail file={file} large />
      ) : file.kind === "video" ? (
        <>
          <FileThumbnail file={{ ...file, kind: "image" }} large />
          <span className="absolute top-1/2 left-1/2 -mt-3.5 -ml-3.5 grid h-7 w-7 place-items-center rounded-full bg-[#fff]/95 text-[18px] text-[#0f4c81]"><Icon icon="mdi:play" aria-hidden /></span>
        </>
      ) : <span className={cn("absolute inset-0 grid place-items-center text-[26px]", KINDS[file.kind].box)}><Icon icon={KINDS[file.kind].icon} aria-hidden /></span>}
    </span>
  );
}

/** Text written letter by letter. */
export function Typed({ text, live }: { text: string; live: boolean }) {
  const letters = Array.from(text);
  const [count, setCount] = useState(live ? 0 : letters.length);
  useEffect(() => {
    if (count >= letters.length) return;
    const id = setTimeout(() => setCount(count + 1), 45);
    return () => clearTimeout(id);
  }, [count, letters.length]);
  return (
    <>
      {letters.slice(0, count).join("")}
      {live ? <span className="ml-px inline-block h-[1.1em] w-[2px] animate-pulse bg-[#0078d4] align-text-bottom" /> : null}
    </>
  );
}

/** A number that runs from one value to the other. */
export function useRun(from: number, to: number, seconds: number) {
  const [value, setValue] = useState(from);
  useEffect(() => {
    const run = animate(from, to, { duration: seconds, ease: "linear", onUpdate: setValue });
    return () => run.stop();
  }, [from, to, seconds]);
  return value;
}

/** The app's short message at the top. */
export function Toast({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {on ? (
        <motion.span initial={{ opacity: 0, y: -30, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, x: "-50%" }} transition={{ duration: 0.4, ease: EASE, delay: 0.15 }} className="absolute top-4 left-1/2 z-20 flex items-center gap-2 rounded-xl bg-[#fff] px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap shadow-[0_12px_30px_-8px_rgba(15,23,42,0.45),0_0_0_1px_rgba(15,23,42,0.08)]">
          <Icon icon="mdi:check-circle" className="text-[20px] text-emerald-600" aria-hidden /> {children}
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

/** Slides a second view of the app over the first one. */
export function View({ id, children }: { id: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      <motion.div key={id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="absolute inset-0">
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
