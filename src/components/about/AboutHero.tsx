"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Icon } from "@iconify/react";
import { avatarInitial } from "@/lib/avatar";
import { BadgeCheck } from "lucide-react";
import { StageScaler } from "@/components/connect-ui/ConnectStoryScenes";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

/*
 * About hero: a light "orbit" of real Connect UI pieces (messages, a meeting invite, a poll, a file,
 * a live call, a reminder) bursting out of the Connect hub, joined to it by flowing beams. The pieces
 * float, follow the pointer at different depths, and keep playing small loops of the real app.
 */

const STAGE_W = 560;
const STAGE_H = 520;
const HUB = { x: 280, y: 262 };

type Piece = {
  id: string;
  x: number;
  y: number;
  w: number;
  depth: number;
  float: number;
  delay: number;
};

const PIECES: Piece[] = [
  { id: "chat", x: 0, y: 18, w: 250, depth: 1.2, float: 6.5, delay: 0.25 },
  { id: "meeting", x: 330, y: 0, w: 228, depth: 0.8, float: 7.5, delay: 0.35 },
  { id: "typing", x: 14, y: 236, w: 176, depth: 1.5, float: 5.5, delay: 0.5 },
  { id: "remind", x: 372, y: 206, w: 188, depth: 1.4, float: 6, delay: 0.6 },
  { id: "file", x: 6, y: 340, w: 232, depth: 0.9, float: 8, delay: 0.45 },
  { id: "poll", x: 334, y: 306, w: 222, depth: 1.1, float: 7, delay: 0.55 },
  { id: "call", x: 150, y: 452, w: 260, depth: 0.7, float: 6.8, delay: 0.7 },
];

// Approximate centres of each piece, for the beams.
const ANCHOR: Record<string, { x: number; y: number }> = {
  chat: { x: 200, y: 110 },
  meeting: { x: 380, y: 120 },
  typing: { x: 160, y: 256 },
  remind: { x: 400, y: 226 },
  file: { x: 190, y: 370 },
  poll: { x: 380, y: 340 },
  call: { x: 280, y: 470 },
};

const WORDS = ["Building", "better", "ways", "to"];
const ACCENT = ["work", "together."];

