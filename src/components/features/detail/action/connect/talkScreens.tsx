"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Bars } from "../calling/callKit";
import type { BoardProps } from "../messaging/boardKit";
import { CallScreen, CallTile, Face, FileChip, Folding, Ic, Mouse, PEOPLE, Pop, Pressed, Reply, ThreadSide } from "./appKit";

const { arjun, priya } = PEOPLE;
const TITLE = "Call with Priya Shah";

const PRICES = [
  ["Starter", "₹499", "120"],
  ["Pro", "₹999", "310"],
  ["Business", "₹1,999", "85"],
  ["Enterprise", "₹3,999", "24"],
];

/** The window that is shared. */
function Sheet({ small = false }: { small?: boolean }) {
  return (
    <span className={cn("block bg-[#fff] text-slate-800", small ? "p-2.5 text-[9px]" : "h-full px-9 py-6 text-[21px]")}>
      <span className={cn("block font-bold", small ? "text-[11px]" : "text-[30px]")}>New prices 2027</span>
      <span className={cn("mt-[3%] grid grid-cols-3 border border-slate-200 bg-[#e8f5ee] font-semibold text-emerald-800", small ? "px-2 py-1" : "px-6 py-3.5")}>
        <span>Plan</span>
        <span>Price</span>
        <span>Customers</span>
      </span>
      {PRICES.map(([plan, price, count]) => (
        <span key={plan} className={cn("grid grid-cols-3 border border-t-0 border-slate-200", small ? "px-2 py-1" : "px-6 py-[17px]")}>
          <span className="font-medium">{plan}</span>
          <span className="tabular-nums">{price}</span>
          <span className="tabular-nums">{count}</span>
        </span>
      ))}
    </span>
  );
}

/** A line drawn by hand, with its pencil in the drawer's colour. */
function Ink({ on, d, colour, to, delay = 0 }: { on: boolean; d: string; colour: string; to: [number, number]; delay?: number }) {
  return (
    <>
      <svg viewBox="0 0 1000 500" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <motion.path d={d} fill="none" stroke={colour} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={on ? { pathLength: { duration: 1.1, delay, ease: "easeInOut" }, opacity: { duration: 0.05, delay } } : { duration: 0.2 }} />
      </svg>
      <motion.span initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ delay: on ? delay + 1 : 0, duration: 0.15 }} className="absolute z-10 -translate-y-full" style={{ left: `${to[0] / 10}%`, top: `${to[1] / 5}%`, color: colour }}>
        <Ic i="mdi:pencil" size={36} className="drop-shadow-[0_0_2px_#fff]" />
      </motion.span>
    </>
  );
}

const SOURCES = ["New prices 2027", "Browser", "Presentation"];

