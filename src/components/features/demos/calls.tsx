"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Crown,
  Hand,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  PhoneCall,
  PhoneIncoming,
  PhoneMissed,
  PhoneOff,
  UserCheck,
  UserMinus,
  Signal,
  Video,
  Wand2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, DemoFrame, Waveform, mmss, useLoop, useTicker } from "./primitives";

function ControlBar({ muted, sharing }: { muted?: boolean; sharing?: boolean }) {
  const btn = "inline-flex h-9 w-9 items-center justify-center rounded-full";
  return (
    <div className="mt-4 flex items-center justify-center gap-2.5">
      <span className={cn(btn, muted ? "bg-red-500/20 text-red-300" : "bg-white/10")}>
        {muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
      </span>
      <span className={cn(btn, "bg-white/10")}>
        <Video className="h-4 w-4" />
      </span>
      <span className={cn(btn, sharing ? "bg-orange-500 text-white" : "bg-white/10")}>
        <MonitorUp className="h-4 w-4" />
      </span>
      <span className={cn(btn, "bg-white/10")}>
        <MessageSquare className="h-4 w-4" />
      </span>
      <span className={cn(btn, "w-12 bg-red-500 text-white")}>
        <PhoneOff className="h-4 w-4" />
      </span>
    </div>
  );
}

/* ── 1:1 call: ringing → connected with live timer + noise suppression ── */
export function CallDemo() {
  const { ref, step } = useLoop(4, 1500, 5000);
  const { ref: tRef, n } = useTicker(12);
  const connected = step >= 1;
  return (
    <div ref={ref}>
      <div ref={tRef}>
        <DemoFrame
          title="Connect call"
          right={
            <span className="flex items-center gap-1 text-[10px] text-emerald-300">
              <Signal className="h-3.5 w-3.5" /> Excellent
            </span>
          }
          bodyClassName="min-h-[320px] flex flex-col items-center justify-center"
        >
          <div className="relative">
            {!connected ? (
              <>
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-orange-500/50" />
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-orange-500/30 [animation-delay:0.8s]" />
              </>
            ) : null}
            <div className={cn("relative rounded-full p-1", connected && "bg-gradient-to-br from-orange-500 to-amber-400")}>
              <Avatar name="Kavya Nair" i={4} size="lg" />
            </div>
          </div>
          <p className="mt-4 font-semibold">Kavya Nair</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={connected ? "c" : "r"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-1 flex items-center gap-1.5 text-xs text-zinc-400"
            >
              {connected ? (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {mmss(n)}
                </>
              ) : (
                <>
                  <PhoneCall className="h-3.5 w-3.5 animate-bounce text-orange-400" /> Ringing…
                </>
              )}
            </motion.p>
          </AnimatePresence>
          {connected ? <Waveform className="mt-4" active={step !== 2} /> : <div className="mt-4 h-6" />}
          {step >= 2 ? (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300"
            >
              <Wand2 className="h-3 w-3" /> Noise suppression removed keyboard noise
            </motion.span>
          ) : null}
          <ControlBar muted={step === 2} />
        </DemoFrame>
      </div>
    </div>
  );
}

/* ── Screen share with live annotation pen ── */
export function ScreenShareDemo() {
  const { ref, step } = useLoop(4, 1300, 2600);
  return (
    <div ref={ref}>
      <DemoFrame title="Priya is sharing her screen" bodyClassName="min-h-[320px]">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-orange-500/60 bg-zinc-100 p-3 text-zinc-900">
          <div className="flex gap-2">
            <div className="h-3 w-16 rounded bg-zinc-300" />
            <div className="h-3 w-10 rounded bg-zinc-200" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[60, 85, 40].map((h, i) => (
              <div key={i} className="flex h-20 items-end rounded-lg bg-white p-2 shadow-sm">
                <motion.div
                  className="w-full rounded bg-gradient-to-t from-orange-500 to-amber-300"
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 h-2 w-3/4 rounded bg-zinc-200" />
          <div className="mt-1.5 h-2 w-1/2 rounded bg-zinc-200" />
          <svg viewBox="0 0 300 170" className="pointer-events-none absolute inset-0 h-full w-full">
            <motion.path
              d="M150 40 C 200 20, 250 50, 235 95 C 220 135, 160 130, 150 95"
              fill="none"
              stroke="#ef4444"
              strokeWidth="4"
              strokeLinecap="round"
              animate={{ pathLength: step >= 1 ? 1 : 0 }}
              transition={{ duration: 1 }}
            />
            <motion.path
              d="M60 150 L 110 120"
              fill="none"
              stroke="#f97316"
              strokeWidth="4"
              strokeLinecap="round"
              animate={{ pathLength: step >= 2 ? 1 : 0 }}
              transition={{ duration: 0.6 }}
            />
          </svg>
          <span className="absolute top-2 right-2 rounded-full bg-red-500 px-2 py-0.5 text-[9px] font-bold text-white">● LIVE</span>
        </div>
        <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400">
          <span className="flex items-center gap-1.5">
            <Wand2 className="h-3.5 w-3.5 text-orange-400" /> Annotate on shared screen (desktop)
          </span>
          {step >= 3 ? <span className="text-emerald-300">Aarav: “Got it — fixing that bar” ✅</span> : null}
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Group call grid with active speaker + reactions + raise hand ── */
const PEOPLE = ["Aarav Mehta", "Priya Shah", "Rohan Iyer", "Neha Rao", "Kavya Nair", "Dev Patel"];
export function GroupCallDemo() {
  const { ref, step } = useLoop(6, 1100, 1100);
  const { ref: tRef, n } = useTicker(1834);
  return (
    <div ref={ref}>
      <div ref={tRef}>
        <DemoFrame
          title="Weekly all-hands"
          right={<span className="text-[11px] text-zinc-400">{PEOPLE.length} people · {mmss(n % 3600)}</span>}
          bodyClassName="min-h-[320px]"
        >
          <div className="grid grid-cols-3 gap-2">
            {PEOPLE.map((p, i) => {
              const speaking = step === i;
              return (
                <div
                  key={p}
                  className={cn(
                    "relative flex aspect-[4/3] flex-col items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 transition-all duration-300",
                    speaking ? "ring-2 ring-orange-400 ring-offset-2 ring-offset-zinc-950" : "ring-1 ring-white/5",
                  )}
                >
                  <Avatar name={p} i={i} />
                  <span className="mt-1 text-[9px] text-zinc-400">{p.split(" ")[0]}</span>
                  {speaking ? <Waveform bars={6} className="absolute right-1.5 bottom-1 h-3" /> : null}
                  {i === 3 && step >= 2 ? (
                    <motion.span
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="absolute top-1 right-1 rounded-full bg-amber-400 p-1 text-zinc-900"
                    >
                      <Hand className="h-3 w-3" />
                    </motion.span>
                  ) : null}
                  <AnimatePresence>
                    {i === (step + 2) % PEOPLE.length ? (
                      <motion.span
                        key={`r-${step}`}
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: -26, opacity: [0, 1, 0] }}
                        transition={{ duration: 1.1 }}
                        className="absolute bottom-2 text-lg"
                      >
                        {["👏", "🎉", "❤️", "😂", "🔥", "👍"][step]}
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <ControlBar />
        </DemoFrame>
      </div>
    </div>
  );
}

/* ── Host controls: approve guest, remove, hand over ── */
export function HostControlsDemo() {
  const { ref, step } = useLoop(4, 1500, 2200);
  const events = [
    { icon: UserCheck, text: "Approved Rahul (guest) from the lobby", tone: "text-emerald-300" },
    { icon: UserMinus, text: "Removed a participant from the call", tone: "text-red-300" },
    { icon: Crown, text: "Host handed over to Priya Shah", tone: "text-amber-300" },
  ];
  return (
    <div ref={ref}>
      <DemoFrame title="Host controls" bodyClassName="min-h-[260px] space-y-3">
        <AnimatePresence>
          {step === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex items-center justify-between rounded-xl border border-orange-500/40 bg-orange-500/10 px-3 py-2.5 text-[12px]"
            >
              <span>Rahul (guest) wants to join</span>
              <span className="flex gap-1.5">
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px]">Deny</span>
                <span className="rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-bold">Admit</span>
              </span>
            </motion.div>
          ) : null}
        </AnimatePresence>
        {events.slice(0, step).map((e) => (
          <motion.div
            key={e.text}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2 text-[12px]"
          >
            <e.icon className={cn("h-4 w-4", e.tone)} /> {e.text}
          </motion.div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-semibold text-zinc-300">
          {["Raise hand", "End for everyone", "People drawer", "In-call thread", "Reconnect overlay"].map((t) => (
            <span key={t} className="rounded-full bg-white/10 px-2.5 py-1">{t}</span>
          ))}
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Call history with missed-call recovery ── */
export function CallHistoryDemo() {
  const { ref, step } = useLoop(3, 1500, 2400);
  const rows = [
    { icon: PhoneMissed, who: "Dev Patel", meta: "Missed · 2m ago", tone: "text-red-400" },
    { icon: PhoneIncoming, who: "Neha Rao", meta: "Video · 14:02", tone: "text-emerald-300" },
    { icon: PhoneCall, who: "Design team", meta: "Group · 32:45", tone: "text-sky-300" },
  ];
  return (
    <div ref={ref}>
      <DemoFrame title="Calls" bodyClassName="min-h-[240px] space-y-2">
        {rows.map((r, i) => (
          <div key={r.who} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors", i === 0 && step >= 1 ? "bg-orange-500/15" : "bg-white/5")}>
            <Avatar name={r.who} i={i + 2} size="sm" />
            <div className="flex-1">
              <p className="text-[13px] font-semibold">{r.who}</p>
              <p className={cn("flex items-center gap-1 text-[11px]", r.tone)}>
                <r.icon className="h-3 w-3" /> {r.meta}
              </p>
            </div>
            {i === 0 ? (
              <motion.span
                animate={step >= 1 ? { scale: [1, 1.15, 1] } : {}}
                transition={{ repeat: step >= 1 ? Infinity : 0, duration: 1 }}
                className="rounded-full bg-orange-500 px-3 py-1 text-[10px] font-bold"
              >
                {step >= 2 ? "Calling…" : "Call back"}
              </motion.span>
            ) : null}
          </div>
        ))}
      </DemoFrame>
    </div>
  );
}

/* ── Background blur / virtual backgrounds ── */
export function BackgroundDemo() {
  const { ref, step } = useLoop(3, 1600, 1600);
  const modes = ["Off", "Blur", "Virtual"];
  return (
    <div ref={ref}>
      <DemoFrame title="Background effects" bodyClassName="min-h-[260px]">
        <div className="relative aspect-video overflow-hidden rounded-xl">
          <div
            className={cn(
              "absolute inset-0 transition-all duration-700",
              step === 0 && "bg-[linear-gradient(135deg,#78716c,#a8a29e_40%,#57534e)]",
              step === 1 && "bg-[linear-gradient(135deg,#78716c,#a8a29e_40%,#57534e)] blur-md scale-110",
              step === 2 && "bg-[radial-gradient(circle_at_30%_30%,#fb923c,#f97316_30%,#7c2d12)]",
            )}
          />
          {step === 0 ? (
            <div className="absolute inset-0">
              <div className="absolute top-4 left-5 h-10 w-16 rounded bg-zinc-700/70" />
              <div className="absolute right-6 bottom-6 h-14 w-8 rounded bg-zinc-800/60" />
            </div>
          ) : null}
          <div className="absolute bottom-0 left-1/2 h-3/4 w-1/3 -translate-x-1/2 rounded-t-full bg-zinc-900" />
          <div className="absolute bottom-[52%] left-1/2 h-14 w-14 -translate-x-1/2 rounded-full bg-amber-200" />
        </div>
        <div className="mt-3 flex justify-center gap-2">
          {modes.map((m, i) => (
            <span
              key={m}
              className={cn("rounded-full px-3 py-1 text-[11px] font-semibold transition-colors", i === step ? "bg-orange-500 text-white" : "bg-white/10 text-zinc-400")}
            >
              {m}
            </span>
          ))}
        </div>
      </DemoFrame>
    </div>
  );
}

