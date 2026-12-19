"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlarmClock,
  BellRing,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Crop,
  Download,
  FileSpreadsheet,
  FileText,
  Film,
  Image as ImageIcon,
  Link2,
  Mail,
  Moon,
  PenLine,
  RotateCw,
  Search,
  Send,
  ShieldCheck,
  Sun,
  Users,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, DemoFrame, useLoop } from "./primitives";

/* ── Meeting wizard: Details → When → People → Review ── */
const WIZ = ["Details", "When", "People", "Review"];
export function MeetingWizardDemo() {
  const { ref, step } = useLoop(5, 1300, 2400);
  const s = Math.min(step, 3);
  return (
    <div ref={ref}>
      <DemoFrame title="Schedule meeting" bodyClassName="min-h-[320px]">
        <div className="mb-5 flex items-center">
          {WIZ.map((w, i) => (
            <div key={w} className="flex flex-1 items-center last:flex-none">
              <span
                className={cn(
                  "inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold transition-colors duration-500",
                  i < s || step === 4 ? "bg-[#0078d4] text-white" : i === s ? "bg-white text-zinc-900" : "bg-slate-100 text-slate-400",
                )}
              >
                {i < s || step === 4 ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
              </span>
              {i < WIZ.length - 1 ? (
                <span className="mx-1.5 h-0.5 flex-1 overflow-hidden rounded bg-slate-100">
                  <motion.span className="block h-full bg-[#0078d4]" animate={{ width: i < s ? "100%" : "0%" }} />
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-2.5 text-[12px]"
          >
            {step === 0 ? (
              <>
                <div className="rounded-xl bg-slate-50 px-3 py-2.5">Title: <b>Q4 Client Review</b></div>
                <div className="rounded-xl bg-slate-50 px-3 py-2.5 text-slate-500">Agenda: Roadmap, pricing, next steps</div>
              </>
            ) : step === 1 ? (
              <div className="grid grid-cols-3 gap-2">
                {["Mon 10:00", "Tue 15:30", "Wed 11:00"].map((t, i) => (
                  <span key={t} className={cn("rounded-xl px-2 py-3 text-center", i === 1 ? "bg-[#0078d4] font-bold text-white" : "bg-slate-50")}>{t}</span>
                ))}
              </div>
            ) : step === 2 ? (
              <>
                {["Aarav Mehta", "Priya Shah"].map((p, i) => (
                  <div key={p} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                    <Avatar name={p} i={i + 1} size="sm" /> {p}
                  </div>
                ))}
                <div className="flex items-center gap-2 rounded-xl border border-dashed border-sky-500/50 px-3 py-2 text-[#0078d4]">
                  <Mail className="h-4 w-4" /> client@acme.com · outside guest
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center py-4 text-center">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="rounded-full bg-emerald-500/20 p-3 text-emerald-600">
                  <CalendarClock className="h-6 w-6" />
                </motion.span>
                <p className="mt-3 font-semibold">{step === 4 ? "Invites sent to 3 people" : "Tue 15:30 · 45 min · 3 people"}</p>
                <p className="mt-1 flex items-center gap-1 text-slate-500">
                  <Link2 className="h-3.5 w-3.5" /> connect.empayro.com/m/q4-review
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </DemoFrame>
    </div>
  );
}

/* ── Calendar with live RSVPs ── */
export function CalendarRsvpDemo() {
  const { ref, step } = useLoop(5, 900, 2200);
  const accepted = [1, 2, 4, 5, 7][step];
  const declined = [0, 0, 1, 1, 1][step];
  return (
    <div ref={ref}>
      <DemoFrame title="December" bodyClassName="min-h-[300px]">
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-400">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
          {Array.from({ length: 21 }, (_, i) => {
            const meeting = [3, 8, 9, 15].includes(i);
            return (
              <span
                key={i}
                className={cn(
                  "relative rounded-lg py-1.5 text-[11px]",
                  i === 9 ? "bg-[#0078d4] font-bold text-white" : "bg-slate-50 text-slate-600",
                )}
              >
                {i + 1}
                {meeting && i !== 9 ? <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sky-500" /> : null}
              </span>
            );
          })}
        </div>
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-[13px] font-semibold">Design sync · 10 Dec, 15:30</p>
          <div className="mt-2 flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-600">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <motion.b key={accepted} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{accepted}</motion.b> accepted
            </span>
            <span className="flex items-center gap-1 text-red-600">
              <XCircle className="h-3.5 w-3.5" /> {declined} declined
            </span>
          </div>
          <div className="mt-2 flex -space-x-2">
            {Array.from({ length: accepted }, (_, i) => (
              <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }}>
                <Avatar name={["A M", "P S", "R I", "N R", "K N", "D P", "S K"][i]} i={i} size="sm" />
              </motion.span>
            ))}
          </div>
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Guest join: email OTP → waiting lobby → admitted ── */
export function GuestOtpDemo() {
  const { ref, step } = useLoop(9, 380, 2400);
  const code = "482916";
  const typed = Math.min(step, 6);
  return (
    <div ref={ref}>
      <DemoFrame title="Join as guest" bodyClassName="min-h-[260px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {step < 7 ? (
            <motion.div key="otp" exit={{ opacity: 0, y: -10 }} className="text-center">
              <p className="text-[12px] text-slate-500">Enter the code sent to client@acme.com</p>
              <div className="mt-3 flex gap-2">
                {code.split("").map((c, i) => (
                  <span
                    key={i}
                    className={cn(
                      "inline-flex h-11 w-9 items-center justify-center rounded-lg border text-lg font-bold transition-colors",
                      i < typed ? "border-sky-500 bg-sky-500/10" : i === typed ? "border-slate-300" : "border-slate-200",
                    )}
                  >
                    {i < typed ? c : ""}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="lobby" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              {step === 7 ? (
                <>
                  <Clock className="mx-auto h-8 w-8 animate-spin text-amber-600 [animation-duration:3s]" />
                  <p className="mt-2 font-semibold">Waiting for the host to let you in…</p>
                </>
              ) : (
                <>
                  <ShieldCheck className="mx-auto h-8 w-8 text-emerald-600" />
                  <p className="mt-2 font-semibold">Verified & admitted 🎉</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </DemoFrame>
    </div>
  );
}

/* ── Uploads with progress ── */
const FILES = [
  { icon: FileText, name: "Q4-launch-deck.pdf", size: "4.2 MB", tone: "text-red-600" },
  { icon: FileSpreadsheet, name: "budget-2027.xlsx", size: "860 KB", tone: "text-emerald-600" },
  { icon: Film, name: "product-walkthrough.mp4", size: "38 MB", tone: "text-sky-600" },
  { icon: ImageIcon, name: "hero-banner.png", size: "2.1 MB", tone: "text-amber-600" },
];
export function UploadDemo() {
  const { ref, step } = useLoop(6, 700, 2400);
  return (
    <div ref={ref}>
      <DemoFrame
        title="Drop files to share"
        right={
          <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
            <Download className="h-3 w-3" /> Download all (.zip)
          </span>
        }
        bodyClassName="min-h-[280px] space-y-2.5"
      >
        {FILES.map((f, i) => {
          const pct = Math.max(0, Math.min(100, (step - i) * 45));
          return (
            <div key={f.name} className="rounded-xl bg-slate-50 px-3 py-2.5">
              <div className="flex items-center gap-2.5 text-[12px]">
                <f.icon className={cn("h-4 w-4", f.tone)} />
                <span className="flex-1 truncate">{f.name}</span>
                <span className="text-slate-400">{pct >= 100 ? <Check className="h-4 w-4 text-emerald-600" /> : f.size}</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-slate-100">
                <motion.div className="h-full rounded-full bg-gradient-to-r from-[#0078d4] to-sky-400" animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }} />
              </div>
            </div>
          );
        })}
        <p className="text-[11px] text-slate-400">Uploads continue in the background while you keep chatting.</p>
      </DemoFrame>
    </div>
  );
}

/* ── Smart search with Slack-style filters ── */
export function SearchDemo() {
  const query = "launch deck";
  const { ref, step } = useLoop(query.length + 4, 120, 2600);
  const typed = query.slice(0, Math.min(step, query.length));
  const filtered = step > query.length;
  const results = [
    { icon: FileText, t: "Q4-launch-deck.pdf", m: "from: Priya · in: # product-launch" },
    { icon: FileText, t: "launch-deck-v1.pdf", m: "from: Aarav · last 7 days" },
    { icon: Search, t: "“Final launch deck is pinned…”", m: "message · # marketing" },
  ];
  return (
    <div ref={ref}>
      <DemoFrame title="Search Connect" bodyClassName="min-h-[280px]">
        <div className="flex items-center gap-2 rounded-xl border border-sky-500/50 bg-slate-50 px-3 py-2.5 text-[13px]">
          <Search className="h-4 w-4 text-[#0078d4]" />
          <span>{typed}</span>
          <span className="h-4 w-px animate-pulse bg-sky-500" />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-semibold">
          {["from: Priya", "has: file", "in: # product-launch", "last 7 days"].map((c, i) => (
            <motion.span
              key={c}
              animate={{ opacity: filtered && i < step - query.length ? 1 : 0.35, scale: filtered && i < step - query.length ? 1 : 0.95 }}
              className="rounded-full bg-sky-500/20 px-2.5 py-1 text-sky-100"
            >
              {c}
            </motion.span>
          ))}
        </div>
        <div className="mt-3 space-y-1.5">
          {results.slice(0, typed.length > 3 ? (filtered ? 1 + Math.min(2, step - query.length) : 3) : 0).map((r) => (
            <motion.div key={r.t} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2">
              <r.icon className="h-4 w-4 text-slate-500" />
              <div>
                <p className="text-[12px] font-medium">{r.t}</p>
                <p className="text-[10px] text-slate-400">{r.m}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Image editor before sending ── */
export function ImageEditorDemo() {
  const { ref, step } = useLoop(4, 1200, 1800);
  const tools = [
    { icon: Crop, label: "Crop" },
    { icon: RotateCw, label: "Rotate" },
    { icon: PenLine, label: "Draw" },
    { icon: Send, label: "Send" },
  ];
  return (
    <div ref={ref}>
      <DemoFrame title="Review attachment" bodyClassName="min-h-[280px]">
        <motion.div
          animate={{ rotate: step >= 1 ? 90 : 0, scale: step === 0 ? 0.92 : 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          className="relative mx-auto aspect-[4/3] w-3/4 overflow-hidden rounded-xl bg-[radial-gradient(circle_at_30%_30%,#fbbf24,#f97316_40%,#7c2d12)]"
        >
          {step === 0 ? <div className="absolute inset-3 rounded-lg border-2 border-dashed border-white" /> : null}
          <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full">
            <motion.path d="M20 50 Q 40 20 60 45 T 85 30" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" animate={{ pathLength: step >= 2 ? 1 : 0 }} />
          </svg>
        </motion.div>
        <div className="mt-4 flex justify-center gap-2">
          {tools.map((t, i) => (
            <span key={t.label} className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold", i === step ? "bg-[#0078d4] text-white" : "bg-slate-100 text-slate-500")}>
              <t.icon className="h-3.5 w-3.5" /> {t.label}
            </span>
          ))}
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Draft → schedule → sent ── */
export function ScheduleDemo() {
  const { ref, step } = useLoop(4, 1500, 2400);
  return (
    <div ref={ref}>
      <DemoFrame title="# global-team" bodyClassName="min-h-[260px] flex flex-col justify-end gap-3">
        <AnimatePresence>
          {step === 3 ? (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-br from-[#0078d4] to-sky-500 px-3.5 py-2 text-[13px]">
              Good morning team! Sprint planning starts in 30 mins ☀️
              <p className="mt-0.5 text-right text-[9px] text-slate-700">Sent at 9:00 AM their time</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className={cn("text-[13px]", step === 3 ? "text-slate-400" : "text-slate-800")}>
            {step === 3 ? "Message…" : "Good morning team! Sprint planning starts in 30 mins ☀️"}
          </p>
          <div className="mt-2.5 flex items-center justify-between">
            <span className={cn("text-[10px]", step === 0 ? "text-amber-600" : "text-slate-400")}>{step === 0 ? "✎ Draft saved automatically" : ""}</span>
            <span className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold", step >= 1 && step < 3 ? "bg-[#0078d4] text-white" : "bg-slate-100 text-slate-500")}>
              <CalendarClock className="h-3.5 w-3.5" /> {step >= 1 && step < 3 ? "Tomorrow · 9:00 AM" : "Schedule"}
            </span>
          </div>
        </div>
        {step === 2 ? (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-[11px] text-[#0078d4]">
            Scheduled ✓ — edit, send now, or cancel from the Scheduled tab
          </motion.p>
        ) : null}
      </DemoFrame>
    </div>
  );
}

/* ── To-dos with due reminders ── */
export function TodoDemo() {
  const { ref, step } = useLoop(4, 1100, 2200);
  const todos = [
    { t: "Send revised quote to Acme", due: "Today 5 PM" },
    { t: "Review Priya's design PR", due: "Tomorrow" },
    { t: "Prepare all-hands slides", due: "Fri" },
  ];
  return (
    <div ref={ref}>
      <DemoFrame title="My to-dos" right={<span className="text-[11px] text-slate-500">{step}/3 done</span>} bodyClassName="min-h-[240px] space-y-2">
        {todos.map((td, i) => {
          const done = step > i;
          return (
            <div key={td.t} className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
              <motion.span
                animate={{ scale: done ? [1, 1.25, 1] : 1 }}
                className={cn("inline-flex h-5 w-5 items-center justify-center rounded-md border transition-colors", done ? "border-sky-500 bg-[#0078d4] text-white" : "border-slate-300")}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
              </motion.span>
              <span className={cn("flex-1 text-[13px] transition-all", done && "text-slate-400 line-through")}>{td.t}</span>
              <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                <AlarmClock className="h-3 w-3" /> {td.due}
              </span>
            </div>
          );
        })}
      </DemoFrame>
    </div>
  );
}

/* ── Remind me later → notification ── */
export function ReminderDemo() {
  const { ref, step } = useLoop(3, 1500, 2600);
  return (
    <div ref={ref}>
      <DemoFrame title="Remind me about this" bodyClassName="min-h-[240px] relative">
        <div className="rounded-2xl rounded-bl-md bg-slate-100 px-3.5 py-2.5 text-[13px]">Can you approve the vendor invoice by EOD?</div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["In 20 min", "In 1 hour", "Tomorrow", "Custom…"].map((o, i) => (
            <span key={o} className={cn("rounded-full px-3 py-1 text-[11px] font-semibold", step >= 1 && i === 1 ? "bg-[#0078d4] text-white" : "bg-slate-100 text-slate-500")}>{o}</span>
          ))}
        </div>
        <AnimatePresence>
          {step === 2 ? (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-5 flex items-center gap-3 rounded-2xl border border-sky-200 bg-white p-3 shadow-[0_20px_40px_-18px_rgba(0,120,212,0.45)]"
            >
              <BellRing className="h-5 w-5 animate-bounce text-[#0078d4]" />
              <div className="text-[12px]">
                <p className="font-semibold">Reminder · from # finance</p>
                <p className="text-slate-500">Approve the vendor invoice by EOD</p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </DemoFrame>
    </div>
  );
}

/* ── Personalise: dark mode, wallpapers, bubble colours ── */
export function PersonalizeDemo() {
  const { ref, step } = useLoop(3, 1500, 1500);
  const themes = [
    { bg: "bg-zinc-100", bubble: "from-[#0078d4] to-sky-500", other: "bg-white text-zinc-800", icon: Sun },
    { bg: "bg-zinc-900", bubble: "from-sky-500 to-cyan-400", other: "bg-zinc-800 text-zinc-100", icon: Moon },
    { bg: "bg-[radial-gradient(circle_at_20%_20%,#fed7aa,#fdba74_40%,#fb923c)]", bubble: "from-violet-500 to-fuchsia-500", other: "bg-white/90 text-zinc-800", icon: ImageIcon },
  ];
  const th = themes[step];
  return (
    <div ref={ref}>
      <DemoFrame title="Appearance" right={<th.icon className="h-4 w-4 text-[#0078d4]" />} bodyClassName="min-h-[220px]">
        <div className={cn("space-y-2 rounded-xl p-4 transition-all duration-700", th.bg)}>
          <div className={cn("w-fit rounded-2xl rounded-bl-md px-3 py-2 text-[12px] transition-colors duration-700", th.other)}>Love the new look!</div>
          <div className={cn("ml-auto w-fit rounded-2xl rounded-br-md bg-gradient-to-br px-3 py-2 text-[12px] text-slate-900 transition-all duration-700", th.bubble)}>Dark mode + custom wallpaper 😎</div>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
          <Users className="h-3.5 w-3.5" /> Light / dark mode · chat wallpapers · bubble colours · hide previews
        </p>
      </DemoFrame>
    </div>
  );
}
