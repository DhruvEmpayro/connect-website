"use client";

import { motion } from "framer-motion";
import { Mic, MonitorUp, Phone, PhoneOff, Sparkles, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../../action/Buddy";
import { Face, PEOPLE, Pop, type BoardProps } from "../../action/messaging/boardKit";
import { PALE, Pointer, SHEET, Swap } from "./heroKit";

const { arjun, priya } = PEOPLE;
/** Heights of the sound wave: with the room's noise, and without it. */
const NOISE = [18, 40, 26, 48, 20, 44, 30, 50, 22, 42, 28, 46];
const VOICE = [8, 12, 26, 40, 26, 12, 8, 14, 30, 42, 24, 10];
/** The video button's middle, inside the window. */
const BUTTON = { x: 520, y: 40 };
export const CALL_TIMES = [1300, 900, 500, 1700, 1700, 2000, 3400] as const;

/** One click on the camera in a chat, and the chat opens up into a face-to-face call. */
export function CallHero({ step }: BoardProps) {
  const live = step >= 4;
  const blurred = step >= 5;
  const clean = step >= 6;
  return (
    <>
      <div className={cn(SHEET, "inset-x-8 top-7 bottom-9 overflow-hidden")}>
        <div className="flex h-20 items-center gap-3.5 border-b border-[#dceaf2] px-6">
          <Face who={priya} size={54} online />
          <span className="text-[21px] font-bold">Priya</span>
          <span className="absolute grid h-12 w-12 place-items-center rounded-full bg-[#e8f3f9]" style={{ left: BUTTON.x - 84, top: BUTTON.y - 24 }}>
            <Phone className="h-6 w-6 text-[#17607f]" />
          </span>
          <motion.span initial={false} animate={{ scale: step === 1 ? 1.12 : 1 }} className="absolute grid h-12 w-12 place-items-center rounded-full bg-[#17607f] text-[#fff]" style={{ left: BUTTON.x - 24, top: BUTTON.y - 24 }}>
            <Video className="h-6 w-6" />
          </motion.span>
        </div>
        <div className="flex h-[368px] flex-col justify-center gap-5 px-6 text-[20px] font-medium">
          <span className="self-start rounded-[22px] rounded-bl-md px-6 py-4" style={{ background: PALE }}>
            How does the new page look?
          </span>
          <span className="self-end rounded-[22px] rounded-br-md bg-[#17607f] px-6 py-4 text-[#fff]">Easier to show you!</span>
          <span className="self-start rounded-[22px] rounded-bl-md px-6 py-4" style={{ background: PALE }}>
            Call me 🙂
          </span>
        </div>

        {/* The call grows out of the button that started it. */}
        <motion.div
          initial={false}
          animate={{ clipPath: `circle(${step >= 3 ? 720 : 0}px at ${BUTTON.x}px ${BUTTON.y}px)` }}
          transition={{ duration: step >= 3 ? 0.75 : 0.3, ease: [0.3, 0, 0.2, 1] }}
          className="absolute inset-0 bg-[#cfe6f2]"
        >
          <motion.div initial={false} animate={{ opacity: live ? 1 : 0, filter: blurred ? "blur(7px)" : "blur(0px)" }} transition={{ duration: 0.6 }} className="absolute -inset-3">
            <Room />
          </motion.div>
          {live ? null : (
            <span className="absolute inset-x-0 top-[179px] flex justify-center">
              {[0, 1].map((ring) => (
                <span key={ring} className="absolute h-40 w-40 animate-ping rounded-full bg-[#8fcbe8]/50" style={{ animationDuration: "1.8s", animationDelay: `${ring * 0.6}s` }} />
              ))}
            </span>
          )}
          <motion.div initial={false} animate={live ? { scale: 1, y: 0, borderRadius: "0%", backgroundColor: "rgba(251,220,207,0)" } : { scale: 0.5, y: -92, borderRadius: "50%", backgroundColor: "rgba(251,220,207,1)" }} transition={{ type: "spring", stiffness: 120, damping: 18 }} className="absolute bottom-0 left-1/2 -ml-[195px] h-[390px] w-[390px] origin-bottom overflow-hidden">
            <Buddy look={priya.look} talking={live} className="block h-full w-full" />
          </motion.div>
          <span className="absolute top-5 left-5 rounded-full bg-[#fff] px-5 py-2.5 text-[17px] font-bold shadow-md">
            <Swap on={live} before="Calling Priya…" after={<span className="flex items-center gap-2.5"><span className="h-3 w-3 animate-pulse rounded-full bg-emerald-500" />Priya · Live</span>} />
          </span>
          <Pop on={live} delay={0.3} className="absolute top-5 right-5 h-[136px] w-[136px] overflow-hidden rounded-[22px] border-4 border-[#fff] shadow-lg">
            <span className="block h-full w-full" style={{ background: arjun.tint }}>
              <Buddy look={arjun.look} className="block h-full w-full" />
            </span>
          </Pop>
          <span className="absolute inset-x-0 bottom-5 flex justify-center gap-3.5">
            {[Mic, Video, MonitorUp].map((Glyph, i) => (
              <span key={i} className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[#fff] text-[#17607f] shadow-lg">
                <Glyph className="h-6 w-6" />
              </span>
            ))}
            <span className="grid h-[54px] w-[74px] place-items-center rounded-full bg-[#e0382b] text-[#fff] shadow-lg">
              <PhoneOff className="h-6 w-6" />
            </span>
          </span>
        </motion.div>
      </div>

      <Pop on={blurred} from="left" className="absolute top-[176px] -left-1 flex items-center gap-2.5 rounded-2xl bg-[#fff] px-4 py-3 text-[17px] font-bold shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_16px_34px_-12px_rgba(18,48,61,0.45)]">
        <Sparkles className="h-6 w-6 text-amber-500" /> Background blurred
      </Pop>
      <Pop on={live} from="right" delay={0.5} className="absolute -right-1 bottom-[132px] rounded-2xl bg-[#fff] px-4 py-3 shadow-[0_0_0_1px_rgba(23,96,127,0.1),0_16px_34px_-12px_rgba(18,48,61,0.45)]">
        <span className="flex h-[50px] items-center gap-[5px]">
          {NOISE.map((height, i) => (
            <motion.span key={i} initial={false} animate={{ height: clean ? VOICE[i] : height, backgroundColor: clean ? "#0f8a5f" : "#ef7d57" }} transition={{ type: "spring", stiffness: 160, damping: 16, delay: i * 0.03 }} className="w-[7px] rounded-full" />
          ))}
        </span>
        <Swap on={clean} before="Noisy room" after="Only your voice" className="mt-1.5 text-[16px] font-bold whitespace-nowrap" />
      </Pop>
      <Pointer x={step === 0 ? 330 : BUTTON.x + 32} y={step === 0 ? 360 : BUTTON.y + 32} show={step < 3} tap={step === 2} />
    </>
  );
}

/** The room behind Priya. */
function Room() {
  return (
    <svg viewBox="0 0 600 470" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="600" height="470" fill="#fbe6d6" />
      <rect y="380" width="600" height="90" fill="#e6bf9d" />
      <rect x="54" y="96" width="140" height="160" rx="10" fill="#fff" />
      <path d="M64 106h57v140H64ZM127 106h57v140h-57Z" fill="#a9d8f0" />
      <rect x="400" y="230" width="160" height="12" rx="5" fill="#b9805a" />
      {["#17607f", "#ef7d57", "#f3b63f", "#0f8a5f", "#7a5bd0"].map((colour, i) => (
        <rect key={colour} x={412 + i * 22} y={i % 2 ? 176 : 168} width="17" height={i % 2 ? 54 : 62} rx="3" fill={colour} />
      ))}
      <path d="M52 402h64l-9 58H61Z" fill="#fff" />
      <path d="M84 404c-42-20-46-62-34-84 22 12 34 40 34 84Zm0 0c34-16 48-56 34-88-24 14-34 48-34 88Z" fill="#3f9a72" />
    </svg>
  );
}
