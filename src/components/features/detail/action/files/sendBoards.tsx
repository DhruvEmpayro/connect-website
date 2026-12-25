"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Crop, Eye, FolderArchive, Image as ImageIcon, LockKeyhole, PencilLine, RotateCw } from "lucide-react";
import { FileThumbnail } from "@/components/connect-ui/FileThumbnail";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Face, PEOPLE, Pop, type BoardProps } from "../messaging/boardKit";

const { arjun, priya } = PEOPLE;
/** Boards are drawn on a stage of this width, in the middle of the folder. */
export const STAGE = "absolute top-0 left-1/2 h-[700px] w-[1400px] -translate-x-1/2";
export const PAPER = "rounded-[1.75rem] bg-[#fff] shadow-[0_20px_44px_-22px_rgba(20,40,60,0.6)]";

const FILES = [
  { name: "team.jpg", kind: "image", scene: 2, at: [24, 60, -10] },
  { name: "plan.pdf", kind: "pdf", at: [184, 20, 5] },
  { name: "budget.xlsx", kind: "sheet", at: [352, 56, 11] },
  { name: "video.mp4", kind: "video", scene: 1, at: [2, 356, 7] },
  { name: "notes.docx", kind: "doc", at: [396, 350, -8] },
];
const SAYS = ["5 files for Priya", "Off they go!", "I can keep chatting", "I can keep chatting", "All sent!", "All sent!"];
export const DROP_TIMES = [1700, 1300, 1500, 1500, 1400, 3200] as const;
/** Sending files: five files fly into the chat, and load by themselves while the talk goes on. */
export function DropBoard({ step }: BoardProps) {
  const sent = step >= 1;
  return (
    <div className={STAGE}>
      <motion.div initial={false} animate={{ scale: sent ? 1.45 : 1 }} transition={{ type: "spring", stiffness: 120, damping: 15, delay: sent ? 0.3 : 0 }} className="absolute bottom-0 left-[104px] h-[370px] w-[370px] origin-bottom">
        <Buddy look={arjun.look} talking={step === 2 || step === 3} className="h-full w-full" />
      </motion.div>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={SAYS[step]} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.12 } }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: sent ? 0.25 : 0 }} className={cn("absolute left-[290px] origin-bottom -translate-x-1/2 rounded-full bg-(--tone) px-7 py-3.5 text-[26px] font-bold whitespace-nowrap text-[#fff]", sent ? "top-[126px]" : "top-[268px]")} style={{ x: "-50%" }}>
          {SAYS[step]}
        </motion.span>
      </AnimatePresence>

      <div className={cn(PAPER, "absolute top-9 right-9 h-[628px] w-[764px]")}>
        <div className="flex h-[92px] items-center gap-4 border-b-2 border-[#edf1f1] px-6 text-[27px] font-bold">
          <Face who={priya} size={62} online /> Priya
        </div>
        <motion.span initial={false} animate={{ opacity: sent ? 0 : 1, scale: sent ? 0.96 : 1 }} className="absolute inset-x-6 top-[112px] grid h-[226px] place-items-center rounded-3xl border-4 border-dashed border-(--tone) text-[25px] font-bold text-(--tone)">
          Drop your files here
        </motion.span>
        <motion.span initial={false} animate={{ opacity: sent ? 1 : 0, y: sent ? 0 : 20 }} className="absolute inset-x-6 top-[112px] flex h-[226px] items-end gap-3 rounded-3xl rounded-br-md bg-(--tone) px-6 pb-5 text-[23px] font-bold text-[#fff]">
          5 files in one message
          <Pop on={step >= 4} className="ml-auto flex items-center gap-2">
            <Check className="h-7 w-7" strokeWidth={3.2} /> Sent
          </Pop>
        </motion.span>
        <Pop on={step >= 2} from="left" className="absolute top-[356px] left-6 rounded-3xl rounded-bl-md bg-[#e9f1f1] px-6 py-3.5 text-[23px] font-medium">
          Lunch at one?
        </Pop>
        <Pop on={step >= 3} from="right" className="absolute top-[426px] right-6 rounded-3xl rounded-br-md bg-(--tone) px-6 py-3.5 text-[23px] font-medium text-[#fff]">
          Yes! Pizza? 🍕
        </Pop>
        <Pop on={step >= 5} from="below" className="absolute bottom-6 left-6 flex items-center gap-4 rounded-3xl border-4 border-[#f3c766] bg-[#fff8e6] py-3 pr-7 pl-4">
          <motion.span initial={false} animate={step >= 5 ? { rotate: [0, -14, 12, -6, 0], scale: [1, 1.2, 1] } : { rotate: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="grid h-[68px] w-[68px] place-items-center rounded-2xl bg-[#e09a10] text-[#fff]">
            <FolderArchive className="h-10 w-10" />
          </motion.span>
          <span className="leading-snug">
            <span className="block text-[23px] font-bold">All 5 in one ZIP</span>
            <span className="block text-[20px] font-medium text-zinc-600">Priya saved them in one click</span>
          </span>
        </Pop>
      </div>

      {FILES.map((file, i) => (
        <motion.div
          key={file.name}
          initial={false}
          animate={sent ? { x: 648 + i * 137, y: 164, rotate: 0, scale: 0.66 } : { x: file.at[0], y: file.at[1], rotate: file.at[2], scale: 1 }}
          transition={{ type: "spring", stiffness: 95, damping: 15, delay: sent ? i * 0.11 : i * 0.03 }}
          className="absolute top-0 left-0 h-[186px] w-[190px] origin-top-left overflow-hidden rounded-3xl border-[6px] border-[#fff] bg-[#fff] shadow-[0_18px_34px_-16px_rgba(10,50,54,0.7)]"
        >
          <div className="relative h-[130px] overflow-hidden rounded-2xl">
            <FileThumbnail file={file} />
            <motion.span initial={false} animate={{ opacity: sent && step < 4 ? 1 : 0 }} className="absolute inset-0 grid place-items-center bg-[#0b2a3f]/45">
              <svg viewBox="0 0 80 80" className="h-[92px] w-[92px] -rotate-90">
                <circle cx="40" cy="40" r="32" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={10} />
                <motion.circle cx="40" cy="40" r="32" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" initial={false} animate={{ pathLength: step >= 2 ? 1 : 0.04 }} transition={step >= 2 ? { duration: 1.3 + i * 0.36, ease: "easeInOut" } : { duration: 0 }} />
              </svg>
            </motion.span>
            <Pop on={step >= 4} delay={i * 0.07} className="absolute inset-0 m-auto grid h-[74px] w-[74px] place-items-center rounded-full border-[6px] border-[#fff] bg-[#1c9a62] text-[#fff]">
              <Check className="h-10 w-10" strokeWidth={3.5} />
            </Pop>
          </div>
          <span className="grid h-11 place-items-center text-[21px] font-bold">{file.name}</span>
        </motion.div>
      ))}
    </div>
  );
}

