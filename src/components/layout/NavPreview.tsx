"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Check, FileText, FolderOpen, Image as Picture, ListTodo, MessageSquare, Mic, Phone, SlidersHorizontal, Table2, Video } from "lucide-react";
import { avatarInitial } from "@/lib/avatar";

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

/** Glow colour and small moving scene for each feature, by its link. */
const SCENES: Record<string, { tint: string; scene: ReactNode }> = {
  "/features": { tint: "#17809f", scene: <AllFeatures /> },
  "/features/messaging": { tint: "#2f7de1", scene: <Bubbles /> },
  "/features/voice-video": { tint: "#2c9a63", scene: <Ringing /> },
  "/features/group-calls": { tint: "#7a55c7", scene: <Tiles /> },
  "/features/meetings": { tint: "#e08a2c", scene: <Month /> },
  "/features/file-sharing": { tint: "#17809f", scene: <Files /> },
  "/features/productivity": { tint: "#d9485f", scene: <Todos /> },
  "/features/settings": { tint: "#3d93c2", scene: <Switches /> },
};

/** The dark tile beside the feature list: it acts out whichever feature is pointed at. */
export function NavPreview({ href }: { href: string }) {
  const { tint, scene } = SCENES[href] ?? SCENES["/features"];
  return (
    <div aria-hidden className="relative h-full overflow-hidden rounded-2xl bg-zinc-950">
      <motion.div key={href} className="absolute inset-0" initial={{ opacity: 0, scale: 0.86, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
        <div className="absolute inset-0" style={{ background: `radial-gradient(75% 60% at 50% 45%, ${tint}88, transparent)` }} />
        <div className="absolute inset-0 flex items-center justify-center p-5">{scene}</div>
      </motion.div>
    </div>
  );
}

/** The six features around Messages, clockwise from the top left, in the colours of their own scenes. */
const AROUND = [
  { icon: Phone, colour: "#2c9a63" },
  { icon: Video, colour: "#7a55c7" },
  { icon: CalendarDays, colour: "#e08a2c" },
  { icon: FolderOpen, colour: "#17809f" },
  { icon: ListTodo, colour: "#d9485f" },
  { icon: SlidersHorizontal, colour: "#3d93c2" },
];

/** All seven features come out of one: they spread from the middle, then hop one after the other. */
function AllFeatures() {
  return (
    <div className="relative h-14 w-14">
      {AROUND.map(({ icon: Icon, colour }, i) => {
        const angle = ((i * 60 - 120) * Math.PI) / 180;
        return (
          <motion.span
            key={colour}
            className="absolute inset-0"
            initial={{ x: 0, y: 0, scale: 0.3, rotate: -90 }}
            animate={{ x: Math.round(Math.cos(angle) * 72), y: Math.round(Math.sin(angle) * 72), scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 190, damping: 15, delay: 0.1 + i * 0.05 }}
          >
            <motion.span className="flex h-full w-full items-center justify-center rounded-2xl text-[#fff] shadow-lg" style={{ background: colour }} animate={{ scale: [1, 1.14, 1] }} transition={{ duration: 0.5, delay: 1 + i * 0.4, repeat: Infinity, repeatDelay: 2.5 }}>
              <Icon className="h-6 w-6" />
            </motion.span>
          </motion.span>
        );
      })}
      <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[#2f7de1] text-[#fff] shadow-xl">
        <MessageSquare className="h-7 w-7" />
      </span>
    </div>
  );
}

function Bubbles() {
  return (
    <div className="flex w-full flex-col gap-2 text-[11px] font-semibold">
      {["Is the deck ready?", "Yes, sharing now", "Thank you!"].map((text, i) => (
        <motion.span
          key={text}
          className={i % 2 ? "self-end rounded-2xl rounded-br-sm bg-[#2f7de1] px-3 py-2 text-[#fff]" : "self-start rounded-2xl rounded-bl-sm bg-[#fff] px-3 py-2 text-[#1f1d1a]"}
          initial={{ opacity: 0, y: 14, scale: 0.7 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 + i * 0.35 }}
        >
          {text}
        </motion.span>
      ))}
      <span className="flex gap-1 self-end rounded-full bg-[#2f7de1] px-3 py-2.5">
        {[0, 1, 2].map((i) => (
          <motion.i key={i} className="h-1.5 w-1.5 rounded-full bg-[#fff]" animate={{ y: [0, -4, 0] }} transition={loop(0.9, i * 0.15)} />
        ))}
      </span>
    </div>
  );
}

function Ringing() {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center">
      {[0, 0.7, 1.4].map((delay) => (
        <motion.span key={delay} className="absolute inset-0 rounded-full border-2 border-[#3ddc84]" initial={{ opacity: 0 }} animate={{ scale: [0.8, 2.3], opacity: [0.8, 0] }} transition={{ duration: 2.1, delay, repeat: Infinity, ease: "easeOut" }} />
      ))}
      <motion.span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2c9a63] text-[#fff]" animate={{ rotate: [0, -14, 14, -14, 14, 0, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
        <Phone className="h-7 w-7" />
      </motion.span>
    </div>
  );
}

function Tiles() {
  return (
    <div className="grid w-full grid-cols-2 gap-2">
      {[
        ["Priya", "#d9485f"],
        ["Rahul", "#2f6fd6"],
        ["Neha", "#2c9a63"],
        ["Vikram", "#c26d12"],
      ].map(([name, colour], i) => (
        <motion.div
          key={name}
          className="relative flex aspect-[4/3] items-center justify-center rounded-xl bg-[#2a2833]"
          animate={{ boxShadow: ["0 0 0 0px #3ddc84", "0 0 0 2px #3ddc84", "0 0 0 0px #3ddc84"] }}
          transition={{ duration: 1.2, delay: i * 1.2, repeat: Infinity, repeatDelay: 3.6 }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-[#fff]" style={{ background: colour }}>
            {avatarInitial(name)}
          </span>
          <Mic className="absolute right-1.5 bottom-1.5 h-3 w-3 text-[#fff]/70" />
        </motion.div>
      ))}
    </div>
  );
}

function Month() {
  return (
    <div className="w-full rounded-xl bg-[#fff] p-3">
      <div className="mb-2 h-2 w-14 rounded-full bg-[#e08a2c]" />
      <div className="grid grid-cols-6 gap-1.5">
        {Array.from({ length: 24 }, (_, i) =>
          [8, 15, 17].includes(i) ? (
            <motion.span key={i} className="aspect-square rounded-md bg-[#e08a2c]" initial={{ scale: 0 }} animate={{ scale: [0, 1.35, 1] }} transition={{ duration: 0.5, delay: 0.25 + i * 0.03 }} />
          ) : (
            <span key={i} className="aspect-square rounded-md bg-[#efece4]" />
          ),
        )}
      </div>
    </div>
  );
}

function Files() {
  return (
    <div className="relative h-28 w-24">
      {[
        { icon: Table2, colour: "#2c9a63", x: -46, turn: -16 },
        { icon: Picture, colour: "#7a55c7", x: 46, turn: 16 },
        { icon: FileText, colour: "#d9485f", x: 0, turn: 0 },
      ].map(({ icon: Icon, colour, x, turn }) => (
        <motion.span
          key={colour}
          className="absolute inset-0 flex origin-bottom flex-col items-center justify-center gap-2.5 rounded-xl bg-[#fff] shadow-xl"
          initial={{ x: 0, rotate: 0 }}
          animate={{ x, rotate: turn }}
          transition={{ type: "spring", stiffness: 170, damping: 13, delay: 0.15 }}
        >
          <Icon className="h-8 w-8" style={{ color: colour }} />
          <i className="h-1.5 w-12 rounded-full bg-[#e6e1d6]" />
          <i className="h-1.5 w-8 rounded-full bg-[#e6e1d6]" />
        </motion.span>
      ))}
    </div>
  );
}

function Todos() {
  return (
    <div className="flex w-full flex-col gap-2">
      {["Send the invoice", "Call the client", "Review the design"].map((text, i) => (
        <div key={text} className="flex items-center gap-2.5 rounded-xl bg-[#fff] px-3 py-2.5 text-[11px] font-semibold text-[#1f1d1a]">
          <span className="relative h-4 w-4 shrink-0 rounded-full border-2 border-[#d9485f]">
            <motion.span className="absolute -inset-0.5 flex items-center justify-center rounded-full bg-[#d9485f] text-[#fff]" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }} transition={{ duration: 0.35, delay: 0.5 + i * 0.5 }}>
              <Check className="h-2.5 w-2.5" strokeWidth={4} />
            </motion.span>
          </span>
          {text}
        </div>
      ))}
    </div>
  );
}

function Switches() {
  return (
    <div className="flex w-full flex-col gap-2">
      {["Read receipts", "Device limits", "Guest invites"].map((text, i) => (
        <div key={text} className="flex items-center justify-between rounded-xl bg-[#fff] px-3 py-2.5 text-[11px] font-semibold text-[#1f1d1a]">
          {text}
          <motion.span className="flex h-4 w-8 rounded-full p-0.5" initial={{ backgroundColor: "#c9c4b8" }} animate={{ backgroundColor: "#2c9a63" }} transition={{ delay: 0.4 + i * 0.35 }}>
            <motion.i className="h-3 w-3 rounded-full bg-[#fff]" initial={{ x: 0 }} animate={{ x: 16 }} transition={{ type: "spring", stiffness: 400, damping: 22, delay: 0.4 + i * 0.35 }} />
          </motion.span>
        </div>
      ))}
    </div>
  );
}
