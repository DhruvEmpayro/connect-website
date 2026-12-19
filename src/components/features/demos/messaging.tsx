"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AtSign,
  Bell,
  CheckCheck,
  Copy,
  Eye,
  Forward,
  Hash,
  KeyRound,
  Lock,
  MessageSquareReply,
  Pencil,
  Pin,
  Radio,
  Smile,
  Sparkles,
  Star,
  Wand2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, DemoFrame, TypingDots, useLoop } from "./primitives";

const pop = {
  initial: { opacity: 0, y: 14, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0 },
  transition: { type: "spring" as const, stiffness: 320, damping: 26 },
};

/* ── Live channel conversation: typing → message → ticks → reaction ── */
const SCRIPT = [
  { who: "Aarav Mehta", i: 1, me: false, text: "Client approved the new onboarding flow 🎉" },
  { who: "You", i: 0, me: true, text: "Huge! @Priya can you share the final deck here?" },
  { who: "Priya Shah", i: 2, me: false, text: "Uploading now — Q4-launch.pdf" },
  { who: "You", i: 0, me: true, text: "Perfect. Let's do a 5-min huddle at 4 PM." },
];

export function ChatDemo() {
  const { ref, step } = useLoop(SCRIPT.length * 2 + 2, 1100, 2600);
  const shown = Math.min(SCRIPT.length, Math.floor(step / 2) + (step % 2));
  const typing = step % 2 === 0 && step / 2 < SCRIPT.length ? SCRIPT[step / 2] : null;
  const reacted = step >= SCRIPT.length * 2;

  return (
    <div ref={ref}>
      <DemoFrame
        title="# product-launch"
        right={
          <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> 12 online
          </span>
        }
        bodyClassName="min-h-[320px] space-y-3"
      >
        <AnimatePresence initial={false}>
          {SCRIPT.slice(0, shown).map((m, idx) => (
            <motion.div key={idx} {...pop} className={cn("flex items-end gap-2", m.me && "flex-row-reverse")}>
              {!m.me ? <Avatar name={m.who} i={m.i} size="sm" /> : null}
              <div className={cn("max-w-[78%]", m.me && "text-right")}>
                {!m.me ? <p className="mb-0.5 text-[10px] font-semibold text-slate-500">{m.who}</p> : null}
                <div
                  className={cn(
                    "relative inline-block rounded-2xl px-3.5 py-2 text-left text-[13px] leading-snug",
                    m.me ? "rounded-br-md bg-gradient-to-br from-[#0078d4] to-sky-500 text-white" : "rounded-bl-md bg-slate-100 text-slate-800",
                  )}
                >
                  {m.text.split(/(@\w+)/).map((part, k) =>
                    part.startsWith("@") ? (
                      <span key={k} className="rounded bg-slate-200 px-1 font-semibold">{part}</span>
                    ) : (
                      <span key={k}>{part}</span>
                    ),
                  )}
                  {idx === 0 && reacted ? (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 14 }}
                      className="absolute -right-2 -bottom-3 rounded-full border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] shadow-xs"
                    >
                      🔥 3
                    </motion.span>
                  ) : null}
                </div>
                {m.me ? (
                  <p className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-slate-400">
                    Seen <CheckCheck className="h-3 w-3 text-sky-400" />
                  </p>
                ) : null}
              </div>
            </motion.div>
          ))}
          {typing && !typing.me ? (
            <motion.div key={`t-${step}`} {...pop} className="flex items-end gap-2">
              <Avatar name={typing.who} i={typing.i} size="sm" />
              <TypingDots />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </DemoFrame>
    </div>
  );
}

