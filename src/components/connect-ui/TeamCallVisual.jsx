"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { motion, useInView } from "framer-motion";
import { Buddy } from "@/components/features/detail/action/Buddy";
import { CallDock } from "./CallDock";
import { CallHistory, useShown } from "./ConnectBento";

/** Everyone in the call with their camera on: how they look, and the wall behind them. */
const TEAM = [
  { name: "Priya Shah", wall: "linear-gradient(160deg,#bfe3f7,#5fb0da)", look: { skin: "#f0c09a", hair: "#5a2f1d", top: "#17607f", style: "long" } },
  { name: "Rahul Mehta", wall: "linear-gradient(160deg,#ffe3b8,#f5b04c)", look: { skin: "#d99a6c", hair: "#2b211c", top: "#2f6fd0", style: "short" } },
  { name: "Neha Patel", wall: "linear-gradient(160deg,#c9f0e6,#4dbfab)", look: { skin: "#e8b088", hair: "#33241c", top: "#ef7d57", style: "bun" } },
  { name: "Aarav Sharma", wall: "linear-gradient(160deg,#dcd9fb,#8f86e6)", look: { skin: "#a8693f", hair: "#1d1714", top: "#f3b63f", style: "curly" }, muted: true },
  { name: "Meera Iyer", wall: "linear-gradient(160deg,#ffd6dc,#f08a9b)", look: { skin: "#c58654", hair: "#241b17", top: "#0f8a5f", style: "long" } },
  { name: "You", wall: "linear-gradient(160deg,#d3e6f5,#7fb2dc)", look: { skin: "#f0c09a", hair: "#33241c", top: "#4a3fb8", style: "short" }, muted: true },
];

/** The call, step by step: who speaks, whose hand is up, and who sends a reaction. */
const STEPS = [
  { speaks: 0 },
  { speaks: 0, hand: 2 },
  { speaks: 2, cheer: { from: 3, emoji: "👏" } },
  { speaks: 1, cheer: { from: 4, emoji: "❤️" } },
  { speaks: 4, cheer: { from: 5, emoji: "🎉" } },
];

function Camera({ person, index, step, show, reduce }) {
  const { name, wall, look, muted } = person;
  const speaks = step.speaks === index;
  const cheer = step.cheer?.from === index ? step.cheer.emoji : "";
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.8 }}
      animate={show ? { opacity: 1, scale: 1 } : undefined}
      transition={{ type: "spring", stiffness: 240, damping: 20, delay: index * 0.09 }}
      className={`relative min-h-[108px] overflow-hidden rounded-xl ${speaks ? "cb-speak" : ""}`}
      style={{ background: wall }}
    >
      {/* However wide or tall the tile is, the shoulders rest on its lower edge. */}
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-0 h-[94%] w-full">
        <g transform="translate(-4.35 -8.7) scale(1.087)">
          <Buddy look={look} talking={speaks && !reduce} />
        </g>
      </svg>
      <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-md bg-black/55 px-1.5 py-0.5 text-[10px] font-medium text-white">
        {muted ? <Icon icon="mdi:microphone-off" className="text-[11px] text-rose-300" aria-hidden /> : null}
        {speaks ? <Icon icon="mdi:waveform" className="text-[11px] text-emerald-300" aria-hidden /> : null}
        {name}
      </span>
      {step.hand === index ? (
        <motion.span
          initial={reduce ? false : { scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 14 }}
          title="Hand raised"
          className="absolute top-1.5 right-1.5 grid h-7 w-7 place-items-center rounded-full bg-amber-300 text-amber-900 shadow-md"
        >
          <Icon icon="mdi:hand-back-right" className="text-[16px]" aria-hidden />
        </motion.span>
      ) : null}
      {cheer && !reduce ? (
        <motion.span
          aria-hidden
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 1, 0], y: [0, -18, -44, -70], scale: [0.5, 1.2, 1, 1] }}
          transition={{ duration: 2.2, ease: "easeOut" }}
          className="pointer-events-none absolute right-3 bottom-6 text-[24px]"
        >
          {cheer}
        </motion.span>
      ) : null}
    </motion.div>
  );
}

/** Home tour tile: the team in a group video call, with the Call history underneath. */
export function TeamCallTourVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (!onScreen || reduce) return undefined;
    const timer = setInterval(() => setTurn((n) => (n + 1) % STEPS.length), 2600);
    return () => clearInterval(timer);
  }, [onScreen, reduce]);
  const step = STEPS[turn];

  return (
    <div ref={ref} className="flex flex-1 flex-col gap-3">
      <div className="flex flex-1 flex-col rounded-2xl bg-[#202124] p-2.5 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.7)]">
        <div className="flex items-center justify-between gap-2 px-1 pb-2 text-[11px] text-white/70">
          <p className="flex min-w-0 items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
            <span className="truncate font-semibold text-white/90">Connect · Web platform</span>
          </p>
          <p className="flex shrink-0 items-center gap-1 tabular-nums">
            <Icon icon="mdi:account-multiple-outline" className="text-[13px]" aria-hidden />
            {TEAM.length}
          </p>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 sm:grid-cols-3">
          {TEAM.map((person, i) => (
            <Camera key={person.name} person={person} index={i} step={step} show={show} reduce={reduce} />
          ))}
        </div>
        <CallDock
          items={[
            { icon: "mdi:microphone-off", label: "Unmute" },
            { icon: "mdi:video-outline", label: "Camera", tone: "on" },
            { icon: "mdi:monitor-share", label: "Share screen" },
            { icon: "mdi:hand-back-right", label: "Raise hand" },
            { icon: "mdi:emoticon-outline", label: "React" },
            { icon: "mdi:message-reply-text-outline", label: "Thread" },
          ]}
        />
      </div>
      <CallHistory show={show} reduce={reduce} />
    </div>
  );
}
