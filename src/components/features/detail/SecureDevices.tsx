"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { Lock, LockOpen } from "lucide-react";
import { Desktop, Phone, PHONE_H, PHONE_W } from "@/components/connect-ui/ConnectStoryScenes";
import { cn } from "@/lib/utils";
import { scramble, SECURE_MESSAGE } from "./secureStory";

export { PHONE_H, PHONE_W };
export const LAPTOP_W = 740;
export const LAPTOP_H = 440;
export const RACK_W = 330;
export const RACK_H = 420;

/** A phone with a metal edge and side buttons, running Connect as Priya. */
export function PhoneDevice({ p }: { p: MotionValue<number> }) {
  return (
    <div className="connect-ui relative" style={{ width: PHONE_W, height: PHONE_H }}>
      <span className="absolute top-[96px] -left-[5px] h-7 w-1 rounded-l bg-[#6d7480]" />
      <span className="absolute top-[134px] -left-[5px] h-12 w-1 rounded-l bg-[#6d7480]" />
      <span className="absolute top-[120px] -right-[5px] h-16 w-1 rounded-r bg-[#6d7480]" />
      <span className="absolute -inset-[3px] rounded-[37px] bg-[linear-gradient(120deg,#c9ced6,#6d7480_30%,#aab1bc_60%,#59606b)]" />
      <Phone p={p} />
    </div>
  );
}

