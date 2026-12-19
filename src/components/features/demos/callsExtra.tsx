"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AudioLines,
  Camera,
  Check,
  Hand,
  Headphones,
  Heart,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  SmilePlus,
  ThumbsUp,
  Users,
  Video,
  Volume2,
  WifiOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, DemoFrame, Waveform, mmss, useLoop, useTicker, WebcamPerson, WebcamRoom } from "./primitives";

/* ── Signal bars used by the network demo ── */
function SignalBars({ level }: { level: 0 | 1 | 2 | 3 | 4 }) {
  const tone = level >= 3 ? "bg-emerald-400" : level === 2 ? "bg-amber-400" : "bg-red-400";
  return (
    <span className="flex h-4 items-end gap-[2px]" aria-label={`Signal ${level} of 4`}>
      {[1, 2, 3, 4].map((b) => (
        <span
          key={b}
          className={cn("w-[3px] rounded-sm transition-colors duration-500", b <= level ? tone : "bg-slate-200/70")}
          style={{ height: `${b * 25}%` }}
        />
      ))}
    </span>
  );
}

/* ── Network resilience: strong → weak → dropped (overlay) → resumed ── */
export function ReconnectDemo() {
  const { ref, step } = useLoop(4, 1600, 2600);
  const { ref: tRef, n } = useTicker(754);
  const level = ([4, 2, 0, 4] as const)[step];
  const label = ["Excellent connection", "Weak network — adjusting quality", "Connection lost", "Back online — call resumed"][step];
  const tone = ["text-emerald-600", "text-amber-600", "text-red-600", "text-emerald-600"][step];

  return (
    <div ref={ref}>
      <div ref={tRef}>
        <DemoFrame
          title="Network resilience"
          right={
            <span className="flex items-center gap-2 text-[11px] text-slate-500">
              <SignalBars level={level} /> {mmss(n)}
            </span>
          }
          bodyClassName="min-h-[260px]"
        >
          <div className="relative grid grid-cols-2 gap-2.5">
            {["Priya Shah", "You"].map((p, i) => (
              <div
                key={p}
                className={cn(
                  "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 transition-[filter] duration-500",
                  step === 1 && i === 0 && "blur-[1.5px]",
                  step === 2 && "blur-[3px] grayscale",
                )}
              >
                <Avatar name={p} i={i + 1} size="lg" />
                <span className="absolute bottom-1.5 left-2 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-white">{p}</span>
              </div>
            ))}

            <AnimatePresence>
              {step === 2 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-zinc-950/75 backdrop-blur-sm"
                >
                  <WifiOff className="h-7 w-7 text-red-600" />
                  <p className="text-sm font-bold">Reconnecting…</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Loader2 className="h-3 w-3 animate-spin" /> Your call is kept open — no need to rejoin
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
            <AnimatePresence mode="wait">
              <motion.span
                key={step}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className={cn("text-[12px] font-semibold", tone)}
              >
                {label}
              </motion.span>
            </AnimatePresence>
            <SignalBars level={level} />
          </div>

          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            {["Strong", "Weak", "Dropped", "Resumed"].map((s, i) => (
              <span
                key={s}
                className={cn(
                  "rounded-full py-1 text-center text-[10px] font-semibold transition-colors",
                  i === step ? "bg-[#0078d4] text-white" : i < step ? "bg-slate-100 text-slate-600" : "bg-slate-50 text-slate-400",
                )}
              >
                {s}
              </span>
            ))}
          </div>
        </DemoFrame>
      </div>
    </div>
  );
}

/* ── Pre-join: camera preview + device picker before entering ── */
export function PreJoinDemo() {
  const { ref, step } = useLoop(4, 1400, 2400);
  const micOn = step >= 1;
  const camOn = step >= 2;
  return (
    <div ref={ref}>
      <DemoFrame title="Ready to join?" bodyClassName="min-h-[260px]">
        <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900">
            {camOn ? (
              <motion.div initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="absolute inset-0">
                <WebcamRoom />
                <WebcamPerson />
              </motion.div>
            ) : (
              <span className="flex flex-col items-center gap-1 text-[11px] text-slate-400">
                <Camera className="h-5 w-5" /> Camera is off
              </span>
            )}
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
              <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full", micOn ? "bg-slate-200/70 text-slate-700" : "bg-red-500 text-white")}>
                {micOn ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
              </span>
              <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full", camOn ? "bg-slate-200/70 text-slate-700" : "bg-red-500 text-white")}>
                <Video className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
          <div className="space-y-1.5 text-[11px]">
            {[
              { icon: Camera, label: "HD Webcam", on: camOn },
              { icon: Mic, label: "Headset mic", on: micOn },
              { icon: Headphones, label: "Headset speaker", on: true },
            ].map((d) => (
              <div key={d.label} className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2">
                <d.icon className="h-3.5 w-3.5 text-[#0078d4]" />
                <span className="flex-1 truncate">{d.label}</span>
                {d.on ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : null}
              </div>
            ))}
            <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2">
              <Volume2 className="h-3.5 w-3.5 text-slate-500" />
              <Waveform bars={14} active={micOn} className="h-3" />
            </div>
          </div>
        </div>
        <motion.div
          animate={step === 3 ? { scale: [1, 1.04, 1] } : {}}
          transition={{ duration: 0.6 }}
          className={cn(
            "mt-3 rounded-xl py-2.5 text-center text-sm font-bold transition-colors",
            step === 3 ? "bg-emerald-500 text-white" : "bg-[#0078d4] text-white",
          )}
        >
          {step === 3 ? "Joined — 4 people in the call" : "Join now"}
        </motion.div>
      </DemoFrame>
    </div>
  );
}

/* ── Incoming call: ring on every device, accept / decline ── */
export function IncomingCallDemo() {
  const { ref, step } = useLoop(3, 1800, 2200);
  return (
    <div ref={ref}>
      <DemoFrame title="Incoming call" bodyClassName="min-h-[260px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {step < 2 ? (
            <motion.div key="ring" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
              <span className="relative">
                <span className="absolute inset-0 animate-ping rounded-full bg-sky-500/30" />
                <Avatar name="Neha Rao" i={2} size="lg" />
              </span>
              <p className="mt-3 text-sm font-bold">Neha Rao</p>
              <p className="text-[11px] text-slate-500">Video call · ringing on desktop, web & phone</p>
              <div className="mt-4 flex gap-6">
                <span className="flex flex-col items-center gap-1 text-[10px] text-slate-500">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-red-500 text-white shadow-[0_10px_22px_-10px_rgba(239,68,68,0.8)]"><PhoneOff className="h-5 w-5" /></span>
                  Decline
                </span>
                <motion.span
                  animate={step === 1 ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 0.9 }}
                  className="flex flex-col items-center gap-1 text-[10px] text-slate-500"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_10px_22px_-10px_rgba(16,185,129,0.8)]"><Phone className="h-5 w-5" /></span>
                  Accept
                </motion.span>
              </div>
            </motion.div>
          ) : (
            <motion.div key="on" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="w-full space-y-2">
              <div className="flex items-center gap-2 rounded-xl bg-emerald-500/15 px-3 py-2.5 text-[12px] text-emerald-600">
                <Check className="h-4 w-4" /> Answered on desktop — other devices stop ringing
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-[12px] text-slate-600">
                <Phone className="h-4 w-4 text-[#0078d4]" /> Missed it? You get a missed-call notification + call back
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DemoFrame>
    </div>
  );
}