export function AboutHero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28"
    >
      <HeroBackdrop />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <div>
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/80 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase shadow-[0_8px_24px_-14px_rgba(31,29,26,0.6)] backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-orange-400 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-orange-500" />
            </span>
            About Empayro Connect
          </motion.span>

          <h1 className="heading-display mt-6 text-[2.6rem] leading-[1.04] font-extrabold text-navy sm:text-6xl lg:text-[4.1rem]">
            {WORDS.map((w, i) => (
              <HeadWord key={w} delay={0.1 + i * 0.07} reduce={!!reduce}>
                {w}
              </HeadWord>
            ))}
            <span className="block">
              {ACCENT.map((w, i) => (
                <HeadWord key={w} delay={0.42 + i * 0.1} reduce={!!reduce} accent>
                  {w}
                </HeadWord>
              ))}
            </span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Empayro Connect is a professional communication and collaboration platform that keeps messaging,
            calls, meetings, files, and everyday follow-ups in one secure, company-owned workspace.
          </motion.p>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.85 } } }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {["DPIIT recognized", "ISO 9001:2015", "ISO 27001"].map((b) => (
              <motion.li
                key={b}
                variants={{
                  hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.9 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
                }}
                whileHover={reduce ? undefined : { y: -3 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-orange-100 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-[0_10px_24px_-18px_rgba(15,23,42,0.5)]"
              >
                <BadgeCheck className="h-3.5 w-3.5 text-orange-500" /> {b}
              </motion.li>
            ))}
          </motion.ul>

          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
            className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-orange-100 pt-6"
          >
            {[
              ["1", "workspace"],
              ["3", "platforms"],
              ["0", "personal apps"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="heading-display text-3xl font-extrabold text-navy">{n}</dd>
                <dd className="mt-0.5 text-xs font-medium text-muted">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="connect-ui relative mx-auto w-full max-w-[600px]" aria-hidden>
          <StageScaler w={STAGE_W} h={STAGE_H} aspect max={1.08}>
            <Orbit sx={sx} sy={sy} reduce={!!reduce} />
          </StageScaler>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function HeadWord({ children, delay, reduce, accent = false }: { children: ReactNode; delay: number; reduce: boolean; accent?: boolean }) {
  return (
    // Bottom padding keeps descenders (g, y) inside both the reveal mask and the gradient-clipped text box.
    <span className="-mb-[0.16em] inline-block overflow-hidden align-bottom">
      <motion.span
        className={`mr-[0.22em] inline-block pb-[0.16em] ${accent ? "text-shimmer" : ""}`}
        initial={reduce ? false : { y: "110%", rotate: 6, opacity: 0, filter: "blur(8px)" }}
        animate={{ y: "0%", rotate: 0, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function HeroBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        maskImage: "linear-gradient(180deg, black 60%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(180deg, black 60%, transparent 100%)",
      }}
    >
      {/* Column guides, as in the paper theme hero */}
      <div
        className="absolute inset-0 mx-auto hidden w-[min(100%-2rem,1600px)] opacity-70 md:block"
        style={{
          backgroundImage: "linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "calc(100% / 6) 100%",
          borderRight: "1px solid var(--line)",
        }}
      />
      <motion.div
        className="absolute -top-40 right-[-10%] h-[40rem] w-[40rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(196,170,128,0.2), transparent 62%)" }}
      />
      <motion.div
        className="absolute top-1/3 right-[22%] h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(214,170,96,0.22), transparent 64%)" }}
      />
      <motion.div
        className="absolute -bottom-32 -left-20 h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(214,190,150,0.14), transparent 62%)" }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The orbit                                                            */
/* ------------------------------------------------------------------ */

function Orbit({ sx, sy, reduce }: { sx: MotionValue<number>; sy: MotionValue<number>; reduce: boolean }) {
  const hubX = useTransform(sx, (v) => v * -8);
  const hubY = useTransform(sy, (v) => v * -8);
  return (
    <div className="relative" style={{ width: STAGE_W, height: STAGE_H }}>
      {/* Rings */}
      {[150, 225, 300].map((r, i) => (
        <motion.div
          key={r}
          className="absolute rounded-full border border-dashed"
          style={{
            left: HUB.x - r,
            top: HUB.y - r,
            width: r * 2,
            height: r * 2,
            borderColor: i === 0 ? "rgba(31,29,26,0.28)" : i === 1 ? "rgba(0,120,212,0.18)" : "rgba(31,29,26,0.12)",
          }}
          initial={reduce ? false : { scale: 0.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, rotate: reduce ? 0 : i % 2 ? -360 : 360 }}
          transition={{
            scale: { duration: 1.2, delay: 0.1 + i * 0.12, ease: EASE },
            opacity: { duration: 1.2, delay: 0.1 + i * 0.12 },
            rotate: { duration: 60 + i * 20, repeat: Infinity, ease: "linear" },
          }}
        >
          <span
            className="absolute -top-[5px] left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full"
            style={{
              background: i === 1 ? "#0078d4" : "#1f1d1a",
              boxShadow: `0 0 14px 3px ${i === 1 ? "rgba(0,120,212,0.45)" : "rgba(31,29,26,0.5)"}`,
            }}
          />
        </motion.div>
      ))}

      {/* Beams from the hub to every piece */}
      <svg className="absolute inset-0" width={STAGE_W} height={STAGE_H} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} fill="none">
        <defs>
          <linearGradient id="ah-beam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1f1d1a" />
            <stop offset="100%" stopColor="#0078d4" />
          </linearGradient>
        </defs>
        {PIECES.map((pc, i) => {
          const a = ANCHOR[pc.id];
          const mx = (HUB.x + a.x) / 2 + (i % 2 ? 30 : -30);
          const my = (HUB.y + a.y) / 2;
          const d = `M${HUB.x} ${HUB.y} Q${mx} ${my} ${a.x} ${a.y}`;
          return (
            <g key={pc.id}>
              <motion.path
                d={d}
                stroke="url(#ah-beam)"
                strokeOpacity={0.22}
                strokeWidth={1.2}
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: pc.delay + 0.2, ease: EASE }}
              />
              {reduce ? null : (
                <motion.path
                  d={d}
                  stroke="url(#ah-beam)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeDasharray="10 400"
                  initial={{ strokeDashoffset: 0, opacity: 0 }}
                  animate={{ strokeDashoffset: [0, -410], opacity: 1 }}
                  transition={{
                    strokeDashoffset: { duration: 2.6 + i * 0.25, repeat: Infinity, ease: "linear", delay: 1.2 + i * 0.3 },
                    opacity: { delay: 1.2 },
                  }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Hub */}
      <motion.div
        className="absolute"
        style={{ left: HUB.x - 54, top: HUB.y - 54, x: hubX, y: hubY }}
        initial={reduce ? false : { scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.1 }}
      >
        {reduce ? null : (
          <>
            <motion.span
              className="absolute inset-0 rounded-[30px] bg-orange-400/30"
              animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.span
              className="absolute inset-0 rounded-[30px] bg-sky-400/25"
              animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 1.2 }}
            />
          </>
        )}
        <div className="relative flex h-[108px] w-[108px] items-center justify-center rounded-[30px] bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400 shadow-[0_24px_50px_-16px_rgba(31,29,26,0.75),inset_0_1px_0_rgba(255,255,255,0.4)]">
          <span className="flex h-[74px] w-[74px] items-center justify-center rounded-[22px] bg-white shadow-[0_10px_24px_-12px_rgba(124,45,18,0.55)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={siteConfig.logo} alt="Empayro Connect" className="h-[54px] w-[54px] object-contain" />
          </span>
          <span className="absolute -right-1.5 -top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#0078d4] px-1.5 text-[11px] font-bold text-white ring-[3px] ring-white">
            5
          </span>
        </div>
      </motion.div>

      {/* Pieces */}
      {PIECES.map((pc) => (
        <OrbitPiece key={pc.id} pc={pc} sx={sx} sy={sy} reduce={reduce}>
          <PieceBody id={pc.id} reduce={reduce} />
        </OrbitPiece>
      ))}
    </div>
  );
}

function OrbitPiece({
  pc,
  sx,
  sy,
  reduce,
  children,
}: {
  pc: Piece;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  reduce: boolean;
  children: ReactNode;
}) {
  const px = useTransform(sx, (v) => v * 18 * pc.depth);
  const py = useTransform(sy, (v) => v * 14 * pc.depth);
  const rx = useTransform(sy, (v) => v * -6 * pc.depth);
  const ry = useTransform(sx, (v) => v * 8 * pc.depth);
  const fromX = HUB.x - (pc.x + pc.w / 2);
  const fromY = HUB.y - (pc.y + 40);

  return (
    <motion.div
      className="absolute"
      style={{ left: pc.x, top: pc.y, width: pc.w, x: px, y: py, rotateX: rx, rotateY: ry, transformPerspective: 900 }}
    >
      <motion.div
        initial={reduce ? false : { x: fromX, y: fromY, scale: 0.2, opacity: 0, rotate: fromX > 0 ? -14 : 14 }}
        animate={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 13, mass: 0.9, delay: pc.delay }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -9, 0] }}
          transition={{ duration: pc.float, repeat: Infinity, ease: "easeInOut", delay: pc.delay + 1 }}
          whileHover={reduce ? undefined : { scale: 1.05 }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Real Connect pieces (the app's own colours: #0078d4 blue, slate)    */
/* ------------------------------------------------------------------ */

const CARD =
  "rounded-2xl border border-slate-200/90 bg-white/95 shadow-[0_24px_50px_-28px_rgba(15,42,92,0.45),0_2px_6px_-2px_rgba(15,23,42,0.06)] backdrop-blur";

function Av({ name, bg, size = 26 }: { name: string; bg: string; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{ width: size, height: size, background: bg, fontSize: size * 0.4 }}
    >
      {avatarInitial(name)}
    </span>
  );
}

function Seen() {
  return <Icon icon="mdi:check-all" className="text-[12px] text-sky-200" />;
}

/** Hook: an index that steps every `ms` (frozen at `still` when motion is reduced). */
function useStep(n: number, ms: number, reduce: boolean, still = n - 1) {
  const [i, setI] = useState(reduce ? still : 0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms, reduce]);
  return i;
}

const CHAT_LOOP = [
  { them: "The iOS build is ready too 🚀", me: "Looks great! Shipping tonight." },
  { them: "Client approved the new flow 🎉", me: "Huge! Sharing the deck now." },
  { them: "Standup moves to 10:15 tomorrow", me: "Noted, see you there 👍" },
];

function PieceBody({ id, reduce }: { id: string; reduce: boolean }) {
  switch (id) {
    case "chat":
      return <ChatPiece reduce={reduce} />;
    case "meeting":
      return (
        <div className={`${CARD} p-3`}>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-[#0078d4] ring-1 ring-sky-100">
              <Icon icon="mdi:video-outline" className="text-[12px]" /> Meeting
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 ring-1 ring-emerald-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Active now
            </span>
          </div>
          <p className="mt-2 text-[13px] font-semibold text-slate-900">Release review</p>
          <p className="text-[10.5px] text-slate-500">4:30 PM · 30 min · Host Rohan Desai</p>
          <div className="mt-2.5 flex items-center justify-between">
            <div className="flex -space-x-1.5">
              <Av name="Sneha Pillai" bg="#be185d" size={22} />
              <Av name="Priya Shah" bg="#047857" size={22} />
              <Av name="Vivek Kulkarni" bg="#334155" size={22} />
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-slate-100 text-[9px] font-semibold text-slate-600 ring-2 ring-white">
                +2
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#0078d4] px-2.5 py-1.5 text-[10.5px] font-semibold text-white shadow-[0_8px_16px_-8px_rgba(0,120,212,0.8)]">
              <Icon icon="mdi:video" className="text-[12px]" /> Join meeting
            </span>
          </div>
        </div>
      );
    case "typing":
      return (
        <div
          className={`${CARD} inline-flex items-center gap-2 rounded-full px-3 py-2`}
          style={{ backgroundColor: "#ffffff" }}
        >
          <Av name="Neha Patel" bg="#16a34a" size={24} />
          <span className="whitespace-nowrap text-[12.5px] font-semibold text-slate-800">Neha is typing</span>
          <span className="flex items-center gap-[3px] text-[#0078d4]">
            <span className="cl-dot" />
            <span className="cl-dot" />
            <span className="cl-dot" />
          </span>
        </div>
      );
    case "remind":
      return (
        <div className={`${CARD} flex items-start gap-2 p-2.5`}>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-500 ring-1 ring-amber-100">
            <Icon icon="mdi:alarm" className="text-[15px]" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-slate-800">Reminder set</p>
            <p className="text-[10px] leading-snug text-slate-500">Mon, 21 Dec · 11:00 AM</p>
          </div>
          <Icon icon="mdi:check-circle" className="ml-auto text-[15px] text-emerald-500" />
        </div>
      );
    case "file":
      return (
        <div className={`${CARD} p-2.5`}>
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-200/80 bg-rose-50 text-rose-600">
              <Icon icon="mdi:file-pdf-box" className="text-[20px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11.5px] font-semibold text-slate-800">careers-page-final.pdf</p>
              <p className="text-[10px] text-slate-500">PDF · 2.4 MB</p>
            </div>
            <Icon icon="mdi:tray-arrow-down" className="text-[15px] text-slate-400" />
          </div>
          <FileProgress reduce={reduce} />
        </div>
      );
    case "poll":
      return <PollPiece reduce={reduce} />;
    case "call":
      return <CallPiece reduce={reduce} />;
    default:
      return null;
  }
}

function ChatPiece({ reduce }: { reduce: boolean }) {
  const i = useStep(CHAT_LOOP.length, 4200, reduce, 0);
  const m = CHAT_LOOP[i];
  return (
    <div className={`${CARD} p-3`}>
      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
        <span className="relative">
          <Av name="Priya Shah" bg="#047857" />
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        </span>
        <div className="min-w-0">
          <p className="text-[12px] font-semibold text-slate-900">Priya Shah</p>
          <p className="text-[9.5px] text-emerald-600">Online · UI engineer</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1 rounded-md border border-sky-100 bg-sky-50 px-1.5 py-1 text-[9.5px] font-semibold text-[#0078d4]">
          <Icon icon="mdi:headset" className="text-[11px]" /> Connect
        </span>
      </div>
      <div className="relative mt-2 min-h-[100px] pb-1">
        <motion.div
          key={i}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="space-y-1.5"
        >
          <div className="max-w-[88%] rounded-xl rounded-tl-sm border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] text-slate-800 shadow-xs">
            <span className="block leading-snug">{m.them}</span>
            <span className="mt-0.5 block text-right text-[8.5px] leading-none text-slate-400">10:14 AM</span>
          </div>
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.85, x: 12 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: reduce ? 0 : 0.9 }}
            className="ml-auto w-fit max-w-[88%] origin-right rounded-xl rounded-tr-sm bg-[#0078d4] px-2.5 py-1.5 text-[11px] text-white shadow-[0_8px_18px_-10px_rgba(0,120,212,0.9)]"
          >
            <span className="block leading-snug">{m.me}</span>
            <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[8.5px] leading-none text-sky-100">
              10:15 <Seen />
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function FileProgress({ reduce }: { reduce: boolean }) {
  return (
    <div className="mt-2 flex items-center gap-2 px-0.5">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-[#0078d4]"
          initial={{ width: reduce ? "100%" : "0%" }}
          animate={reduce ? undefined : { width: ["0%", "100%", "100%"] }}
          transition={{ duration: 4, times: [0, 0.55, 1], repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <span className="text-[9.5px] font-medium text-slate-500">Shared</span>
    </div>
  );
}

function PollPiece({ reduce }: { reduce: boolean }) {
  return (
    <div className={`${CARD} p-3`}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-1.5 py-0.5 text-[9.5px] font-bold text-[#0078d4] ring-1 ring-sky-100">
          <Icon icon="mdi:poll" className="text-[11px]" /> POLL
        </span>
        <span className="rounded-full border border-slate-200 px-1.5 py-0.5 text-[9.5px] text-slate-500">3 votes</span>
      </div>
      <p className="mt-1.5 text-[12px] font-semibold text-slate-900">Which day do we launch?</p>
      {[
        { l: "Mon, 21 Dec", v: 67, on: true },
        { l: "Tue, 22 Dec", v: 33, on: false },
      ].map((o, i) => (
        <div
          key={o.l}
          className={`relative mt-1.5 overflow-hidden rounded-lg border px-2 py-1.5 ${o.on ? "border-[#0078d4]" : "border-slate-200"}`}
        >
          <motion.span
            className="absolute inset-y-0 left-0 bg-sky-100/80"
            initial={{ width: reduce ? `${o.v}%` : "0%" }}
            animate={reduce ? undefined : { width: ["0%", `${o.v}%`, `${o.v}%`, "0%"] }}
            transition={{ duration: 6, times: [0, 0.25, 0.85, 1], repeat: Infinity, ease: "easeInOut", delay: 1.4 + i * 0.2 }}
          />
          <span className="relative flex items-center justify-between text-[10.5px] font-medium text-slate-700">
            <span className="flex items-center gap-1.5">
              <Icon
                icon={o.on ? "mdi:checkbox-marked" : "mdi:checkbox-blank-outline"}
                className={`text-[13px] ${o.on ? "text-[#0078d4]" : "text-slate-400"}`}
              />
              {o.l}
            </span>
            {o.v}%
          </span>
        </div>
      ))}
    </div>
  );
}

function CallPiece({ reduce }: { reduce: boolean }) {
  const [sec, setSec] = useState(724);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [reduce]);
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  return (
    <div className={`${CARD} flex w-max items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-1.5`}>
      <span className="cb-speak shrink-0 rounded-full">
        <Av name="Sneha Pillai" bg="#be185d" size={30} />
      </span>
      <div className="shrink-0 pr-1">
        <p className="whitespace-nowrap text-[11.5px] leading-tight font-semibold text-slate-900">Web platform</p>
        <p className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[9.5px] leading-tight font-medium tabular-nums text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {mm}:{ss}
        </p>
      </div>
      <span className="flex shrink-0 items-center gap-1.5 border-l border-slate-200 pl-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-600">
          <Icon icon="mdi:microphone" className="text-[14px]" />
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-100 text-[#0078d4]">
          <Icon icon="mdi:monitor-share" className="text-[14px]" />
        </span>
        <span className="flex h-7 w-10 items-center justify-center rounded-full bg-rose-500 text-white shadow-[0_6px_14px_-6px_rgba(244,63,94,0.9)]">
          <Icon icon="mdi:phone-hangup" className="text-[15px]" />
        </span>
      </span>
    </div>
  );
}