/** The photo that is being fixed: a hut by a lake. */
function Lake() {
  return (
    <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <rect width="640" height="480" fill="#bfe6f8" />
      <circle cx="500" cy="96" r="42" fill="#ffd45e" />
      <path d="M0 300 130 120l90 110 110-150 150 180 70-70 90 110v80H0Z" fill="#7d9fd0" />
      <path d="M330 80l40 48-26 14-18-16-22 12Z" fill="#fff" />
      <path d="M0 320c120-50 220-30 330-24s210-30 310 10v174H0Z" fill="#5fae7c" />
      <path d="M0 400c140-40 300-24 430-20s150-14 210 0v100H0Z" fill="#3d9ec4" />
      <path d="M70 424h110M250 446h130M470 420h100" stroke="#fff" strokeOpacity={0.6} strokeWidth={6} strokeLinecap="round" />
      <path d="M392 268h100v78H392Z" fill="#b8703e" />
      <path d="M376 274l66-58 66 58Z" fill="#8a3b34" />
      <path d="M430 300h26v46h-26Z" fill="#ffe39a" />
      {[70, 150, 570].map((x) => (
        <path key={x} d={`M${x} 354v-26M${x - 34} 332l34-96 34 96Z`} fill="#2b7a55" stroke="#6b4a32" strokeWidth={9} />
      ))}
    </svg>
  );
}

