"use client";

import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import type { ReactNode, RefObject } from "react";
import { useShown } from "@/components/connect-ui/ConnectBento";
import { useLoopClock } from "@/components/connect-ui/CallPreJoinVisual";
import { cn } from "@/lib/utils";

/*
 * "Secure by default": the path of one message in Connect.
 * 1. Rahul's device encrypts it for the trip (TLS).
 * 2. It travels to the Connect server, still encrypted.
 * 3. The server stores its content encrypted (AES-256-GCM) in Acme Corp's own
 *    workspace and forwards it, encrypted again for the trip.
 * 4. Priya's device decrypts it and shows the message.
 * All names and text are made up.
 */

const AT = {
  typed: 500,
  encFrom: 1100,
  encTo: 2100,
  up: 2100,
  atServer: 3600,
  sealed: 4700,
  down: 5000,
  atPhone: 6500,
  decTo: 7600,
  read: 8300,
};
const CYCLE = 11000;
const STILL = AT.read + 300;

const PLAIN = "Q3 numbers are in 📎";
const WIRE_CIPHER = "x9#Kq7$vL2…";
const STORED = "enc:chat:v1:9fK2xQm7Lr0aVt3P";
const GLYPHS = "abcdef0123456789#$%&*+/=@KQXZ";

const span = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

/** `from` turning into `to` left to right while p goes 0 → 1, with a few noisy characters at the edge. */
function morph(from: string, to: string, p: number, tick: number) {
  const a = Array.from(from);
  const b = Array.from(to);
  const len = Math.max(a.length, b.length);
  const n = Math.floor(p * len);
  let out = "";
  for (let i = 0; i < len; i++) {
    if (i < n) out += b[i] ?? "";
    else if (i < n + 3) out += GLYPHS[(i * 7 + tick) % GLYPHS.length];
    else out += a[i] ?? "";
  }
  return out;
}

const FILE_NAME = "Q3-salaries.pdf";
const FILE_STORED = "enc:chat-url:v1:Lr0aVt3P9fK2";

const FILE_STEPS = [
  { icon: "mdi:file-lock-outline", title: "Encrypted on upload", text: "Rahul's device" },
  { icon: "mdi:transit-connection-variant", title: "Travels encrypted", text: "To the Connect server" },
  { icon: "mdi:database-lock-outline", title: "Stored sealed", text: "Acme Corp workspace only" },
  { icon: "mdi:lock-open-variant-outline", title: "Decrypted on arrival", text: "Priya's device" },
];

const STEPS = [
  { icon: "mdi:lock-outline", title: "Encrypted on send", text: "Rahul's device" },
  { icon: "mdi:transit-connection-variant", title: "Travels encrypted", text: "To the Connect server" },
  { icon: "mdi:database-lock-outline", title: "Stored sealed", text: "AES-256-GCM · forwarded" },
  { icon: "mdi:lock-open-variant-outline", title: "Decrypted on arrival", text: "Priya's device" },
];

function FileChip({ name, cipher, size = "1.2 MB" }: { name: string; cipher: boolean; size?: string }) {
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-md", cipher ? "bg-white/10 text-emerald-300" : "bg-rose-50 text-rose-600")}>
        <Icon icon={cipher ? "mdi:file-lock" : "mdi:file-pdf-box"} className="text-[14px]" />
      </span>
      <span className="min-w-0">
        <span className={cn("block truncate text-[9.5px] font-semibold", cipher ? "font-mono" : "")}>{name}</span>
        <span className="block text-[8px] opacity-60">{size}</span>
      </span>
    </span>
  );
}

function Avatar({ letter, tone }: { letter: string; tone: string }) {
  return (
    <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white", tone)}>
      {letter}
    </span>
  );
}

