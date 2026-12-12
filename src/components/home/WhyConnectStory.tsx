"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AtSign,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileX2,
  Mail,
  MessageCircle,
  MessagesSquare,
  PhoneCall,
  PhoneMissed,
  Pin,
  XCircle,
} from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

type Step = { time: string; icon: typeof Mail; where: string; text: string; result: string };

/** Illustrative scenario: one everyday question, answered two ways. */
const SCATTERED: Step[] = [
  { time: "9:02", icon: MessageCircle, where: "Personal chat", text: "Riya asks “Which proposal file is final?”", result: "Buried under 42 unread messages" },
  { time: "9:40", icon: PhoneMissed, where: "Phone call", text: "She calls Aman — he's in a meeting", result: "Missed call · nothing written down" },
  { time: "10:15", icon: Mail, where: "Email", text: "She emails the whole team", result: "“Re: Re: Fwd:” — 3 different answers" },
  { time: "11:30", icon: FileX2, where: "Random folder", text: "She guesses and sends Proposal_v2.pdf", result: "Wrong file sent to the client" },
];

const CONNECTED: Step[] = [
  { time: "9:02", icon: AtSign, where: "# client-acme", text: "Riya asks and @mentions Aman", result: "Aman gets notified instantly" },
  { time: "9:03", icon: Pin, where: "Thread reply", text: "Aman replies with Proposal_Final.pdf", result: "Pinned in the chat for everyone" },
  { time: "9:05", icon: PhoneCall, where: "1-click call", text: "Quick 2-min call from the same chat", result: "Call saved in call history" },
  { time: "9:08", icon: FileCheck2, where: "Done", text: "Riya sends the right file + sets a reminder", result: "Client happy · follow-up tracked" },
];

const STEP_MS = 1300;

export function WhyConnectStory({
  unified,
  reduce,
  onFix,
}: {
  unified: boolean;
  reduce: boolean;
  onFix: () => void;
}) {
  const steps = unified ? CONNECTED : SCATTERED;
  const [shown, setShown] = useState(reduce ? steps.length : 0);

  // Parent remounts this per mode (key), so the story replays from the start
  useEffect(() => {
    if (reduce) return;
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= steps.length) clearInterval(t);
    }, STEP_MS);
    return () => clearInterval(t);
  }, [reduce, steps.length]);

  const done = reduce || shown >= steps.length;
  const lastTime = done ? steps[steps.length - 1].time : shown > 0 ? steps[Math.min(shown, steps.length) - 1].time : "9:02";

  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-5 transition-colors duration-500 sm:p-6",
        unified
          ? "border-white/10 bg-zinc-950 text-white shadow-[0_36px_80px_-30px_rgba(9,9,11,0.55)]"
          : "border-rose-200/80 bg-white text-navy shadow-[0_30px_70px_-32px_rgba(244,63,94,0.2)]",
      )}
    >
      {/* The question everyone recognises */}
      <div className={cn("flex items-start justify-between gap-3 border-b pb-4", unified ? "border-white/10" : "border-rose-100")}>
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-sm font-bold text-white">
            R
          </span>
          <div>
            <p className={cn("text-[11px] font-semibold tracking-[0.12em] uppercase", unified ? "text-orange-300" : "text-rose-500")}>
              {unified ? "Same question, with Connect" : "One simple question, the old way"}
            </p>
            <p className="text-sm font-bold sm:text-base">“Which proposal file is final?”</p>
          </div>
        </div>
        <div
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold tabular-nums",
            unified ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-50 text-rose-600",
          )}
          aria-label={`Clock ${lastTime}`}
        >
          <Clock className={cn("h-3.5 w-3.5", !done && "animate-spin [animation-duration:3s]")} />
          {lastTime} AM
        </div>
      </div>

      {/* Step-by-step timeline */}
      <ol className="relative mt-4 space-y-2.5">
        <span
          aria-hidden
          className={cn("absolute top-3 bottom-3 left-[19px] w-px", unified ? "bg-white/10" : "bg-rose-100")}
        />
        {steps.map((s, i) => {
          const visible = reduce || i < shown;
          const Icon = s.icon;
          return (
            <motion.li
              key={`${unified}-${s.time}`}
              initial={false}
              animate={{ opacity: visible ? 1 : 0.18, x: visible ? 0 : 8 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative flex gap-3"
            >
              <span
                className={cn(
                  "relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500",
                  unified
                    ? visible ? "border-emerald-400/60 bg-[#0a231d] text-emerald-300" : "border-white/10 bg-zinc-900 text-zinc-600"
                    : visible ? "border-rose-300 bg-rose-50 text-rose-600" : "border-rose-100 bg-white text-zinc-300",
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div
                className={cn(
                  "min-w-0 flex-1 rounded-2xl border px-3.5 py-2.5",
                  unified ? "border-white/10 bg-white/[0.04]" : "border-zinc-100 bg-zinc-50/70",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className={cn("text-[11px] font-bold tracking-wide uppercase", unified ? "text-zinc-400" : "text-zinc-500")}>
                    {s.time} · {s.where}
                  </p>
                  {visible ? (
                    unified ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    )
                  ) : null}
                </div>
                <p className="mt-0.5 text-[13px] font-semibold">{s.text}</p>
                <p className={cn("text-xs", unified ? "text-emerald-300/90" : "text-rose-600")}>→ {s.result}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>

      {/* Outcome */}
      <div className="mt-auto min-h-[60px] pt-4">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key={unified ? "win" : "lose"}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className={cn(
                "flex items-center justify-between gap-3 rounded-2xl border px-4 py-3",
                unified
                  ? "border-orange-500/30 bg-gradient-to-r from-orange-500/15 to-amber-500/10"
                  : "border-rose-200 bg-rose-50",
              )}
            >
              <div className="flex items-center gap-3">
                {unified ? (
                  <MessagesSquare className="h-6 w-6 shrink-0 text-orange-400" />
                ) : (
                  <Clock className="h-6 w-6 shrink-0 text-rose-500" />
                )}
                <div>
                  <p className={cn("heading-display text-lg font-extrabold", unified ? "text-white" : "text-rose-700")}>
                    {unified ? "Answered in 6 minutes" : "2½ hours lost"}
                  </p>
                  <p className={cn("text-xs", unified ? "text-zinc-400" : "text-rose-600")}>
                    {unified ? "Right file · whole team has the history" : "…and the client got the wrong file"}
                  </p>
                </div>
              </div>
              {!unified ? (
                <button
                  type="button"
                  onClick={onFix}
                  className="shrink-0 cursor-pointer rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-zinc-800"
                >
                  See it with Connect →
                </button>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      <p className={cn("mt-2 text-center text-[10px]", unified ? "text-zinc-600" : "text-zinc-400")}>Example scenario</p>
    </div>
  );
}
