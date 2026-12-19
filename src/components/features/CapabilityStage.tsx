"use client";

import { AnimatePresence, motion, useTransform, type MotionValue } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, MousePointerClick, Pause, Play } from "lucide-react";
import { Demo } from "@/components/features/demos";
import { DemoStill } from "@/components/features/demos/primitives";
import { pad } from "@/components/features/CapabilityMenu";
import { InkWords } from "@/components/motion/InkWords";
import { StableSwap } from "@/components/motion/StableSwap";
import { EASE } from "@/components/motion/tokens";
import type { Story } from "@/config/featureStories";
import { cn } from "@/lib/utils";

type Cap = Story["capabilities"][number];

const ICON_BTN =
  "focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-orange-50 hover:text-orange-600";

function ScrubLine({ p, count }: { p: MotionValue<number>; count: number }) {
  const scaleX = useTransform(p, [0, count], [0, 1]);
  return (
    <motion.span aria-hidden style={{ scaleX }} className="absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-gradient-to-r from-orange-500 to-amber-400" />
  );
}

/** One caption: its description inks in word by word while the scroll crosses its segment. */
function CaptionText({ cap, index, p }: { cap: Cap; index: number; p: MotionValue<number> }) {
  const local = useTransform(p, (v) => v - index);
  return <InkWords text={cap.text} p={local} range={[0.04, 0.5]} className="mt-1 text-sm leading-relaxed text-muted" />;
}

type Props = {
  caps: Cap[];
  active: number;
  baseId: string;
  running: boolean;
  reduce: boolean | null;
  pinned: boolean;
  p: MotionValue<number>;
  userPaused: boolean;
  onTogglePause: () => void;
  onStep: (delta: number) => void;
};

export function CapabilityStage({ caps, active, baseId, running, reduce, pinned, p, userPaused, onTogglePause, onStep }: Props) {
  const cap = caps[active];
  const demoIds = Array.from(new Set(caps.map((c) => c.demo)));

  return (
    <div id={`${baseId}-stage`} role="tabpanel" aria-labelledby={`${baseId}-d-${active}`} className="relative flex min-w-0 flex-col">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(234,88,12,0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      <div className="relative flex items-center justify-between gap-3 border-b border-border px-5 py-3.5 sm:px-6">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500">
          <span className="relative flex h-2 w-2">
            <span className={cn("absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60", (running || pinned) && "animate-ping")} />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Live preview
          <span className="font-mono text-zinc-400">
            {pad(active + 1)} / {pad(caps.length)}
          </span>
        </span>
        <div className="flex items-center gap-1">
          {pinned ? (
            <span className="mr-1 hidden items-center gap-1.5 text-[11px] font-semibold text-zinc-400 sm:inline-flex">
              <MousePointerClick className="h-3.5 w-3.5 text-orange-500" /> Scroll to explore
            </span>
          ) : null}
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous capability" className={ICON_BTN}>
            <ChevronLeft className="h-4 w-4" />
          </button>
          {!reduce && !pinned ? (
            <button type="button" onClick={onTogglePause} aria-label={userPaused ? "Resume autoplay" : "Pause autoplay"} className={ICON_BTN}>
              {userPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          ) : null}
          <button type="button" onClick={() => onStep(1)} aria-label="Next capability" className={ICON_BTN}>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        {pinned ? <ScrubLine p={p} count={caps.length} /> : null}
      </div>

      {/* Frozen invisible copies of every demo share one grid cell with the live one, so the
          stage is always as tall as the tallest demo and switching never moves the page. */}
      <div className="relative grid flex-1 place-items-center px-4 py-5 sm:px-8 lg:px-10">
        <div aria-hidden className="absolute top-1/2 left-1/2 h-64 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-orange-400/30 via-amber-300/20 to-transparent blur-3xl" />
        <DemoStill.Provider value={true}>
          {demoIds.map((id) => (
            <div key={id} aria-hidden inert className="invisible w-full max-w-[520px] [grid-area:1/1]">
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
            className="relative w-full max-w-[520px] [grid-area:1/1]"
          >
            <Demo id={cap.demo} />
          </motion.div>
        </AnimatePresence>
      </div>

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
                  {pinned ? <CaptionText cap={c} index={ci} p={p} /> : <p className="mt-1 text-sm leading-relaxed text-muted">{c.text}</p>}
                </div>
                <ul className="flex flex-wrap gap-1.5 md:max-w-[280px] md:justify-end">
                  {c.bullets.map((b, bi) => (
                    <motion.li
                      key={b}
                      initial={false}
                      animate={ci === active ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 8, scale: 0.9 }}
                      transition={{ duration: 0.4, ease: EASE, delay: ci === active ? 0.25 + bi * 0.09 : 0 }}
                      className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-semibold text-orange-700 ring-1 ring-orange-100"
                    >
                      <CheckCircle2 className="h-3 w-3" /> {b}
                    </motion.li>
                  ))}
                </ul>
              </div>
            ),
          }))}
        />
      </div>
    </div>
  );
}
