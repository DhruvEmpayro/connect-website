"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLoop } from "./primitives";
import { FillPage } from "./shell";

/*
 * Settings → Appearance & Wallpaper, after Connect-Frontend (ChatGeneralSettingsPanel,
 * ChatBubbleColorControls, ChatWallpaperPreviewCanvas, ChatWallpaperPreviewModal) with the presets
 * the backend ships (chatTheme.js): "Theme & Canvas Controls" on the left — Themes, Background,
 * Background patterns, Choose Image / Adjust Dimming, Sender and Receiver bubble, Seen tick — and
 * the "Live Chat Canvas Preview" on the right. The loop changes one control at a time and saves.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

const THEMES = [
  { name: "Classic", bg: "#F5F5F5", sender: "#E4E4E4", receiver: "#FFFFFF" },
  { name: "Ocean", bg: "#D6EAF8", sender: "#0078D4", receiver: "#FFFFFF" },
  { name: "Forest", bg: "#E7F6EF", sender: "#0F766E", receiver: "#FFFFFF" },
  { name: "Sunset", bg: "#FFF1E6", sender: "#C2410C", receiver: "#FFFFFF" },
  { name: "Lavender", bg: "#F0E9FA", sender: "#7C3AED", receiver: "#FFFFFF" },
  { name: "Blossom", bg: "#FDECEF", sender: "#DB2777", receiver: "#FFFFFF" },
  { name: "Midnight", bg: "#0F2744", sender: "#0078D4", receiver: "#E2E8F0" },
  { name: "Graphite", bg: "#111827", sender: "#4F46E5", receiver: "#F1F5F9" },
];
const BACKGROUNDS = ["#F5F5F5", "#FFFFFF", "#E8EEF4", "#D6EAF8", "#E7F6EF", "#F8F1E3", "#F0E9FA", "#FDECEF", "#FFF1E6", "#1E293B", "#0F2744", "#111827"];
const PATTERN_URL = "https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/CONNECT/ChatBackground/";
const PATTERNS = ["1.png", "2.jpg", "3.jpg", "4.webp", "5.avif"];
const SENDERS = ["#E4E4E4", "#0078D4", "#0369A1", "#15803D", "#7C3AED", "#E11D48", "#334155", "#F59E0B", "#0F766E", "#4F46E5", "#C2410C", "#DB2777"];
const RECEIVERS = ["#FFFFFF", "#F1F5F9", "#E0F2FE", "#D1FAE5", "#EDE9FE", "#FEF3C7", "#FFE4E6", "#E2E8F0"];
const TICKS = [
  { name: "Auto", hex: "" },
  { name: "Blue", hex: "#0078D4" },
  { name: "Green", hex: "#16A34A" },
  { name: "Teal", hex: "#0D9488" },
  { name: "Cyan", hex: "#0891B2" },
  { name: "Pink", hex: "#DB2777" },
  { name: "Orange", hex: "#EA580C" },
];

type Canvas = { kind: "color"; hex: string } | { kind: "pattern"; i: number } | { kind: "image" };
type State = {
  theme: number | null;
  canvas: Canvas;
  sender: string;
  receiver: string;
  tick: number;
  dim: number;
  focus: "themes" | "bg" | "pattern" | "image" | "sender" | "tick" | "save" | null;
  dirty: boolean;
  modal: boolean;
  saved: boolean;
};

const BASE: State = { theme: 0, canvas: { kind: "color", hex: "#F5F5F5" }, sender: "#E4E4E4", receiver: "#FFFFFF", tick: 0, dim: 20, focus: null, dirty: false, modal: false, saved: false };
const STEPS: State[] = [
  BASE,
  { ...BASE, theme: 1, canvas: { kind: "color", hex: "#D6EAF8" }, sender: "#0078D4", focus: "themes", dirty: true },
  { ...BASE, theme: 6, canvas: { kind: "color", hex: "#0F2744" }, sender: "#0078D4", receiver: "#E2E8F0", focus: "themes", dirty: true },
  { ...BASE, theme: null, canvas: { kind: "pattern", i: 1 }, sender: "#0078D4", receiver: "#E2E8F0", focus: "pattern", dirty: true },
  { ...BASE, theme: null, canvas: { kind: "image" }, sender: "#0078D4", receiver: "#E2E8F0", focus: "image", dirty: true },
  { ...BASE, theme: null, canvas: { kind: "image" }, sender: "#0078D4", receiver: "#E2E8F0", dim: 40, focus: "image", dirty: true, modal: true },
  { ...BASE, theme: null, canvas: { kind: "image" }, sender: "#7C3AED", receiver: "#E2E8F0", dim: 40, focus: "sender", dirty: true },
  { ...BASE, theme: null, canvas: { kind: "image" }, sender: "#7C3AED", receiver: "#E2E8F0", tick: 2, dim: 40, focus: "tick", dirty: true },
  { ...BASE, theme: null, canvas: { kind: "image" }, sender: "#7C3AED", receiver: "#E2E8F0", tick: 2, dim: 40, focus: "save", dirty: false, saved: true },
];

const isDark = (hex: string) => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.55;
};

/* ------------------------------------------------------------------ */
/* Wallpaper                                                           */
/* ------------------------------------------------------------------ */