/* ── In-call collaboration: reactions, raise hand, chat drawer, people ── */
export function InCallToolsDemo() {
  const { ref, step } = useLoop(4, 1500, 2400);
  const people = ["Priya Shah", "Dev Patel", "Neha Rao", "Aman Gupta"];
  return (
    <div ref={ref}>
      <DemoFrame title="Team sync · 4 people" bodyClassName="min-h-[270px]">
        <div className="grid grid-cols-[1fr_auto] gap-2.5">
          <div className="relative grid grid-cols-2 gap-2">
            {people.map((p, i) => (
              <div key={p} className="relative flex aspect-[4/3] items-center justify-center rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900">
                <Avatar name={p} i={i} />
                {i === 1 && step >= 1 ? (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-1 right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-zinc-900">
                    <Hand className="h-3 w-3" />
                  </motion.span>
                ) : null}
              </div>
            ))}
            <AnimatePresence>
              {step === 0
                ? [Heart, ThumbsUp, SmilePlus].map((I, k) => (
                    <motion.span
                      key={k}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: [0, 1, 0], y: -50 }}
                      transition={{ duration: 1.4, delay: k * 0.2 }}
                      className="absolute bottom-2 text-[#0078d4]"
                      style={{ left: `${25 + k * 20}%` }}
                    >
                      <I className="h-5 w-5" />
                    </motion.span>
                  ))
                : null}
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            {step >= 2 ? (
              <motion.div
                key={step === 2 ? "chat" : "people"}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="w-[118px] space-y-1.5 rounded-lg bg-slate-50 p-2 text-[10px]"
              >
                {step === 2 ? (
                  <>
                    <p className="font-bold text-slate-600">Call chat</p>
                    <p className="rounded-md bg-slate-100 px-1.5 py-1">Dev: sharing the deck link</p>
                    <p className="rounded-md bg-sky-500/30 px-1.5 py-1">You: got it 👍</p>
                    <p className="text-slate-400">Saved to the chat after the call</p>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-slate-600">People (4)</p>
                    {people.map((p, i) => (
                      <p key={p} className="flex items-center justify-between">
                        <span className="truncate">{p.split(" ")[0]}</span>
                        {i === 1 ? <Hand className="h-3 w-3 text-amber-500" /> : <Mic className="h-3 w-3 text-slate-400" />}
                      </p>
                    ))}
                  </>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2">
          {[
            { icon: SmilePlus, on: step === 0, label: "React" },
            { icon: Hand, on: step === 1, label: "Raise hand" },
            { icon: MessageSquare, on: step === 2, label: "Chat" },
            { icon: Users, on: step === 3, label: "People" },
          ].map((b) => (
            <span
              key={b.label}
              className={cn(
                "flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-semibold transition-colors",
                b.on ? "bg-[#0078d4] text-white" : "bg-slate-100 text-slate-500",
              )}
            >
              <b.icon className="h-3.5 w-3.5" /> {b.label}
            </span>
          ))}
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Noise suppression: noisy input → clean voice ── */
export function NoiseSuppressionDemo() {
  const { ref, step } = useLoop(2, 2200, 2600);
  const clean = step === 1;
  return (
    <div ref={ref}>
      <DemoFrame title="Noise suppression" bodyClassName="min-h-[240px] space-y-3">
        {[
          { label: "What your mic hears", sub: "Voice + fan + keyboard + traffic", noisy: true },
          { label: "What your team hears", sub: clean ? "Just your voice" : "Filtering…", noisy: false },
        ].map((row) => (
          <div key={row.label} className="rounded-xl bg-slate-50 p-3">
            <div className="mb-2 flex items-center justify-between text-[11px]">
              <span className="font-semibold">{row.label}</span>
              <span className={cn(row.noisy ? "text-red-600" : clean ? "text-emerald-600" : "text-amber-600")}>{row.sub}</span>
            </div>
            <span className="flex h-10 items-center gap-[2px]">
              {Array.from({ length: 40 }, (_, i) => {
                const voice = i % 9 < 5;
                const h = row.noisy || !clean ? 25 + ((i * 53) % 75) : voice ? 35 + ((i * 37) % 60) : 6;
                return (
                  <span
                    key={i}
                    className={cn(
                      "w-[3px] rounded-full transition-all duration-700",
                      row.noisy ? (voice ? "bg-sky-500" : "bg-red-400/70") : clean ? (voice ? "bg-emerald-400" : "bg-slate-200/70") : "bg-amber-400/70",
                    )}
                    style={{ height: `${h}%` }}
                  />
                );
              })}
            </span>
          </div>
        ))}
        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <AudioLines className="h-3.5 w-3.5 text-[#0078d4]" /> Always on — nothing to switch on before a call
        </p>
      </DemoFrame>
    </div>
  );
}
