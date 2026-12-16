"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
import { Demo } from "@/components/features/demos";
import { DemoStill } from "@/components/features/demos/primitives";
import { StableSwap } from "@/components/motion/StableSwap";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import type { Story } from "@/config/featureStories";
import { cn } from "@/lib/utils";

const AUTO_MS = 6500;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Every capability, live." — one framed showcase: a compact capability menu on
 * the left and a full-height live-preview stage on the right, so both halves
 * always share the same height whatever the number of capabilities.
 */
export function CapabilityShowcase({ story }: { story: Story }) {
  const caps = story.capabilities;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const baseId = useId();
  const running = inView && !hovered && !userPaused && !reduce;
  const cap = caps[active];
  const demoIds = Array.from(new Set(caps.map((c) => c.demo)));

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % caps.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, running, caps.length]);

  const go = (i: number, focus = false) => {
    const next = (i + caps.length) % caps.length;
    setActive(next);
    if (focus) {
      pillRefs.current[next]?.focus();
      tabRefs.current[next]?.focus();
    }
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") go(active + 1, true);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") go(active - 1, true);
    else if (e.key === "Home") go(0, true);
    else if (e.key === "End") go(caps.length - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <section className="section-shell relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-orange-300/15 blur-3xl" />
      <Container className="relative">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            <Sparkles className="h-3.5 w-3.5" /> See it in action
          </span>
          <h2 className="heading-display mt-5 text-3xl font-bold text-navy sm:text-5xl">Every capability, live.</h2>
          <p className="mt-4 text-muted">Pick a capability to watch it work — exactly the way your team will use it.</p>
        </motion.div>

        <motion.div
          ref={ref}
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-12 overflow-hidden rounded-[2.25rem] border border-border bg-white/80 shadow-[0_50px_100px_-60px_rgba(24,24,27,0.45)] backdrop-blur lg:grid lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]"
        >
          {/* ── Mobile / tablet: horizontal capability pills ── */}
          <div
            role="tablist"
            aria-label="Capabilities"
            onKeyDown={onKey}
            className="flex snap-x gap-2 overflow-x-auto border-b border-border bg-zinc-50/70 p-3 lg:hidden"
          >
            {caps.map((c, i) => (
              <button
                key={c.title}
                type="button"
                role="tab"
                id={`${baseId}-m-${i}`}
                aria-selected={i === active}
                aria-controls={`${baseId}-stage`}
                tabIndex={i === active ? 0 : -1}
                ref={(el) => {
                  pillRefs.current[i] = el;
                }}
                onClick={() => go(i)}
                className={cn(
                  "focus-ring flex shrink-0 snap-start items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                  i === active ? "border-zinc-900 bg-zinc-900 text-white" : "border-border bg-white text-navy",
                )}
              >
                <span className={cn("font-mono text-[11px]", i === active ? "text-orange-400" : "text-orange-500")}>{pad(i + 1)}</span>
                {c.title}
              </button>
            ))}
          </div>

          {/* ── Desktop: capability menu ── */}
          <div className="hidden flex-col border-r border-border bg-gradient-to-b from-zinc-50/90 to-orange-50/40 p-4 lg:flex">
            <p className="px-3 pt-1 pb-3 text-[11px] font-bold tracking-[0.14em] text-zinc-400 uppercase">
              {caps.length} capabilities
            </p>
            <div role="tablist" aria-label="Capabilities" aria-orientation="vertical" onKeyDown={onKey} className="relative space-y-1">
              {caps.map((c, i) => {
                const on = i === active;
                return (
                  <button
                    key={c.title}
                    type="button"
                    role="tab"
                    id={`${baseId}-d-${i}`}
                    aria-selected={on}
                    aria-controls={`${baseId}-stage`}
                    tabIndex={on ? 0 : -1}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    onClick={() => go(i)}
                    className="group focus-ring relative flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left"
                  >
                    {/* Sliding active highlight */}
                    {on ? (
                      <motion.span
                        layoutId={`${baseId}-active`}
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute inset-0 rounded-2xl bg-white shadow-[0_12px_30px_-18px_rgba(234,88,12,0.55)] ring-1 ring-orange-200"
                      />
                    ) : (
                      <span className="absolute inset-0 rounded-2xl transition-colors group-hover:bg-white/60" />
                    )}
                    <span
                      className={cn(
                        "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-all duration-300",
                        on ? "bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_8px_18px_-8px_rgba(249,115,22,0.9)]" : "bg-white text-zinc-400 ring-1 ring-border group-hover:text-orange-500",
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span className={cn("relative min-w-0 flex-1 text-sm font-semibold transition-colors", on ? "text-navy" : "text-zinc-500 group-hover:text-navy")}>
                      {c.title}
                    </span>
                    {/* Autoplay progress on the active item */}
                    {on ? (
                      <span className="absolute inset-x-3 bottom-0 h-0.5 overflow-hidden rounded-full">
                        {running ? (
                          <motion.span
                            key={`bar-${active}`}
                            className="block h-full bg-gradient-to-r from-orange-500 to-amber-400"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                          />
                        ) : null}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
            {/* <p className="mt-auto px-3 pt-4 text-[11px] text-zinc-400">Use ↑ ↓ to switch · hover to pause</p> */}
          </div>

          {/* ── Live preview stage ── */}
          <div
            id={`${baseId}-stage`}
            role="tabpanel"
            aria-labelledby={`${baseId}-d-${active}`}
            className="relative flex min-w-0 flex-col"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(234,88,12,0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

            {/* Toolbar */}
            <div className="relative flex items-center justify-between gap-3 border-b border-border px-5 py-3.5 sm:px-6">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500">
                <span className="relative flex h-2 w-2">
                  <span className={cn("absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60", running && "animate-ping")} />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Live preview
                <span className="font-mono text-zinc-400">
                  {pad(active + 1)} / {pad(caps.length)}
                </span>
              </span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => go(active - 1)} aria-label="Previous capability" className="focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-orange-50 hover:text-orange-600">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {!reduce ? (
                  <button
                    type="button"
                    onClick={() => setUserPaused((p) => !p)}
                    aria-label={userPaused ? "Resume autoplay" : "Pause autoplay"}
                    className="focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-orange-50 hover:text-orange-600"
                  >
                    {userPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                  </button>
                ) : null}
                <button type="button" onClick={() => go(active + 1)} aria-label="Next capability" className="focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-orange-50 hover:text-orange-600">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Demo stage. Frozen invisible copies of every demo share one grid cell
                with the live one, so the stage is always as tall as the tallest demo
                and switching never moves the sections below. */}
            <div className="relative grid flex-1 place-items-center px-4 py-8 sm:px-10 lg:px-12">
              <div aria-hidden className="absolute top-1/2 left-1/2 h-64 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-orange-400/30 via-amber-300/20 to-transparent blur-3xl" />
              <DemoStill.Provider value={true}>
                {demoIds.map((id) => (
                  <div key={id} aria-hidden inert className="invisible w-full max-w-[720px] [grid-area:1/1] xl:[zoom:1.1]">
                    <Demo id={id} />
                  </div>
                ))}
              </DemoStill.Provider>
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={reduce ? undefined : { opacity: 0, y: -16, scale: 0.98, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative w-full max-w-[720px] [grid-area:1/1] xl:[zoom:1.1]"
                >
                  <Demo id={cap.demo} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Caption: every caption shares one cell too, so its height never changes */}
            <div className="relative border-t border-border bg-white/70 px-5 py-5 backdrop-blur sm:px-6">
              <StableSwap
                activeKey={active}
                transition={{ duration: 0.3 }}
                items={caps.map((c, ci) => ({
                  key: ci,
                  node: (
                    <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-6">
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold text-navy">{c.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{c.text}</p>
                      </div>
                      <ul className="flex flex-wrap gap-1.5 md:max-w-[280px] md:justify-end">
                        {c.bullets.map((b) => (
                          <li
                            key={b}
                            className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-semibold text-orange-700 ring-1 ring-orange-100"
                          >
                            <CheckCircle2 className="h-3 w-3" /> {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                }))}
              />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
