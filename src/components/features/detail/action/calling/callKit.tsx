"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Mic, MonitorUp, PhoneOff, Smile, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import type { Person } from "../messaging/boardKit";

export const GREEN = "#12704a";
export const PALE = "#dff1e8";
export const RED = "#d6382c";

export type RoomKind = "home" | "study" | "beach" | "office" | "photo";

const plant = (x: number, y: number) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M32 6c-42-20-46-62-34-84C20-66 32-38 32 6Zm0 0c34-16 48-56 34-88C42-68 32-34 32 6Z" fill="#3f9a72" />
    <path d="M0 0h64l-9 58H9Z" fill="#fff" />
  </g>
);

const ROOMS: Record<RoomKind, ReactNode> = {
  home: (
    <>
      <rect width="600" height="450" fill="#fbe6d6" />
      <rect y="372" width="600" height="78" fill="#e6bf9d" />
      <rect x="46" y="70" width="140" height="160" rx="10" fill="#fff" />
      <path d="M56 80h57v140H56ZM119 80h57v140h-57Z" fill="#a9d8f0" />
      <rect x="418" y="196" width="150" height="12" rx="5" fill="#b9805a" />
      {["#17607f", "#ef7d57", "#f3b63f", "#0f8a5f", "#7a5bd0"].map((colour, i) => (
        <rect key={colour} x={428 + i * 24} y={i % 2 ? 142 : 134} width="18" height={i % 2 ? 54 : 62} rx="3" fill={colour} />
      ))}
      {plant(60, 372)}
    </>
  ),
  study: (
    <>
      <rect width="600" height="450" fill="#d5e6ee" />
      <rect y="372" width="600" height="78" fill="#a9c5d3" />
      <circle cx="110" cy="120" r="52" fill="#fff" />
      <path d="M110 88v32l22 14" stroke="#2f5a6d" strokeWidth="7" strokeLinecap="round" fill="none" />
      <rect x="420" y="70" width="136" height="100" rx="8" fill="#fff" />
      <path d="M432 158l34-46 26 28 18-18 34 36Z" fill="#7fb6a0" />
      {plant(470, 372)}
    </>
  ),
  beach: (
    <>
      <rect width="600" height="450" fill="#a8e0f5" />
      <circle cx="470" cy="96" r="46" fill="#ffd45e" />
      <rect y="236" width="600" height="110" fill="#2fa3c9" />
      <path d="M0 330c90-26 170 14 300-4s220-20 300 4v120H0Z" fill="#f6dca4" />
      <path d="M92 350c4-70-2-130-22-190" stroke="#8a5a34" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M70 160c-50-34-90-14-104 22 40-14 70-16 104-22Zm0 0c0-54 46-74 84-60-22 26-50 44-84 60Zm0 0c50-14 86 14 90 50-32-22-56-36-90-50Z" fill="#2f9a63" />
    </>
  ),
  office: (
    <>
      <rect width="600" height="450" fill="#e8edf2" />
      <rect x="0" y="40" width="600" height="230" fill="#c9e4f3" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={i * 92 + 8} y={150 - ((i * 53) % 80)} width="70" height="180" fill={i % 2 ? "#9fc3d8" : "#86afc8"} />
      ))}
      {[0, 150, 300, 450, 600].map((x) => (
        <rect key={x} x={x - 5} y="40" width="10" height="230" fill="#fff" />
      ))}
      <rect y="270" width="600" height="180" fill="#d6dee6" />
      {plant(486, 372)}
    </>
  ),
  photo: (
    <>
      <rect width="600" height="450" fill="#ffd9b8" />
      <circle cx="300" cy="190" r="60" fill="#ff9f6b" />
      <path d="M0 330 130 150l90 110 90-140 130 170 70-80 90 120v120H0Z" fill="#8a6bb8" />
      <path d="M0 380c120-60 220-20 330-34s190-30 270 10v94H0Z" fill="#4b3d7a" />
    </>
  ),
};

export function Room({ kind, className }: { kind: RoomKind; className?: string }) {
  return (
    <svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" className={cn("absolute inset-0 h-full w-full", className)}>
      {ROOMS[kind]}
    </svg>
  );
}

/** One person's picture in the call. */
export function Tile({ who, name = who.name, room, talking = false, className, children }: { who: Person; name?: string; room: RoomKind; talking?: boolean; className?: string; children?: ReactNode }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[2rem] border-4 shadow-[0_20px_44px_-22px_rgba(10,60,38,0.7)] transition-colors duration-300", talking ? "border-[#2fbf7f]" : "border-[#fff]", className)}>
      <Room kind={room} />
      <Buddy look={who.look} talking={talking} className="absolute bottom-0 left-1/2 h-[82%] -translate-x-1/2" />
      <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-[#fff] px-4 py-1.5 text-[17px] font-bold">
        <Mic className="h-4 w-4" style={{ color: GREEN }} strokeWidth={2.6} /> {name}
      </span>
      {children}
    </div>
  );
}

const BUTTONS = [Mic, Video, MonitorUp, Smile];
export function Controls({ lit }: { lit?: number }) {
  return (
    <div className="flex justify-center gap-4">
      {BUTTONS.map((Icon, i) => (
        <motion.span key={i} initial={false} animate={{ scale: i === lit ? 1.15 : 1 }} className="grid h-14 w-14 place-items-center rounded-full shadow-[0_10px_22px_-10px_rgba(10,60,38,0.6)] transition-colors duration-300" style={{ background: i === lit ? GREEN : "#fff", color: i === lit ? "#fff" : GREEN }}>
          <Icon className="h-6 w-6" strokeWidth={2.3} />
        </motion.span>
      ))}
      <span className="grid h-14 w-20 place-items-center rounded-full text-[#fff]" style={{ background: RED }}>
        <PhoneOff className="h-6 w-6" strokeWidth={2.3} />
      </span>
    </div>
  );
}

/** Rings going out from whatever they lie behind. */
export function Rings({ on, colour = GREEN }: { on: boolean; colour?: string }) {
  return on ? (
    <>
      {[0, 1].map((ring) => (
        <span key={ring} className="absolute inset-0 animate-ping rounded-full opacity-40" style={{ background: colour, animationDuration: "1.8s", animationDelay: `${ring * 0.7}s` }} />
      ))}
    </>
  ) : null;
}

/** Sound as bars that keep moving. */
export function Bars({ heights, colour, className }: { heights: readonly number[]; colour: string; className?: string }) {
  return (
    <span className={cn("flex items-center gap-[6px]", className)}>
      {heights.map((height, i) => (
        <span key={i} className="w-2 rounded-full transition-[height,background-color] duration-500 motion-safe:animate-[voice-bar_0.9s_ease-in-out_infinite]" style={{ height, background: colour, animationDelay: `${(i * 37) % 90 * -10}ms` }} />
      ))}
    </span>
  );
}

export function Signal({ level, className }: { level: number; className?: string }) {
  const colour = level >= 3 ? "#1c9a62" : level === 2 ? "#d08a00" : RED;
  return (
    <span className={cn("flex h-7 items-end gap-1", className)}>
      {[1, 2, 3, 4].map((bar) => (
        <span key={bar} className="w-[7px] rounded-sm transition-colors duration-500" style={{ height: `${bar * 25}%`, background: bar <= level ? colour : "#d2cfc7" }} />
      ))}
    </span>
  );
}

export const SHEET = "rounded-3xl bg-[#fff] shadow-[0_18px_40px_-20px_rgba(10,60,38,0.5)]";