function Device({
  name,
  role,
  letter,
  tone,
  status,
  glow,
  children,
}: {
  name: string;
  role: string;
  letter: string;
  tone: string;
  status: ReactNode;
  glow: boolean;
  children: ReactNode;
}) {
  return (
    <motion.div
      animate={{
        boxShadow: glow
          ? "0 0 0 5px rgba(14,165,233,0.16), 0 16px 34px -20px rgba(15,23,42,0.45)"
          : "0 0 0 0px rgba(14,165,233,0), 0 12px 30px -20px rgba(15,23,42,0.35)",
      }}
      className="relative z-10 flex w-[25%] min-w-0 shrink-0 @[620px]:w-[23%] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      <div className="flex items-center gap-1.5 border-b border-slate-100 px-2 py-2 @[620px]:gap-2 @[620px]:px-2.5">
        <Avatar letter={letter} tone={tone} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11.5px] font-semibold text-slate-900">{name}</p>
          <p className="flex items-center gap-1 truncate text-[9px] text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{role}</p>
        </div>
        <Icon icon="mdi:shield-check" className="hidden shrink-0 text-[14px] text-emerald-500 @[620px]:block" />
      </div>
      <div className="flex min-h-[96px] flex-col justify-end gap-1 bg-[#f5f8fc] p-2">{children}</div>
      <div className="flex items-center gap-1.5 border-t border-slate-100 bg-white px-2 py-1.5">
        <span className="h-5 flex-1 rounded-md border border-slate-200 px-1.5 text-[8.5px] leading-5 text-slate-400">Type a message</span>
        <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0078d4] text-white"><Icon icon="mdi:send" className="text-[10px]" /></span>
      </div>
      <div className="flex h-7 items-center justify-center gap-1 border-t border-slate-100 bg-slate-50 px-1.5 text-[9.5px] font-semibold">
        {status}
      </div>
    </motion.div>
  );
}

