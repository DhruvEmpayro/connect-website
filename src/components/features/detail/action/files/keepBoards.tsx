"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Building2, Check, Eye, FileText, Globe, LockKeyhole, MonitorSmartphone, Search, Smartphone } from "lucide-react";
import { FileThumbnail } from "@/components/connect-ui/FileThumbnail";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Face, PEOPLE, Pop, type BoardProps, type Person } from "../messaging/boardKit";
import { PAPER, STAGE } from "./sendBoards";

const { arjun, priya, neha, kabir, rahul } = PEOPLE;

type Item = { name: string; kind: string; scene?: number; from: Person; /** How many of the filters it passes. */ stays: number };
const WALL: Item[] = [
  { name: "budget.xlsx", kind: "sheet", from: arjun, stays: 0 },
  { name: "logo.png", kind: "image", scene: 0, from: neha, stays: 1 },
  { name: "contract.pdf", kind: "pdf", from: rahul, stays: 0 },
  { name: "song.mp3", kind: "audio", from: kabir, stays: 0 },
  { name: "poster.jpg", kind: "image", scene: 2, from: neha, stays: 3 },
  { name: "photos.zip", kind: "archive", from: priya, stays: 0 },
  { name: "brief.docx", kind: "doc", from: neha, stays: 1 },
  { name: "demo.mp4", kind: "video", scene: 1, from: kabir, stays: 0 },
  { name: "sales.xlsx", kind: "sheet", from: rahul, stays: 0 },
  { name: "colours.pdf", kind: "pdf", from: neha, stays: 2 },
  { name: "beach.jpg", kind: "image", scene: 3, from: arjun, stays: 0 },
  { name: "offer.docx", kind: "doc", from: priya, stays: 0 },
  { name: "guide.pdf", kind: "pdf", from: arjun, stays: 0 },
  { name: "notes.docx", kind: "doc", from: priya, stays: 0 },
  { name: "intro.mp4", kind: "video", scene: 3, from: neha, stays: 2 },
  { name: "bills.zip", kind: "archive", from: rahul, stays: 0 },
  { name: "tour.jpg", kind: "image", scene: 1, from: kabir, stays: 0 },
  { name: "plan.xlsx", kind: "sheet", from: neha, stays: 1 },
];
const CHIPS = [
  { text: "from Neha", colour: "#c2416b" },
  { text: "in Design team", colour: "#17607f" },
  { text: "last week", colour: "#b4560b" },
];
const [WALL_W, WALL_H, GAP] = [1328, 528, 18];
/** Columns and rows of the wall after each filter. */
const SHAPES = [[6, 3], [3, 2], [3, 1], [1, 1]];
export const FIND_TIMES = [1700, 2000, 1900, 3600] as const;
/** Finding a file: every word that is added sends files away, and the ones that stay grow. */
export function FindBoard({ step }: BoardProps) {
  const [columns, rows] = SHAPES[step];
  const left = WALL.filter(({ stays }) => stays >= step);
  const one = step === 3;
  const width = one ? 700 : (WALL_W - GAP * (columns - 1)) / columns;
  const height = (WALL_H - GAP * (rows - 1)) / rows;
  return (
    <div className={STAGE}>
      <div className={cn(PAPER, "absolute inset-x-9 top-8 flex h-[84px] items-center gap-3.5 rounded-full px-7 text-[25px] font-bold")}>
        <Search className="h-9 w-9 text-(--tone)" strokeWidth={2.8} />
        {step === 0 ? <span className="font-medium text-zinc-600">Which file do you need?</span> : null}
        {CHIPS.map(({ text, colour }, i) => (
          <motion.span key={text} initial={false} animate={step > i ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.4, y: -30 }} transition={{ type: "spring", stiffness: 340, damping: 17 }} className={cn("rounded-full px-6 py-2.5 whitespace-nowrap text-[#fff]", step === 0 && "hidden")} style={{ background: colour }}>
            {text}
          </motion.span>
        ))}
        <motion.span key={left.length} initial={{ scale: 1.35 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14 }} className="ml-auto rounded-full bg-(--tone) px-6 py-2.5 text-[#fff]">
          {one ? "Found it!" : `${left.length} files`}
        </motion.span>
      </div>
      <div className="absolute top-[140px] left-9" style={{ width: WALL_W, height: WALL_H }}>
        {WALL.map((file, i) => {
          const at = left.indexOf(file);
          const here = at >= 0;
          const x = one ? 90 : (at % columns) * (width + GAP);
          const home = { x: (i % 6) * 224, y: Math.floor(i / 6) * 182 };
          return (
            <motion.div
              key={file.name}
              initial={false}
              animate={here ? { left: x, top: Math.floor(at / columns) * (height + GAP), width, height, opacity: 1, scale: 1, rotate: 0 } : { left: home.x, top: home.y + 120, width: 206, height: 164, opacity: 0, scale: 0.3, rotate: i % 2 ? 24 : -24 }}
              transition={here ? { type: "spring", stiffness: 130, damping: 19, delay: step ? 0.12 : (i % 6) * 0.03 } : { duration: 0.35, delay: (i % 6) * 0.03 }}
              className={cn("absolute flex flex-col overflow-hidden rounded-3xl border-[6px] bg-[#fff] shadow-[0_5px_0_rgba(80,50,140,0.18)] transition-colors duration-300", one && here ? "border-(--tone)" : "border-[#fff]")}
              style={{ zIndex: here ? 2 : 1 }}
            >
              <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl">
                <FileThumbnail file={file} />
              </div>
              <div className="flex h-[52px] shrink-0 items-center justify-between pr-1 pl-2.5 text-[21px] font-bold">
                {file.name}
                <Face who={file.from} size={42} />
              </div>
            </motion.div>
          );
        })}
        <Pop on={one} from="right" delay={0.35} className="absolute top-[34px] left-[850px] flex w-[400px] flex-col items-center">
          <span className="block h-[290px] w-[290px] overflow-hidden rounded-full border-[8px] border-[#fff] shadow-lg" style={{ background: neha.tint }}>
            <Buddy look={neha.look} talking={one} className="h-full w-full" />
          </span>
          <span className="mt-5 rounded-full bg-(--tone) px-7 py-3 text-[25px] font-bold text-[#fff]">That&apos;s my poster!</span>
          <span className="mt-4 text-[23px] font-bold text-zinc-600">Sent in the Design team chat</span>
        </Pop>
      </div>
    </div>
  );
}

