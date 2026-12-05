"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileText,
  FolderOpen,
  Mail,
  MessageCircle,
  PhoneMissed,
  Sparkles,
  Video,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const SCATTERED_NODES = [
  {
    id: "chat",
    app: "Personal Chat",
    issue: "42 unread · Lost decision",
    icon: MessageCircle,
    badge: "Buried",
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    pos: "top-4 left-4 sm:top-6 sm:left-6",
  },
  {
    id: "calls",
    app: "Phone Calls",
    issue: "2 missed · Zero call notes",
    icon: PhoneMissed,
    badge: "No Log",
    color: "text-rose-600 bg-rose-50 border-rose-200",
    pos: "top-4 right-4 sm:top-6 sm:right-6",
  },
  {
    id: "email",
    app: "Email Threads",
    issue: "Re: Re: Which file is final?",
    icon: Mail,
    badge: "Confused",
    color: "text-amber-600 bg-amber-50 border-amber-200",
    pos: "bottom-16 left-4 sm:bottom-16 sm:left-6",
  },
  {
    id: "files",
    app: "Random Folders",
    issue: "Proposal_v2_OLD.pdf",
    icon: FolderOpen,
    badge: "Outdated",
    color: "text-sky-600 bg-sky-50 border-sky-200",
    pos: "bottom-16 right-4 sm:bottom-16 sm:right-6",
  },
] as const;

const PAIN_POINTS = [
  {
    icon: MessageCircle,
    label: "Important decisions get buried in personal chats",
  },
  {
    icon: PhoneMissed,
    label: "Verbal & phone calls leave zero shared history",
  },
  {
    icon: FileText,
    label: "Teams waste hours chasing the latest file version",
  },
] as const;

