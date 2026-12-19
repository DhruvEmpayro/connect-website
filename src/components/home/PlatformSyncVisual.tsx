"use client";

/*
 * "Every device" visual — real SVG device frames (iMac, MacBook, iPhone) with the Connect app
 * running inside each screen. Everything is laid out on one fixed 960×600 canvas and scaled as
 * a unit, so the hardware stays crisp and in proportion at any width.
 *
 * Steps: 0 typing on phone → 1 sent from phone → 2 appears on desktop & web → 3 seen syncs back.
 */

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BellRing,
  Check,
  CheckCheck,
  CircleCheckBig,
  Files,
  Globe,
  Headphones,
  Laptop,
  Lock,
  MessagesSquare,
  Monitor,
  RefreshCw,
  Search,
  Send,
  Smartphone,
  Tablet,
  Video,
} from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { useLoop } from "@/components/features/demos/primitives";
import { cn } from "@/lib/utils";
import { avatarInitial } from "@/lib/avatar";

const PLATFORMS = [
  { icon: Globe, name: "Web", note: "Any modern browser" },
  { icon: Monitor, name: "Windows", note: "Microsoft Store app" },
  { icon: Laptop, name: "macOS", note: "Universal Apple-silicon build" },
  { icon: Smartphone, name: "Android", note: "Google Play" },
  { icon: Tablet, name: "iOS", note: "App Store" },
];

const MSG = "Proposal is final — sending to client now.";
const W = 960;
const H = 600;

/* ───────────────────────── Scaling stage ───────────────────────── */

function Stage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: W, height: H, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
      >
        {children}
      </div>
    </div>
  );
}

/* ───────────────────────── Small app pieces ───────────────────────── */

const PALETTE = ["#2563EB", "#7C3AED", "#DB2777", "#16A34A", "#0D9488", "#EA580C", "#0284C7", "#B45309"];
function colorOf(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = ((h << 5) - h + name.charCodeAt(i)) | 0;
  return PALETTE[Math.abs(h) % PALETTE.length];
}

function Av({ name, size = 18, online = false }: { name: string; size?: number; online?: boolean }) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      <span
        className="flex h-full w-full items-center justify-center rounded-full font-semibold text-white"
        style={{ background: colorOf(name), fontSize: size * 0.45 }}
      >
        {avatarInitial(name)}
      </span>
      {online ? (
        <span className="absolute -right-px -bottom-px rounded-full border border-white bg-emerald-500" style={{ width: size * 0.34, height: size * 0.34 }} />
      ) : null}
    </span>
  );
}

const CHATS = [
  { name: "Aman Gupta", last: "Is the proposal ready?" },
  { name: "Priya Sharma", last: "New mockups are in Files" },
  { name: "Neha Patel", last: "Thanks! 👍" },
  { name: "Rahul Verma", last: "Closed 3 deals today" },
  { name: "Karan Mehta", last: "Call at 4?" },
];

function Theirs({ children, size }: { children: ReactNode; size: number }) {
  return (
    <span className="w-fit max-w-[80%] rounded-[7px] border border-gray-200 bg-white px-2 py-1 leading-snug text-gray-800 shadow-[0_1px_1px_rgba(0,0,0,0.04)]" style={{ fontSize: size }}>
      {children}
      <span className="mt-0.5 block text-right text-slate-400" style={{ fontSize: size * 0.72 }}>
        9:40 AM
      </span>
    </span>
  );
}

function Mine({ show, size, seen = true, delay = 0 }: { show: boolean; size: number; seen?: boolean; delay?: number }) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.span
          initial={{ opacity: 0, y: 8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.38, ease: EASE, delay }}
          className="ml-auto w-fit max-w-[82%] rounded-[7px] border border-gray-300 bg-zinc-200 px-2 py-1 leading-snug text-gray-900"
          style={{ fontSize: size }}
        >
          {MSG}
          <span className="mt-0.5 flex items-center justify-end gap-0.5 text-slate-500" style={{ fontSize: size * 0.72 }}>
            9:42 AM
            {seen ? (
              <CheckCheck style={{ width: size, height: size }} className="text-[#0078d4]" />
            ) : (
              <Check style={{ width: size, height: size }} className="text-slate-400" />
            )}
          </span>
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

const RAIL = [MessagesSquare, BellRing, Files, Video, CircleCheckBig];