function Mountains() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="ap-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#312e81" />
        </linearGradient>
      </defs>
      <rect width="200" height="160" fill="url(#ap-sky)" />
      <circle cx="148" cy="44" r="15" fill="#fde68a" opacity="0.9" />
      <g fill="#fff" opacity="0.8">
        <circle cx="30" cy="22" r="0.9" />
        <circle cx="62" cy="40" r="0.7" />
        <circle cx="96" cy="16" r="1" />
        <circle cx="176" cy="80" r="0.8" />
      </g>
      <path d="M0 110 L40 72 L70 98 L110 58 L150 96 L178 76 L200 92 L200 160 L0 160 Z" fill="#4338ca" opacity="0.85" />
      <path d="M0 130 L34 108 L76 126 L120 100 L164 124 L200 112 L200 160 L0 160 Z" fill="#1e1b4b" />
    </svg>
  );
}

function CanvasBg({ canvas }: { canvas: Canvas }) {
  const key = canvas.kind === "color" ? canvas.hex : canvas.kind === "pattern" ? `p${canvas.i}` : "img";
  return (
    <AnimatePresence initial={false}>
      <motion.div key={key} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}>
        {canvas.kind === "color" ? <div className="absolute inset-0" style={{ background: canvas.hex }} /> : null}
        {canvas.kind === "pattern" ? <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${PATTERN_URL}${PATTERNS[canvas.i]})`, backgroundColor: "#e8eef4" }} /> : null}
        {canvas.kind === "image" ? <Mountains /> : null}
      </motion.div>
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Preview                                                             */
/* ------------------------------------------------------------------ */

function DoubleTick({ color, single = false }: { color: string; single?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {single ? (
        <polyline points="4.5 11.5 9.5 16.5 19.5 6.5" />
      ) : (
        <>
          <polyline points="2 11.5 7 16.5 17 6.5" />
          <polyline points="7 11.5 12 16.5 22 6.5" />
        </>
      )}
    </svg>
  );
}

function Msg({ s, mine, children, seen = true }: { s: State; mine?: boolean; children: ReactNode; seen?: boolean }) {
  const senderDark = isDark(s.sender);
  const tick = TICKS[s.tick].hex || (senderDark ? "#7dd3fc" : "#0078D4");
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <motion.div
        className={cn("max-w-[80%] rounded-[11px] border px-2.5 pt-1.5 pb-1 text-[11.5px] leading-snug shadow-[0_1px_2px_rgba(0,0,0,0.06)]", mine && senderDark ? "text-white" : "text-[#1a2b3d]")}
        animate={{ backgroundColor: mine ? s.sender : s.receiver, borderColor: mine ? (senderDark ? s.sender : "#D1D5DB") : "#E5E7EB" }}
        transition={{ duration: 0.6 }}
      >
        {children}
        <span className={cn("mt-0.5 flex items-center justify-end gap-1 text-[9px]", mine && senderDark ? "text-white/75" : "text-slate-500")}>
          10:4{mine ? "2" : "1"} AM
          {mine ? (
            <motion.span key={`${s.tick}-${s.sender}`} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
              <DoubleTick color={seen ? tick : senderDark ? "rgba(255,255,255,0.7)" : "#64748b"} single={!seen} />
            </motion.span>
          ) : null}
        </span>
      </motion.div>
    </div>
  );
}

function Preview({ s }: { s: State }) {
  const badge = s.canvas.kind === "image" ? `Dim: ${s.dim}%` : s.canvas.kind === "pattern" ? "Pattern" : s.theme === 0 ? "Default" : "Color";
  return (
    <div className="rounded-xl bg-slate-50 p-3.5">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-[#0078d4]">
          <Icon icon="mdi:cellphone-screenshot" className="text-[13px]" aria-hidden />
        </span>
        <span className="flex-1 text-[10.5px] font-bold tracking-wider text-slate-700 uppercase">Live Chat Canvas Preview</span>
        <span className="text-[10px] text-slate-400">Interactive preview</span>
      </div>
      <div className="relative flex h-[262px] flex-col overflow-hidden rounded-xl border border-slate-300">
        <div className="relative z-10 flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-2">
          <span className="relative">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0078D4] text-[11px] font-bold text-white">A</span>
            <span className="absolute -right-px -bottom-px h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
          </span>
          <span className="flex-1">
            <span className="block text-[12px] font-semibold text-slate-900">Alex Johnson</span>
            <span className="block text-[10px] text-emerald-600">Online</span>
          </span>
          <AnimatePresence mode="wait">
            <motion.span key={badge} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} className="rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-[#0078d4]">
              {badge}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <CanvasBg canvas={s.canvas} />
          <motion.div className="absolute inset-0 bg-black" animate={{ opacity: s.canvas.kind === "image" ? s.dim / 100 : 0 }} transition={{ duration: 0.7 }} />
          <div className="relative flex h-full flex-col justify-end gap-2 p-3">
            <Msg s={s}>Hey — can you review the new project deck?</Msg>
            <Msg s={s} mine>Sure, I&apos;ll take a look this afternoon.</Msg>
            <Msg s={s}>Thanks! Background looks good on bubbles too.</Msg>
            <Msg s={s} mine seen={false}>
              Great, sending the notes next.
            </Msg>
          </div>
        </div>
      </div>
      <p className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-[10px] leading-snug text-sky-800">
        <Icon icon="mdi:information-outline" className="mt-px shrink-0 text-[12px]" aria-hidden />
        On an image or pattern, every bubble color can be used. Pale bubbles get a soft edge so they stay visible.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */

function Field({ on, label, desc, children, restore = true }: { on: boolean; label: string; desc: string; children: ReactNode; restore?: boolean }) {
  return (
    <motion.div
      className="relative -mx-2 rounded-xl border px-2 py-1"
      animate={{ backgroundColor: on ? "rgba(224,242,254,0.7)" : "rgba(255,255,255,0)", borderColor: on ? "rgba(56,189,248,0.7)" : "rgba(255,255,255,0)" }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold text-slate-800">{label}</span>
          <span className="block truncate text-[9.5px] text-slate-500">{desc}</span>
        </span>
        {restore ? (
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500">
            <Icon icon="mdi:restore" className="text-[12px]" aria-hidden />
          </span>
        ) : null}
      </div>
      {children}
      {on ? (
        <motion.span aria-hidden className="pointer-events-none absolute right-1 bottom-0 text-slate-900" initial={{ opacity: 0, x: 14, y: 14 }} animate={{ opacity: 1, x: 0, y: 0, scale: [1, 0.8, 1] }} transition={{ duration: 0.5, scale: { delay: 0.45, duration: 0.25 } }}>
          <Icon icon="mdi:cursor-default" className="text-[15px] drop-shadow" />
        </motion.span>
      ) : null}
    </motion.div>
  );
}

function Swatch({ hex, on, size = 20 }: { hex: string; on: boolean; size?: number }) {
  return (
    <motion.span
      className="shrink-0 rounded-full border border-slate-300"
      style={{ width: size, height: size, background: hex }}
      animate={{ scale: on ? 1.1 : 1, boxShadow: on ? "0 0 0 2px #fff, 0 0 0 4px #0078d4" : "0 0 0 0px #fff, 0 0 0 0px #0078d4" }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
    />
  );
}

function Controls({ s }: { s: State }) {
  const bgHex = s.canvas.kind === "color" ? s.canvas.hex : null;
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-[#0078d4]">
          <Icon icon="mdi:palette-swatch-outline" className="text-[15px]" aria-hidden />
        </span>
        <span>
          <span className="block text-[10.5px] font-bold tracking-wider text-slate-700 uppercase">Theme &amp; Canvas Controls</span>
          <span className="block text-[9.5px] text-slate-400">Select presets or configure custom background and bubble colors</span>
        </span>
      </div>

      <Field on={s.focus === "themes"} label="Themes" desc="Start from a ready-made look, then fine-tune the colors below" restore={false}>
        <div className="grid grid-cols-8 gap-1">
          {THEMES.map((t, i) => {
            const on = s.theme === i;
            return (
              <motion.span key={t.name} className="rounded-md border p-[3px]" animate={{ borderColor: on ? "#0078d4" : "#e2e8f0", boxShadow: on ? "0 0 0 2px rgba(0,120,212,0.3)" : "0 0 0 0 rgba(0,0,0,0)" }}>
                <span className="flex h-6 flex-col justify-center gap-[3px] rounded px-1" style={{ background: t.bg }}>
                  <span className="h-1 w-4 rounded-full border border-black/5" style={{ background: t.receiver }} />
                  <span className="ml-auto h-1 w-4 rounded-full" style={{ background: t.sender }} />
                </span>
                <span className="mt-0.5 block truncate text-center text-[7.5px] font-semibold text-slate-700">{t.name}</span>
              </motion.span>
            );
          })}
        </div>
      </Field>

      <Field on={s.focus === "bg"} label="Background" desc="Choose a color, or use a custom wallpaper below">
        <div className="flex flex-wrap gap-1.5">
          {BACKGROUNDS.map((h) => (
            <Swatch key={h} hex={h} on={bgHex?.toUpperCase() === h} size={18} />
          ))}
        </div>
      </Field>

      <Field on={s.focus === "pattern" || s.focus === "image"} label="Background patterns" desc="Choose a pattern image instead of a flat color" restore={false}>
        <div className="flex items-center gap-1.5">
          {PATTERNS.map((p, i) => {
            const on = s.canvas.kind === "pattern" && s.canvas.i === i;
            return (
              <motion.span
                key={p}
                className="h-7 w-10 rounded-lg border border-slate-200 bg-slate-100 bg-cover bg-center"
                style={{ backgroundImage: `url(${PATTERN_URL}${p})` }}
                animate={{ boxShadow: on ? "0 0 0 2px #fff, 0 0 0 4px #0078d4" : "0 0 0 0px #fff, 0 0 0 0px #0078d4" }}
              />
            );
          })}
        </div>
        <div className="mt-2 flex gap-1.5">
          <span className="inline-flex h-7 items-center gap-1 rounded-xl bg-[#0078D4] px-2.5 text-[10.5px] font-semibold text-white">
            <Icon icon="mdi:image-plus" className="text-[13px]" aria-hidden /> {s.canvas.kind === "image" ? "Change Image" : "Choose Image"}
          </span>
          {s.canvas.kind === "image" ? (
            <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="inline-flex h-7 items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 text-[10.5px] font-semibold text-slate-700">
              <Icon icon="mdi:tune-variant" className="text-[13px]" aria-hidden /> Adjust Dimming
            </motion.span>
          ) : null}
        </div>
      </Field>

      <div className="border-t border-slate-200" />

      <Field on={s.focus === "sender"} label="Sender bubble" desc="Messages you send">
        <div className="flex flex-wrap gap-1.5">
          {SENDERS.map((h) => (
            <Swatch key={h} hex={h} on={s.sender.toUpperCase() === h} size={18} />
          ))}
        </div>
      </Field>

      <Field on={false} label="Receiver bubble" desc="Messages you receive">
        <div className="flex flex-wrap gap-1.5">
          {RECEIVERS.map((h) => (
            <Swatch key={h} hex={h} on={s.receiver.toUpperCase() === h} size={18} />
          ))}
        </div>
      </Field>

    </div>
  );
}

/** Seen tick, shown under the preview (it is drawn on your own bubble there). */
function SeenTickField({ s }: { s: State }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-1">
      <Field on={s.focus === "tick"} label="Seen tick" desc={`${TICKS[s.tick].name} · Colors that stand out on your sender bubble`}>
        <div className="flex flex-wrap gap-1.5">
          {TICKS.map((t, i) => {
            const on = s.tick === i;
            return (
              <motion.span
                key={t.name}
                className="flex h-6 min-w-[2rem] items-center justify-center gap-0.5 rounded-full px-1.5"
                animate={{ backgroundColor: s.sender, boxShadow: on ? "0 0 0 2px #fff, 0 0 0 4px #0078d4" : "0 0 0 0px #fff, 0 0 0 0px #0078d4" }}
              >
                <DoubleTick color={t.hex || (isDark(s.sender) ? "#7dd3fc" : "#0078D4")} />
                {i === 0 ? <span className={cn("text-[7.5px] font-bold", isDark(s.sender) ? "text-white" : "text-slate-700")}>AUTO</span> : null}
              </motion.span>
            );
          })}
        </div>
      </Field>
    </div>
  );
}

function DimmingModal({ dim }: { dim: number }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-40 flex items-center justify-center bg-slate-900/30">
      <motion.div initial={{ y: 16, scale: 0.96 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.35, ease: EASE }} className="w-[380px] rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_30px_60px_-30px_rgba(15,42,92,0.6)]">
        <div className="flex items-center">
          <p className="flex-1 text-[14px] font-bold text-slate-900">Preview chat background</p>
          <Icon icon="mdi:close" className="text-[16px] text-slate-400" aria-hidden />
        </div>
        <p className="mt-1 text-[10.5px] text-slate-500">This applies only to your main chat view. Other members will not see this wallpaper.</p>
        <div className="relative mt-2.5 h-20 overflow-hidden rounded-xl border border-slate-300">
          <Mountains />
          <motion.div className="absolute inset-0 bg-black" initial={{ opacity: 0.2 }} animate={{ opacity: dim / 100 }} transition={{ duration: 1.1, ease: EASE }} />
        </div>
        <div className="mt-2.5 rounded-xl border border-slate-200 bg-gray-50/70 p-2.5">
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-800">
            <Icon icon="solar:sun-fog-bold-duotone" className="text-[15px] text-amber-500" aria-hidden />
            Dim background
            <span className="ml-auto rounded-full bg-[#0078d4] px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">{dim}%</span>
          </div>
          <div className="mt-2.5 flex items-center gap-2 text-slate-400">
            <Icon icon="mdi:weather-sunny" className="text-[14px]" aria-hidden />
            <div className="relative h-[18px] flex-1">
              <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#E2E8F0]" />
              <motion.span className="absolute top-1/2 left-0 h-1.5 -translate-y-1/2 rounded-full bg-[#0078D4]" initial={{ width: "25%" }} animate={{ width: `${(dim / 80) * 100}%` }} transition={{ duration: 1.1, ease: EASE }} />
              <motion.span className="absolute top-0 h-[18px] w-[18px] -translate-x-1/2 rounded-full border-[3px] border-[#0078D4] bg-white shadow" initial={{ left: "25%" }} animate={{ left: `${(dim / 80) * 100}%` }} transition={{ duration: 1.1, ease: EASE }} />
            </div>
            <Icon icon="mdi:brightness-4" className="text-[14px]" aria-hidden />
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1">
            {[
              [0, "0% (Clear)"],
              [20, "20% (Default)"],
              [40, "40% (Balanced)"],
              [60, "60% (Dark)"],
            ].map(([v, l]) => (
              <span key={l} className={cn("rounded-full px-2 py-0.5 text-[9.5px] font-semibold", v === dim ? "bg-[#0078d4] text-white" : "bg-slate-100 text-slate-600")}>
                {l}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[9.5px] text-slate-500">Tip: Increase dimming to ensure message bubbles and text remain easily readable.</p>
        </div>
        <div className="mt-2.5 flex justify-end gap-2">
          <span className="rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600">Cancel</span>
          <span className="flex items-center gap-1 rounded-lg bg-[#0078d4] px-3 py-1.5 text-[11px] font-semibold text-white">
            <Icon icon="mdi:check" aria-hidden /> Use this image
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function AppearanceStudioDemo() {
  const { ref, step } = useLoop(STEPS.length, 1700, 3000);
  const s = STEPS[step];
  return (
    <FillPage label="Appearance & Wallpaper">
      <div ref={ref} className="relative flex min-h-0 flex-1 flex-col bg-white">
        <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0078d4] text-white">
            <Icon icon="mdi:palette-outline" className="text-[17px]" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-slate-900">Appearance &amp; Wallpaper</span>
            <span className="block text-[11px] text-slate-500">Chat background, bubbles &amp; preview</span>
          </span>
          <motion.span
            className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold"
            animate={{
              backgroundColor: s.dirty || s.focus === "save" ? "#0078d4" : "#e2e8f0",
              color: s.dirty || s.focus === "save" ? "#ffffff" : "#94a3b8",
              scale: s.focus === "save" ? [1, 0.92, 1] : 1,
            }}
          >
            <Icon icon="mdi:content-save-outline" className="text-[13px]" aria-hidden /> Save Changes
          </motion.span>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-2 gap-5 overflow-hidden px-5 py-3">
          <Controls s={s} />
          <div className="space-y-2.5">
            <Preview s={s} />
            <SeenTickField s={s} />
          </div>
        </div>

        <AnimatePresence>{s.modal ? <DimmingModal key="dim" dim={s.dim} /> : null}</AnimatePresence>
        <AnimatePresence>
          {s.saved ? (
            <motion.span
              key="saved"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-14 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-slate-100 bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-slate-800 shadow-[0_12px_26px_-12px_rgba(15,42,92,0.5)]"
            >
              <Icon icon="mdi:check-circle" className="text-[14px] text-emerald-500" aria-hidden />
              Appearance saved
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    </FillPage>
  );
}
