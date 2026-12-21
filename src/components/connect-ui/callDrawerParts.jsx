import Image from "next/image";
import { Icon } from "@iconify/react";
import { connectMarkUrl } from "@/config/brandLogos";
import { CallDock } from "./CallDock";

export const CALL_FRAME =
  "flex h-full flex-col overflow-hidden rounded-2xl bg-[#202124] shadow-[0_30px_60px_-36px_rgba(15,23,42,0.7)]";

/** The full-screen call's control bar, in the app's order (Leave call is added by CallDock). */
export const callDockItems = (effectsOpen = false) => [
  { icon: "material-symbols:mic-rounded", label: "Mute" },
  { icon: "material-symbols:videocam-rounded", label: "Turn camera off" },
  { icon: "mdi:image-filter-center-focus", label: "Background effects", tone: effectsOpen ? "on" : undefined },
  { icon: "mdi:monitor-share", label: "Present now" },
  { icon: "mdi:hand-back-left", label: "Raise hand" },
  { icon: "mdi:emoticon-outline", label: "React" },
];

function HeadButton({ icon, label, active = false, badge = null }) {
  return (
    <span
      title={label}
      className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 ${
        active ? "bg-white text-zinc-800" : "bg-[#3c4043] text-white"
      }`}
    >
      <Icon icon={icon} className="text-[17px]" />
      {badge}
    </span>
  );
}

/** Full-screen call header: call name, elapsed time, then People, Thread and Minimize. */
export function CallTopBar({ title, count, threadOpen = false, unread = 0 }) {
  return (
    <div
      className="grid h-12 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-b border-[#3c4043] bg-[#1a1b1e] px-3"
      aria-hidden
    >
      <p className="flex min-w-0 items-center gap-2">
        <Image src={connectMarkUrl} alt="" width={28} height={28} className="h-7 w-7 shrink-0 object-contain" draggable={false} />
        <span className="truncate text-[13px] font-semibold tracking-tight text-white">{title}</span>
      </p>
      <span className="flex items-center gap-1.5 rounded-full border border-[#3c4043] bg-[#292a2d]/90 px-2.5 py-1 text-[11px] font-medium tabular-nums text-white/90">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
        12:48
      </span>
      <div className="flex items-center justify-end gap-1.5">
        <HeadButton
          icon="mdi:account-multiple"
          label="People"
          badge={
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8ab4f8] px-1 text-[10px] font-bold text-zinc-800">
              {count}
            </span>
          }
        />
        <HeadButton
          icon="mdi:message-reply-text-outline"
          label="Thread"
          active={threadOpen}
          badge={
            !threadOpen && unread > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#ea4335] px-1 text-[10px] font-bold text-white">
                {unread}
              </span>
            ) : null
          }
        />
        <HeadButton icon="mdi:arrow-collapse" label="Minimize" />
      </div>
    </div>
  );
}

export function HostTag() {
  return (
    <span className="inline-flex shrink-0 items-center rounded-md bg-[#f9ab00] px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-zinc-900">
      Host
    </span>
  );
}

/** Round status badge in a tile's top-right corner (hand raised, camera off, mic). */
export function TileBadge({ className, icon, title }) {
  return (
    <span title={title} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${className}`}>
      <Icon icon={icon} className="text-[15px]" />
    </span>
  );
}

export function MicBadge({ muted = false }) {
  return (
    <TileBadge
      className={muted ? "bg-[#ea4335] text-white" : "bg-black/55 text-white"}
      icon={muted ? "material-symbols:mic-off-rounded" : "material-symbols:mic-rounded"}
      title={muted ? "Muted" : "Unmuted"}
    />
  );
}

/** A tile's name label (bottom-left); `children` follow it, e.g. the Host tag. */
export function TileName({ name, self = false, children = null }) {
  return (
    <div className="absolute bottom-2 left-2 right-2 flex min-w-0 items-center gap-0.5">
      <span className="truncate rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white">
        {name}
        {self ? " (You)" : ""}
      </span>
      {children}
    </div>
  );
}

/** The control bar floats over the stage as one dark pill. */
export function FloatingDock({ items }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center">
      <div className="rounded-full bg-[#202124]/95 px-3 py-1.5 shadow-xl ring-1 ring-white/10 backdrop-blur [&>div]:mt-0">
        <CallDock items={items} />
      </div>
    </div>
  );
}

/**
 * Stylised self-view camera: a CSS room with a person in front.
 * `blur` (px) softens only the room; `scene` (a CSS background) replaces the room as a virtual background.
 */
export function CameraFeed({ blur = 0, scene = "" }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 transition-[filter,transform] duration-700 ease-out"
        style={{ filter: `blur(${blur}px)`, transform: blur ? "scale(1.08)" : "none" }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#d8cab6_0%,#cbbba4_64%,#8a6a4f_64%,#6b5039_100%)]" />
        <div className="absolute left-[7%] top-[12%] h-[42%] w-[24%] rounded-sm border-[3px] border-[#f4eee4] bg-[linear-gradient(180deg,#a9d6f2,#e6f4fc)]">
          <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#f4eee4]" />
          <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#f4eee4]" />
        </div>
        <div className="absolute right-[6%] top-[16%] flex h-[36%] w-[22%] flex-col justify-between border-b-[3px] border-[#5b4130]">
          {[0, 1].map((row) => (
            <div key={row} className="flex h-1/2 items-end gap-[6%] border-b-[3px] border-[#5b4130] px-[6%]">
              {["#9d174d", "#1d4e89", "#b45309", "#15803d", "#334155"].map((c, i) => (
                <span key={c} className="w-[12%] rounded-t-[1px]" style={{ backgroundColor: c, height: `${60 + ((i + row) % 3) * 14}%` }} />
              ))}
            </div>
          ))}
        </div>
        <div className="absolute bottom-[36%] right-[30%] h-[12%] w-[6%] rounded-b-md bg-[#c2410c]">
          <span className="absolute -top-[110%] left-1/2 h-[120%] w-[220%] -translate-x-1/2 rounded-[50%] bg-[#3f7d4e]" />
        </div>
      </div>
      <div className="absolute inset-0 transition-opacity duration-700 ease-out" style={{ background: scene || "none", opacity: scene ? 1 : 0 }} />
      <svg viewBox="0 0 200 190" className="absolute bottom-0 left-1/2 h-[78%] -translate-x-1/2">
        <path d="M8 190 C14 142 52 124 100 124 C148 124 186 142 192 190 Z" fill="#1d4e89" />
        <path d="M86 100 H114 V128 C114 136 86 136 86 128 Z" fill="#b5764f" />
        <path d="M78 128 L100 150 L122 128" fill="none" stroke="#e8eef6" strokeWidth="5" strokeLinejoin="round" />
        <ellipse cx="100" cy="72" rx="33" ry="40" fill="#c98b66" />
        <path d="M65 74 C60 38 80 26 101 26 C124 26 141 40 136 74 C131 54 118 47 100 49 C84 50 70 57 65 74 Z" fill="#2b1d16" />
      </svg>
    </div>
  );
}
