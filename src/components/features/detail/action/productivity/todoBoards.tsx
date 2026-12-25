"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BellRing, Bold, CalendarRange, Link2, ListOrdered, LockKeyhole, Pencil, Plus, Search, Sparkles, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { PEOPLE, Pop, type BoardProps } from "../messaging/boardKit";
import { Box, PAPER, Portrait, Press, SPRING, When, type State } from "./kit";

const NEAT = ["Update the prices", "Attach the final deck", "Email it to Meera"];
export const NEAT_TIMES = [2300, 1100, 2700, 900, 1700, 3000] as const;
/** The to-do list: a quick, messy note becomes a clear to-do with steps, joins the list and gets ticked off. */
export function NeatBoard({ step }: BoardProps) {
  const neat = step >= 2;
  const added = step >= 4;
  const done = step >= 5;
  return (
    <div className="flex h-full gap-8 px-9 py-9">
      <div className={cn(PAPER, "flex w-[57%] flex-col overflow-hidden")}>
        <div className="flex items-center gap-3 bg-[#e1ecf1] px-6 py-5">
          {[Bold, ListOrdered, Link2].map((Icon, i) => (
            <span key={i} className={cn("grid h-[58px] w-[58px] place-items-center rounded-2xl transition-colors duration-300", neat && i < 2 ? "bg-(--tone) text-[#fff]" : "bg-[#fff] text-(--tone)")}>
              <Icon className="h-7 w-7" strokeWidth={2.5} />
            </span>
          ))}
          <Press on={step === 1} icon={Sparkles} className="ml-auto">
            Enhance with AI
          </Press>
        </div>
        <div className="relative flex-1">
          <AnimatePresence initial={false}>
            {neat ? (
              <motion.div key="neat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col justify-center gap-6 px-9">
                <span className="text-[34px] leading-tight font-extrabold">Send the quote to Acme</span>
                {NEAT.map((line, i) => (
                  <motion.span key={line} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ ...SPRING, delay: 0.25 + i * 0.18 }} className="flex items-center gap-4 text-[26px] font-medium">
                    <b className="grid h-12 w-12 place-items-center rounded-full bg-[#e1ecf1] text-[23px] text-(--tone)">{i + 1}</b> {line}
                  </motion.span>
                ))}
              </motion.div>
            ) : (
              <motion.p key="rough" exit={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }} transition={{ duration: 0.3 }} className="absolute inset-0 flex items-center px-9 text-[31px] leading-[1.6] text-zinc-700">
                quote for acme.. fix prices, add deck, then mail meera
              </motion.p>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {step === 1 ? <motion.span key="shine" initial={{ x: "-100%" }} animate={{ x: "200%" }} exit={{ opacity: 0 }} transition={{ duration: 1, ease: "easeInOut" }} className="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(100deg,transparent,rgba(243,167,18,0.35),rgba(23,96,127,0.3),transparent)]" /> : null}
          </AnimatePresence>
        </div>
        <div className="flex justify-end border-t-2 border-[#eef5f8] px-7 py-5">
          <Press on={step === 3} icon={Plus}>
            Create to-do
          </Press>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4">
        <span className="flex items-center justify-between text-[30px] font-extrabold">
          My to-dos
          <span className="flex items-center gap-2 rounded-full bg-[#fff] px-4 py-2 text-[18px] font-bold text-(--tone)">
            <LockKeyhole className="h-5 w-5" strokeWidth={2.6} /> Only you
          </span>
        </span>
        <motion.div initial={false} animate={{ y: added ? 0 : -100 }} transition={SPRING} className="relative flex flex-col gap-4">
          {["Send the quote to Acme", "Prepare the slides", "Book the venue", "Order two laptops", "Reply to Meera"].map((name, i) => {
            const card = (
              <span className={cn(PAPER, "flex h-[84px] items-center gap-4 px-6 text-[22px] font-bold", !i && "ring-4 ring-(--tone)")}>
                <Box done={!i && done} />
                <span className={cn(!i && done && "text-zinc-500 line-through")}>{name}</span>
              </span>
            );
            return i ? (
              <span key={name}>{card}</span>
            ) : (
              <Pop key={name} on={added} from="left">
                {card}
              </Pop>
            );
          })}
        </motion.div>
        <span className="mt-auto flex items-center gap-4">
          <Portrait who={PEOPLE.neha} size={128} talking={done} />
          <Pop on={done} from="left" className={cn(PAPER, "rounded-bl-md px-6 py-4 text-[24px] font-bold")}>
            One less to do! 🎉
          </Pop>
        </span>
      </div>
    </div>
  );
}