const TOOLS = [
  { icon: RotateCw, name: "Rotate" },
  { icon: Crop, name: "Crop" },
  { icon: PencilLine, name: "Draw" },
  { icon: Eye, name: "View once" },
];
const FULL = { left: "0%", top: "0%", right: "0%", bottom: "0%" };
const CUT = { left: "26%", top: "18%", right: "4%", bottom: "12%" };
export const FIX_TIMES = [1300, 1300, 1700, 2100, 1400, 2300, 2700] as const;
/** Fixing a photo: turned straight, cut, drawn on, and sent to be opened only once. */
export function FixBoard({ step }: BoardProps) {
  const cut = step >= 2;
  const drawn = step >= 3;
  const opened = step === 5;
  const gone = step === 6;
  return (
    <div className={STAGE}>
      <div className="absolute top-9 left-9 flex h-[628px] w-[216px] flex-col gap-4">
        {TOOLS.map(({ icon: Icon, name }, i) => {
          const on = step === i + 1;
          const done = step > i + 1;
          return (
            <motion.span key={name} initial={false} animate={{ scale: on ? 1.07 : 1 }} transition={{ type: "spring", stiffness: 340, damping: 14 }} className={cn(PAPER, "relative flex flex-1 flex-col items-center justify-center gap-2 text-[23px] font-bold transition-colors duration-300")} style={on ? { background: "var(--tone)", color: "#fff" } : undefined}>
              <motion.span initial={false} animate={{ rotate: on && i === 0 ? 360 : 0 }} transition={{ duration: on ? 0.9 : 0 }}>
                <Icon className={cn("h-12 w-12", on ? "" : "text-(--tone)")} strokeWidth={2.2} />
              </motion.span>
              {name}
              <Pop on={done} className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-[#1c9a62] text-[#fff]">
                <Check className="h-5 w-5" strokeWidth={3.5} />
              </Pop>
            </motion.span>
          );
        })}
      </div>

      <div className="absolute top-[72px] left-[318px] h-[556px] w-[640px]">
        <motion.div initial={false} animate={{ rotate: step === 0 ? -9 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 11 }} className="absolute inset-0">
          {/* The cut part takes the whole place afterwards. */}
          <motion.div initial={false} animate={drawn ? { scale: 1.43, x: "-15.7%", y: "-4.3%" } : { scale: 1, x: "0%", y: "0%" }} transition={{ type: "spring", stiffness: 120, damping: 20 }} className="absolute inset-0">
            <motion.div initial={false} animate={{ clipPath: drawn ? "inset(18% 4% 12% 26% round 20px)" : "inset(0% 0% 0% 0% round 28px)" }} transition={{ duration: 0.35 }} className="absolute inset-0">
              <Lake />
              <motion.span initial={false} animate={{ opacity: step === 2 ? 1 : 0 }} className="absolute inset-0 bg-[#0b2a3f]/45" />
              <motion.span initial={false} animate={{ clipPath: cut ? "inset(18% 4% 12% 26%)" : "inset(0% 0% 0% 0%)" }} transition={{ duration: cut ? 0.9 : 0, ease: "easeInOut", delay: cut ? 0.2 : 0 }} className="absolute inset-0">
                <Lake />
              </motion.span>
              <svg viewBox="0 0 640 556" className="absolute inset-0 h-full w-full">
                {["M430 236c60-22 130 6 128 88-2 70-60 96-116 88-60-8-90-60-70-116 12-32 40-52 70-60", "M262 196c40-4 82 14 112 44", "M378 206l-2 36-36-4"].map((d, i) => (
                  <motion.path key={d} d={d} fill="none" stroke="#ffd43b" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: drawn ? 1 : 0, opacity: drawn ? 1 : 0 }} transition={drawn ? { pathLength: { duration: 0.7, delay: 0.5 + i * 0.45 }, opacity: { duration: 0.05, delay: 0.5 + i * 0.45 } } : { duration: 0.1 }} />
                ))}
              </svg>
            </motion.div>
          </motion.div>
          <motion.span initial={false} animate={{ ...(cut ? CUT : FULL), opacity: step === 2 ? 1 : 0 }} transition={{ duration: cut ? 0.9 : 0, ease: "easeInOut", delay: cut ? 0.2 : 0, opacity: { duration: 0.15 } }} className="absolute rounded-[20px] border-[6px] border-[#fff]" />
        </motion.div>
        <Pop on={drawn} delay={1.2} className="absolute top-10 left-8 rounded-2xl rounded-br-md bg-[#ffd43b] px-5 py-2.5 text-[25px] font-bold">
          We stay here!
        </Pop>
        <Pop on={step >= 4} className="absolute right-6 bottom-6 flex items-center gap-3 rounded-full bg-(--tone) py-2.5 pr-6 pl-3 text-[23px] font-bold text-[#fff]">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#fff] text-[25px] text-(--tone)">1</span> Opens once
        </Pop>
      </div>

      <div className={cn(PAPER, "absolute top-9 right-9 flex h-[628px] w-[336px] flex-col items-center px-6 pt-7")}>
        <span className="block h-[196px] w-[196px] overflow-hidden rounded-full border-[6px] border-[#fff] shadow-lg" style={{ background: priya.tint }}>
          <Buddy look={priya.look} talking={opened} className="h-full w-full" />
        </span>
        <span className="mt-3 text-[25px] font-bold">Priya</span>
        <div className="relative mt-5 h-[236px] w-full overflow-hidden rounded-3xl bg-[#f1eeec]">
          <span className="absolute inset-0 grid place-items-center text-[#c9b9b5]">
            <ImageIcon className="h-20 w-20" strokeWidth={1.6} />
          </span>
          <motion.div initial={false} animate={opened ? { x: "0%", scale: 1, opacity: 1 } : gone ? { x: "0%", scale: 0.2, opacity: 0 } : { x: "-140%", scale: 1, opacity: 1 }} transition={opened || gone ? { type: "spring", stiffness: 120, damping: 18 } : { duration: 0 }} className="absolute inset-0">
            <span className="absolute inset-0 origin-[78%_66%] scale-[1.5]">
              <Lake />
            </span>
          </motion.div>
          <Pop on={gone} delay={0.2} className="absolute inset-0 grid place-items-center text-(--tone)">
            <LockKeyhole className="h-24 w-24 rounded-3xl bg-[#fff] p-5" />
          </Pop>
        </div>
        <span className="mt-4 text-center text-[23px] leading-snug font-bold">{gone ? "Seen once, now closed" : opened ? "Wow, lovely!" : "Waits for your photo"}</span>
      </div>
    </div>
  );
}