/** An open laptop running Connect as Rahul: screen with camera, hinge, and the metal deck seen from the front. */
export function LaptopDevice({ p }: { p: MotionValue<number> }) {
  return (
    <div className="connect-ui relative" style={{ width: LAPTOP_W, height: LAPTOP_H }}>
      <div className="absolute inset-x-[44px] top-0 h-[420px] rounded-t-[20px] rounded-b-[4px] bg-[linear-gradient(120deg,#c9ced6,#7b828d_40%,#b4bac4)] p-[2px] shadow-[0_40px_70px_-34px_rgba(15,42,92,0.6)]">
        <div className="relative h-full rounded-t-[18px] rounded-b-[3px] bg-[#0b0d10] px-[10px] pt-[17px] pb-[12px]">
          <span className="absolute top-[6px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#26313f] ring-1 ring-[#1a1f26]" />
          <div className="h-full overflow-hidden rounded-[5px] bg-[#fff] [&>div]:rounded-none [&>div]:border-0">
            <Desktop p={p} titleBar={false} />
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[20px] rounded-t-[3px] rounded-b-[16px] bg-[linear-gradient(180deg,#e3e6ea,#b9bfc8_35%,#8a919c)] shadow-[0_22px_30px_-14px_rgba(15,23,42,0.55)]">
        <span className="absolute top-0 left-1/2 h-[8px] w-[120px] -translate-x-1/2 rounded-b-[8px] bg-[#8d949f]" />
      </div>
    </div>
  );
}

const UNITS = ["Another company", "Another company", "Your company", "Another company", "Another company"];
export const OUR_UNIT = 2;
const UNIT_H = 66;

/** A server rack. Each company has a unit of its own; yours slides open for the message, then locks. */
export function Rack({ open, locked }: { open: MotionValue<number>; locked: MotionValue<number> }) {
  return (
    <div className="relative rounded-[14px] bg-[linear-gradient(90deg,#2b323d,#11161d_9%,#11161d_91%,#2b323d)] px-[24px] py-[14px] shadow-[0_44px_80px_-36px_rgba(15,42,92,0.75)]" style={{ width: RACK_W, height: RACK_H }}>
      {/* Mounting rails with their screw holes */}
      <span className="absolute inset-y-[14px] left-[8px] w-[8px] bg-[radial-gradient(circle,#596473_2px,transparent_2.6px)] bg-[length:8px_18px]" />
      <span className="absolute inset-y-[14px] right-[8px] w-[8px] bg-[radial-gradient(circle,#596473_2px,transparent_2.6px)] bg-[length:8px_18px]" />
      <div className="flex h-full flex-col justify-between">
        {UNITS.map((name, i) => (i === OUR_UNIT ? <OurUnit key={i} name={name} open={open} locked={locked} /> : <Unit key={i} name={name} order={i} />))}
        <span className="h-[14px] rounded-[3px] bg-[repeating-linear-gradient(90deg,#2c3541_0_7px,#0a0d11_7px_12px)]" />
      </div>
      <span className="absolute -bottom-[7px] left-[26px] h-[8px] w-[34px] rounded-b-[4px] bg-[#1b212a]" />
      <span className="absolute right-[26px] -bottom-[7px] h-[8px] w-[34px] rounded-b-[4px] bg-[#1b212a]" />
    </div>
  );
}

const FACE = "relative flex items-center gap-[12px] rounded-[5px] border px-[12px]";

function Unit({ name, order }: { name: string; order: number }) {
  return (
    <div className={cn(FACE, "border-[#3a4552] bg-[linear-gradient(180deg,#303a47,#1f2731)] text-[#8f9dad]")} style={{ height: UNIT_H }}>
      <Lock className="h-[16px] w-[16px]" />
      <span className="text-[13px] font-semibold">{name}</span>
      <DriveBays colour={order % 2 ? "#3f8cb5" : "#5fb0da"} />
    </div>
  );
}

function OurUnit({ name, open, locked }: { name: string; open: MotionValue<number>; locked: MotionValue<number> }) {
  // It comes towards the viewer, as a drawer does when it is pulled out.
  const transform = useTransform(open, (v) => (v === 0 ? "none" : `perspective(700px) translateZ(${(v * 95).toFixed(1)}px)`));
  const unlocked = useTransform(locked, (v) => 1 - v);
  const turn = useTransform(locked, (v) => `scale(${(1 + Math.sin(Math.PI * v) * 0.5).toFixed(3)})`);
  return (
    <motion.div className={cn(FACE, "z-10 border-[#5b7388] bg-[linear-gradient(180deg,#24465a,#12293a)] text-[#fff]")} style={{ height: UNIT_H, transform }}>
      {/* Shadows that only fade: cheaper than redrawing them on every frame */}
      <motion.span className="absolute inset-0 rounded-[5px] shadow-[0_26px_34px_rgba(0,0,0,0.6)]" style={{ opacity: open }} />
      <motion.span className="absolute inset-0 rounded-[5px] shadow-[0_0_0_2px_rgb(52,211,153),0_0_34px_rgba(52,211,153,0.55)]" style={{ opacity: locked }} />
      <motion.span className="relative h-[22px] w-[22px] text-emerald-300" style={{ transform: turn }}>
        <motion.span className="absolute inset-0" style={{ opacity: locked }}>
          <Lock className="h-full w-full" />
        </motion.span>
        <motion.span className="absolute inset-0" style={{ opacity: unlocked }}>
          <LockOpen className="h-full w-full" />
        </motion.span>
      </motion.span>
      <span>
        <span className="block text-[15px] leading-tight font-bold">{name}</span>
        <motion.span className="block text-[11px] text-emerald-300" style={{ opacity: locked }}>
          Locked with AES-256
        </motion.span>
      </span>
      <DriveBays colour="#34d399" busy />
      {/* The opening the message goes through */}
      <motion.span className="absolute inset-[8px] rounded-[6px] bg-[#031018] shadow-[0_0_20px_rgba(52,211,153,0.9),inset_0_0_8px_rgba(52,211,153,0.9)]" style={{ opacity: open }} />
    </motion.div>
  );
}

/** Hot-swap drives with their lights. Only one light blinks: each blinking light costs a layer of its own. */
function DriveBays({ colour, busy = false }: { colour: string; busy?: boolean }) {
  return (
    <span className="ml-auto flex gap-[4px]">
      {[0, 1, 2, 3, 4].map((k) => (
        <span key={k} className="relative h-[42px] w-[13px] rounded-[2px] border border-black/40 bg-[repeating-linear-gradient(180deg,#4a5665_0_2px,#28313c_2px_5px)]">
          <span className={cn("absolute bottom-[3px] left-1/2 h-[4px] w-[4px] -translate-x-1/2 rounded-full", busy && k === 4 && "animate-pulse")} style={{ background: colour }} />
        </span>
      ))}
    </span>
  );
}

/** The message on its way: Priya's words while `code` is 0, scrambled text in a dark, locked bubble at 1. */
export function Packet({ code }: { code: MotionValue<number> }) {
  const text = useTransform(code, (v) => scramble(SECURE_MESSAGE, v));
  const lock = useTransform(code, (v) => `scale(${Math.min(1, v * 1.6).toFixed(3)})`);
  return (
    <div className="relative w-[360px] rounded-[18px] bg-[#0078d4] px-[20px] py-[15px] text-center text-[#fff] shadow-[0_26px_50px_-18px_rgba(8,30,60,0.75)]">
      <motion.span className="absolute inset-0 rounded-[18px] border-2 border-emerald-400 bg-[#0b1622]" style={{ opacity: code }} />
      <motion.span className="relative block text-lg leading-tight font-semibold whitespace-nowrap">{text}</motion.span>
      <motion.span className="absolute -top-[15px] -right-[13px] grid h-[36px] w-[36px] place-items-center rounded-full bg-emerald-400 text-[#06251a] shadow-lg" style={{ transform: lock }}>
        <Lock className="h-[18px] w-[18px]" strokeWidth={2.6} />
      </motion.span>
    </div>
  );
}
