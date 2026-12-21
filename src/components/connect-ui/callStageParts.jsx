import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { connectMarkUrl } from "@/config/brandLogos";
import { Av, Swap } from "./ConnectBento";
import { CallDock } from "./CallDock";

/* The expanded Connect call (HuddleDock): header, participant tiles and the Meet-style dock, as in the app. */

const WIFI_TONE = { ok: "text-emerald-400", warning: "text-amber-300", bad: "text-rose-300" };
const wifiIcon = (bars) =>
  bars >= 3 ? "lucide:wifi" : bars === 2 ? "lucide:wifi-high" : bars === 1 ? "lucide:wifi-low" : "lucide:wifi-zero";

const formatElapsed = (sec) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

/** The header's elapsed time (mm:ss), counting up once a second while `running`. */
export function useCallSeconds(running, from = 0) {
  const [sec, setSec] = useState(from);
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return formatElapsed(sec);
}

/** Dock order of HuddleDockControls in a 1:1 call (no screen share running); CallDock adds Leave call. */
const callDock = (cameraOn) => [
  { icon: "material-symbols:mic-rounded", label: "Mute" },
  {
    icon: cameraOn ? "material-symbols:videocam-rounded" : "material-symbols:videocam-off-rounded",
    label: cameraOn ? "Turn camera off" : "Turn camera on",
  },
  { icon: "mdi:image-filter-center-focus", label: "Background effects" },
  { icon: "mdi:monitor-share", label: "Present now" },
  { icon: "mdi:hand-back-left", label: "Raise hand" },
  { icon: "mdi:emoticon-outline", label: "React" },
];

/** CallHeaderNetwork: your wifi waves, then "Connecting…" / "Reconnecting…" or a short notice ("Weak network"). */
function NetworkHud({ bars = 3, tone = "ok", status = null, notice = null }) {
  return (
    <>
      <Icon icon={wifiIcon(bars)} className={`shrink-0 text-[15px] transition-colors ${WIFI_TONE[tone]}`} aria-hidden />
      {status ? (
        <span className="inline-flex items-center gap-1 text-amber-300">
          <Icon icon="mdi:loading" className="shrink-0 animate-spin text-[14px] motion-reduce:animate-none" aria-hidden />
          {status}
        </span>
      ) : notice ? (
        <span className={tone === "bad" ? "text-rose-300" : "text-amber-300"}>{notice}</span>
      ) : null}
      <span className="h-3 w-px shrink-0 bg-white/15" />
    </>
  );
}

function HeaderButton({ icon, title, badge }) {
  return (
    <span title={title} className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#3c4043] text-white">
      <Icon icon={icon} className="text-[17px]" aria-hidden />
      {badge ? (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8ab4f8] px-1 text-[10px] font-bold text-zinc-800">
          {badge}
        </span>
      ) : null}
    </span>
  );
}

