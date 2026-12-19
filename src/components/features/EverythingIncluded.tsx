"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Activity,
  Archive,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  CheckCheck,
  Clock,
  Eye,
  FileText,
  Hand,
  Image as ImageIcon,
  KeyRound,
  Layers,
  ListTodo,
  Lock,
  LogIn,
  type LucideIcon,
  Mail,
  MessageSquare,
  Mic,
  MonitorSmartphone,
  MonitorUp,
  Moon,
  PenLine,
  Phone,
  Pin,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  SunDim,
  UserCircle2,
  UserCog,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { StableSwap } from "@/components/motion/StableSwap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export type IncludedFeature = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  points: string[];
};

/** Picks a fitting icon from the wording of a capability (first match wins). */
const ICON_RULES: [RegExp, LucideIcon][] = [
  [/create \/ delete group/i, Users],
  [/two-factor|2fa|pin\b|security/i, ShieldCheck],
  [/password/i, Lock],
  [/trusted devices|signed in/i, MonitorSmartphone],
  [/login limit|sign-in/i, LogIn],
  [/permission/i, KeyRound],
  [/employees|guests|user types/i, UserCog],
  [/group compan|across/i, Building2],
  [/edit & delete|time window/i, Clock],
  [/read receipt|seen|hide message/i, Eye],
  [/platform/i, Layers],
  [/do not disturb|dnd/i, Moon],
  [/preset/i, Zap],
  [/status|away|presence|online|typing/i, Activity],
  [/profile|cover photo/i, UserCircle2],
  [/dimming|bubble/i, SunDim],
  [/wallpaper|image|photo/i, ImageIcon],
  [/screen/i, MonitorUp],
  [/video/i, Video],
  [/noise|audio|voice|mic/i, Mic],
  [/call/i, Phone],
  [/raise|hand|reaction/i, Hand],
  [/meeting|schedul|calendar|rsvp/i, CalendarDays],
  [/otp|email|invite/i, Mail],
  [/poll/i, BarChart3],
  [/broadcast|send/i, Send],
  [/draft/i, PenLine],
  [/to-?do|task/i, ListTodo],
  [/remind|notification/i, Bell],
  [/pin/i, Pin],
  [/archive|favorite|mute/i, Archive],
  [/search|filter/i, Search],
  [/file|document|share/i, FileText],
  [/group|channel|team/i, Users],
  [/message|chat|thread|repl/i, MessageSquare],
  [/create|delete/i, CheckCheck],
];

function iconFor(text: string): LucideIcon {
  return ICON_RULES.find(([re]) => re.test(text))?.[1] ?? Sparkles;
}