/** December 2026 starts on a Tuesday. */
const FIRST = 1;
const [CELL_W, CELL_H] = [88, 98];
const cell = (day: number) => ({ x: ((day - 1 + FIRST) % 7) * CELL_W, y: Math.floor((day - 1 + FIRST) / 7) * CELL_H });
export const DAY_TIMES = [1700, 2300, 2700, 3600] as const;
/** A reminder on a to-do: a bell on a day. It hops to another day when plans change, and a missed one turns red. */
export function DayBoard({ step }: BoardProps) {
  const set = step >= 1;
  const moved = step >= 2;
  const late = step >= 3;
  return (
    <div className="flex h-full items-center gap-8 px-9">
      <div className="flex flex-1 flex-col gap-6">
        <div className={cn(PAPER, "px-7 py-6")}>
          <span className="flex items-center gap-4 text-[27px] font-extrabold">
            <Box done={false} /> Book the venue
          </span>
          <span className="relative mt-5 block h-[44px]">
            <span className={cn("absolute top-1 text-[20px] font-semibold text-zinc-600 transition-opacity duration-200", set && "opacity-0")}>No reminder yet</span>
            <Pop key={String(moved)} on={set} className="w-max">
              <When className="text-[21px]">{moved ? "Dec 24, 2:00 PM" : "Dec 22, 9:00 AM"}</When>
            </Pop>
          </span>
          <span className="mt-5 flex gap-3">
            <Press on={step === 2} icon={Pencil} tone="soft">
              Change
            </Press>
            <Press on={false} icon={Trash2} tone="soft">
              Remove
            </Press>
          </span>
        </div>
        <motion.div initial={false} animate={late ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className={cn(PAPER, "px-7 py-6 ring-4 transition-shadow duration-500", late ? "ring-[#d6382c]" : "ring-transparent")}>
          <span className="flex items-center gap-4 text-[27px] font-extrabold">
            <Box done={false} /> Send the payroll sheet
          </span>
          <When state={late ? "late" : "wait"} className="mt-5 text-[21px]">
            {late ? "Overdue · 1 day ago" : "Dec 20, 3:00 PM"}
          </When>
        </motion.div>
      </div>

      <div className={cn(PAPER, "w-[664px] shrink-0 overflow-hidden")}>
        <span className="flex items-center justify-between bg-(--tone) px-8 py-5 text-[30px] font-extrabold text-[#fff]">
          December
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span key={late ? "late" : moved ? "moved" : "plan"} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} className="text-[21px] font-bold">
              {late ? "Two days later" : moved ? "Plans changed" : set ? "Reminder set" : "Pick a day"}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="flex px-6 pt-5 text-center text-[18px] font-bold text-zinc-500">
          {["M", "T", "W", "T", "F", "S", "S"].map((name, i) => (
            <span key={i} style={{ width: CELL_W }}>
              {name}
            </span>
          ))}
        </span>
        <span className="relative mx-6 mt-2 mb-6 block" style={{ height: CELL_H * 5 }}>
          <motion.span initial={false} animate={cell(late ? 21 : 19)} transition={SPRING} className="absolute top-0 left-0 p-1.5" style={{ width: CELL_W, height: CELL_H }}>
            <span className="block h-full rounded-2xl bg-[#e1ecf1] ring-[3px] ring-(--tone)" />
          </motion.span>
          {Array.from({ length: 31 }, (_, i) => {
            const { x, y } = cell(i + 1);
            return (
              <span key={i} className="absolute grid place-items-center text-[23px] font-bold" style={{ left: x, top: y, width: CELL_W, height: CELL_H }}>
                {i + 1}
              </span>
            );
          })}
          <Token day={20} colour={late ? "#d6382c" : "#d08a00"} on />
          <Token day={moved ? 24 : 22} colour="#17607f" on={set} />
        </span>
      </div>
    </div>
  );
}

/** The bell that sits on a day. It drops in from above. */
function Token({ day, colour, on }: { day: number; colour: string; on: boolean }) {
  const { x, y } = cell(day);
  return (
    <motion.span initial={false} animate={on ? { x, y, opacity: 1, scale: 1 } : { x, y: y - 160, opacity: 0, scale: 1.8 }} transition={{ type: "spring", stiffness: 170, damping: 15 }} className="absolute top-0 left-0 grid place-items-center" style={{ width: CELL_W, height: CELL_H }}>
      <span className="grid h-[62px] w-[62px] place-items-center rounded-2xl text-[#fff] shadow-lg transition-colors duration-500" style={{ background: colour }}>
        <BellRing className="h-8 w-8" />
      </span>
    </motion.span>
  );
}