/** A long wire between two boxes: marching dashes, a fill that follows the packet, and the encrypted packet itself. */
function Wire({ p, moving, done, top, bottom, icon = "mdi:lock" }: { p: number; moving: boolean; done: boolean; top: string; bottom: string; icon?: string }) {
  return (
    <div className="relative flex min-w-[44px] flex-1 items-center self-center">
      <span
        className="secure-wire h-[3px] w-full rounded-full"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, #cbd5e1 0 6px, transparent 6px 11px)",
          animationPlayState: moving ? "running" : "paused",
        }}
      />
      <span
        className="absolute left-0 h-[3px] rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400"
        style={{ width: `${(done ? 1 : p) * 100}%`, opacity: done ? 0.55 : 1 }}
      />
      <Icon icon="mdi:chevron-right" className={cn("absolute -right-2 text-[18px] transition-colors", done || moving ? "text-emerald-500" : "text-slate-300")} />

      <span
        className={cn(
          "absolute -top-6 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border px-1.5 py-px text-[8.5px] font-bold whitespace-nowrap transition-colors duration-300",
          moving ? "border-sky-200 bg-sky-50 text-sky-700" : "border-slate-200 bg-white text-slate-400",
        )}
      >
        <Icon icon="mdi:lock" className="text-[9px]" />
        <span className="hidden @[620px]:inline">{top}</span>
      </span>
      <span className="absolute top-3 left-1/2 hidden -translate-x-1/2 text-[8.5px] whitespace-nowrap text-slate-400 @[620px]:block">{bottom}</span>

      <AnimatePresence>
        {moving ? (
          <motion.span
            key="packet"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            className="absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p * 100}%` }}
          >
            <span className="relative inline-flex items-center gap-1 rounded-full bg-slate-900 px-1.5 py-0.5 font-mono text-[8px] text-emerald-300 shadow-[0_6px_16px_-6px_rgba(15,23,42,0.7)]">
              <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/30" />
              <Icon icon={icon} className="relative text-[9px]" />
              <span className="relative hidden @[620px]:inline">{WIRE_CIPHER}</span>
            </span>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SecureFlowVisual({ variant = "message", framed = true }: { variant?: "message" | "file"; framed?: boolean }) {
  const isFile = variant === "file";
  const plain = isFile ? FILE_NAME : PLAIN;
  const stored = isFile ? FILE_STORED : STORED;
  const steps = isFile ? FILE_STEPS : STEPS;
  const [ref, show, reduce] = useShown(0.3) as [RefObject<HTMLDivElement>, boolean, boolean];
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;
  const tick = Math.floor(t / 90);

  const encrypting = t >= AT.encFrom && t < AT.encTo;
  const sentOff = t >= AT.encTo;
  const upMoving = t >= AT.up && t < AT.atServer;
  const atServer = t >= AT.atServer;
  const sealP = span(t, AT.atServer, AT.sealed);
  const sealed = t >= AT.sealed;
  const downMoving = t >= AT.down && t < AT.atPhone;
  const arrived = t >= AT.atPhone;
  const decrypting = arrived && t < AT.decTo;
  const opened = t >= AT.decTo;

  const step = opened ? 4 : arrived ? 3 : t >= AT.atServer ? 2 : t >= AT.up ? 1 : t >= AT.encFrom ? 0 : -1;

  return (
    <div
      ref={ref}
      className={cn("@container relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-4 sm:p-5", framed ? "shadow-[0_40px_80px_-48px_rgba(15,42,92,0.45)]" : "shadow-[0_30px_60px_-40px_rgba(15,42,92,0.35)]")}
    >
      <style>{`@keyframes secure-wire{to{background-position:22px 0}}.secure-wire{animation:secure-wire .6s linear infinite}`}</style>
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-sky-200/30 blur-3xl" />

      {/* Header */}
      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-slate-900 text-emerald-300">
            <Icon icon="mdi:shield-lock" className="text-[16px]" />
          </span>
          <div>
            <p className="text-[12.5px] font-bold text-slate-900">{isFile ? "File journey" : "Message journey"}</p>
            <p className="text-[10px] text-slate-500">{isFile ? "Live · Rahul shares a payroll file with Priya" : "Live · what happens when Rahul hits send"}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          TLS in transit · AES-256-GCM at rest
        </span>
      </div>

      {/* Flow */}
      <div className="relative mt-4 rounded-[22px] border-2 border-dashed border-emerald-300/70 bg-gradient-to-b from-emerald-50/50 to-white/40 px-2.5 pt-8 pb-6 sm:px-3.5">
        <span className="absolute -top-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 shadow-sm">
          <Icon icon="mdi:office-building-outline" className="text-[12px]" />
          Acme Corp · isolated workspace
        </span>

        <div className="flex items-center gap-2">
          {/* Sender */}
          <Device
            name="Rahul Mehta"
            role="Desktop"
            letter="R"
            tone="bg-[#2563eb]"
            glow={encrypting}
            status={
              encrypting ? (
                <span className="flex items-center gap-1 text-amber-600"><Icon icon="mdi:lock-clock" className="text-[11px]" />Encrypting…</span>
              ) : sentOff ? (
                <span className="flex items-center gap-1 text-emerald-600"><Icon icon="mdi:lock" className="text-[11px]" />Sent encrypted</span>
              ) : (
                <span className="text-slate-400">Typing…</span>
              )
            }
          >
            {t >= AT.typed ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "ml-auto max-w-full rounded-[10px] rounded-br-[3px] px-2 py-1.5 text-[10.5px] break-all transition-colors duration-300",
                  encrypting ? "bg-slate-900 font-mono text-emerald-300" : "bg-[#0078d4] text-white",
                )}
              >
                {isFile ? (
                  <FileChip name={encrypting ? morph(plain, WIRE_CIPHER, span(t, AT.encFrom, AT.encTo), tick) : plain} cipher={encrypting} />
                ) : encrypting ? morph(PLAIN, WIRE_CIPHER, span(t, AT.encFrom, AT.encTo), tick) : PLAIN}
                <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[8px] opacity-75">
                  2:41 PM
                  <Icon icon={opened ? "mdi:check-all" : "mdi:check"} className={cn("text-[10px]", t >= AT.read ? "text-sky-200" : "", sentOff ? "" : "opacity-0")} />
                </span>
              </motion.div>
            ) : null}
          </Device>

          <Wire p={span(t, AT.up, AT.atServer)} moving={upMoving} done={atServer} top="Encrypted" bottom="TLS · to server" icon={isFile ? "mdi:file-lock" : "mdi:lock"} />

          {/* Server */}
          <motion.div
            animate={{
              boxShadow: atServer && !sealed
                ? "0 0 0 6px rgba(16,185,129,0.18), 0 18px 40px -20px rgba(15,23,42,0.55)"
                : "0 0 0 0px rgba(16,185,129,0), 0 18px 40px -22px rgba(15,23,42,0.45)",
              scale: atServer && !sealed ? 1.03 : 1,
            }}
            className="relative z-10 flex w-[28%] min-w-0 shrink-0 @[620px]:w-[26%] flex-col rounded-2xl bg-slate-900 p-2.5 text-white"
          >
            <div className="flex items-center gap-1.5">
              <span className={cn("grid h-6 w-6 place-items-center rounded-lg transition-colors duration-300", sealed ? "bg-emerald-400/15 text-emerald-300" : "bg-white/10 text-white/70")}>
                <Icon icon="mdi:server-security" className="text-[13px]" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11.5px] font-semibold">Connect server</p>
                <p className="truncate text-[9px] text-white/50">Acme Corp storage</p>
              </div>
            </div>
            <div className="mt-2 min-h-[70px] rounded-lg border border-white/10 bg-black/30 p-2 font-mono text-[8.5px] leading-relaxed">
              <p className="truncate text-white/20">enc:chat:v1:Tq81mZcR4uWd…</p>
              <p className="truncate text-white/30">enc:chat:v1:bH6sNe20KxPa…</p>
              <p className="mt-0.5 text-white/45">new record:</p>
              <p className={cn("break-all", sealed ? "text-emerald-300" : atServer ? "text-amber-200" : "text-white/25")}>
                {!atServer ? "—" : sealed ? stored : morph(WIRE_CIPHER, stored, sealP, tick)}
              </p>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" style={{ width: `${(atServer ? sealP : 0) * 100}%` }} />
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[9.5px] font-semibold text-white/70">
              <Icon icon={sealed ? "mdi:lock" : "mdi:lock-open-variant-outline"} className={cn("text-[10px]", sealed ? "text-emerald-300" : "")} />
              {downMoving ? "Forwarding to Priya…" : sealed ? "AES-256-GCM · sealed" : atServer ? "Received · sealing…" : "Waiting"}
            </p>
          </motion.div>

          <Wire p={span(t, AT.down, AT.atPhone)} moving={downMoving} done={arrived} top="Encrypted" bottom="TLS · to Priya" icon={isFile ? "mdi:file-lock" : "mdi:lock"} />

          {/* Receiver */}
          <Device
            name="Priya Shah"
            role="Phone"
            letter="P"
            tone="bg-[#059669]"
            glow={decrypting}
            status={
              decrypting ? (
                <span className="flex items-center gap-1 text-amber-600"><Icon icon="mdi:key-variant" className="animate-pulse text-[11px]" />Decrypting…</span>
              ) : opened ? (
                <span className="flex items-center gap-1 text-sky-700"><Icon icon="mdi:lock-open-variant" className="text-[11px]" />Decrypted</span>
              ) : (
                <span className="text-slate-400">Waiting…</span>
              )
            }
          >
            {arrived ? (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "mr-auto max-w-full rounded-[10px] rounded-bl-[3px] border px-2 py-1.5 text-[10.5px] break-all transition-colors duration-300",
                  opened ? "border-slate-200 bg-white text-slate-800" : "border-slate-800 bg-slate-900 font-mono text-emerald-300",
                )}
              >
                <span className={cn("block text-[8px] font-semibold", opened ? "text-[#0078d4]" : "text-white/50")}>Rahul Mehta</span>
                {isFile ? (
                  <FileChip name={opened ? plain : morph(WIRE_CIPHER, plain, span(t, AT.atPhone, AT.decTo), tick)} cipher={!opened} />
                ) : opened ? PLAIN : morph(WIRE_CIPHER, PLAIN, span(t, AT.atPhone, AT.decTo), tick)}
              </motion.div>
            ) : (
              <span className="mx-auto mb-3 text-[9px] text-slate-400">No new messages</span>
            )}
          </Device>
        </div>
      </div>

      {/* Steps */}
      <div className="relative mt-4">
        <div className="absolute top-[15px] right-[12%] left-[12%] h-[2px] rounded-full bg-slate-200">
          <motion.span
            className="block h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400"
            animate={{ width: `${Math.min(3, Math.max(0, step)) * (100 / 3)}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <ol className="relative grid grid-cols-4 gap-2">
          {steps.map((s, i) => {
            const state = i < step ? "done" : i === step ? "active" : "idle";
            return (
              <li key={s.title} className="flex flex-col items-center text-center">
                <motion.span
                  animate={{ scale: state === "active" ? 1.12 : 1 }}
                  className={cn(
                    "grid h-8 w-8 place-items-center rounded-full border-2 transition-colors duration-300",
                    state === "done" && "border-emerald-500 bg-emerald-500 text-white",
                    state === "active" && "border-sky-500 bg-white text-sky-600 shadow-[0_0_0_5px_rgba(14,165,233,0.15)]",
                    state === "idle" && "border-slate-200 bg-white text-slate-400",
                  )}
                >
                  <Icon icon={state === "done" ? "mdi:check" : s.icon} className="text-[15px]" />
                </motion.span>
                <p className={cn("mt-1.5 text-[10.5px] font-semibold transition-colors", state === "idle" ? "text-slate-400" : "text-slate-900")}>
                  {i + 1}. {s.title}
                </p>
                <p className="text-[9px] text-slate-500">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