export function EverythingIncluded({ features }: { features: IncludedFeature[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const boardRef = useRef<HTMLDivElement>(null);
  const boardInView = useInView(boardRef, { once: true, amount: 0.2 });
  const baseId = useId();
  const current = features[active];
  const total = features.reduce((n, f) => n + f.points.length, 0);
  const multi = features.length > 1;
  // A side rail only earns its space with several modules; otherwise tabs sit above the board
  const sideRail = features.length > 3;

  const select = (i: number) => {
    setActive(i);
    // Only the visible set (pills on mobile, rail on desktop) can take focus
    pillRefs.current[i]?.focus();
    tabRefs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const last = features.length - 1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") select(active === last ? 0 : active + 1);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") select(active === 0 ? last : active - 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(last);
    else return;
    e.preventDefault();
  };

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  return (
    <section className="section-shell relative overflow-hidden !pt-10 sm:!pt-14" aria-labelledby={`${baseId}-heading`}>
      {/* Quiet dotted backdrop + warm glows, fills the empty whitespace */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)] opacity-60 [background-image:radial-gradient(rgba(234,88,12,0.18)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div aria-hidden className="pointer-events-none absolute top-24 -left-32 h-80 w-80 rounded-full bg-orange-300/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl" />

      <Container className="relative">
        <motion.div {...fadeUp()} className="flex flex-wrap items-end justify-between gap-6">
          <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
                <Sparkles className="h-3.5 w-3.5" /> What&apos;s inside
              </span>
              <h2 id={`${baseId}-heading`} className="heading-display mt-5 text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">
                Everything <span className="text-orange-500">included</span>
              </h2>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-white/80 px-5 py-3 backdrop-blur">
            <Stat value={features.length} label={features.length === 1 ? "module" : "modules"} />
            <span aria-hidden className="h-6 w-px bg-border" />
            <Stat value={total} label="capabilities" />
          </div>
        </motion.div>

        <div className={cn("mt-10 grid gap-6 lg:items-stretch lg:gap-8", sideRail && "lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]")}>
          {/* ── Left: chapter rail (only when there is more than one module) ── */}
          {multi ? (
          <div className="min-w-0">

            {/* Mobile / tablet: horizontal module tabs */}
            {multi ? (
              <div
                role="tablist"
                aria-label="Modules"
                aria-orientation="horizontal"
                onKeyDown={onKey}
                className={cn("-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0", sideRail && "lg:hidden")}
              >
                {features.map((f, i) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    id={`${baseId}-m-${i}`}
                    aria-selected={i === active}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => setActive(i)}
                    ref={(el) => {
                      pillRefs.current[i] = el;
                    }}
                    className={cn(
                      "focus-ring flex shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
                      i === active ? "border-zinc-900 bg-zinc-900 text-white" : "border-border bg-white text-navy hover:border-orange-300",
                    )}
                  >
                    <span className={cn("font-mono text-[11px]", i === active ? "text-orange-400" : "text-orange-500")}>{f.number}</span>
                    {f.shortTitle}
                  </button>
                ))}
              </div>
            ) : null}

            {/* Desktop: vertical chapter rail with connecting line */}
            <div
              role={multi ? "tablist" : undefined}
              aria-label={multi ? "Modules" : undefined}
              aria-orientation={multi ? "vertical" : undefined}
              onKeyDown={multi ? onKey : undefined}
              className={cn("relative hidden h-full flex-col rounded-[2rem] border border-border bg-white/70 p-3 backdrop-blur", sideRail && "lg:flex")}
            >
              <ol className="space-y-3">
                {features.map((f, i) => {
                  const on = i === active;
                  const inner = (
                    <>
                      <span
                        className={cn(
                          "relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-mono text-sm font-bold transition-all duration-500",
                          on
                            ? "border-orange-500 bg-orange-500 text-white shadow-[0_0_0_6px_rgba(249,115,22,0.15)]"
                            : "border-border bg-white text-zinc-400 group-hover:border-orange-300 group-hover:text-orange-500",
                        )}
                      >
                        {f.number}
                      </span>
                      <span className="min-w-0 flex-1 pt-1">
                        <span className={cn("block text-base font-semibold transition-colors", on ? "text-navy" : "text-zinc-500 group-hover:text-navy")}>
                          {f.title}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold tracking-wide text-orange-500/80 uppercase">
                          {f.points.length} capabilities
                        </span>
                      </span>
                    </>
                  );
                  const itemClass = cn(
                    "group focus-ring relative flex w-full gap-4 rounded-2xl p-3 text-left transition-colors duration-300",
                    on ? "bg-white shadow-[0_18px_40px_-24px_rgba(234,88,12,0.45)] ring-1 ring-orange-200" : "hover:bg-white/70",
                  );
                  return (
                    <motion.li
                      key={f.id}
                      className="relative"
                      initial={reduce ? false : { opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.1 + i * 0.08 }}
                    >
                      {/* Connector to the next chapter — fills orange once passed */}
                      {multi && i < features.length - 1 ? (
                        <span aria-hidden className="absolute top-[60px] -bottom-6 left-[35px] w-0.5 overflow-hidden rounded-full bg-border">
                          <span
                            className={cn(
                              "block h-full w-full origin-top bg-gradient-to-b from-orange-500 to-amber-400 transition-transform duration-700 ease-out motion-reduce:transition-none",
                              i < active ? "scale-y-100" : "scale-y-0",
                            )}
                          />
                        </span>
                      ) : null}
                      {multi ? (
                        <button
                          type="button"
                          role="tab"
                          id={`${baseId}-d-${i}`}
                          aria-selected={on}
                          aria-controls={`${baseId}-panel`}
                          tabIndex={on ? 0 : -1}
                          onClick={() => setActive(i)}
                          ref={(el) => {
                            tabRefs.current[i] = el;
                          }}
                          className={cn(itemClass, "cursor-pointer")}
                        >
                          {inner}
                        </button>
                      ) : (
                        <div className={itemClass}>{inner}</div>
                      )}
                    </motion.li>
                  );
                })}
              </ol>
              <div className="mt-auto flex items-center justify-between gap-3 rounded-2xl bg-orange-50/70 px-4 py-3 text-xs text-muted">
                <span>
                  Module <strong className="text-navy">{active + 1}</strong> of {features.length}
                </span>
                <span className="hidden xl:inline"></span>
              </div>
            </div>
          </div>
          ) : null}

          {/* ── Right: capability board ── */}
          <motion.div {...fadeUp(0.15)} className="min-w-0 lg:flex lg:flex-col">
            <div
              ref={boardRef}
              id={`${baseId}-panel`}
              role={multi ? "tabpanel" : undefined}
              aria-labelledby={multi ? `${baseId}-${sideRail ? "d" : "m"}-${active}` : undefined}
              className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-white/90 p-5 shadow-[0_40px_90px_-50px_rgba(24,24,27,0.35)] backdrop-blur sm:p-7"
            >
              {/* Animated gradient hairline + watermark number */}
              <div aria-hidden className="animate-gradient-pan absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#f97316,#fbbf24,#f97316)] bg-[length:200%_100%]" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={current.id}
                  aria-hidden
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="heading-display pointer-events-none absolute -top-6 right-2 text-[9rem] leading-none font-extrabold text-orange-500/[0.06] select-none sm:text-[11rem]"
                >
                  {current.number}
                </motion.span>
              </AnimatePresence>

              {/* Board header — every module header shares one cell, so its height never jumps */}
              <div className="relative flex items-start justify-between gap-4 border-b border-border pb-5">
                <StableSwap
                  className="min-w-0 flex-1"
                  activeKey={current.id}
                  on={{ opacity: 1, x: 0 }}
                  off={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.35 }}
                  items={features.map((f) => ({
                    key: f.id,
                    node: (
                      <>
                        <p className="font-mono text-xs font-bold tracking-[0.14em] text-orange-500">MODULE {f.number}</p>
                        <h3 className="mt-1 text-xl font-bold text-navy sm:text-2xl">{f.title}</h3>
                        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{f.summary}</p>
                      </>
                    ),
                  }))}
                />
                <span className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {current.points.length} included
                </span>
              </div>

              {/* Capability tiles — all modules stacked in one cell (only the active one shows),
                  so the board keeps the height of the largest module while switching */}
              <div className="relative mt-5 mb-5 grid flex-1">
                {features.map((f, fi) => {
                  const on = fi === active;
                  return (
                    <motion.ul
                      key={f.id}
                      aria-hidden={on ? undefined : true}
                      inert={!on}
                      className={cn(
                        "grid h-full auto-rows-fr gap-2.5 [grid-area:1/1] sm:grid-cols-2",
                        !on && (reduce ? "invisible" : "pointer-events-none"),
                      )}
                      initial="hidden"
                      animate={on && boardInView ? "show" : "hidden"}
                      variants={{
                        hidden: { transition: { staggerChildren: reduce ? 0 : 0.015, staggerDirection: -1 } },
                        show: { transition: { staggerChildren: reduce ? 0 : 0.045, delayChildren: reduce ? 0 : 0.12 } },
                      }}
                    >
                      {f.points.map((point, i) => {
                        const Icon = iconFor(point);
                        return (
                          <motion.li
                            key={point}
                            variants={
                              reduce
                                ? {}
                                : {
                                    hidden: { opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.18 } },
                                    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE } },
                                  }
                            }
                            className={cn(
                              "group/tile relative flex items-center gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/60 p-3 pr-9 transition-[border-color,background-color,box-shadow,translate] duration-300",
                              "hover:-translate-y-0.5 hover:border-orange-200 hover:bg-white hover:shadow-[0_14px_30px_-18px_rgba(234,88,12,0.45)] motion-reduce:hover:translate-y-0",
                              f.points.length % 2 === 1 && i === f.points.length - 1 && "sm:col-span-2",
                            )}
                          >
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-100 transition-all duration-300 group-hover/tile:rotate-[-6deg] group-hover/tile:bg-orange-500 group-hover/tile:text-white group-hover/tile:ring-orange-500 motion-reduce:group-hover/tile:rotate-0">
                              <Icon className="h-[18px] w-[18px]" aria-hidden />
                            </span>
                            <span className="text-sm leading-snug font-medium text-navy">{point}</span>
                            <span aria-hidden className="absolute top-2.5 right-3 font-mono text-[10px] text-zinc-300 transition-colors group-hover/tile:text-orange-400">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          </motion.li>
                        );
                      })}
                    </motion.ul>
                  );
                })}
              </div>

              {/* Pager for multi-module pages */}
              {multi ? (
                <div className="relative mt-auto flex items-center justify-between border-t border-border pt-4">
                  <div className="flex gap-1.5" aria-hidden>
                    {features.map((f, i) => (
                      <span
                        key={f.id}
                        className={cn("h-1.5 rounded-full transition-all duration-500", i === active ? "w-8 bg-orange-500" : "w-1.5 bg-zinc-200")}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActive((active + 1) % features.length)}
                    className="focus-ring group inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
                  >
                    Next: {features[(active + 1) % features.length].shortTitle}
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                  </button>
                </div>
              ) : null}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <span className="inline-flex items-baseline gap-1.5">
      <span className="heading-display text-2xl font-extrabold text-navy tabular-nums">{value}</span>
      <span className="text-sm text-muted">{label}</span>
    </span>
  );
}