/* ── Thread: replies stack in a side panel ── */
export function ThreadDemo() {
  const replies = ["Draft looks great", "Can we tweak slide 4?", "Done ✅ updated"];
  const { ref, step } = useLoop(replies.length + 1, 1200);
  return (
    <div ref={ref}>
      <DemoFrame title="Thread · Pricing proposal" bodyClassName="space-y-3 min-h-[260px]">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <Avatar name="Neha Rao" i={3} size="sm" />
            <span className="text-xs font-semibold">Neha Rao</span>
          </div>
          <p className="mt-1.5 text-[13px] text-slate-700">Sharing v2 of the pricing proposal — thoughts in thread 👇</p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-[#0078d4]">
            <MessageSquareReply className="h-3.5 w-3.5" /> {step} {step === 1 ? "reply" : "replies"}
            {step > 0 ? <span className="ml-1 rounded-full bg-[#0078d4] px-1.5 text-[9px] text-white">NEW</span> : null}
          </p>
        </div>
        <div className="ml-5 space-y-2 border-l border-sky-500/40 pl-4">
          <AnimatePresence>
            {replies.slice(0, step).map((r, i) => (
              <motion.div key={r} {...pop} className="flex items-center gap-2">
                <Avatar name={["Aarav M", "Priya S", "Neha R"][i]} i={i + 1} size="sm" />
                <span className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs">{r}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Poll: votes animate in ── */
export function PollDemo() {
  const opts = [
    { label: "Friday team lunch", votes: [2, 5, 8, 11] },
    { label: "Saturday offsite", votes: [1, 2, 4, 5] },
    { label: "Virtual game night", votes: [0, 1, 2, 3] },
  ];
  const { ref, step } = useLoop(4, 1000);
  const total = opts.reduce((s, o) => s + o.votes[step], 0) || 1;
  return (
    <div ref={ref}>
      <DemoFrame title="Poll · # team-culture" bodyClassName="space-y-3 min-h-[240px]">
        <p className="text-sm font-semibold">Where should we celebrate the launch? 🎉</p>
        {opts.map((o, i) => {
          const pct = Math.round((o.votes[step] / total) * 100);
          return (
            <div key={o.label} className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
              <motion.div
                className={cn("absolute inset-y-0 left-0", i === 0 ? "bg-sky-500/35" : "bg-slate-100")}
                animate={{ width: `${pct}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
              <div className="relative flex justify-between text-xs">
                <span className="font-medium">{o.label}</span>
                <span className="font-bold text-[#0078d4]">{pct}%</span>
              </div>
            </div>
          );
        })}
        <p className="text-[11px] text-slate-400">{total} votes · see who voted · admins control who can create polls</p>
      </DemoFrame>
    </div>
  );
}

/* ── Broadcast: one message fans out into private DMs ── */
export function BroadcastDemo() {
  const people = ["Sales · West", "Sales · North", "Field Ops", "Support", "Partners"];
  const { ref, step } = useLoop(people.length + 2, 600);
  return (
    <div ref={ref}>
      <DemoFrame title="Broadcast list · Regional leads" bodyClassName="min-h-[260px]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-[#0078d4] to-sky-500 p-3 text-[12px] font-medium">
            <Radio className="mb-1.5 h-4 w-4" />
            New price list is live from Monday. Please brief your teams.
          </div>
          <div className="flex flex-col gap-3">
            {people.map((_, i) => (
              <motion.span
                key={i}
                className="block h-0.5 w-10 origin-left rounded-full bg-sky-500"
                animate={{ scaleX: step > i ? 1 : 0, opacity: step > i ? 1 : 0.2 }}
              />
            ))}
          </div>
          <div className="space-y-2">
            {people.map((p, i) => (
              <motion.div
                key={p}
                animate={{ opacity: step > i ? 1 : 0.35, x: step > i ? 0 : -6 }}
                className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px]"
              >
                {p}
                {step > i ? <CheckCheck className="h-3.5 w-3.5 text-sky-400" /> : null}
              </motion.div>
            ))}
          </div>
        </div>
        <p className="mt-4 text-[11px] text-slate-400">Replies come back privately — no noisy group thread.</p>
      </DemoFrame>
    </div>
  );
}

/* ── Presence & custom status ── */
const STATUSES = [
  ["online", "online", "away", "busy"],
  ["online", "busy", "online", "online"],
  ["away", "online", "busy", "online"],
] as const;
export function PresenceDemo() {
  const { ref, step } = useLoop(3, 1700, 1700);
  const people = [
    { n: "Aarav Mehta", s: "In a client review · until 3 PM" },
    { n: "Priya Shah", s: "Focus time 🎧" },
    { n: "Rohan Iyer", s: "Commuting 🚆" },
    { n: "Neha Rao", s: "Available for quick calls" },
  ];
  return (
    <div ref={ref}>
      <DemoFrame title="People · Design team" bodyClassName="space-y-2 min-h-[240px]">
        {people.map((p, i) => {
          const st = STATUSES[step][i];
          return (
            <div key={p.n} className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2">
              <Avatar name={p.n} i={i + 1} status={st} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold">{p.n}</p>
                <p className="truncate text-[11px] text-slate-500">{p.s}</p>
              </div>
              <motion.span
                key={st}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                  st === "online" && "bg-emerald-500/15 text-emerald-600",
                  st === "away" && "bg-amber-500/15 text-amber-600",
                  st === "busy" && "bg-red-500/15 text-red-600",
                )}
              >
                {st === "busy" ? "DND" : st}
              </motion.span>
            </div>
          );
        })}
      </DemoFrame>
    </div>
  );
}

/* ── Message action menu cycling ── */
const ACTIONS = [
  { icon: Smile, label: "React" },
  { icon: MessageSquareReply, label: "Reply in thread" },
  { icon: Pencil, label: "Edit" },
  { icon: Forward, label: "Forward" },
  { icon: Pin, label: "Pin to chat" },
  { icon: Star, label: "Save" },
  { icon: Bell, label: "Remind me" },
  { icon: Copy, label: "Copy" },
  { icon: Eye, label: "Message info" },
];
export function MessageActionsDemo() {
  const { ref, step } = useLoop(ACTIONS.length, 900, 900);
  return (
    <div ref={ref}>
      <DemoFrame title="Every message, fully in your control" bodyClassName="min-h-[280px]">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <div className="rounded-2xl rounded-bl-md bg-slate-100 px-3.5 py-2.5 text-[13px]">
              Release notes for v4.2 are ready for review 📄
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={step}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-[11px] font-semibold text-[#0078d4]"
              >
                {(() => {
                  const A = ACTIONS[step];
                  return <A.icon className="h-3.5 w-3.5" />;
                })()}
                {ACTIONS[step].label}
              </motion.p>
          </AnimatePresence>
          </div>
          <div className="w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(15,42,92,0.45)]">
            {ACTIONS.map((a, i) => (
              <div
                key={a.label}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] transition-colors duration-300",
                  i === step ? "bg-[#0078d4] text-white" : "text-slate-600",
                )}
              >
                <a.icon className="h-3.5 w-3.5" /> {a.label}
              </div>
            ))}
          </div>
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── AI rephrase in the composer ── */
export function AiRephraseDemo() {
  const { ref, step } = useLoop(3, 1500, 2600);
  const before = "hey can u send the report asap its urgent";
  const after = "Hi! Could you please share the report at your earliest convenience? It's time-sensitive. Thank you!";
  return (
    <div ref={ref}>
      <DemoFrame title="Composer · AI rephrase" bodyClassName="min-h-[220px] space-y-3">
        <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-[13px]">
          <AnimatePresence mode="wait">
            <motion.p
              key={step === 2 ? "a" : "b"}
              initial={{ opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(6px)" }}
              className={step === 2 ? "text-slate-900" : "text-slate-500"}
            >
              {step === 2 ? after : before}
            </motion.p>
          </AnimatePresence>
          {step === 1 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 animate-shimmer rounded-2xl bg-[linear-gradient(110deg,transparent_30%,rgba(249,115,22,0.25)_50%,transparent_70%)] bg-[length:200%_100%]"
            />
          ) : null}
        </div>
        <div className="flex gap-2">
          {["Professional", "Friendly", "Shorter"].map((t, i) => (
            <span
              key={t}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold",
                i === 0 && step >= 1 ? "bg-gradient-to-r from-[#0078d4] to-sky-500 text-white" : "bg-slate-100 text-slate-600",
              )}
            >
              {i === 0 ? <Wand2 className="h-3 w-3" /> : null} {t}
            </span>
          ))}
        </div>
      </DemoFrame>
    </div>
  );
}

/* ── Activity feed ── */
const ACTIVITY = [
  { icon: AtSign, text: "Priya mentioned you in # design-review", tone: "text-[#0078d4]" },
  { icon: MessageSquareReply, text: "3 new replies on “Q4 roadmap”", tone: "text-sky-600" },
  { icon: Smile, text: "Aarav reacted 👍 to your message", tone: "text-amber-600" },
  { icon: Hash, text: "You were added to # launch-war-room", tone: "text-emerald-600" },
];
export function ActivityDemo() {
  const { ref, step } = useLoop(ACTIVITY.length + 1, 900);
  return (
    <div ref={ref}>
      <DemoFrame
        title="Activity"
        right={<span className="rounded-full bg-[#0078d4] px-2 text-[10px] font-bold text-white">{Math.min(step, ACTIVITY.length)}</span>}
        bodyClassName="space-y-2 min-h-[240px]"
      >
        <div className="mb-2 flex gap-1.5 text-[10px] font-semibold">
          {["All", "Mentions", "Threads", "Reactions", "Groups"].map((f, i) => (
            <span key={f} className={cn("rounded-full px-2.5 py-1", i === 0 ? "bg-white text-zinc-900" : "bg-slate-100 text-slate-500")}>
              {f}
            </span>
          ))}
        </div>
        <AnimatePresence>
          {ACTIVITY.slice(0, step).map((a) => (
            <motion.div key={a.text} {...pop} className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2 text-[12px]">
              <a.icon className={cn("h-4 w-4", a.tone)} /> {a.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </DemoFrame>
    </div>
  );
}

/* ── Encryption: ciphertext resolves into the message ── */
const PLAIN = "Q3 salary revisions are attached.";
const GLYPHS = "A9f$Kx2#Lq7@Zp0!mW4&";
export function EncryptionDemo() {
  const { ref, step } = useLoop(PLAIN.length + 1, 45, 2400);
  const text = PLAIN.split("")
    .map((ch, i) => (i < step || ch === " " ? ch : GLYPHS[(i * 7 + step) % GLYPHS.length]))
    .join("");
  return (
    <div ref={ref}>
      <DemoFrame
        dark
        title="Message protection"
        right={
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
            <Lock className="h-3 w-3" /> AES-256-GCM
          </span>
        }
        bodyClassName="space-y-4 min-h-[200px]"
      >
        <div className="flex items-center gap-3 text-[11px] text-zinc-400">
          <KeyRound className="h-4 w-4 text-orange-400" /> Encrypted in transit (TLS) · encrypted at rest
        </div>
        <p className="rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-[13px] tracking-wide text-orange-200">
          {text}
        </p>
        <div className="flex flex-wrap gap-2 text-[10px] font-semibold text-zinc-300">
          {["Workspace isolation", "2FA + sign-in PIN", "Device limits", "Platform access control"].map((t) => (
            <span key={t} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1">
              <Sparkles className="h-3 w-3 text-orange-400" /> {t}
            </span>
          ))}
        </div>
      </DemoFrame>
    </div>
  );
}
