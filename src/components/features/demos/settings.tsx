"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  BellOff,
  Building2,
  Check,
  CheckCheck,
  Clock,
  Coffee,
  Globe,
  Home,
  KeyRound,
  Laptop,
  Lock,
  Monitor,
  Moon,
  ShieldCheck,
  Smartphone,
  Target,
  Thermometer,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, DemoFrame, useLoop } from "./primitives";

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={cn("relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors duration-300", on ? "bg-[#0078d4]" : "bg-slate-200/70")}>
      <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all duration-300", on ? "left-[18px]" : "left-0.5")} />
    </span>
  );
}

/* ── Availability & status presets ── */
export function StatusPresetsDemo() {
  const { ref, step } = useLoop(5, 1400, 2400);
  const presets = [
    { icon: Users, label: "In a meeting", until: "1 hr" },
    { icon: Target, label: "Focusing", until: "2 hrs" },
    { icon: Coffee, label: "Out for lunch", until: "1 hr" },
    { icon: Home, label: "Working remotely", until: "Today" },
    { icon: Thermometer, label: "Out sick", until: "Today" },
  ];
  const active = presets[step];
  return (
    <div ref={ref}>
      <DemoFrame title="Availability & Status" bodyClassName="min-h-[280px]">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <Avatar name="Riya Mehta" i={0} size="md" status={step === 1 ? "busy" : step >= 3 ? "away" : "online"} />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold">Riya Mehta</p>
            <AnimatePresence mode="wait">
              <motion.p key={step} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="flex items-center gap-1 text-[11px] text-[#0078d4]">
                <active.icon className="h-3 w-3" /> {active.label} · clears in {active.until}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-3 mb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Quick presets</p>
        <div className="space-y-1.5">
          {presets.map((p, i) => (
            <div key={p.label} className={cn("flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-[12px] transition-colors", i === step ? "bg-sky-500/20 text-white" : "bg-white/[0.03] text-slate-500")}>
              <p.icon className="h-3.5 w-3.5" />
              <span className="flex-1">{p.label}</span>
              <span className="text-[10px] text-slate-400">{p.until}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-[11px]">
          <span className="flex items-center gap-1.5"><Moon className="h-3.5 w-3.5 text-slate-500" /> Do Not Disturb · pauses push on all devices</span>
          <Toggle on={step === 1} />
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Appearance & wallpaper: theme, dimming, bubble colours ── */
export function AppearanceDemo() {
  const { ref, step } = useLoop(4, 1500, 2200);
  const walls = [
    "bg-[linear-gradient(135deg,#1c1917,#292524)]",
    "bg-[radial-gradient(circle_at_20%_20%,#fb923c55,transparent_40%),radial-gradient(circle_at_80%_70%,#f59e0b44,transparent_45%),#18181b]",
    "bg-[repeating-linear-gradient(45deg,#27272a_0_10px,#1f1f23_10px_20px)]",
    "bg-[linear-gradient(160deg,#0f766e,#164e63)]",
  ];
  const sent = ["bg-[#0078d4]", "bg-[#0078d4]", "bg-violet-500", "bg-emerald-500"];
  const dim = [20, 20, 40, 60][step];
  return (
    <div ref={ref}>
      <DemoFrame title="Appearance & Wallpaper" bodyClassName="min-h-[280px]">
        <div className={cn("relative overflow-hidden rounded-xl p-3 transition-all duration-700", walls[step])}>
          <div className="absolute inset-0 bg-black transition-opacity duration-700" style={{ opacity: dim / 100 }} />
          <div className="relative space-y-2 text-[12px]">
            <p className="w-fit max-w-[75%] rounded-2xl rounded-bl-md bg-zinc-700 px-3 py-1.5 text-white">Is the deck ready?</p>
            <p className={cn("ml-auto flex w-fit max-w-[75%] items-end gap-1 rounded-2xl rounded-br-md px-3 py-1.5 transition-colors duration-500", sent[step])}>
              Yes — pinned it in the chat <CheckCheck className={cn("h-3.5 w-3.5", step >= 2 ? "text-sky-200" : "text-slate-700")} />
            </p>
          </div>
        </div>
        <div className="mt-3 space-y-2 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-20 text-slate-500">Wallpaper</span>
            {["Color", "Pattern", "Custom image"].map((t, i) => (
              <span key={t} className={cn("rounded-full px-2 py-0.5", (step === 0 ? 0 : step === 2 ? 1 : 2) === i ? "bg-[#0078d4] text-white" : "bg-slate-100 text-slate-500")}>{t}</span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-20 text-slate-500">Dimming</span>
            <span className="relative h-1.5 flex-1 rounded-full bg-slate-100">
              <span className="absolute inset-y-0 left-0 rounded-full bg-[#0078d4] transition-all duration-700" style={{ width: `${(dim / 80) * 100}%` }} />
            </span>
            <span className="w-8 text-right tabular-nums">{dim}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-20 text-slate-500">Bubbles</span>
            {sent.slice(1).map((c, i) => (
              <span key={c} className={cn("h-4 w-4 rounded-full ring-2 transition", c, step === i + 1 || (step === 0 && i === 0) ? "ring-white" : "ring-transparent")} />
            ))}
            <span className="ml-auto flex items-center gap-1 text-slate-500"><CheckCheck className="h-3 w-3" /> Seen-tick colour</span>
          </div>
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Member permissions table ── */
export function PermissionsDemo() {
  const { ref, step } = useLoop(4, 1300, 2400);
  const cols = ["Create group", "Delete group", "Invite guests", "Manage employees"];
  const rows = [
    { name: "Priya Shah", type: "Employee", base: [true, true, true, true] },
    { name: "Dev Patel", type: "Employee", base: [true, false, false, false] },
    { name: "Rahul (Guest)", type: "Guest", base: [false, false, false, false] },
  ];
  // Animate admin granting Dev permissions one by one
  const devGranted = (c: number) => c === 0 || (c >= 1 && c <= step);
  return (
    <div ref={ref}>
      <DemoFrame title="Member Permissions" bodyClassName="min-h-[260px]">
        <div className="overflow-hidden rounded-xl border border-slate-200 text-[11px]">
          <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] bg-slate-50 px-2.5 py-2 font-semibold text-slate-500">
            <span>Member</span>
            {cols.map((c) => <span key={c} className="text-center leading-tight">{c}</span>)}
          </div>
          {rows.map((r, ri) => (
            <div key={r.name} className={cn("grid grid-cols-[1.4fr_repeat(4,1fr)] items-center border-t border-slate-100 px-2.5 py-2", ri === 1 && "bg-sky-500/10")}>
              <span className="flex min-w-0 items-center gap-1.5">
                <Avatar name={r.name} i={ri + 1} size="sm" />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{r.name}</span>
                  <span className="text-[9px] text-slate-400">{r.type}</span>
                </span>
              </span>
              {cols.map((c, ci) => {
                const on = ri === 1 ? devGranted(ci) : r.base[ci];
                return (
                  <span key={c} className="flex justify-center">
                    <motion.span
                      key={`${on}`}
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      className={cn("inline-flex h-5 w-5 items-center justify-center rounded-md", on ? "bg-emerald-500/20 text-emerald-600" : "bg-slate-50 text-zinc-600")}
                    >
                      {on ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    </motion.span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
          <Building2 className="h-3.5 w-3.5 text-[#0078d4]" /> Give access to other group companies · Super Admins reach every company
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Message edit/delete policies ── */
export function MessagePolicyDemo() {
  const { ref, step } = useLoop(3, 1700, 2400);
  const windows = ["No restriction", "15 minutes", "1 hour"];
  return (
    <div ref={ref}>
      <DemoFrame title="Message Policies" bodyClassName="min-h-[260px] space-y-3">
        {[
          { label: "Direct Messages (1:1)", value: windows[step] },
          { label: "Group Channels & Chats", value: windows[Math.min(step + 1, 2)] },
        ].map((p) => (
          <div key={p.label} className="rounded-xl bg-slate-50 p-3">
            <p className="text-[12px] font-semibold">{p.label}</p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
              {windows.map((w) => (
                <span key={w} className={cn("rounded-full px-2.5 py-1 transition-colors", w === p.value ? "bg-[#0078d4] font-bold text-white" : "bg-slate-100 text-slate-500")}>
                  Edit / delete: {w}
                </span>
              ))}
            </div>
          </div>
        ))}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-[11px]"
          >
            <Clock className="h-4 w-4 text-[#0078d4]" />
            {step === 0
              ? "Members can edit or delete their messages any time."
              : `After ${windows[step]}, a sent message is locked — records stay trustworthy.`}
          </motion.div>
        </AnimatePresence>
      </DemoFrame>
    </div>
  );
}

/* ── Device & platform access ── */
export function PlatformAccessDemo() {
  const { ref, step } = useLoop(4, 1500, 2400);
  const policies = ["EMPAYRO & Connect", "Empayro Connect Only", "EMPAYRO Only"];
  const policy = step === 3 ? 1 : step === 2 ? 1 : 0;
  const devices = [
    { icon: Globe, label: "Browser", limit: 2 },
    { icon: Laptop, label: "Desktop app", limit: 1 },
    { icon: Smartphone, label: "Mobile", limit: 1 },
  ];
  return (
    <div ref={ref}>
      <DemoFrame title="Device & Platform Access" bodyClassName="min-h-[270px]">
        <p className="mb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Platform policy</p>
        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
          {policies.map((p, i) => (
            <span key={p} className={cn("rounded-lg px-1.5 py-2 font-semibold transition-colors", i === policy ? "bg-[#0078d4] text-white" : "bg-slate-50 text-slate-500")}>{p}</span>
          ))}
        </div>
        <p className="mt-3 mb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Login limits per member</p>
        <div className="space-y-1.5">
          {devices.map((d, i) => (
            <div key={d.label} className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2 text-[12px]">
              <d.icon className="h-3.5 w-3.5 text-[#0078d4]" />
              <span className="flex-1">{d.label}</span>
              <span className="flex gap-0.5">
                {Array.from({ length: 3 }, (_, k) => (
                  <span key={k} className={cn("h-2 w-4 rounded-sm", k < d.limit ? "bg-[#0078d4]" : "bg-slate-100")} />
                ))}
              </span>
              <span className="w-12 text-right text-[10px] text-slate-500">{d.limit} device{d.limit > 1 ? "s" : ""}</span>
              {step >= 1 && i === 2 ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : null}
            </div>
          ))}
        </div>
        <AnimatePresence>
          {step === 3 ? (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-[11px] text-red-600">
              <Monitor className="h-3.5 w-3.5" /> New sign-in blocked — desktop limit reached
            </motion.div>
          ) : null}
        </AnimatePresence>
      </DemoFrame>
    </div>
  );
}

/* ── Account security: 2FA, PIN, password policy, trusted devices ── */
export function SecuritySettingsDemo() {
  const { ref, step } = useLoop(4, 1400, 2600);
  const strength = [1, 2, 3, 4][step];
  return (
    <div ref={ref}>
      <DemoFrame title="Security" bodyClassName="min-h-[280px] space-y-2.5">
        <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-[12px]">
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Two-factor authentication</span>
          <Toggle on={step >= 1} />
        </div>
        <div className="rounded-xl bg-slate-50 px-3 py-2.5 text-[12px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2"><KeyRound className="h-4 w-4 text-[#0078d4]" /> Sign-in PIN</span>
            <span className="text-[10px] text-slate-500">6 digits</span>
          </div>
          <div className="mt-2 flex gap-1.5">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className={cn("flex h-7 flex-1 items-center justify-center rounded-md border text-sm transition-colors", i < (step + 1) * 2 - 1 ? "border-sky-500/50 bg-sky-500/10" : "border-slate-200")}>
                {i < (step + 1) * 2 - 1 ? "•" : ""}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 px-3 py-2.5 text-[12px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2"><Lock className="h-4 w-4 text-sky-600" /> Password policy</span>
            <span className={cn("text-[10px] font-bold", strength >= 4 ? "text-emerald-600" : strength >= 3 ? "text-amber-600" : "text-red-600")}>
              {["", "Weak", "Fair", "Good", "Strong"][strength]}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1">
            {[1, 2, 3, 4].map((b) => (
              <span key={b} className={cn("h-1.5 rounded-full transition-colors duration-500", b <= strength ? (strength >= 4 ? "bg-emerald-400" : strength >= 3 ? "bg-amber-400" : "bg-red-400") : "bg-slate-100")} />
            ))}
          </div>
          <p className="mt-1.5 text-[10px] text-slate-400">Min. length · upper · lower · number · special</p>
        </div>
        <div className="rounded-xl bg-slate-50 px-3 py-2.5 text-[11px]">
          <p className="mb-1.5 font-semibold">Where you&apos;re signed in</p>
          {[
            { icon: Laptop, d: "Windows app · this device", trusted: true },
            { icon: Smartphone, d: "iPhone · Mumbai", trusted: true },
            { icon: Globe, d: "Chrome · unknown location", trusted: false },
          ].map((s) => (
            <p key={s.d} className="flex items-center gap-2 py-0.5 text-slate-600">
              <s.icon className="h-3.5 w-3.5" /> <span className="flex-1">{s.d}</span>
              {s.trusted ? (
                <span className="text-emerald-600">Trusted</span>
              ) : (
                <span className={cn("rounded-full px-2 py-0.5 transition-colors", step === 3 ? "bg-red-500 text-white" : "bg-slate-100")}>{step === 3 ? "Signed out" : "Sign out"}</span>
              )}
            </p>
          ))}
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── General settings & per-module notifications ── */
export function GeneralSettingsDemo() {
  const { ref, step } = useLoop(4, 1300, 2400);
  const rows = [
    { label: "Read receipts in direct chats", on: true },
    { label: "Read receipts in group chats", on: step < 1 },
    { label: "Members can create groups", on: true },
    { label: "Invite outside guests to meetings", on: step >= 2 },
  ];
  const modules = [
    { label: "Connect (chats & calls)", on: true },
    { label: "Projects & Tasks", on: true },
    { label: "Attendance & Leaves", on: step < 3 },
    { label: "Announcements", on: true },
  ];
  return (
    <div ref={ref}>
      <DemoFrame title="General & Notifications" bodyClassName="min-h-[280px] grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Workspace</p>
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px]">
              <span>{r.label}</span>
              <Toggle on={r.on} />
            </div>
          ))}
          <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-2 text-[11px]">
            <span>Week starts on</span>
            <span className="rounded-full bg-sky-500/20 px-2 py-0.5 text-[#0078d4]">{step >= 3 ? "Sunday" : "Monday"}</span>
          </div>
        </div>
        <div className="space-y-1.5">
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Notifications</p>
          {modules.map((m) => (
            <div key={m.label} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px]">
              <span className="flex items-center gap-1.5">
                {m.on ? <Bell className="h-3 w-3 text-[#0078d4]" /> : <BellOff className="h-3 w-3 text-slate-400" />} {m.label}
              </span>
              <Toggle on={m.on} />
            </div>
          ))}
          <div className="rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] text-slate-500">Turn each module on or off — search to find one</div>
        </div>
      </DemoFrame>
    </div>
  );
}