const SCRAMBLED = ["x7#", "Kq9", "%z2", "8&w", "?Lm", "4$t", "vB!"];
const DEVICES = [
  { icon: MonitorSmartphone, name: "Desktop" },
  { icon: Globe, name: "Web" },
  { icon: Smartphone, name: "Phone" },
];
export const SAFE_TIMES = [1300, 1000, 2300, 1700, 1900, 2900] as const;
/** Protection: a file locks itself for the way, companies stay apart, and the admin picks the devices. */
export function SafeBoard({ step }: BoardProps) {
  const locked = step === 1 || step === 2;
  const arrived = step >= 3;
  const way = step >= 2;
  const webOff = step >= 5;
  return (
    <div className={STAGE}>
      {/* The way from one to the other. */}
      <span className="absolute top-[158px] left-[230px] h-[132px] w-[940px] rounded-full border-[7px] border-[#fff] shadow-[inset_0_10px_24px_-10px_rgba(20,60,120,0.4)]" style={{ background: "color-mix(in srgb, var(--tone) 20%, #fff)" }} />
      <motion.div initial={false} animate={{ opacity: locked ? 1 : 0 }} transition={{ duration: 0.4 }} className="absolute top-[158px] left-[330px] flex h-[132px] w-[740px] items-center justify-between font-mono text-[31px] font-bold text-(--tone)/60">
        {SCRAMBLED.map((text, i) => (
          <motion.span key={text} initial={false} animate={locked ? { y: [0, i % 2 ? 12 : -12, 0] } : { y: 0 }} transition={locked ? { duration: 1.3, repeat: Infinity, delay: i * 0.12 } : undefined}>
            {text}
          </motion.span>
        ))}
      </motion.div>
      {[
        { who: arjun, left: 36, talks: step === 0 },
        { who: priya, left: 1144, talks: arrived },
      ].map(({ who, left, talks }) => (
        <span key={who.name} className="absolute top-[70px] flex w-[220px] flex-col items-center" style={{ left }}>
          <span className="block h-[220px] w-[220px] overflow-hidden rounded-full border-[8px] border-[#fff] shadow-lg" style={{ background: who.tint }}>
            <Buddy look={who.look} talking={talks} className="h-full w-full" />
          </span>
          <span className="-mt-5 rounded-full bg-[#fff] px-5 py-1.5 text-[23px] font-bold shadow-md">{who.name}</span>
        </span>
      ))}
      <motion.div initial={false} animate={{ x: way ? 990 : 250 }} transition={way ? { duration: step === 2 ? 2 : 0.3, ease: "easeInOut" } : { duration: 0 }} className="absolute top-[144px] left-0 h-[160px] w-[160px]">
        <motion.span initial={false} animate={{ rotateY: locked ? 180 : 0 }} transition={{ duration: 0.5 }} className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          <span className="absolute inset-0 grid place-items-center rounded-[2rem] border-[7px] border-[#fff] bg-[#fff1ea] shadow-xl [backface-visibility:hidden]">
            <span className="flex flex-col items-center gap-1 text-[21px] font-bold">
              <FileText className="h-[72px] w-[72px] text-[#d8433b]" /> Plan.pdf
            </span>
          </span>
          <span className="absolute inset-0 grid [transform:rotateY(180deg)] place-items-center rounded-full border-[7px] border-[#fff] bg-(--tone) text-[#fff] shadow-xl [backface-visibility:hidden]">
            <LockKeyhole className="h-[76px] w-[76px]" />
          </span>
        </motion.span>
        <Pop on={arrived} className="absolute -top-3 -right-3 grid h-14 w-14 place-items-center rounded-full border-[5px] border-[#fff] bg-[#1c9a62] text-[#fff]">
          <Check className="h-8 w-8" strokeWidth={3.5} />
        </Pop>
      </motion.div>
      {/* Somebody curious looks in half way, and sees nothing. */}
      <Pop on={step === 2} from="below" delay={0.35} className="absolute top-[34px] left-[500px] flex items-center gap-4 text-[60px] leading-none">
        👀 <span className="rounded-full rounded-bl-md bg-[#26324a] px-6 py-3 text-[24px] font-bold text-[#fff]">I can&apos;t read this!</span>
      </Pop>
      <AnimatePresence initial={false}>
        {step !== 2 ? (
          <motion.span key={arrived ? "open" : "send"} initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="absolute inset-x-0 top-[52px] text-center text-[29px] font-bold">
            {arrived ? "Only Priya can open it" : step === 1 ? "It locks itself" : "A file for Priya"}
          </motion.span>
        ) : null}
      </AnimatePresence>

      <div className="absolute inset-x-9 bottom-9 flex h-[270px] gap-6">
        <motion.div initial={false} animate={{ scale: step === 4 ? 1.03 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 15 }} className={cn(PAPER, "relative flex flex-[1.25] items-center justify-around border-[5px] px-6 transition-colors duration-300", step === 4 ? "border-(--tone)" : "border-[#fff]")}>
          {[
            { name: "Your company", colour: "var(--tone)", people: [arjun, priya, neha] },
            { name: "Another company", colour: "#8a93a3", people: [kabir, rahul] },
          ].map(({ name, colour, people }) => (
            <span key={name} className="flex flex-col items-center gap-3.5 text-[23px] font-bold">
              <span className="grid h-[88px] w-[88px] place-items-center rounded-3xl text-[#fff]" style={{ background: colour }}>
                <Building2 className="h-12 w-12" />
              </span>
              {name}
              <span className="flex -space-x-3">
                {people.map((who) => (
                  <Face key={who.name} who={who} size={56} />
                ))}
              </span>
            </span>
          ))}
          {/* The wall between the two. */}
          <motion.span initial={false} animate={{ scaleY: step >= 4 ? 1 : 0.35 }} transition={{ type: "spring", stiffness: 170, damping: 16 }} className="absolute inset-y-5 left-1/2 w-3 -translate-x-1/2 rounded-full bg-[#26324a]" />
          <Pop on={step >= 4} delay={0.2} className="absolute top-1/2 left-1/2 -mt-9 -ml-9 grid h-[72px] w-[72px] place-items-center rounded-full border-[6px] border-[#fff] bg-[#26324a] text-[#fff]">
            <LockKeyhole className="h-8 w-8" />
          </Pop>
        </motion.div>
        <motion.div initial={false} animate={{ scale: webOff ? 1.03 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 15 }} className={cn(PAPER, "flex flex-1 flex-col justify-center gap-5 border-[5px] px-7 transition-colors duration-300", webOff ? "border-(--tone)" : "border-[#fff]")}>
          <span className="flex items-center gap-3 text-[25px] font-bold">
            <Eye className="h-8 w-8 text-(--tone)" /> Your admin decides where
          </span>
          <span className="flex justify-between">
            {DEVICES.map(({ icon: Icon, name }) => {
              const off = name === "Web" && webOff;
              return (
                <span key={name} className="flex flex-col items-center gap-2.5 text-[22px] font-bold">
                  <Icon className={cn("h-14 w-14 transition-colors duration-300", off ? "text-[#b6bcc7]" : "text-(--tone)")} strokeWidth={1.9} />
                  <span className={cn(off && "text-zinc-500")}>{name}</span>
                  <span className="flex h-9 w-16 rounded-full p-1 transition-colors duration-300" style={{ background: off ? "#c9ccd3" : "var(--tone)" }}>
                    <motion.span initial={false} animate={{ x: off ? 0 : 28 }} transition={{ type: "spring", stiffness: 420, damping: 24 }} className="h-7 w-7 rounded-full bg-[#fff]" />
                  </span>
                </span>
              );
            })}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