function CallHeader({ title, net, elapsed, people }) {
  return (
    <div className="grid h-12 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 border-b border-[#3c4043] bg-[#1a1b1e] px-3">
      <div className="flex min-w-0 items-center gap-2">
        <Image src={connectMarkUrl} alt="" width={28} height={28} className="h-7 w-7 shrink-0 object-contain" draggable={false} />
        <Swap k={title} className="block min-w-0 truncate text-[13px] font-semibold tracking-tight text-white">
          {title}
        </Swap>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-[#3c4043] bg-[#292a2d]/90 px-2.5 py-1 text-[11px] text-white shadow-md">
        <NetworkHud {...net} />
        <span className="inline-flex items-center gap-1 font-medium tabular-nums text-white/90" title="Elapsed meeting duration">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          {elapsed}
        </span>
      </div>
      <div className="flex items-center justify-end gap-1.5">
        <HeaderButton icon="mdi:account-multiple" title="People" badge={people} />
        <HeaderButton icon="mdi:message-reply-text-outline" title="Thread" />
        <HeaderButton icon="mdi:arrow-collapse" title="Minimize" />
      </div>
    </div>
  );
}

/** The full-screen call: header, a stage (children), the dock, and an optional cover over stage + dock. */
export function CallFrame({ ref, title, net = {}, elapsed, people = 2, cameraOn = true, dock = null, overlay = null, children }) {
  return (
    <div ref={ref} className="flex h-full flex-col overflow-hidden rounded-2xl bg-[#202124] shadow-[0_30px_60px_-36px_rgba(15,23,42,0.7)]">
      <CallHeader title={title} net={net} elapsed={elapsed} people={people} />
      <div className="relative flex min-h-0 flex-1 flex-col pb-3">
        {children}
        <CallDock items={dock || callDock(cameraOn)} />
        <AnimatePresence>{overlay}</AnimatePresence>
      </div>
    </div>
  );
}

export function CallStage({ className = "", children }) {
  return (
    <div className={`relative flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-hidden px-4 pt-3 ${className}`}>
      {children}
    </div>
  );
}

/** HuddleParticipantGrid: one tile alone, two side by side. */
export function TileGrid({ solo = false, children }) {
  return <div className={`grid w-full gap-4 ${solo ? "max-w-[440px] grid-cols-1" : "grid-cols-2"}`}>{children}</div>;
}

function TileChip({ icon, title, red = false }) {
  return (
    <span title={title} className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-white ${red ? "bg-[#ea4335]" : "bg-black/55"}`}>
      <Icon icon={icon} className="text-[15px]" aria-hidden />
    </span>
  );
}

/** HuddleParticipantTileView: camera feed or avatar, camera / mic chips, name chip, blue ring while speaking. */
export function CallTile({ name, self = false, muted = false, speaking = false, feed = null }) {
  return (
    <div
      className={`relative flex aspect-video min-w-0 items-center justify-center overflow-hidden rounded-2xl bg-[#3c4043] shadow-lg ring-2 transition-shadow duration-300 ${
        speaking && !muted ? "shadow-[0_0_24px_rgba(138,180,248,0.35)] ring-[#8ab4f8] ring-offset-2 ring-offset-[#202124]" : "ring-white/10"
      }`}
    >
      {feed || <Av name={name} size="h-24 w-24 text-[34px]" />}
      <div className="absolute right-2 top-2 flex gap-1.5">
        {feed ? null : <TileChip icon="material-symbols:videocam-off-rounded" title="Camera off" red />}
        <TileChip
          icon={muted ? "material-symbols:mic-off-rounded" : "material-symbols:mic-rounded"}
          title={muted ? "Muted" : "Unmuted"}
          red={muted}
        />
      </div>
      <span className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white">
        {name}
        {self ? " (You)" : ""}
      </span>
    </div>
  );
}

const FEEDS = {
  sneha: { wall: ["#e6d8c8", "#b9a491"], shirt: "#9D174D", skin: "#c68d69", hair: "#2a1b14", long: true },
  aarav: { wall: ["#b3c3d3", "#72869c"], shirt: "#B45309", skin: "#b07650", hair: "#1c1714" },
};

/** A stylised webcam picture (soft room, person breathing) standing in for a live camera track. */
export function CameraFeed({ who, reduce }) {
  const id = useId();
  const f = FEEDS[who];
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={f.wall[0]} />
          <stop offset="1" stopColor={f.wall[1]} />
        </linearGradient>
        <filter id={`${id}b`}>
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
      </defs>
      <rect width="160" height="90" fill={`url(#${id}w)`} />
      <g filter={`url(#${id}b)`}>
        <rect x="112" y="8" width="38" height="46" rx="2" fill="#f8fafc" opacity="0.7" />
        <rect x="130" y="8" width="1.5" height="46" fill={f.wall[1]} />
        <ellipse cx="22" cy="42" rx="9" ry="11" fill="#3f6b4a" opacity="0.7" />
        <rect x="8" y="52" width="34" height="4" fill="#000" opacity="0.15" />
      </g>
      <motion.g animate={reduce ? undefined : { y: [0, -0.9, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}>
        {f.long ? <path d="M64 44 Q62 22 80 20 Q98 22 96 44 L98 66 L62 66 Z" fill={f.hair} /> : null}
        <path d="M44 90 Q46 66 80 63 Q114 66 116 90 Z" fill={f.shirt} />
        <rect x="75" y="52" width="10" height="13" rx="4" fill={f.skin} />
        <ellipse cx="80" cy="41" rx="13" ry="15.5" fill={f.skin} />
        <path
          d={f.long ? "M67 40 Q67 25 80 25 Q93 25 93 40 Q89 30 80 30 Q71 30 67 40 Z" : "M67 38 Q66 24 80 24 Q94 24 93 38 Q90 30 80 30.5 Q70 30 67 38 Z"}
          fill={f.hair}
        />
      </motion.g>
    </svg>
  );
}
