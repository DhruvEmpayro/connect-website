"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** How far ahead a meeting can be requested. */
const MAX_MONTHS_AHEAD = 12;

const pad = (n: number) => String(n).padStart(2, "0");
const toValue = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromValue = (v: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
};
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const sameDay = (a: Date | null, b: Date | null) => !!a && !!b && toValue(a) === toValue(b);
const monthIndex = (d: Date) => d.getFullYear() * 12 + d.getMonth();
const label = (d: Date) =>
  d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

/**
 * Custom date picker: past days are disabled, only today (when it still has a
 * bookable slot) and future days can be chosen. Value is "YYYY-MM-DD".
 */
export function DatePicker({
  id,
  value,
  onChange,
  onClose,
  className,
  describedBy,
  placeholder = "Select a date",
  isDayAvailable,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onClose?: () => void;
  className?: string;
  /** Id of the error message under the field. */
  describedBy?: string;
  placeholder?: string;
  /** Extra rule, e.g. "today only if a future time slot remains". */
  isDayAvailable?: (value: string) => boolean;
}) {
  const reduce = useReducedMotion();
  const dialogId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const today = startOfDay(new Date());
  const selected = fromValue(value);
  const maxMonth = monthIndex(today) + MAX_MONTHS_AHEAD;
  const lastDay = new Date(today.getFullYear(), today.getMonth() + MAX_MONTHS_AHEAD + 1, 0);

  const enabled = (d: Date) => d >= today && d <= lastDay && (isDayAvailable ? isDayAvailable(toValue(d)) : true);
  const firstEnabled = () => {
    for (let i = 0; i < 400; i++) {
      const d = addDays(today, i);
      if (enabled(d)) return d;
    }
    return today;
  };

  const [view, setView] = useState(() => selected ?? today); // any day inside the shown month
  const [focus, setFocus] = useState<Date>(() => selected ?? today);
  const [dir, setDir] = useState(0);
  const [up, setUp] = useState(false);

  /** Open upwards when the space below (inside any clipping card) is too small. */
  const decidePlacement = () => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let top = 0;
    let bottom = window.innerHeight;
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p);
      if (/(hidden|clip|auto|scroll)/.test(o.overflow + o.overflowY)) {
        const r = p.getBoundingClientRect();
        top = Math.max(top, r.top);
        bottom = Math.min(bottom, r.bottom);
      }
    }
    const NEED = 400;
    const below = bottom - rect.bottom;
    const above = rect.top - top;
    setUp(below < NEED && above > below);
  };

  const openPicker = () => {
    const start = selected && enabled(selected) ? selected : firstEnabled();
    setView(start);
    setFocus(start);
    setDir(0);
    decidePlacement();
    setOpen(true);
  };
  const close = (returnFocus = true) => {
    setOpen(false);
    onClose?.();
    if (returnFocus) wrapRef.current?.querySelector<HTMLButtonElement>(`#${CSS.escape(id)}`)?.focus();
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Keep keyboard focus on the focused day
  useEffect(() => {
    if (!open) return;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${toValue(focus)}"]`)?.focus({ preventScroll: true });
  }, [open, focus, view]);

  const shiftMonth = (delta: number) => {
    const next = new Date(view.getFullYear(), view.getMonth() + delta, 1);
    if (monthIndex(next) < monthIndex(today) || monthIndex(next) > maxMonth) return;
    setDir(delta);
    setView(next);
    // Move focus into the new month on the first selectable day
    const probe = next < today ? today : next;
    let f = probe;
    for (let i = 0; i < 31 && (!enabled(f) || f.getMonth() !== next.getMonth()); i++) f = addDays(probe, i + 1);
    setFocus(f.getMonth() === next.getMonth() ? f : probe);
  };

  const pick = (d: Date) => {
    if (!enabled(d)) return;
    onChange(toValue(d));
    close();
  };

  const moveFocus = (n: number) => {
    let next = addDays(focus, n);
    if (next < today) next = today;
    if (next > lastDay) next = lastDay;
    if (next.getMonth() !== view.getMonth() || next.getFullYear() !== view.getFullYear()) {
      setDir(next > focus ? 1 : -1);
      setView(next);
    }
    setFocus(next);
  };

  const onGridKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in map) {
      e.preventDefault();
      moveFocus(map[e.key]);
    } else if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      shiftMonth(e.key === "PageUp" ? -1 : 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(focus);
    }
  };

  // Build a Monday-first grid for the visible month
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1)),
  ];
  while (cells.length < 42) cells.push(null); // always 6 rows → popover never changes height

  const canPrev = monthIndex(view) > monthIndex(today);
  const canNext = monthIndex(view) < maxMonth;

  const tomorrow = addDays(today, 1);
  const nextMonday = addDays(today, ((8 - today.getDay()) % 7) || 7);
  const quick = [
    { label: "Today", date: today },
    { label: "Tomorrow", date: tomorrow },
    { label: "Next Monday", date: nextMonday },
  ].filter((q) => enabled(q.date));

  return (
    <div ref={wrapRef} className="relative" onKeyDown={(e) => e.key === "Escape" && open && (e.stopPropagation(), close())}>
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-describedby={describedBy}
        onClick={() => (open ? close() : openPicker())}
        className={cn("flex cursor-pointer items-center gap-2 text-left", className, "pr-3.5")}
      >
        <span className={cn("min-w-0 flex-1 truncate", !selected && "text-zinc-500")}>{selected ? label(selected) : placeholder}</span>
        {/* room for the clear button, only when there is something to clear */}
        {selected ? <span aria-hidden className="w-6 shrink-0" /> : null}
        <CalendarDays className={cn("h-4 w-4 shrink-0 transition-colors", open || selected ? "text-orange-500" : "text-zinc-500")} />
      </button>
      {selected ? (
        <button
          type="button"
          aria-label="Clear date"
          onClick={() => onChange("")}
          className="absolute top-1/2 right-[38px] inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-700"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : null}

      <AnimatePresence>
        {open ? (
          <motion.div
            id={dialogId}
            role="dialog"
            aria-modal="false"
            aria-label="Choose a meeting date"
            initial={reduce ? false : { opacity: 0, y: up ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: up ? 6 : -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className={cn(
              "absolute left-0 z-40 w-[min(20.5rem,calc(100vw-3rem))] rounded-2xl border border-border bg-white p-3.5",
              up ? "bottom-full mb-2 origin-bottom-left" : "top-full mt-2 origin-top-left",
            )}
            style={{ boxShadow: "0 28px 60px -20px rgba(9,9,11,0.3)" }}
          >
            {/* Month header */}
            <div className="flex items-center justify-between px-1 pb-2">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                disabled={!canPrev}
                aria-label="Previous month"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-600 transition hover:bg-orange-50 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.p
                  key={monthIndex(view)}
                  aria-live="polite"
                  initial={reduce ? false : { opacity: 0, x: dir * 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: dir * -16 }}
                  transition={{ duration: 0.2 }}
                  className="text-sm font-bold text-navy"
                >
                  {MONTHS[view.getMonth()]} {view.getFullYear()}
                </motion.p>
              </AnimatePresence>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                disabled={!canNext}
                aria-label="Next month"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-600 transition hover:bg-orange-50 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 pb-1" aria-hidden>
              {WEEKDAYS.map((w, i) => (
                <span key={w} className={cn("py-1 text-center text-xs font-semibold", i >= 5 ? "text-orange-500" : "text-zinc-500")}>
                  {w}
                </span>
              ))}
            </div>

            {/* Days */}
            <div className="overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.div
                  key={monthIndex(view)}
                  ref={gridRef}
                  role="grid"
                  aria-label={`${MONTHS[view.getMonth()]} ${view.getFullYear()}`}
                  onKeyDown={onGridKey}
                  initial={reduce ? false : { opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-7 gap-1"
                >
                  {cells.map((d, i) => {
                    if (!d) return <span key={`e${i}`} className="h-9" aria-hidden />;
                    const isEnabled = enabled(d);
                    const isSel = sameDay(d, selected);
                    const isToday = sameDay(d, today);
                    const isFocus = sameDay(d, focus);
                    return (
                      <button
                        key={toValue(d)}
                        type="button"
                        role="gridcell"
                        data-day={toValue(d)}
                        tabIndex={isFocus ? 0 : -1}
                        disabled={!isEnabled}
                        aria-selected={isSel}
                        aria-current={isToday ? "date" : undefined}
                        aria-label={`${label(d)}${isEnabled ? "" : " (unavailable)"}`}
                        onClick={() => pick(d)}
                        onFocus={() => setFocus(d)}
                        className={cn(
                          "relative h-9 rounded-xl text-sm font-medium tabular-nums transition-all duration-150 outline-none",
                          isEnabled && !isSel && "cursor-pointer text-navy hover:bg-orange-50 hover:text-orange-700 focus-visible:ring-2 focus-visible:ring-orange-400",
                          !isEnabled && "cursor-not-allowed text-zinc-300 line-through decoration-zinc-300/70",
                          isSel && "cursor-pointer bg-gradient-to-br from-orange-500 to-orange-600 font-bold text-white shadow-[0_8px_18px_-8px_rgba(31,29,26,0.9)] focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2",
                          isToday && !isSel && isEnabled && "ring-1 ring-orange-300 ring-inset",
                        )}
                      >
                        {d.getDate()}
                        {isToday ? (
                          <span className={cn("absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full", isSel ? "bg-white" : "bg-orange-500")} />
                        ) : null}
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quick picks */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
              {quick.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => pick(q.date)}
                  className={cn(
                    "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition",
                    sameDay(q.date, selected) ? "bg-orange-500 text-white" : "bg-orange-50 text-orange-700 hover:bg-orange-100",
                  )}
                >
                  {q.label}
                </button>
              ))}
              {selected ? (
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    close();
                  }}
                  className="ml-auto cursor-pointer rounded-full px-3 py-1 text-xs font-semibold text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800"
                >
                  Clear
                </button>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
