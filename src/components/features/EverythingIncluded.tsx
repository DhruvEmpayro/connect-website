"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowRight, PackageCheck } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { StableSwap } from "@/components/motion/StableSwap";
import { Container } from "@/components/ui/Container";
import { IncludedCards } from "@/components/features/detail/IncludedCards";
import { IncludedPillars } from "@/components/features/detail/IncludedPillars";
import type { FeatureId } from "@/config/features";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";
import { CapabilityMarquee } from "./CapabilityMarquee";
import { CapabilityTile } from "./CapabilityTile";
import { Eyebrow } from "@/components/ui/Eyebrow";

export type IncludedFeature = {
  id: FeatureId;
  title: string;
  shortTitle: string;
  summary: string;
  points: string[];
};

/** Modules are numbered per page, always from 01. */
const moduleNo = (i: number) => String(i + 1).padStart(2, "0");

/** How long each module stays on screen while the tour plays itself. */
const AUTO_MS = 6000;

function CountUp({ value, still }: { value: number; still: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const n = useMotionValue(still ? value : 0);
  const text = useTransform(n, (v) => Math.round(v));
  useEffect(() => {
    if (!inView || still) return;
    const controls = animate(n, value, { duration: 1.6, ease: EASE });
    return () => controls.stop();
  }, [inView, still, n, value]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

function Stat({ value, label, still }: { value: number; label: string; still: boolean }) {
  return (
    <span className="inline-flex items-baseline gap-1.5">
      <span className="heading-display text-3xl font-extrabold text-white tabular-nums">
        <CountUp value={value} still={still} />
      </span>
      <span className="text-sm text-zinc-400">{label}</span>
    </span>
  );
}

/** Wide screens get cards that are dealt (one or two modules) or pillars (more); smaller ones and reduced motion get the board with tabs. */
export function EverythingIncluded({ features }: { features: IncludedFeature[] }) {
  const wide = useIsDesktop(1024);
  const reduce = !!useReducedMotion();
  if (!wide || reduce) return <IncludedBoard features={features} reduce={reduce} />;
  return features.length > 2 ? <IncludedPillars features={features} /> : <IncludedCards features={features} />;
}

function IncludedBoard({ features, reduce }: { features: IncludedFeature[]; reduce: boolean }) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageInView = useInView(stageRef, { amount: 0.25 });
  const boardInView = useInView(stageRef, { once: true, amount: 0.2 });

  const sx = useMotionValue(-400);
  const sy = useMotionValue(-400);
  const spot = useMotionTemplate`radial-gradient(520px circle at ${sx}px ${sy}px, rgba(31,29,26,0.16), transparent 62%)`;

  const current = features[active];
  const multi = features.length > 1;
  const total = features.reduce((n, f) => n + f.points.length, 0);
  const auto = multi && !reduce && !touched && stageInView;
  const names = features.flatMap((f) => f.points);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
    tabRefs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const last = features.length - 1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") pick(active === last ? 0 : active + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") pick(active === 0 ? last : active - 1);
    else if (e.key === "Home") pick(0);
    else if (e.key === "End") pick(last);
    else return;
    e.preventDefault();
  };

  // Keep the active tab centred in the (scrollable) tab row without moving the page
  useEffect(() => {
    const row = tabsRef.current;
    const tab = tabRefs.current[active];
    if (row && tab) row.scrollTo?.({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  const reveal = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  return (
    <section className="section-shell relative !pt-10 sm:!pt-14" aria-labelledby={`${baseId}-heading`}>
      <Container className="relative">
        <div
          ref={stageRef}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            sx.set(e.clientX - r.left);
            sy.set(e.clientY - r.top);
          }}
          className="relative overflow-hidden rounded-[2rem] bg-zinc-950 px-5 py-10 text-white shadow-[0_50px_110px_-50px_rgba(20,18,16,0.55)] sm:rounded-[2.5rem] sm:px-10 sm:py-14"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)] [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px]" />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-orange-500/25 blur-3xl"
            animate={reduce ? undefined : { x: [0, 90, -20, 0], y: [0, 50, 90, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-28 -bottom-28 h-[26rem] w-[26rem] rounded-full bg-amber-400/15 blur-3xl"
            animate={reduce ? undefined : { x: [0, -80, 30, 0], y: [0, -60, -20, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div aria-hidden style={{ background: spot }} className="pointer-events-none absolute inset-0" />

          <div className="relative">
            <motion.div {...reveal()} className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow dark icon={PackageCheck}>What&apos;s inside</Eyebrow>
                <h2 id={`${baseId}-heading`} className="heading-display mt-5 text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-5xl">
                  Everything included
                </h2>
              </div>
              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3 backdrop-blur">
                <Stat value={features.length} label={multi ? "modules" : "module"} still={reduce} />
                <span aria-hidden className="h-7 w-px bg-white/15" />
                <Stat value={total} label="capabilities" still={reduce} />
              </div>
            </motion.div>

            {multi ? (
              <motion.div {...reveal(0.1)} className="mt-9">
                <div
                  ref={tabsRef}
                  role="tablist"
                  aria-label="Modules"
                  onKeyDown={onKey}
                  className="-mx-1 -my-2 flex gap-2 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {features.map((f, i) => {
                    const on = i === active;
                    return (
                      <button
                        key={f.id}
                        ref={(el) => {
                          tabRefs.current[i] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`${baseId}-tab-${i}`}
                        aria-selected={on}
                        aria-controls={`${baseId}-panel`}
                        tabIndex={on ? 0 : -1}
                        onClick={() => pick(i)}
                        className={cn(
                          "focus-ring relative shrink-0 cursor-pointer rounded-2xl px-4 py-3 text-left transition-colors duration-300",
                          on ? "text-white" : "text-zinc-400 hover:text-white",
                        )}
                      >
                        {on ? (
                          <motion.span
                            layoutId={`${baseId}-pill`}
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-2xl bg-white/10 ring-1 ring-orange-400/40"
                          />
                        ) : null}
                        <span className="relative flex items-center gap-2.5 text-sm font-semibold whitespace-nowrap">
                          <span className={cn("font-mono text-[11px]", on ? "text-orange-400" : "text-zinc-500")}>{moduleNo(i)}</span>
                          {f.shortTitle}
                        </span>
                        {on ? (
                          <span className="absolute inset-x-4 bottom-1 h-0.5 overflow-hidden rounded-full bg-white/10">
                            <motion.span
                              key={`${i}-${auto}`}
                              initial={{ scaleX: auto ? 0 : 1 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                              onAnimationComplete={() => {
                                if (auto) setActive((a) => (a + 1) % features.length);
                              }}
                              className="block h-full origin-left bg-gradient-to-r from-orange-500 to-amber-300"
                            />
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : null}

            <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
              <motion.div {...reveal(0.15)} className="relative flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-7">
                <div className="relative h-28 w-28">
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-full"
                    style={{ background: "conic-gradient(from 0deg, #1f1d1a, transparent 38%, #5e574c, transparent 78%, #1f1d1a)" }}
                    animate={reduce ? undefined : { rotate: 360 }}
                    transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                  />
                  <span aria-hidden className="absolute inset-[3px] rounded-full bg-zinc-950" />
                  <motion.span
                    aria-hidden
                    className="absolute inset-0"
                    animate={reduce ? undefined : { rotate: -360 }}
                    transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
                  >
                    <span className="absolute top-[-3px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-300 shadow-[0_0_12px_3px_rgba(214,190,150,0.7)]" />
                  </motion.span>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={current.id}
                      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.7 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -24, scale: 0.7 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="heading-display absolute inset-0 flex items-center justify-center text-4xl font-extrabold"
                    >
                      {moduleNo(active)}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <StableSwap
                  className="mt-6"
                  activeKey={current.id}
                  on={{ opacity: 1, x: 0 }}
                  off={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.35 }}
                  items={features.map((f, i) => ({
                    key: f.id,
                    node: (
                      <>
                        <p className="font-mono text-xs font-bold tracking-[0.14em] text-orange-400">MODULE {moduleNo(i)}</p>
                        <h3 className="mt-1.5 text-2xl font-bold">{f.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.summary}</p>
                      </>
                    ),
                  }))}
                />

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    {current.points.length} included
                  </span>
                  {multi ? (
                    <button
                      type="button"
                      onClick={() => pick((active + 1) % features.length)}
                      className="focus-ring group inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-orange-300 transition hover:bg-white/10"
                    >
                      Next: {features[(active + 1) % features.length].shortTitle}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </button>
                  ) : null}
                </div>
              </motion.div>

              {/* All modules share one grid cell so the board never changes height while switching */}
              <motion.div
                {...reveal(0.25)}
                id={`${baseId}-panel`}
                role={multi ? "tabpanel" : undefined}
                aria-labelledby={multi ? `${baseId}-tab-${active}` : undefined}
                className="relative grid min-w-0"
              >
                {features.map((f, fi) => {
                  const on = fi === active;
                  return (
                    <motion.ul
                      key={f.id}
                      aria-hidden={on ? undefined : true}
                      inert={!on}
                      className={cn("grid auto-rows-fr gap-2.5 [grid-area:1/1] sm:grid-cols-2", !on && "pointer-events-none")}
                      initial="hidden"
                      animate={on && boardInView ? "show" : "hidden"}
                      variants={{
                        hidden: { transition: { staggerChildren: reduce ? 0 : 0.012, staggerDirection: -1 } },
                        show: { transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: reduce ? 0 : 0.15 } },
                      }}
                    >
                      {f.points.map((point, i) => (
                        <CapabilityTile key={point} point={point} index={i} still={reduce} wide={f.points.length % 2 === 1 && i === f.points.length - 1} />
                      ))}
                    </motion.ul>
                  );
                })}
                {reduce || !boardInView ? null : (
                  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                    <motion.span
                      key={active}
                      initial={{ x: "-130%" }}
                      animate={{ x: "330%" }}
                      transition={{ duration: 1.2, ease: EASE }}
                      className="absolute inset-y-0 left-0 w-1/3 -skew-x-[18deg] bg-gradient-to-r from-transparent via-orange-400/20 to-transparent"
                    />
                  </div>
                )}
              </motion.div>
            </div>

            <CapabilityMarquee items={names} still={reduce} />
          </div>
        </div>
      </Container>
    </section>
  );
}
