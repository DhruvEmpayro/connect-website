"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Av, Bubble, ChatColumn, ChatHeader, Composer, COMPOSER_TOOLS, DayDivider, GroupAv, Tick, type Who } from "./chatKit";
import { useLoop } from "./primitives";
import { Typed } from "./richChat";
import { FillPage } from "./shell";

/*
 * Composer features drawn after Connect-Frontend:
 *  - AiImproveDemo: "Improve with AI" (ComposerAiEnhanceMenu) — the sparkle button, the
 *    "Ai · Improve message" menu with Clearer and Professional, the spinner while it works,
 *    and the rewrite landing in the composer in place (Ctrl+Z to undo).
 *  - PollDemo: "Create a Poll" (ChatPollModal + ChatPollSettings), the poll card in chat
 *    (ChatPollCard) as votes come in, and "Poll Results" (ChatPollVotesModal).
 */

const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Improve with AI                                                     */
/* ------------------------------------------------------------------ */

const AI_MODES = [
  { id: "rephrase", label: "Clearer", icon: "lucide:sparkles", chip: "from-violet-500 to-fuchsia-500 shadow-fuchsia-500/30" },
  { id: "professional", label: "Professional", icon: "lucide:wand-sparkles", chip: "from-sky-500 to-indigo-600 shadow-sky-500/30" },
];

/** Two rounds: a rushed note made Professional (greets Priya by name), then a ramble made Clearer. */
const ROUNDS = [
  {
    mode: 1,
    draft: "hey can u send the report asap its urgent, client call at 4 😬",
    result: "Hi Priya, could you please share the report as soon as possible? It's needed before the client call at 4 PM 😬 Thank you!",
  },
  {
    mode: 0,
    draft: "so basically the deploy got delayed bc staging was down and also qa didnt finish so maybe tmrw @Rahul",
    result: "The deploy is delayed: staging was down and QA isn't finished yet. We'll likely ship tomorrow — @Rahul, can you confirm?",
  },
];