const JOBS: { name: string; when?: string; state?: State }[] = [
  { name: "Send the payroll sheet", when: "2 hours ago", state: "late" },
  { name: "Prepare the slides", when: "Tomorrow", state: "wait" },
  { name: "Share the notes", when: "Completed", state: "done" },
  { name: "Book the venue" },
  { name: "Reply to Acme", when: "1 day ago", state: "late" },
  { name: "Plan the offsite", when: "Completed", state: "done" },
  { name: "Order two laptops", when: "Monday", state: "wait" },
  { name: "Update the prices", when: "Completed", state: "done" },
  { name: "Call the bank", when: "Tuesday", state: "wait" },
  { name: "Send the invoice", when: "Completed", state: "done" },
];
const WORD = "laptop";
const VIEWS: { pill: number; keep: (job: (typeof JOBS)[number]) => boolean }[] = [
  { pill: 0, keep: () => true },
  { pill: 1, keep: ({ state }) => state !== "done" },
  { pill: 2, keep: ({ state }) => state === "late" },
  { pill: 3, keep: ({ state }) => state === "done" },
  { pill: 4, keep: ({ name }) => name.includes(WORD) },
  { pill: 0, keep: () => true },
];
const [TILE_W, TILE_H, TILE_GAP] = [460, 120, 14];
/** With only a few left, each one gets more room. */
const TALL = 170;
const DONE = JOBS.filter(({ state }) => state === "done").length;
const RING = 2 * Math.PI * 84;
export const SORT_TIMES = [1500, 1900, 2000, 2000, 2200, 2600] as const;
/** Finding: the whole pile of to-dos sorts itself down to the ones you ask for. */
export function SortBoard({ step }: BoardProps) {
  const { pill, keep } = VIEWS[step];
  const left = JOBS.filter(keep);
  const height = left.length <= 4 ? TALL : TILE_H;
  return (
    <div className="flex h-full flex-col gap-6 px-9 py-8">
      <div className={cn(PAPER, "flex h-[84px] shrink-0 items-center gap-2 rounded-full px-3 text-[22px] font-bold")}>
        {["All", "In progress", "Overdue", "Completed"].map((name, i) => (
          <span key={name} className={cn("rounded-full px-6 py-3.5 whitespace-nowrap transition-colors duration-300", i === pill ? "bg-(--tone) text-[#fff]" : "text-zinc-600")}>
            {name}
          </span>
        ))}
        <span className={cn("ml-auto flex h-[60px] w-[380px] items-center gap-4 rounded-full px-6 transition-shadow duration-300", pill === 4 ? "bg-[#fff] ring-4 ring-(--tone)" : "bg-[#eef5f8] text-zinc-600")}>
          <Search className="h-7 w-7 text-(--tone)" strokeWidth={2.6} /> {pill === 4 ? WORD : "Search to-dos"}
        </span>
        <span className="grid h-[60px] w-[60px] shrink-0 place-items-center rounded-full bg-[#eef5f8] text-(--tone)">
          <CalendarRange className="h-7 w-7" />
        </span>
      </div>
      <div className="flex flex-1 gap-8">
        <div className="relative shrink-0" style={{ width: TILE_W * 2 + TILE_GAP }}>
          {JOBS.map((job) => {
            const at = left.indexOf(job);
            const here = at >= 0;
            const place = here ? { x: (at % 2) * (TILE_W + TILE_GAP), y: Math.floor(at / 2) * (height + TILE_GAP), height, opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 };
            return (
              <motion.div key={job.name} initial={false} animate={place} transition={here ? { type: "spring", stiffness: 150, damping: 20, delay: at * 0.03 } : { duration: 0.22 }} className={cn(PAPER, "absolute top-0 left-0 flex items-center gap-4 px-5")} style={{ width: TILE_W, zIndex: here ? 2 : 1 }}>
                <Box done={job.state === "done"} />
                <span>
                  <span className={cn("block text-[21px] font-bold whitespace-nowrap", job.state === "done" && "text-zinc-500 line-through")}>{job.name}</span>
                  {job.when ? (
                    <When state={job.state} className="mt-1.5 px-3 py-1 text-[17px]">
                      {job.when}
                    </When>
                  ) : (
                    <span className="mt-1.5 block text-[17px] font-medium text-zinc-600">No reminder</span>
                  )}
                </span>
              </motion.div>
            );
          })}
        </div>
        <div className={cn(PAPER, "flex flex-1 flex-col items-center justify-center gap-7 text-center")}>
          <span className="relative grid h-[210px] w-[210px] place-items-center">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90" fill="none" strokeWidth="22" strokeLinecap="round">
              <circle cx="100" cy="100" r="84" stroke="#e1ecf1" />
              <circle cx="100" cy="100" r="84" stroke="#1c9a62" strokeDasharray={RING} strokeDashoffset={RING * (1 - DONE / JOBS.length)} />
            </svg>
            <span className="text-[46px] font-extrabold tabular-nums">{Math.round((DONE / JOBS.length) * 100)}%</span>
          </span>
          <span className="text-[23px] leading-snug font-bold">
            {DONE} of {JOBS.length} done
          </span>
          <motion.span key={step} initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={SPRING} className="rounded-full bg-[#e1ecf1] px-6 py-3 text-[20px] font-bold text-(--tone)">
            Showing {left.length}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
