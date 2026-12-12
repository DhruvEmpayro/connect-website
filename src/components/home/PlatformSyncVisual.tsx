"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCheck, Globe, Laptop, Monitor, RefreshCw, Smartphone, Tablet } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { Avatar, TypingDots, useLoop } from "@/components/features/demos/primitives";
import { cn } from "@/lib/utils";

const PLATFORMS = [
  { icon: Globe, name: "Web", note: "Any modern browser" },
  { icon: Monitor, name: "Windows", note: "Microsoft Store app" },
  { icon: Laptop, name: "macOS", note: "Universal Apple-silicon build" },
  { icon: Smartphone, name: "Android", note: "Google Play" },
  { icon: Tablet, name: "iOS", note: "App Store" },
];

const MSG = "Proposal is final — sending to client now.";

/**
 * Steps: 0 typing on phone → 1 sent from phone → 2 appears on desktop & web → 3 seen tick syncs back.
 */
export function PlatformSyncVisual() {
  const { ref, step } = useLoop(4, 1500, 2600);
  const sent = step >= 1;
  const synced = step >= 2;
  const seen = step >= 3;

  return (
    <div ref={ref} className="relative">
      <p className="sr-only">
        Illustration: a message typed on the phone app appears instantly in the desktop app and the web app, and the
        seen receipt syncs back to the phone.
      </p>

      {/* ── Stage ── */}
      <div
        aria-hidden
        className="relative aspect-[16/12.5] overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-orange-50 via-white to-amber-50/70 sm:aspect-[16/10.5]"
      >
        <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(234,88,12,0.16)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-orange-400/25 blur-3xl" />

        {/* Desktop app (Windows / macOS) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="absolute top-[6%] left-[4%] w-[60%]"
        >
          <div className={cn("overflow-hidden rounded-xl border bg-zinc-950 shadow-[0_30px_60px_-30px_rgba(24,24,27,0.6)] transition-shadow duration-500", synced ? "border-orange-400/70 shadow-[0_0_0_4px_rgba(249,115,22,0.18),0_30px_60px_-30px_rgba(24,24,27,0.6)]" : "border-zinc-800")}>
            <div className="flex items-center gap-1 border-b border-white/10 px-2.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
              <span className="ml-1.5 text-[8px] font-semibold text-zinc-400 sm:text-[9px]">Connect · Desktop</span>
            </div>
            <div className="grid aspect-[16/9] grid-cols-[28%_1fr]">
              <div className="space-y-1.5 border-r border-white/10 p-2">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={cn("flex items-center gap-1 rounded px-1 py-0.5", i === 0 && "bg-orange-500/20")}>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-orange-400 to-amber-300" />
                    <span className="h-1 flex-1 rounded-full bg-white/15" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col justify-start gap-1.5 p-2 sm:p-3">
                <span className="w-3/5 rounded-md rounded-bl-sm bg-white/10 px-1.5 py-1 text-[7px] text-zinc-300 sm:text-[9px]">Is the proposal ready?</span>
                <AnimatePresence>
                  {synced ? (
                    <motion.span
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="ml-auto max-w-[80%] rounded-md rounded-br-sm bg-orange-500 px-1.5 py-1 text-[7px] text-white sm:text-[9px]"
                    >
                      {MSG}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </div>
          <div className="mx-auto h-[10%] min-h-3 w-[14%] bg-gradient-to-b from-zinc-300 to-zinc-200" />
          <div className="mx-auto h-1.5 w-[32%] rounded-full bg-zinc-300" />
        </motion.div>

        {/* Web app */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="absolute top-[30%] right-[3%] w-[40%] animate-float-y [animation-duration:7s]"
        >
          <div className={cn("overflow-hidden rounded-xl border bg-white transition-shadow duration-500", synced ? "border-orange-300 shadow-[0_0_0_4px_rgba(249,115,22,0.14),0_24px_50px_-28px_rgba(24,24,27,0.45)]" : "border-border shadow-[0_24px_50px_-28px_rgba(24,24,27,0.45)]")}>
            <div className="flex items-center gap-1.5 border-b border-border bg-zinc-50 px-2 py-1.5">
              <Globe className="h-2.5 w-2.5 text-zinc-400" />
              <span className="h-2 flex-1 rounded-full bg-zinc-200/80 px-1.5 text-[6px] leading-2 text-zinc-500 sm:text-[7px]">Connect · Web</span>
            </div>
            <div className="flex aspect-[4/2.6] flex-col justify-start gap-1.5 p-2 sm:p-3">
              <span className="w-3/4 rounded-md rounded-bl-sm bg-zinc-100 px-1.5 py-1 text-[7px] text-zinc-600 sm:text-[8px]">Is the proposal ready?</span>
              <AnimatePresence>
                {synced ? (
                  <motion.span
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE, delay: 0.12 }}
                    className="ml-auto max-w-[85%] rounded-md rounded-br-sm bg-orange-500 px-1.5 py-1 text-[7px] text-white sm:text-[8px]"
                  >
                    {MSG}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Phone (Android / iOS) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
          className="absolute bottom-[4%] left-[36%] w-[20%] min-w-[84px]"
        >
          <div className={cn("rounded-[1.1rem] border-[3px] bg-zinc-950 p-1 shadow-[0_30px_60px_-24px_rgba(24,24,27,0.7)] transition-colors duration-500", sent && !synced ? "border-orange-500" : "border-zinc-800")}>
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-white/20" />
            <div className="rounded-[0.8rem] bg-zinc-900 p-1.5">
              <div className="flex items-center gap-1 border-b border-white/10 pb-1">
                <Avatar name="Aman Gupta" i={1} size="sm" />
                <span className="text-[7px] font-semibold text-white">Aman</span>
              </div>
              <div className="flex aspect-[9/14] flex-col justify-end gap-1 pt-1.5">
                <span className="w-4/5 rounded-md rounded-bl-sm bg-white/10 px-1 py-0.5 text-[6px] text-zinc-300 sm:text-[7px]">Is the proposal ready?</span>
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.span
                      key="msg"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="ml-auto max-w-[90%] rounded-md rounded-br-sm bg-orange-500 px-1 py-0.5 text-[6px] text-white sm:text-[7px]"
                    >
                      {MSG}
                      <span className={cn("mt-0.5 flex items-center justify-end gap-0.5 text-[5px] transition-colors sm:text-[6px]", seen ? "text-sky-200" : "text-white/60")}>
                        <CheckCheck className="h-2 w-2" /> {seen ? "Seen" : "Sent"}
                      </span>
                    </motion.span>
                  ) : (
                    <motion.span key="typing" exit={{ opacity: 0 }} className="ml-auto origin-right scale-[0.6]">
                      <TypingDots />
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sync status pill */}
        <div className="absolute bottom-[6%] left-[4%]">
          <AnimatePresence mode="wait">
            <motion.span
              key={synced ? "ok" : "sync"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold shadow-sm sm:text-xs",
                synced ? "bg-zinc-900 text-white" : "border border-orange-200 bg-white text-orange-600",
              )}
            >
              {synced ? (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> In sync on 3 devices
                </>
              ) : (
                <>
                  <RefreshCw className={cn("h-3 w-3", sent && "animate-spin")} /> {sent ? "Syncing…" : "Typing on phone"}
                </>
              )}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Platform strip ── */}
      <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {PLATFORMS.map(({ icon: Icon, name, note }, i) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.06 }}
            className={cn(
              "group flex items-center gap-2.5 rounded-2xl border border-border bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-[var(--shadow-lift)] sm:flex-col sm:text-center",
              i === PLATFORMS.length - 1 && "col-span-2 sm:col-span-1",
            )}
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-500 group-hover:text-white">
              <Icon className="h-[18px] w-[18px]" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-navy">{name}</span>
              <span className="block text-[11px] leading-tight text-muted">{note}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
