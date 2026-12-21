"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCheck,
  KeyRound,
  Lock,
  Radio,
  Sparkles,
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