export function WhyConnectProblem() {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.25 });
  const [unified, setUnified] = useState(false);
  const [userClicked, setUserClicked] = useState(false);

  // Smoothly auto-animate between Scattered (Problem) and Unified (Connect)
  useEffect(() => {
    if (!inView || userClicked || reduce) return;
    const timer = window.setInterval(() => {
      setUnified((prev) => !prev);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [inView, userClicked, reduce]);

  const selectState = (next: boolean) => {
    setUserClicked(true);
    setUnified(next);
  };

  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-white via-secondary/35 to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 45% at 18% 25%, rgba(249,115,22,0.12), transparent 55%), radial-gradient(ellipse 50% 45% at 85% 70%, rgba(251,191,36,0.12), transparent 55%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
          {/* LEFT: Simple, punchy, scannable problem explanation */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                Why Connect
              </span>
              <h2 className="heading-display mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Manual talking
                <span className="mt-1 block bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  slows teams down.
                </span>
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                When work is split across personal chats, phone calls, and
                endless email threads, nobody has the full picture. EMPAYRO
                Connect brings everything together automatically.
              </p>
            </Reveal>

            {/* 3 Clean One-Line Pain Points */}
            <Reveal delay={0.1} className="mt-7 space-y-3">
              {PAIN_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.label}
                    className="flex items-center gap-3 rounded-2xl border border-border/80 bg-white/90 px-4 py-3 shadow-xs"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-navy">
                      {point.label}
                    </span>
                  </div>
                );
              })}
            </Reveal>

            {/* Interactive State Switcher */}
            <Reveal delay={0.16} className="mt-7">
              <div className="inline-flex rounded-2xl border border-border bg-white p-1.5 shadow-sm">
                <button
                  type="button"
                  onClick={() => selectState(false)}
                  className={cn(
                    "cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                    !unified
                      ? "bg-rose-500 text-white shadow-sm"
                      : "text-muted hover:text-navy",
                  )}
                >
                  Manual Talking (Problem)
                </button>
                <button
                  type="button"
                  onClick={() => selectState(true)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                    unified
                      ? "bg-zinc-900 text-white shadow-sm"
                      : "text-muted hover:text-navy",
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                  With Connect (Solved)
                </button>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: Live Visual "Chaos -> Unified" Animation Stage */}
          <div ref={stageRef} className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute -inset-4 rounded-[2.5rem] blur-3xl transition-colors duration-700",
                unified
                  ? "bg-gradient-to-br from-orange-500/20 via-amber-400/15 to-emerald-400/10"
                  : "bg-gradient-to-br from-rose-500/15 via-orange-400/10 to-transparent",
              )}
            />

            <div
              className={cn(
                "relative h-[25rem] overflow-hidden rounded-[2rem] border p-5 transition-colors duration-500 sm:h-[27rem]",
                unified
                  ? "border-white/10 bg-zinc-950 text-white shadow-[0_36px_80px_-30px_rgba(9,9,11,0.55)]"
                  : "border-rose-200/80 bg-white text-navy shadow-[0_30px_70px_-32px_rgba(244,63,94,0.2)]",
              )}
            >
              <AnimatePresence mode="wait">
                {!unified ? (
                  /* STATE 1: Visual Chaos Map */
                  <motion.div
                    key="chaos"
                    initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="relative h-full w-full"
                  >
                    {/* Broken Red Connection Lines */}
                    <svg
                      aria-hidden
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                    >
                      {[
                        "M24 22 L50 48",
                        "M76 22 L50 48",
                        "M24 72 L50 48",
                        "M76 72 L50 48",
                      ].map((d, i) => (
                        <motion.path
                          key={d}
                          d={d}
                          stroke="rgba(244,63,94,0.45)"
                          strokeWidth="0.6"
                          strokeDasharray="2.5 2.5"
                          fill="none"
                          animate={
                            reduce ? undefined : { strokeDashoffset: [0, -16] }
                          }
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "linear",
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </svg>

                    {/* 4 Floating Scattered App Bubbles */}
                    {SCATTERED_NODES.map((node, i) => {
                      const Icon = node.icon;
                      return (
                        <motion.div
                          key={node.id}
                          className={cn(
                            "absolute z-10 w-[44%] rounded-2xl border border-border/90 bg-white p-3 shadow-md sm:w-[40%] sm:p-3.5",
                            node.pos,
                          )}
                          animate={
                            reduce
                              ? undefined
                              : { y: [0, i % 2 === 0 ? -5 : 5, 0] }
                          }
                          transition={{
                            duration: 3 + i * 0.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1.5 text-[11px] font-bold sm:text-xs",
                                node.color.split(" ")[0],
                              )}
                            >
                              <Icon className="h-3.5 w-3.5" />
                              {node.app}
                            </span>
                            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[9px] font-bold text-rose-600">
                              {node.badge}
                            </span>
                          </div>
                          <p className="mt-1.5 truncate text-[11px] font-medium text-muted">
                            {node.issue}
                          </p>
                        </motion.div>
                      );
                    })}

                    {/* Center Pulsing Conflict Node */}
                    <motion.div
                      className="absolute top-[46%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-rose-200 bg-rose-50/95 px-4 py-2.5 text-center shadow-lg backdrop-blur"
                      animate={
                        reduce ? undefined : { scale: [1, 1.05, 1] }
                      }
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <AlertTriangle className="mx-auto h-5 w-5 text-rose-600" />
                      <p className="mt-1 text-xs font-bold text-rose-900">
                        Context Lost
                      </p>
                      <p className="text-[10px] text-rose-700">
                        4 apps · Zero sync
                      </p>
                    </motion.div>

                    {/* Bottom Status Pill */}
                    <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/90 px-4 py-2.5 text-xs font-semibold text-rose-800">
                      <span>Manual talking = repeated explaining &amp; delays</span>
                      <button
                        type="button"
                        onClick={() => selectState(true)}
                        className="inline-flex cursor-pointer items-center gap-1 font-bold text-rose-600 underline-offset-2 hover:underline"
                      >
                        Fix it <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* STATE 2: Unified Connect Hub */
                  <motion.div
                    key="unified"
                    initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="relative flex h-full flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/30">
                          <Sparkles className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">
                            EMPAYRO Connect
                          </p>
                          <p className="text-[11px] text-zinc-400">
                            Everything converged in one workspace
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        100% Synced
                      </span>
                    </div>

                    {/* Converged 2x2 Unified Modules */}
                    <div className="grid grid-cols-2 gap-3 my-auto py-3">
                      {[
                        {
                          icon: MessageCircle,
                          title: "Channel Chat",
                          note: "Decisions pinned & searchable",
                        },
                        {
                          icon: Video,
                          title: "1-Click Huddle",
                          note: "Calls logged right in thread",
                        },
                        {
                          icon: FileText,
                          title: "Latest Files",
                          note: "Proposal_Final_v3.pdf synced",
                        },
                        {
                          icon: CheckCircle2,
                          title: "Auto Follow-Up",
                          note: "Tasks & reminders tracked",
                        },
                      ].map((mod, idx) => {
                        const ModIcon = mod.icon;
                        return (
                          <motion.div
                            key={mod.title}
                            initial={reduce ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.3,
                              delay: idx * 0.06,
                              ease: EASE,
                            }}
                            className="rounded-2xl border border-white/10 bg-white/[0.05] p-3.5"
                          >
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/20 text-orange-400">
                              <ModIcon className="h-4 w-4" />
                            </span>
                            <p className="mt-2 text-xs font-bold text-white sm:text-sm">
                              {mod.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-zinc-400">
                              {mod.note}
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Bottom Success Bar */}
                    <div className="flex items-center justify-between rounded-2xl border border-orange-500/30 bg-gradient-to-r from-orange-500/15 to-amber-500/10 px-4 py-2.5 text-xs font-semibold text-white">
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        One place · Zero manual chasing
                      </span>
                      <span className="text-[11px] text-orange-300">
                        Always in sync
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