export const ANNOTATE_TIMES = [1300, 900, 450, 1400, 900, 450, 1500, 700, 400, 2000, 3600] as const;
/** Sharing one window: it is picked, drawn on, and then the other person draws as well. */
export function ShareScreen({ step }: BoardProps) {
  const picking = step >= 3 && step < 6;
  const shared = step >= 6;
  const picked = step >= 4;
  const pen = step >= 9;
  return (
    <>
      <div className="absolute inset-0 flex flex-col [background:linear-gradient(135deg,#bfdcf3,#dfe9f7_50%,#c4d3ee)]">
        <div className="mx-auto mt-7 flex h-[540px] w-[calc(100%-96px)] flex-col overflow-hidden rounded-2xl border border-slate-300 bg-[#fff] shadow-[0_30px_60px_-24px_rgba(15,42,92,0.6)]" style={{ outline: shared ? "5px solid #10b981" : undefined }}>
          <span className="flex h-[44px] shrink-0 items-center gap-2 bg-slate-100 px-4 text-[17px] font-semibold text-slate-700">
            {["#f87171", "#fbbf24", "#34d399"].map((dot) => (
              <span key={dot} className="h-3 w-3 rounded-full" style={{ background: dot }} />
            ))}
            <Ic i="mdi:file-excel-box" size={23} className="ml-3 text-emerald-600" /> New prices 2027
          </span>
          <div className="relative min-h-0 flex-1">
            <Sheet />
            <Ink on={pen} colour="#e11d48" d="M480 238C420 200 300 210 305 262C312 310 470 316 490 262C500 225 420 205 360 218" to={[360, 218]} />
            <Ink on={step >= 10} delay={0.2} colour="#7c3aed" d="M900 430C830 440 740 400 690 330M690 330L696 372M690 330L734 346" to={[690, 330]} />
            <Pop on={step >= 10} delay={1.3} className="absolute right-9 bottom-5 flex items-center gap-2.5 rounded-full bg-[#7c3aed] py-1.5 pr-5 pl-1.5 text-[18px] font-semibold text-[#fff]">
              <Face who={priya} size={40} /> Priya is drawing
            </Pop>
          </div>
        </div>
        {/* The app's own call controls, floating above whatever is shared. */}
        <Pop on={shared} from="below" className="absolute inset-x-0 bottom-6 mx-auto flex w-max items-center gap-3 rounded-full bg-[#111827] px-4 py-3 text-[#fff] shadow-2xl">
          <span className="flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-2 text-[17px] font-semibold text-emerald-300">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" /> Connect · 2
          </span>
          {["material-symbols:mic-rounded", "material-symbols:videocam-rounded", "mdi:monitor-share", "mdi:pencil", "mdi:arrow-expand"].map((icon, i) => (
            <Pressed key={icon} on={i === 3 && (step === 7 || step === 8)} down={step === 8} className={cn("grid h-12 w-12 place-items-center rounded-full transition-colors", i === 2 ? "bg-emerald-500" : i === 3 && pen ? "bg-[#ea4335]" : "bg-[#2d3748]")}>
              <Ic i={icon} size={24} />
            </Pressed>
          ))}
        </Pop>
      </div>

      <Folding on={!shared}>
        <CallScreen title={TITLE} time="05:20" count={2} spot={step === 1 || step === 2 ? "share" : undefined} down={step === 2} open={picking ? "share" : undefined}>
          <div className="grid h-full grid-cols-2 gap-5">
            <CallTile who={priya} room="study" talking={!shared} />
            <CallTile who={arjun} room="home" you />
          </div>
        </CallScreen>
        <motion.div initial={false} animate={{ opacity: picking ? 1 : 0 }} className="absolute inset-0 z-40 grid place-items-center bg-[#000]/55">
          <Pop on={picking} className="w-[780px] overflow-hidden rounded-2xl bg-[#f7f8fa] text-slate-900 shadow-2xl">
            <span className="flex items-start justify-between border-b border-slate-200 bg-[#fff] px-6 py-4">
              <span>
                <span className="block text-[21px] font-semibold">Share your screen</span>
                <span className="block text-[15px] text-slate-500">Choose a display or window. Remotes will only see what you pick.</span>
              </span>
              <span className="flex gap-1 rounded-xl bg-[#eef1f5] p-1 text-[15.5px] font-semibold">
                <span className="px-4 py-1.5 text-slate-500">Screens</span>
                <span className="rounded-lg bg-[#fff] px-4 py-1.5 shadow-sm">Windows</span>
              </span>
            </span>
            <span className="grid grid-cols-3 gap-4 p-6">
              {SOURCES.map((name, i) => (
                <span key={name} className={cn("relative block rounded-xl border-2 p-2.5 transition-colors", !i && picked ? "border-emerald-500 bg-emerald-50" : "border-slate-200 bg-[#fff]")}>
                  <span className="block h-[132px] overflow-hidden rounded-lg bg-slate-200">
                    {i ? (
                      <span className="grid h-full place-items-center text-slate-400">
                        <Ic i={i === 1 ? "mdi:web" : "mdi:presentation"} size={52} />
                      </span>
                    ) : (
                      <Sheet small />
                    )}
                  </span>
                  <span className="mt-2 block truncate text-[16px] font-semibold">{name}</span>
                  {i ? null : <Mouse on={step === 3} />}
                </span>
              ))}
            </span>
            <span className="flex justify-end gap-3 border-t border-slate-200 bg-[#fff] px-6 py-3.5 text-[16.5px] font-semibold">
              <span className="rounded-xl border border-slate-200 px-5 py-2">Cancel</span>
              <Pressed on={step === 4 || step === 5} down={step === 5} className={cn("rounded-xl bg-[#047857] px-7 py-2 text-[#fff]", !picked && "opacity-45")}>
                Share
              </Pressed>
            </span>
          </Pop>
        </motion.div>
      </Folding>
    </>
  );
}

const EMOJIS = ["👍", "❤️", "😂", "😮", "🎉", "👏"];

/** An emoji that rises over the call with the sender's name. */
function Rising({ emoji, name, left, delay = 0 }: { emoji: string; name: string; left: number; delay?: number }) {
  return (
    <motion.span initial={{ y: 0, opacity: 0, scale: 0.4 }} animate={{ y: -430, opacity: [0, 1, 1, 0], scale: 1, x: [0, 16, -12, 10] }} transition={{ duration: 2.8, delay, ease: "easeOut" }} className="absolute bottom-20 z-40 flex flex-col items-center gap-1" style={{ left: `${left}%` }}>
      <span className="text-[62px] leading-none">{emoji}</span>
      <span className="rounded-full bg-[#000]/70 px-3 py-0.5 text-[15px] font-semibold">{name}</span>
    </motion.span>
  );
}