function AiMenu({ hi }: { hi: number | null }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.96 }}
      transition={{ duration: 0.22, ease: EASE }}
      style={{ transformOrigin: "bottom left" }}
      className="absolute bottom-[46px] left-[136px] z-30 w-[11.5rem] overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1 shadow-[0_10px_28px_-8px_rgba(15,23,42,0.3)]"
    >
      <div className="mb-0.5 flex items-center gap-1 px-2 py-1">
        <Icon icon="mdi:creation" className="text-[13px] text-sky-500" aria-hidden />
        <span className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600 bg-clip-text text-[11.5px] font-bold tracking-wide text-transparent">Ai</span>
        <span className="text-[10.5px] font-medium text-slate-400">Improve message</span>
      </div>
      <div className="flex flex-col gap-0.5">
        {AI_MODES.map((m, i) => (
          <span key={m.id} className={cn("relative flex w-full items-center gap-2 rounded-xl px-1.5 py-1.5 transition-colors", hi === i && "bg-sky-50")}>
            <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm", m.chip)}>
              <Icon icon={m.icon} className="text-[13px]" aria-hidden />
            </span>
            <span className={cn("text-[12.5px] font-semibold", hi === i ? "text-indigo-700" : "text-slate-800")}>{m.label}</span>
            {hi === i ? (
              <motion.span initial={{ opacity: 0, x: 8, y: 8 }} animate={{ opacity: 1, x: 0, y: 0 }} className="absolute right-2 text-slate-900">
                <Icon icon="mdi:cursor-default" className="text-[15px]" aria-hidden />
              </motion.span>
            ) : null}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/?01✦▓▒░";

/** The rewrite decodes in: a wave of scrambled glyphs sweeps left to right and resolves into the new message. */
function DecodeText({ text, duration = 1000 }: { text: string; duration?: number }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const v = Math.min(1, (now - t0) / duration);
      setP(v);
      if (v < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, duration]);

  if (p >= 1) return <Mentions text={text} />;
  const done = Math.floor(p * text.length);
  const frame = Math.floor(p * 70);
  const WAVE = 12;
  const scrambled = Array.from(text.slice(done, done + WAVE), (c, i) =>
    c === " " ? " " : GLYPHS[(i * 7 + frame * 13 + done) % GLYPHS.length],
  ).join("");
  return (
    <span>
      {text.slice(0, done)}
      <span className="font-semibold text-violet-500 [text-shadow:0_0_8px_rgba(139,92,246,0.7)]">{scrambled}</span>
      <span className="text-transparent">{text.slice(done + WAVE)}</span>
    </span>
  );
}

/** While AI works the draft glitches (RGB split, jitter), then gets sucked into the orb at the centre. */
function SuckText({ text }: { text: string }) {
  return (
    <motion.span
      className="block origin-center"
      animate={{
        scaleX: [1, 1.04, 0],
        scaleY: [1, 1, 0.15],
        opacity: [1, 1, 0],
        filter: ["blur(0px)", "blur(0px)", "blur(6px)"],
        textShadow: [
          "0 0 0 rgba(0,0,0,0)",
          "2px 0 rgba(217,70,239,0.9), -2px 0 rgba(14,165,233,0.9)",
          "5px 0 rgba(217,70,239,0.9), -5px 0 rgba(14,165,233,0.9)",
        ],
        x: [0, -2, 2, -1, 1, 0],
      }}
      transition={{ duration: 1.1, times: [0, 0.35, 1], ease: "easeIn", x: { duration: 0.3, repeat: 3 } }}
    >
      <Mentions text={text} />
    </motion.span>
  );
}

/** AI core: a spinning conic orb with rings collapsing into it, pulling the draft in. */
function AiOrb() {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-x-3 top-[38px] bottom-2.5 z-40 flex items-center justify-center"
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <motion.span
        className="relative flex h-14 w-14 items-center justify-center"
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: [0, 1.25, 1], rotate: 0 }}
        exit={{ scale: 3.2, opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        {[0, 1, 2].map((r) => (
          <motion.span
            key={r}
            className="absolute inset-0 rounded-full border-2 border-violet-400"
            initial={{ scale: 3, opacity: 0 }}
            animate={{ scale: [3, 1], opacity: [0, 0.9, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: r * 0.27, ease: "easeIn" }}
          />
        ))}
        <motion.span
          className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#0ea5e9,#d946ef,#f59e0b,#8b5cf6)] shadow-[0_0_40px_14px_rgba(139,92,246,0.55)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
        <motion.span
          className="absolute inset-[5px] rounded-full bg-white"
          animate={{ scale: [1, 0.82, 1] }}
          transition={{ duration: 0.4, repeat: Infinity }}
        />
        <Icon icon="mdi:creation" className="relative text-[22px] text-violet-600" />
      </motion.span>
    </motion.span>
  );
}

/** The orb bursts: two shockwave rings blast out across the composer. */
function Shockwave() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-3 top-[38px] bottom-2.5 z-40 flex items-center justify-center">
      {[0, 1].map((r) => (
        <motion.span
          key={r}
          className={cn("absolute h-14 w-14 rounded-full border-[3px]", r ? "border-sky-400" : "border-fuchsia-400")}
          initial={{ scale: 0.6, opacity: 1 }}
          animate={{ scale: 10, opacity: 0 }}
          transition={{ duration: 0.9, delay: r * 0.12, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </span>
  );
}

export function AiImproveDemo() {
  // Per round: 0 typing · 1 open menu · 2 pick · 3 working · 4 rewritten · 5 sent
  const { ref, step } = useLoop(12, 1500, 1500);
  const round = ROUNDS[step < 6 ? 0 : 1];
  const s = step % 6;
  const working = s === 3;
  const aiActive = s === 1 || s === 2 || working;
  const sentFirst = step >= 5;

  const tools: ReactNode = COMPOSER_TOOLS.map((icon) =>
    icon === "mdi:creation" ? (
      <motion.span
        key={icon}
        className={cn("relative flex h-[24px] w-[24px] items-center justify-center rounded-md", aiActive ? "bg-sky-100 text-[#0078d4]" : "text-slate-500")}
        animate={s === 0 ? { scale: [1, 1.15, 1] } : { scale: 1 }}
        transition={{ duration: 1.2, repeat: s === 0 ? Infinity : 0 }}
      >
        {working ? (
          <motion.span
            className="flex text-fuchsia-500"
            animate={{ rotate: 360, scale: [1, 1.35, 1] }}
            transition={{ rotate: { duration: 0.8, repeat: Infinity, ease: "linear" }, scale: { duration: 0.5, repeat: Infinity } }}
          >
            <Icon icon={icon} aria-hidden />
          </motion.span>
        ) : (
          <Icon icon={icon} aria-hidden />
        )}
      </motion.span>
    ) : (
      <Icon key={icon} icon={icon} aria-hidden />
    ),
  );

  return (
    <FillPage label="Improve with AI · Priya Shah">
      <div ref={ref} className="relative flex min-h-0 flex-1">
        <ChatColumn
          header={
            <ChatHeader
              title="Priya Shah"
              sub={<span className="font-medium text-emerald-600">Online</span>}
              avatar={<Av who="priya" size={32} dot="#22c55e" />}
            />
          }
          composer={
            <Composer
              tools={tools}
              above={
                <>
                  <AnimatePresence>{s === 1 || s === 2 ? <AiMenu key="menu" hi={s === 2 ? round.mode : null} /> : null}</AnimatePresence>
                  <AnimatePresence>{working ? <AiOrb key="orb" /> : null}</AnimatePresence>
                  {s === 4 ? <Shockwave key={`sw${step}`} /> : null}
                  <div className="mb-1.5 flex h-[22px] items-center gap-2 px-0.5 text-[10.5px]">
                    <AnimatePresence mode="wait">
                      {working ? (
                        <motion.span key="w" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 font-medium text-indigo-600">
                          <Icon icon="mdi:creation" className="text-[13px]" aria-hidden /> Improving with AI…
                        </motion.span>
                      ) : s === 4 ? (
                        <motion.span key="d" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5">
                          <span className={cn("inline-flex items-center gap-1 rounded-full bg-gradient-to-r px-2 py-0.5 font-semibold text-white", AI_MODES[round.mode].chip)}>
                            <Icon icon={AI_MODES[round.mode].icon} className="text-[11px]" aria-hidden />
                            {AI_MODES[round.mode].label}
                          </span>
                          <span className="text-slate-500">Rewritten in place · mentions &amp; emoji kept</span>
                          <span className="ml-1 rounded border border-slate-200 bg-slate-50 px-1 text-[9.5px] font-semibold text-slate-500">Ctrl+Z to undo</span>
                        </motion.span>
                      ) : (
                        <motion.span key="c" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-slate-400 tabular-nums">
                          {s === 0 ? "Write a message, then choose Clearer or Professional" : `${round.draft.length} / 2,000 characters`}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              }
            >
              <AnimatePresence mode="wait" initial={false}>
                {s === 5 ? (
                  <motion.span key="empty" className="text-slate-400" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    Message Priya Shah
                  </motion.span>
                ) : s === 4 ? (
                  <motion.span key={`r${step}`} className="block rounded bg-gradient-to-r from-violet-50 via-sky-50 to-indigo-50">
                    <DecodeText text={round.result} />
                  </motion.span>
                ) : (
                  <motion.span key={`d${step < 6 ? 0 : 1}`} className="block">
                    {s === 0 ? <Typed text={round.draft} speed={28} /> : working ? <SuckText text={round.draft} /> : <Mentions text={round.draft} />}
                  </motion.span>
                )}
              </AnimatePresence>
            </Composer>
          }
        >
          <DayDivider>Yesterday</DayDivider>
          <Bubble who="me" mine direct time="6:12 PM" ticks={<Tick status="seen" tone="direct" />}>
            Shared the Q4 numbers in Files 📊
          </Bubble>
          <Bubble who="priya" direct time="6:20 PM">
            Perfect, thanks! 🙌
          </Bubble>
          <DayDivider />
          <Bubble who="priya" direct time="3:41 PM">
            Heads up — Acme moved the review call to 4 PM today.
          </Bubble>
          <Bubble who="priya" direct time="3:42 PM">
            I&apos;ll need the latest numbers before then 🙏
          </Bubble>
          <AnimatePresence>
            {sentFirst ? (
              <motion.div key="s1" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                <Bubble who="me" mine direct time="3:44 PM" ticks={<Tick status="seen" tone="direct" />}>
                  {ROUNDS[0].result}
                </Bubble>
              </motion.div>
            ) : null}
            {step >= 7 ? (
              <motion.div key="r1" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                <Bubble who="priya" direct time="3:45 PM">
                  On it, sending in 5 mins 👍 Any update on the deploy?
                </Bubble>
              </motion.div>
            ) : null}
            {step >= 11 ? (
              <motion.div key="s2" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                <Bubble who="me" mine direct time="3:47 PM" ticks={<Tick status="delivered" tone="direct" />}>
                  <Mentions text={ROUNDS[1].result} />
                </Bubble>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </ChatColumn>
        {/* While AI works the chat dims to a violet glow; when the orb bursts the whole screen flashes. */}
        <AnimatePresence>
          {working ? (
            <motion.div
              key="dim"
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_95%,rgba(139,92,246,0.28),rgba(15,23,42,0.4)_70%)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.4 }}
            />
          ) : null}
        </AnimatePresence>
        {s === 4 ? (
          <motion.div
            key={`flash${step}`}
            aria-hidden
            className="pointer-events-none absolute inset-0 z-50 bg-white"
            initial={{ opacity: 0.85 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          />
        ) : null}
      </div>
    </FillPage>
  );
}

/** Highlights @mentions the way the composer does. */
function Mentions({ text }: { text: string }) {
  return (
    <>
      {text.split(/(@\w+)/).map((part, i) =>
        part.startsWith("@") ? (
          <span key={i} className="rounded bg-sky-100 px-0.5 font-semibold text-[#0078d4]">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Polls                                                               */
/* ------------------------------------------------------------------ */

const OPTIONS = ["Lonavala", "Goa", "Udaipur", "Rishikesh"];
/** Votes per option as the poll fills up (step 2 → 4); my vote lands on Lonavala at step 4. */
const TALLY = [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [6, 4, 2, 1],
  [14, 9, 4, 3],
  [21, 12, 5, 4],
];
const VOTERS: { who: Who; email: string; opt: number }[] = [
  { who: "me", email: "dhruv@exalron.com", opt: 0 },
  { who: "neha", email: "neha@exalron.com", opt: 0 },
  { who: "rahul", email: "rahul@exalron.com", opt: 1 },
  { who: "priya", email: "priya@exalron.com", opt: 0 },
  { who: "vikram", email: "vikram@exalron.com", opt: 2 },
  { who: "meera", email: "meera@exalron.com", opt: 3 },
];

function PollCard({ votes, mine }: { votes: number[]; mine: boolean }) {
  const total = votes.reduce((a, b) => a + b, 0);
  return (
    <div className="w-[23rem] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 bg-sky-50/50 px-4 py-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 ring-1 ring-slate-200/90">
            <Icon icon="mdi:poll" className="text-[15px] text-[#0078d4]" aria-hidden />
            <span className="text-[10.5px] font-bold tracking-wider text-[#0078d4] uppercase">Poll</span>
          </span>
          <span className="flex items-center gap-0.5 rounded-full px-3 py-1 text-[10.5px] font-semibold text-slate-600 tabular-nums ring-1 ring-slate-200/90">
            {total} votes <Icon icon="mdi:chevron-right" className="text-[13px]" aria-hidden />
          </span>
        </div>
        <p className="mt-2 text-[14px] leading-snug font-bold text-slate-900">Year-end offsite: where should we go?</p>
        <span className="mt-1.5 inline-flex items-center gap-1 rounded-lg border border-amber-200/90 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-900">
          <Icon icon="mdi:clock-outline" className="text-[13px] text-amber-600" aria-hidden />
          Vote before 24 Dec 2026, 5:00 PM
        </span>
      </div>
      <div className="space-y-1.5 px-4 py-2.5">
        {OPTIONS.map((o, i) => {
          const pct = total ? Math.round((votes[i] / total) * 100) : 0;
          const me = mine && i === 0;
          return (
            <div key={o} className={cn("relative overflow-hidden rounded-xl border px-3.5 py-[7px]", me ? "border-[#0078d4] bg-sky-50/30 ring-1 ring-[#0078d4]/25" : "border-slate-200/80 bg-slate-50/30")}>
              <motion.span className={cn("absolute inset-y-0 left-0", me ? "bg-sky-200/40" : "bg-slate-200/50")} animate={{ width: `${pct}%` }} transition={{ duration: 0.7, ease: EASE }} />
              <span className="relative flex items-center gap-2.5">
                <span className={cn("flex h-4 w-4 items-center justify-center rounded-full border", me ? "border-[#0078d4] bg-[#0078d4]" : "border-slate-300 bg-white")}>
                  {me ? <Icon icon="mdi:check" className="text-[11px] text-white" aria-hidden /> : null}
                </span>
                <span className="flex-1 truncate text-[13px] font-semibold text-slate-800">{o}</span>
                <span className="text-[11.5px] font-bold text-slate-700 tabular-nums">{pct}%</span>
                <span className="text-[10.5px] text-slate-500 tabular-nums">({votes[i]})</span>
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-1.5">
        <span className="flex -space-x-1.5">
          {VOTERS.slice(0, 4).map((v) => (
            <Av key={v.who} who={v.who} size={20} className="rounded-full ring-2 ring-white" />
          ))}
        </span>
        <span className="text-[10.5px] text-slate-400">5:02 PM</span>
      </div>
    </div>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span className={cn("flex h-4 w-4 items-center justify-center rounded border", on ? "border-[#0078d4] bg-[#0078d4]" : "border-slate-300 bg-white")}>
      {on ? <Icon icon="mdi:check" className="text-[11px] text-white" aria-hidden /> : null}
    </span>
  );
}

function Modal({ children, w = 420 }: { children: ReactNode; w?: number }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-40 flex items-center justify-center bg-slate-900/25 backdrop-blur-[1px]">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.35, ease: EASE }}
        style={{ width: w }}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_30px_60px_-30px_rgba(15,42,92,0.6)]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function CreatePollModal() {
  return (
    <Modal>
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0078d4]/10 text-[#0078d4]">
          <Icon icon="mdi:poll" className="text-[17px]" aria-hidden />
        </span>
        <p className="flex-1 text-[14px] font-bold text-slate-900">Create a Poll</p>
        <Icon icon="mdi:close" className="text-[16px] text-slate-400" aria-hidden />
      </div>
      <p className="mt-2 mb-1 text-[11px] font-semibold text-slate-700">
        Question <span className="text-rose-500">*</span>
      </p>
      <div className="rounded-xl border border-[#0078d4] bg-slate-50/50 px-3 py-1.5 text-[12px] text-slate-900 ring-1 ring-[#0078d4]">
        <Typed text="Year-end offsite: where should we go?" speed={30} />
      </div>
      <p className="mt-2 mb-1 text-[11px] font-semibold text-slate-700">
        Options <span className="text-rose-500">*</span>
      </p>
      <div className="space-y-1">
        {OPTIONS.map((o, i) => (
          <motion.div key={o} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.15 }} className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600">{i + 1}</span>
            <span className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-1 text-[12px] text-slate-800">{o}</span>
            <Icon icon="mdi:close" className="text-[15px] text-slate-400" aria-hidden />
          </motion.div>
        ))}
      </div>
      <p className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-[#0078d4]">
        <Icon icon="mdi:plus" aria-hidden /> Add Option <span className="font-normal text-slate-400">· up to 10</span>
      </p>
      <div className="mt-2 space-y-1.5 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-[11px]">
        <p className="font-semibold text-slate-700">Poll settings</p>
        <p className="text-[10.5px] text-slate-500">Votes are public. Everyone in the group can see who voted.</p>
        <span className="flex items-center gap-2 text-slate-700">
          <Check on={false} /> Allow multiple answers
        </span>
        <span className="flex items-center gap-2 text-slate-700">
          <Check on /> Allow voters to change their votes
        </span>
        <span className="flex items-center gap-2 text-slate-700">
          <Check on /> Auto-close poll at specific date &amp; time
        </span>
        <div className="grid grid-cols-2 gap-2 pl-6">
          <span className="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-slate-700">24 Dec 2026</span>
          <span className="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-slate-700">5:00 PM</span>
        </div>
      </div>
      <div className="mt-2.5 flex justify-end gap-2">
        <span className="rounded-lg border border-slate-200 px-3 py-1.5 text-[11.5px] font-semibold text-slate-600">Cancel</span>
        <motion.span className="rounded-lg bg-[#0078d4] px-3 py-1.5 text-[11.5px] font-semibold text-white" animate={{ scale: [1, 1, 0.93, 1] }} transition={{ duration: 1.5, times: [0, 0.75, 0.88, 1] }}>
          Create Poll
        </motion.span>
      </div>
    </Modal>
  );
}

function ResultsModal({ tab, votes }: { tab: number; votes: number[] }) {
  const total = votes.reduce((a, b) => a + b, 0);
  const list = tab === 0 ? VOTERS : VOTERS.filter((v) => v.opt === tab - 1);
  return (
    <Modal w={470}>
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-[#0078d4] ring-1 ring-slate-200">
          <Icon icon="mdi:poll" className="text-[17px]" aria-hidden />
        </span>
        <span className="flex-1">
          <span className="block text-[14px] font-bold text-slate-900">Poll Results</span>
          <span className="block text-[11px] text-slate-500">Year-end offsite: where should we go? · {total} votes</span>
        </span>
        <Icon icon="mdi:close" className="text-[16px] text-slate-400" aria-hidden />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["All", ...OPTIONS].map((t, i) => (
          <span key={t} className={cn("flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors", tab === i ? "bg-[#0078d4] text-white" : "bg-slate-100 text-slate-600")}>
            {t}
            <span className={cn("rounded-full px-1.5 text-[9.5px]", tab === i ? "bg-white/20" : "bg-slate-200")}>{i === 0 ? total : votes[i - 1]}</span>
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] text-slate-400">
        <Icon icon="mdi:magnify" className="text-[13px]" aria-hidden /> Search voters by name or email...
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={tab} className="mt-2 space-y-1.5" exit={{ opacity: 0, transition: { duration: 0.12 } }}>
          {list.map((v, i) => (
            <motion.div
              key={v.who}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2 rounded-lg border border-slate-200/80 px-2.5 py-1.5"
            >
              <Av who={v.who} size={24} />
              <span className="min-w-0 flex-1">
                <span className="block text-[11.5px] font-bold text-slate-800">{v.who === "me" ? "Dhruv Patel (you)" : PEOPLE_NAME[v.who]}</span>
                <span className="block text-[10px] text-slate-400">{v.email}</span>
              </span>
              {tab === 0 ? <span className="rounded bg-slate-100 px-1.5 text-[9.5px] font-semibold text-slate-600">{OPTIONS[v.opt]}</span> : null}
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </Modal>
  );
}

const PEOPLE_NAME: Partial<Record<Who, string>> = {
  neha: "Neha Patel",
  rahul: "Rahul Mehta",
  priya: "Priya Shah",
  vikram: "Vikram Rao",
  meera: "Meera Iyer",
};

export function PollStageDemo() {
  // 0 create modal · 1 posted · 2–3 votes come in · 4 I vote · 5 results (All) · 6 results (Lonavala) · 7 decision
  const { ref, step } = useLoop(8, 1600, 3000);
  const votes = TALLY[Math.min(step, 4)];
  return (
    <FillPage label="Poll · # pune-office">
      <div ref={ref} className="relative flex min-h-0 flex-1">
        <ChatColumn
          header={<ChatHeader title="# pune-office" sub="38 members · 24 online" avatar={<GroupAv size={32} />} />}
          composer={<Composer placeholder="Message # pune-office" />}
        >
          <AnimatePresence initial={false}>
            {step < 1 ? (
              <motion.div key="intro" exit={{ opacity: 0, height: 0 }}>
                <Bubble who="aarav" time="4:58 PM">
                  Team, let&apos;s lock the year-end offsite 🎉 Vote below!
                </Bubble>
              </motion.div>
            ) : null}
            {step >= 1 ? (
              <motion.div key="poll" initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: EASE }} className="flex gap-2">
                <Av who="aarav" size={26} className="mt-0.5" />
                <PollCard votes={votes} mine={step >= 4} />
              </motion.div>
            ) : null}
            {step >= 7 ? (
              <motion.div key="decision" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                <Bubble who="aarav" time="5:30 PM" meta={<span className="rounded-full border border-slate-200 px-1.5 text-[10px]">🏔️ 12</span>}>
                  Lonavala it is! Booking the resort now 🏔️
                </Bubble>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </ChatColumn>
        <AnimatePresence>
          {step === 0 ? <CreatePollModal key="create" /> : null}
          {step === 5 || step === 6 ? <ResultsModal key="results" tab={step === 5 ? 0 : 1} votes={votes} /> : null}
        </AnimatePresence>
      </div>
    </FillPage>
  );
}
