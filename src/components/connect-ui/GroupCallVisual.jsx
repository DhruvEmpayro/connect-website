import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Av, useAfter, useShown } from "./ConnectBento";
import { CallDock } from "./CallDock";
const PEOPLE = [
  { name: "Sneha Pillai" },
  { name: "Rohan Desai" },
  { name: "Priya Shah", hand: true },
  { name: "Rahul Mehta", muted: true, cheer: true },
  { name: "Aarav Sharma" },
  { name: "Neha Patel" },
  { name: "Kabir Nair" },
  { name: "Meera Iyer" },
  { name: "Vivek Rao" },
];
const SPEAKERS = [0, 4, 7, 1, 5];

const DOCK = [
  { icon: "mdi:microphone", label: "Mute" },
  { icon: "mdi:video-outline", label: "Camera" },
  { icon: "mdi:hand-back-right", label: "Raise hand", amber: true },
  { icon: "mdi:emoticon-outline", label: "React" },
  { icon: "mdi:message-reply-text-outline", label: "Thread" },
  { icon: "mdi:account-multiple-outline", label: "People" },
];

function PersonTile({ p, speaking, hand, cheer, reduce }) {
  const raised = p.hand && hand;
  return (
    <div
      className={`relative min-h-0 overflow-hidden rounded-lg bg-[#2d3440] transition-shadow duration-300 ${
        raised ? "shadow-[0_0_0_2px_rgba(252,211,77,0.95)]" : speaking ? "cb-speak" : ""
      }`}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <Av name={p.name} size="h-14 w-14 text-[22px]" />
      </div>
      <span className="absolute bottom-1 left-1 flex max-w-[calc(100%-8px)] items-center gap-1 rounded bg-black/50 px-1.5 py-0.5 text-[10px] font-medium text-white">
        {p.muted ? (
          <Icon icon="mdi:microphone-off" className="shrink-0 text-[11px] text-rose-300" aria-hidden />
        ) : speaking ? (
          <Icon icon="mdi:waveform" className="shrink-0 text-[11px] text-emerald-300" aria-hidden />
        ) : null}
        <span className="truncate">{p.name}</span>
      </span>
      <AnimatePresence>
        {raised ? (
          <motion.span
            initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 16 }}
            title="Hand raised"
            className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-amber-300 text-amber-900 shadow-[0_4px_10px_-2px_rgba(0,0,0,0.5)]"
          >
            <Icon icon="mdi:hand-back-right" className="text-[15px]" aria-hidden />
          </motion.span>
        ) : null}
      </AnimatePresence>
      {p.cheer && cheer && !reduce ? (
        <motion.span
          className="pointer-events-none absolute bottom-6 left-1/2 -ml-3 text-[20px]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: [0, 1, 1, 0], y: [8, -6, -22, -38] }}
          transition={{ duration: 2.6, ease: "easeOut", times: [0, 0.2, 0.7, 1] }}
          aria-hidden
        >
          👍
        </motion.span>
      ) : null}
    </div>
  );
}

/** Multi-person call: a 3×3 grid of participants, raised hand, reaction and the call dock. */
export function GroupCallVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const hand = useAfter(show, 1400, reduce);
  const cheer = useAfter(show, 2600, reduce);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (!onScreen || reduce) return undefined;
    const t = setInterval(() => setTurn((n) => (n + 1) % SPEAKERS.length), 2600);
    return () => clearInterval(t);
  }, [onScreen, reduce]);

  return (
    <div ref={ref} className="flex h-full flex-col rounded-2xl bg-[#202124] p-2.5 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.7)]">
      <div className="flex items-center justify-between gap-2 px-1 pb-2 text-[11px] text-white/70">
        <p className="flex min-w-0 items-center gap-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
          <span className="truncate font-semibold text-white/90">Connect · Weekly all-hands</span>
        </p>
        <p className="flex shrink-0 items-center gap-1 tabular-nums">
          <Icon icon="mdi:account-multiple-outline" className="text-[13px]" aria-hidden />
          {PEOPLE.length}
        </p>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-3 gap-1.5">
        {PEOPLE.map((p, i) => (
          <PersonTile key={p.name} p={p} speaking={SPEAKERS[turn] === i} hand={hand} cheer={cheer} reduce={reduce} />
        ))}
      </div>

      <CallDock items={DOCK.map((c) => (c.amber && hand ? { ...c, tone: "amber" } : c))} />
    </div>
  );
}
