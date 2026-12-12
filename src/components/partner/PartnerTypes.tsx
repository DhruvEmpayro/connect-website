"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Banknote, Fingerprint, Presentation, Store, UserSearch, UsersRound } from "lucide-react";
import { StableSwap } from "@/components/motion/StableSwap";
import { PARTNER_TYPES } from "@/config/partner";
import { cn } from "@/lib/utils";

const ICONS = [UsersRound, UserSearch, Banknote, Store, Fingerprint, Presentation];
const AUTO_MS = 5000;

/** "Who can become our partners?" — tab list + one detail panel that never changes height. */
export function PartnerTypes() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPicked, setUserPicked] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const auto = !reduce && !paused && !userPicked;

  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % PARTNER_TYPES.length), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [auto, active]);

  const pick = (i: number) => {
    setUserPicked(true);
    setActive(i);
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = PARTNER_TYPES.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % n
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + n) % n
      : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    pick(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div role="tablist" aria-orientation="vertical" aria-label="Partner types" className="flex flex-col gap-2">
        {PARTNER_TYPES.map((p, i) => {
          const Icon = ICONS[i];
          const on = i === active;
          return (
            <button
              key={p.name}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`partner-tab-${i}`}
              aria-selected={on}
              aria-controls="partner-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "focus-ring relative flex cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors duration-300",
                on ? "border-orange-300 text-navy" : "border-border bg-white/80 text-zinc-600 hover:border-orange-200 hover:bg-white",
              )}
            >
              {on ? (
                <motion.span
                  layoutId="partner-tab-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  className="absolute inset-0 bg-gradient-to-r from-orange-50 via-white to-amber-50/60"
                />
              ) : null}
              <span
                className={cn(
                  "relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                  on ? "bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_8px_20px_-8px_rgba(249,115,22,0.8)]" : "bg-zinc-100 text-zinc-500",
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="relative min-w-0 flex-1">
                <span className="block text-sm font-semibold leading-snug">{p.name}</span>
                <span className="block text-xs text-muted">{p.tag}</span>
              </span>
              {/* Autoplay progress */}
              {on && auto ? (
                <motion.span
                  key={`bar-${active}`}
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-orange-500 to-amber-400"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div
        id="partner-panel"
        role="tabpanel"
        aria-labelledby={`partner-tab-${active}`}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950 p-7 text-white shadow-[0_36px_80px_-30px_rgba(9,9,11,0.55)] sm:p-9"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse at 80% 0%, black 20%, transparent 70%)",
          }}
        />
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-orange-500/25 blur-3xl" />

        <StableSwap
          activeKey={active}
          className="relative h-full"
          itemClassName="flex h-full flex-col"
          items={PARTNER_TYPES.map((p, i) => {
            const Icon = ICONS[i];
            return {
              key: i,
              node: (
                <>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_18px_40px_-14px_rgba(249,115,22,0.9)]">
                      <Icon className="h-8 w-8" />
                    </span>
                    <span className="heading-display text-5xl font-bold text-white/10 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-7 text-xs font-semibold tracking-[0.14em] text-orange-300 uppercase">{p.tag}</p>
                  <h3 className="heading-display mt-2 text-2xl font-bold sm:text-3xl">{p.name}</h3>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-zinc-300">{p.description}</p>
                  <div className="mt-auto pt-8">
                    <a
                      href="#partner-form"
                      className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-orange-50"
                    >
                      Become a partner
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </>
              ),
            };
          })}
        />
      </div>
    </div>
  );
}