export const INCALL_TIMES = [1100, 700, 400, 1000, 450, 2100, 700, 450, 1500, 800, 400, 1500, 3600] as const;
/** The buttons below the call: an emoji flies up, a hand goes up, and a link and a file go into the thread. */
export function InCallScreen({ step }: BoardProps) {
  const thread = step >= 11;
  const menu = step === 3 || step === 4;
  const hand = step >= 8 && step < 11;
  return (
    <CallScreen
      title={TITLE}
      time={thread ? "08:02" : "07:40"}
      count={2}
      hand={hand}
      open={thread ? "thread" : menu ? "react" : undefined}
      spot={step === 1 || step === 2 ? "react" : step === 6 || step === 7 ? "hand" : step === 9 || step === 10 ? "thread" : undefined}
      down={[2, 7, 10].includes(step)}
      float={
        <>
          <Pop on={menu} from="below" className="absolute inset-x-0 bottom-[86px] z-30 mx-auto flex w-max translate-x-[70px] items-center gap-1.5 rounded-full border border-slate-200 bg-[#fff] px-3 py-1.5 shadow-2xl">
            {EMOJIS.map((emoji) => (
              <Pressed key={emoji} on={emoji === "🎉" && menu} down={step === 4} className="grid h-11 w-11 place-items-center text-[28px]">
                {emoji}
              </Pressed>
            ))}
            <Ic i="mdi:close" size={23} className="mx-1.5 text-slate-500" />
          </Pop>
          {step >= 5 && step < 9 ? (
            <>
              <Rising emoji="🎉" name="You" left={5} />
              <Rising emoji="👏" name="Priya Shah" left={12} delay={0.7} />
              <Rising emoji="❤️" name="Priya Shah" left={3} delay={1.3} />
            </>
          ) : null}
        </>
      }
      side={
        <motion.div initial={false} animate={{ width: thread ? 380 : 0 }} transition={{ type: "spring", stiffness: 190, damping: 26 }} className="shrink-0 overflow-hidden">
          <ThreadSide>
            <Pop on={thread} delay={0.4} from="below">
              <Reply who={priya} time="10:09 AM">
                Here is the design <span className="text-[#8ab4f8] underline">acme.com/design</span>
              </Reply>
            </Pop>
            <Pop on={step >= 12} from="below">
              <Reply who={arjun} me time="10:10 AM">
                And the price list
                <FileChip dark sheet name="Prices.xlsx" size="860 KB" />
              </Reply>
            </Pop>
          </ThreadSide>
        </motion.div>
      }
    >
      <div className="grid h-full grid-cols-2 gap-5">
        <CallTile who={priya} room="study" talking={!hand} />
        <CallTile who={arjun} room="home" you hand={hand} />
      </div>
    </CallScreen>
  );
}

const NOISES = [
  { icon: "mdi:keyboard-outline", name: "Keyboard", place: "top-[9%] left-[6%]" },
  { icon: "mdi:fan", name: "Fan", place: "top-[34%] left-[4%]" },
  { icon: "mdi:car-outline", name: "Traffic", place: "top-[25%] right-[5%]" },
];
const ROUGH = [20, 44, 28, 50, 34, 46, 22, 52, 30, 48, 26, 42, 36, 50, 24, 44, 32, 48] as const;
const VOICE = [10, 18, 32, 44, 30, 16, 8, 14, 30, 46, 34, 18, 10, 20, 38, 28, 14, 8] as const;
const CALM = VOICE.map(() => 8);

export const NOISE_TIMES = [1900, 1100, 1100, 1100, 3800] as const;
/** What is around you, what the call takes away, and what the other person hears. */
export function NoiseScreen({ step }: BoardProps) {
  const clean = step >= 4;
  return (
    <CallScreen title={TITLE} time="03:26" count={2}>
      <div className="flex h-full flex-col gap-4">
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-5">
          <CallTile who={arjun} room="home" you talking>
            {NOISES.map(({ icon, name, place }, i) => {
              const gone = step > i;
              return (
                <motion.span key={name} initial={false} animate={gone ? { scale: 0.88, opacity: 0.6 } : { scale: [1, 1.06, 1], opacity: 1 }} transition={gone ? { duration: 0.3 } : { duration: 0.7, repeat: Infinity, delay: i * 0.2 }} className={cn("absolute flex items-center gap-2 rounded-full px-4 py-2 text-[17px] font-semibold shadow-lg transition-colors duration-300", place, gone ? "bg-[#3c4043] text-[#fff] line-through" : "bg-[#fff] text-[#b91c1c]")}>
                  <Ic i={gone ? "mdi:volume-off" : icon} size={23} /> {name}
                </motion.span>
              );
            })}
          </CallTile>
          <CallTile who={priya} room="study">
            <Pop on={clean} className="absolute inset-x-0 top-[9%] mx-auto w-max rounded-full bg-[#fff] px-5 py-2 text-[18px] font-semibold text-slate-800 shadow-lg">
              I hear you clearly 👍
            </Pop>
          </CallTile>
        </div>
        <div className="grid h-[92px] shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-2xl border border-[#3c4043] bg-[#292a2d] px-6">
          <span>
            <span className="mb-1 block text-[14.5px] font-medium text-[#fff]/70">Around you</span>
            <Bars heights={ROUGH} colour="#f28b82" className="h-[52px]" />
          </span>
          <span className="flex items-center gap-2 rounded-full bg-[#8ab4f8]/20 px-4 py-2 text-[16px] font-semibold text-[#aecbfa]">
            <Ic i="mdi:waveform" size={22} /> Noise suppression on
          </span>
          <span className="flex flex-col items-end">
            <span className="mb-1 block text-[14.5px] font-medium text-[#fff]/70">What Priya hears</span>
            <Bars heights={step ? VOICE : CALM} colour="#81c995" className="h-[52px]" />
          </span>
        </div>
      </div>
    </CallScreen>
  );
}
