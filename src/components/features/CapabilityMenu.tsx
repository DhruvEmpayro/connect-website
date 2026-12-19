"use client";

import type { KeyboardEvent, MutableRefObject } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

export const pad = (n: number) => String(n).padStart(2, "0");

type Cap = { title: string };

type MenuProps = {
  caps: Cap[];
  active: number;
  baseId: string;
  onSelect: (i: number) => void;
  onKeyDown: (e: KeyboardEvent) => void;
  refs: MutableRefObject<(HTMLButtonElement | null)[]>;
};

/** Fills as the scroll moves through the active capability's segment. */
function ScrubBar({ p, index }: { p: MotionValue<number>; index: number }) {
  const width = useTransform(p, (v) => `${Math.min(1, Math.max(0, v - index)) * 100}%`);
  return <motion.span className="block h-full bg-gradient-to-r from-orange-500 to-amber-400" style={{ width }} />;
}

export function MobileCapabilityTabs({ caps, active, baseId, onSelect, onKeyDown, refs }: MenuProps) {
  return (
    <div
      role="tablist"
      aria-label="Capabilities"
      onKeyDown={onKeyDown}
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
            refs.current[i] = el;
          }}
          onClick={() => onSelect(i)}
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
  );
}

type DesktopProps = MenuProps & {
  /** Scroll position 0…N while pinned; when absent the bar follows autoplay. */
  scrub: MotionValue<number> | null;
  autoplayMs: number;
  running: boolean;
};

export function DesktopCapabilityMenu({ caps, active, baseId, onSelect, onKeyDown, refs, scrub, autoplayMs, running }: DesktopProps) {
  return (
    <div className="hidden flex-col border-r border-border bg-gradient-to-b from-zinc-50/90 to-orange-50/40 p-4 lg:flex">
      <p className="px-3 pt-1 pb-3 text-[11px] font-bold tracking-[0.14em] text-zinc-400 uppercase">{caps.length} capabilities</p>
      <div role="tablist" aria-label="Capabilities" aria-orientation="vertical" onKeyDown={onKeyDown} className="relative space-y-1">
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
                refs.current[i] = el;
              }}
              onClick={() => onSelect(i)}
              className="group focus-ring relative flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left"
            >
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
                  on
                    ? "bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_8px_18px_-8px_rgba(249,115,22,0.9)]"
                    : "bg-white text-zinc-400 ring-1 ring-border group-hover:text-orange-500",
                )}
              >
                {pad(i + 1)}
              </span>
              <span className={cn("relative min-w-0 flex-1 text-sm font-semibold transition-colors", on ? "text-navy" : "text-zinc-500 group-hover:text-navy")}>
                {c.title}
              </span>
              {on ? (
                <span className="absolute inset-x-3 bottom-0 h-0.5 overflow-hidden rounded-full">
                  {scrub ? (
                    <ScrubBar p={scrub} index={i} />
                  ) : running ? (
                    <motion.span
                      key={`bar-${active}`}
                      className="block h-full bg-gradient-to-r from-orange-500 to-amber-400"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: autoplayMs / 1000, ease: "linear" }}
                    />
                  ) : null}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