/** Connect desktop/web workspace: dark rail · inbox · conversation. */
function AppScreen({ synced, inbox = 150, delay = 0 }: { synced: boolean; inbox?: number; delay?: number }) {
  return (
    <div className="flex h-full w-full bg-white text-slate-900">
      <div className="flex w-[34px] shrink-0 flex-col items-center gap-2.5 py-2.5" style={{ background: "linear-gradient(180deg,#1a2642,#111a30)" }}>
        {RAIL.map((Icon, i) => (
          <span key={i} className={cn("flex h-[22px] w-[22px] items-center justify-center rounded-[6px] text-white", i === 0 ? "bg-[#0078d4]/35 ring-1 ring-sky-400/40" : "opacity-70")}>
            <Icon className="h-[11px] w-[11px]" />
          </span>
        ))}
      </div>
      <div className="flex shrink-0 flex-col border-r border-slate-200" style={{ width: inbox }}>
        <div className="flex items-center justify-between px-2 pt-2 pb-1.5">
          <span className="text-[10px] font-semibold">Connect</span>
          <Search className="h-[9px] w-[9px] text-slate-400" />
        </div>
        <div className="mx-2 mb-1.5 flex h-[15px] items-center gap-1 rounded-[5px] border border-slate-200 px-1.5 text-[6.5px] text-slate-400">
          <Search className="h-[7px] w-[7px]" /> Search by name...
        </div>
        {CHATS.slice(0, inbox > 130 ? 5 : 4).map((c, i) => (
          <div key={c.name} className={cn("mx-1 flex items-center gap-1.5 rounded-[5px] px-1 py-[3px]", i === 0 && "bg-[#deeefa]")}>
            <Av name={c.name} size={15} online={i < 2} />
            <span className="min-w-0 flex-1">
              <span className={cn("block truncate text-[7.5px] font-semibold", i === 0 ? "text-[#0078d4]" : "text-slate-700")}>{c.name}</span>
              <span className="block truncate text-[6.5px] text-slate-500">{i === 0 && synced ? `You: ${MSG}` : c.last}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-[28px] shrink-0 items-center gap-1.5 border-b border-slate-200 px-2">
          <Av name="Aman Gupta" size={16} online />
          <span className="min-w-0 flex-1">
            <span className="block text-[8px] font-semibold">Aman Gupta</span>
            <span className="block text-[6px] font-medium text-emerald-600">Online</span>
          </span>
          <span className="flex h-[14px] items-center gap-0.5 rounded-[4px] border border-sky-200 bg-sky-50 px-1 text-[6px] font-semibold text-sky-700">
            <Headphones className="h-[7px] w-[7px]" /> Connect
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 bg-zinc-100 p-2">
          <span className="mx-auto rounded-full border border-gray-200 bg-white px-2 py-px text-[6px] font-semibold text-gray-600">Today</span>
          <Theirs size={7.5}>Is the proposal ready?</Theirs>
          <Mine show={synced} size={7.5} delay={delay} />
        </div>
        <div className="shrink-0 bg-zinc-100 px-2 pb-2">
          <div className="flex h-[18px] items-center justify-between rounded-[5px] border border-[#b8c0cc] bg-white pr-0.5 pl-1.5 text-[6.5px] text-slate-400">
            Message Aman
            <span className="flex h-[13px] w-[18px] items-center justify-center rounded-[3px] bg-[#0078d4] text-white">
              <Send className="h-[7px] w-[7px]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Connect mobile app. */
function PhoneScreen({ sent, seen }: { sent: boolean; seen: boolean }) {
  return (
    <div className="flex h-full w-full flex-col bg-white text-slate-900">
      <div className="flex h-[30px] shrink-0 items-end justify-between px-4 pb-1 text-[8px] font-semibold">
        <span>9:41</span>
        <span className="h-[6px] w-[12px] rounded-[2px] border border-slate-800 p-px">
          <span className="block h-full w-3/4 rounded-[1px] bg-slate-800" />
        </span>
      </div>
      <div className="flex h-[32px] shrink-0 items-center gap-1.5 border-b border-slate-200 px-2">
        <Av name="Aman Gupta" size={18} online />
        <span className="min-w-0 flex-1">
          <span className="block text-[8.5px] font-semibold">Aman Gupta</span>
          <span className="block text-[6.5px] font-medium text-emerald-600">Online</span>
        </span>
        <span className="flex h-[16px] w-[16px] items-center justify-center rounded-[4px] border border-sky-200 bg-sky-50 text-sky-600">
          <Video className="h-[8px] w-[8px]" />
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 bg-zinc-100 p-1.5">
        <Theirs size={7.5}>Is the proposal ready?</Theirs>
        <Mine show={sent} size={7.5} seen={seen} />
      </div>
      <div className="shrink-0 bg-zinc-100 px-1.5 pb-1.5">
        <div className="flex h-[20px] items-center justify-between rounded-[6px] border border-[#b8c0cc] bg-white pr-0.5 pl-1.5 text-[7px]">
          {sent ? (
            <span className="text-slate-400">Message Aman</span>
          ) : (
            <span className="truncate text-slate-800">
              Proposal is final — send
              <span className="ml-px inline-block h-[8px] w-px animate-pulse bg-[#0078d4] align-middle" />
            </span>
          )}
          <span className="flex h-[15px] w-[18px] shrink-0 items-center justify-center rounded-[4px] bg-[#0078d4] text-white">
            <Send className="h-[7px] w-[7px]" />
          </span>
        </div>
      </div>
      <div className="mx-auto mb-1.5 h-[3px] w-[44px] shrink-0 rounded-full bg-slate-900" />
    </div>
  );
}

/* ───────────────────────── SVG devices ───────────────────────── */

/** iMac 24": thin white glass bezel, aluminium chin and flat one-piece stand. 560 × 468. */
function IMac({ children, glow }: { children: ReactNode; glow: boolean }) {
  return (
    <div className="relative h-[468px] w-[560px]">
      <svg viewBox="0 0 560 468" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="imac-chin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ececf0" />
            <stop offset="1" stopColor="#d3d4da" />
          </linearGradient>
          <linearGradient id="imac-stand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c4c5cc" />
            <stop offset="0.35" stopColor="#e4e5ea" />
            <stop offset="1" stopColor="#d6d7dd" />
          </linearGradient>
          <linearGradient id="imac-foot" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b8b9c1" />
            <stop offset="0.5" stopColor="#e9e9ee" />
            <stop offset="1" stopColor="#b8b9c1" />
          </linearGradient>
          <filter id="imac-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#18181b" floodOpacity="0.22" />
          </filter>
        </defs>
        {/* Floor shadow */}
        <ellipse cx="280" cy="460" rx="150" ry="6" fill="#18181b" opacity="0.14" />
        {/* Stand: one flat slab bending into the foot */}
        <path d="M206 376 H354 L362 446 H198 Z" fill="url(#imac-stand)" />
        <path d="M190 446 H370 a4 4 0 0 1 4 4 v2 a4 4 0 0 1 -4 4 H190 a4 4 0 0 1 -4 -4 v-2 a4 4 0 0 1 4 -4 Z" fill="url(#imac-foot)" />
        <g filter="url(#imac-shadow)">
          {/* Aluminium shell */}
          <rect x="0" y="0" width="560" height="384" rx="16" fill="url(#imac-chin)" />
          {/* White glass front + bezel */}
          <path d="M16 0 H544 a16 16 0 0 1 16 16 V326 H0 V16 a16 16 0 0 1 16 -16 Z" fill="#fbfbfc" />
          <path d="M0 326 H560" stroke="#c9cad0" strokeWidth="1" />
          <rect x="0.5" y="0.5" width="559" height="383" rx="15.5" fill="none" stroke="#c3c4cb" />
        </g>
        {/* Display edge */}
        <rect x="11.5" y="11.5" width="537" height="303" rx="2" fill="#111114" />
        {/* Camera */}
        <circle cx="280" cy="6" r="1.6" fill="#3f3f46" />
      </svg>
      <div
        className={cn("absolute overflow-hidden rounded-[2px] transition-shadow duration-500", glow && "shadow-[0_0_0_2px_rgba(0,120,212,0.55)]")}
        style={{ left: 12, top: 12, width: 536, height: 302 }}
      >
        {children}
      </div>
    </div>
  );
}

/** MacBook: dark bezel lid with notch, aluminium base with lip. 400 × 262. */
function MacBook({ children, glow }: { children: ReactNode; glow: boolean }) {
  return (
    <div className="relative h-[262px] w-[400px]">
      <svg viewBox="0 0 400 262" className="absolute inset-0 h-full w-full drop-shadow-[0_26px_30px_rgba(24,24,27,0.3)]" aria-hidden>
        <defs>
          <linearGradient id="mb-base" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9e9ee" />
            <stop offset="1" stopColor="#b9bac2" />
          </linearGradient>
        </defs>
        {/* Lid */}
        <rect x="28" y="0" width="344" height="240" rx="13" fill="#c9cad1" />
        <rect x="30" y="2" width="340" height="236" rx="11.5" fill="#0d0d11" />
        {/* Notch */}
        <path d="M184 2 h32 v6 a4 4 0 0 1 -4 4 h-24 a4 4 0 0 1 -4 -4 Z" fill="#0d0d11" />
        <circle cx="200" cy="7" r="1.5" fill="#26262c" />
        {/* Base */}
        <path d="M0 240 H400 V248 Q400 258 386 259 L14 259 Q0 258 0 248 Z" fill="url(#mb-base)" />
        <path d="M168 240 h64 v3 a4 4 0 0 1 -4 4 h-56 a4 4 0 0 1 -4 -4 Z" fill="#a7a8b0" />
        <rect x="0" y="240" width="400" height="1.5" fill="#f7f7fa" />
      </svg>
      <div
        className={cn("absolute overflow-hidden rounded-t-[3px] transition-shadow duration-500", glow && "shadow-[0_0_0_2px_rgba(0,120,212,0.55)]")}
        style={{ left: 38, top: 14, width: 324, height: 218 }}
      >
        {children}
      </div>
    </div>
  );
}

/** iPhone: titanium frame, side buttons, Dynamic Island. 156 × 318. */
function IPhone({ children, glow }: { children: ReactNode; glow: boolean }) {
  return (
    <div className="relative h-[318px] w-[156px]">
      <svg viewBox="0 0 156 318" className="absolute inset-0 h-full w-full drop-shadow-[0_26px_28px_rgba(24,24,27,0.38)]" aria-hidden>
        <defs>
          <linearGradient id="ip-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8d8d95" />
            <stop offset="0.5" stopColor="#5b5b63" />
            <stop offset="1" stopColor="#8d8d95" />
          </linearGradient>
        </defs>
        {/* Side buttons */}
        <rect x="0" y="70" width="3" height="16" rx="1.5" fill="#6b6b73" />
        <rect x="0" y="96" width="3" height="28" rx="1.5" fill="#6b6b73" />
        <rect x="0" y="130" width="3" height="28" rx="1.5" fill="#6b6b73" />
        <rect x="153" y="104" width="3" height="42" rx="1.5" fill="#6b6b73" />
        {/* Frame + glass */}
        <rect x="2" y="0" width="152" height="318" rx="30" fill="url(#ip-frame)" />
        <rect x="4.5" y="2.5" width="147" height="313" rx="27.5" fill="#0b0b0f" />
      </svg>
      <div
        className={cn("absolute overflow-hidden rounded-[22px] transition-shadow duration-500", glow && "shadow-[0_0_0_2px_rgba(0,120,212,0.6)]")}
        style={{ left: 10, top: 8, width: 136, height: 302 }}
      >
        {children}
      </div>
      {/* Dynamic Island */}
      <span className="absolute top-[14px] left-1/2 h-[13px] w-[44px] -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}

/** Browser chrome for the web app inside the MacBook. */
function BrowserBar() {
  return (
    <div className="flex h-[20px] shrink-0 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-2">
      <span className="flex gap-[3px]">
        <span className="h-[5px] w-[5px] rounded-full bg-[#FF5F57]" />
        <span className="h-[5px] w-[5px] rounded-full bg-[#FEBC2E]" />
        <span className="h-[5px] w-[5px] rounded-full bg-[#28C840]" />
      </span>
      <span className="mx-auto flex h-[12px] w-[60%] items-center justify-center gap-1 rounded-[4px] bg-white text-[6.5px] text-slate-500 ring-1 ring-slate-200">
        <Lock className="h-[6px] w-[6px] text-emerald-600" /> connect.empayro.com
      </span>
    </div>
  );
}

/* ───────────────────────── Visual ───────────────────────── */

export function PlatformSyncVisual() {
  const { ref, step } = useLoop(4, 1500, 2600);
  const sent = step >= 1;
  const synced = step >= 2;
  const seen = step >= 3;

  return (
    <div ref={ref} className="relative">
      <p className="sr-only">
        Illustration: a message typed in the Connect app on an iPhone appears instantly in the Connect desktop app on an
        iMac and the web app on a MacBook, and the seen receipt syncs back to the phone.
      </p>

      <div aria-hidden className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-orange-50 via-white to-amber-50/70">
        <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(234,88,12,0.16)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-orange-400/25 blur-3xl" />

        <Stage>
          {/* iMac — desktop app */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="absolute top-[22px] left-[22px] origin-top-left scale-[0.9]"
          >
            <IMac glow={synced}>
              <AppScreen synced={synced} />
            </IMac>
          </motion.div>

          {/* MacBook — web app */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="absolute top-[262px] right-[18px]"
          >
            <MacBook glow={synced}>
              <div className="flex h-full flex-col bg-white">
                <BrowserBar />
                <div className="min-h-0 flex-1">
                  <AppScreen synced={synced} inbox={112} delay={0.12} />
                </div>
              </div>
            </MacBook>
          </motion.div>

          {/* iPhone — mobile app */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="absolute top-[272px] left-[384px]"
          >
            <IPhone glow={sent && !synced}>
              <PhoneScreen sent={sent} seen={seen} />
            </IPhone>
          </motion.div>

          {/* Sync status pill */}
          <div className="absolute right-[24px] bottom-[24px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={synced ? "ok" : sent ? "sync" : "type"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold shadow-sm",
                  synced ? "bg-zinc-900 text-white" : "border border-orange-200 bg-white text-orange-600",
                )}
              >
                {synced ? (
                  <>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" /> In sync on 3 devices
                  </>
                ) : (
                  <>
                    <RefreshCw className={cn("h-4 w-4", sent && "animate-spin")} /> {sent ? "Syncing…" : "Typing on iPhone"}
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </div>
        </Stage>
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
