"use client";

import { motion } from "framer-motion";
import { BellRing, CalendarDays, Check, Clock, MessageCircle, Plus, Reply, Smile, StickyNote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Face, PEOPLE, Pop, type BoardProps, type Person } from "../messaging/boardKit";
import { Box, PAPER, Portrait, Press, SPRING, When, type State } from "./kit";

const { arjun, priya, rahul, meera } = PEOPLE;

const FIELDS = [
  { icon: CalendarDays, label: "Date", value: "Tomorrow" },
  { icon: Clock, label: "Time", value: "9:00 AM" },
  { icon: StickyNote, label: "Note", value: "Check with Neha first" },
];
export const REMIND_TIMES = [2200, 1100, 2300, 900, 3400] as const;
/** Remind me: a message comes at a bad time, gets a date, a time and a note, and is off the mind. */
export function RemindBoard({ step }: BoardProps) {
  const form = step === 2 || step === 3;
  const set = step >= 4;
  return (
    <div className="flex h-full gap-8 px-9 py-9">
      <div className={cn(PAPER, "flex w-[55%] flex-col overflow-hidden")}>
        <span className="flex items-center gap-4 border-b-2 border-[#fbeff4] px-7 py-5 text-[24px] font-bold">
          <Face who={priya} size={64} online /> Priya
        </span>
        <div className="relative flex flex-1 flex-col justify-center px-7">
          <motion.span initial={false} animate={{ scale: step === 1 || form ? 1.03 : 1 }} transition={SPRING} className={cn("relative w-[430px] origin-left rounded-3xl rounded-bl-md px-7 py-6 text-[27px] leading-snug font-semibold transition-colors duration-500", set ? "bg-[#fff1cf]" : "bg-[#f6e3ea]")}>
            Can you confirm the form by Friday?
            {/* The tools that come up on a message. */}
            <Pop on={step === 1 || form} from="below" className="absolute -top-12 right-2 flex gap-1.5 rounded-full bg-[#fff] p-1.5 shadow-lg">
              {[Smile, Reply, BellRing].map((Icon, i) => (
                <span key={i} className={cn("grid h-[52px] w-[52px] place-items-center rounded-full", i === 2 ? "bg-(--tone) text-[#fff]" : "text-zinc-600")}>
                  <Icon className="h-7 w-7" />
                </span>
              ))}
            </Pop>
          </motion.span>
          <Pop on={set} from="below" className="mt-4">
            <When className="text-[21px]">Tomorrow at 9:00 AM</When>
          </Pop>
        </div>
        <span className="mx-7 mb-7 rounded-full bg-[#fbeff4] px-7 py-4 text-[20px] font-medium text-zinc-600">Message Priya</span>
      </div>

      <div className="relative flex-1">
        <motion.div initial={false} animate={form ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="absolute inset-0 flex flex-col items-center justify-center gap-7">
          <span className={cn(PAPER, "relative px-8 py-5 text-center text-[25px] font-bold")}>
            {set ? "Done. I will not forget it!" : "Not now, I am busy…"}
            <span className="absolute -bottom-2.5 left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 rounded-br-md bg-[#fff]" />
          </span>
          <Portrait who={arjun} size={330} talking={!form} />
        </motion.div>
        <Pop on={form} from="right" className={cn(PAPER, "absolute inset-0 flex flex-col px-8 py-8")}>
          <span className="flex items-center gap-4 text-[25px] leading-tight font-bold">
            <span className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-2xl bg-[#fff1cf] text-[#b06b00]">
              <BellRing className="h-9 w-9" />
            </span>
            Remind me about this message
          </span>
          <span className="mt-7 flex flex-1 flex-col gap-4">
            {FIELDS.map(({ icon: Icon, label, value }, i) => (
              <span key={label} className="block">
                <span className="mb-1.5 block text-[18px] font-semibold text-zinc-600">{label}</span>
                <span className="flex h-[70px] items-center gap-4 rounded-2xl border-[3px] border-[#f2cbd9] px-5 text-[22px] font-bold whitespace-nowrap">
                  <Icon className="h-7 w-7 shrink-0 text-(--tone)" />
                  <Pop on={form} from="left" delay={0.35 + i * 0.4}>
                    {value}
                  </Pop>
                </span>
              </span>
            ))}
          </span>
          <Press on={step === 3} icon={BellRing}>
            Set reminder
          </Press>
        </Pop>
      </div>
    </div>
  );
}

const COLUMNS = [
  { name: "Overdue", colour: "#b3202e", ground: "#fdeaeb" },
  { name: "Due today", colour: "#8a5200", ground: "#fff5de" },
  { name: "Upcoming", colour: "#1a5f94", ground: "#e6f2fb" },
];
type Kept = { title: string; when: string; column: number; from?: Person };
const KEPT: Kept[] = [
  { title: "Send the payroll sheet", when: "1 hour ago", column: 0, from: rahul },
  { title: "Reply to Priya", when: "4:00 PM", column: 1, from: priya },
  { title: "Call the Acme team", when: "6:30 PM", column: 1 },
  { title: "Book a room for Monday", when: "Tomorrow", column: 2 },
  { title: "Reply to Meera", when: "Monday", column: 2, from: meera },
  { title: "Share the meeting notes", when: "Yesterday", column: 0 },
  { title: "Plan the team lunch", when: "Wednesday", column: 2 },
];
const [LATE, OPENED, MADE] = [0, 1, 3];
export const SHELF_TIMES = [1700, 1000, 1700, 1900, 3400] as const;
/** The Reminders page: from a message or your own, every reminder stands under the time it is due. */
export function ShelfBoard({ step }: BoardProps) {
  const open = step >= 4;
  return (
    <div className="relative flex h-full flex-col gap-6 px-9 py-8">
      <div className="flex items-center text-[36px] font-extrabold">
        <span className="mr-4 grid h-[66px] w-[66px] place-items-center rounded-2xl bg-(--tone) text-[#fff]">
          <BellRing className="h-9 w-9" />
        </span>
        Reminders
        <Press on={step === 1} icon={Plus} className="ml-auto">
          Create reminder
        </Press>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-5">
        {COLUMNS.map(({ name, colour, ground }, column) => (
          <div key={name} className="flex flex-col gap-4 rounded-[1.75rem] p-4" style={{ background: ground }}>
            <span className="flex items-center gap-3 px-2 pt-1 text-[23px] font-bold" style={{ color: colour }}>
              <span className="h-4 w-4 rounded-full" style={{ background: colour }} /> {name}
            </span>
            {KEPT.map((item, i) => {
              if (item.column !== column) return null;
              const done = i === LATE && step >= 3;
              const state: State = done ? "done" : column === 0 ? "late" : "wait";
              return (
                <Pop key={item.title} on={i !== MADE || step >= 2} from="below">
                  <motion.span initial={false} animate={{ scale: i === OPENED && open ? 1.05 : 1 }} transition={SPRING} className={cn(PAPER, "block px-5 py-4", i === OPENED && open && "ring-4 ring-(--tone)")}>
                    <span className="flex items-start gap-3 text-[21px] leading-snug font-bold">
                      <Box done={done} size={34} />
                      <span className={cn("min-h-[58px] transition-colors duration-300", done && "text-zinc-500 line-through")}>{item.title}</span>
                    </span>
                    <span className="mt-3 flex items-center justify-between">
                      <When state={state}>{done ? "Completed" : item.when}</When>
                      {item.from ? <Face who={item.from} size={44} /> : null}
                    </span>
                  </motion.span>
                </Pop>
              );
            })}
          </div>
        ))}
      </div>
      <Pop on={open} from="below" className="absolute bottom-12 left-14 flex items-end gap-4">
        <Face who={priya} size={96} online />
        <span className="block rounded-3xl rounded-bl-md bg-(--tone) px-7 py-5 text-[#fff] shadow-xl">
          <span className="flex items-center gap-2 text-[18px] font-semibold">
            <MessageCircle className="h-5 w-5" /> Back at the message
          </span>
          <span className="mt-1 block text-[25px] font-bold">Can you confirm the form?</span>
        </span>
      </Pop>
    </div>
  );
}

const TASK = "Send the quote to Acme";
const STEPS = ["Update the prices", "Attach the final deck", "Email it to Meera"];
export const ALERT_TIMES = [1700, 2300, 700, 2400, 3200] as const;
/** On time: at four o'clock the computer and the phone both speak up, and the to-do is one click away. */
export function AlertBoard({ step }: BoardProps) {
  const due = step >= 1;
  const open = step >= 3;
  const done = step >= 4;
  return (
    <div className="relative h-full">
      {/* The computer */}
      <div className="absolute top-10 left-9 w-[932px]">
        <div className="relative h-[660px] overflow-hidden rounded-[1.75rem] border-[14px] border-[#26222b] bg-[#fff]">
          <span className="absolute inset-y-0 left-0 flex w-[84px] flex-col items-center gap-6 bg-[#1a2642] pt-7 text-[#fff]">
            {[MessageCircle, BellRing, CalendarDays, Check].map((Icon, i) => (
              <span key={i} className={cn("grid h-[52px] w-[52px] place-items-center rounded-2xl", i === 3 ? "bg-[#fff]/25" : "opacity-70")}>
                <Icon className="h-7 w-7" />
              </span>
            ))}
          </span>
          <span className="absolute inset-y-0 right-0 left-[84px] flex flex-col gap-4 bg-[#fdf7fa] px-7 pt-7 text-[21px] font-bold">
            <span className="text-[27px] font-extrabold">My to-dos</span>
            {[TASK, "Prepare the slides", "Book the venue", "Order two laptops", "Update the prices", "Reply to Meera"].map((name, i) => (
              <span key={name} className={cn(PAPER, "flex items-center gap-4 px-5 py-4")}>
                <Box done={i === 0 && done} size={34} /> {name}
              </span>
            ))}
          </span>
          <Pop on={due && !open} from="right" className="absolute top-5 right-5 w-[400px]">
            <Notice pressed={step === 2} />
          </Pop>
          <motion.div initial={false} animate={{ x: open ? "0%" : "104%" }} transition={{ type: "spring", stiffness: 170, damping: 24 }} className="absolute inset-y-0 right-0 flex w-[480px] flex-col bg-[#fff] px-7 py-6 shadow-[-20px_0_40px_-16px_rgba(40,20,30,0.4)]">
            <When state={done ? "done" : "wait"}>{done ? "Completed" : "Today, 4:00 PM"}</When>
            <span className={cn("mt-4 text-[28px] leading-tight font-extrabold", done && "text-zinc-500 line-through")}>{TASK}</span>
            <span className="mt-5 flex flex-1 flex-col gap-3 text-[21px] font-medium">
              {STEPS.map((line, i) => (
                <span key={line} className="flex items-center gap-3">
                  <b className="grid h-9 w-9 place-items-center rounded-full bg-[#fbe6ee] text-[18px] text-(--tone)">{i + 1}</b> {line}
                </span>
              ))}
            </span>
            <span className="flex gap-3">
              <span className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#13794c] py-3.5 text-[20px] font-bold text-[#fff]">
                <Check className="h-6 w-6" strokeWidth={3} /> {done ? "Completed" : "Complete"}
              </span>
              <span className="grid w-[64px] place-items-center rounded-2xl bg-[#fff1cf] text-[#b06b00]">
                <BellRing className="h-7 w-7" />
              </span>
            </span>
          </motion.div>
        </div>
        <span className="mx-auto block h-[46px] w-[150px] bg-[#cfc4ca]" />
        <span className="mx-auto block h-[14px] w-[300px] rounded-full bg-[#b9acb3]" />
      </div>

      {/* The phone */}
      <motion.div initial={false} animate={step === 1 ? { rotate: [0, -3, 3, -3, 3, 0] } : { rotate: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="absolute top-[72px] right-10 h-[660px] w-[310px] overflow-hidden rounded-[2.75rem] border-[12px] border-[#26222b]" style={{ background: "linear-gradient(170deg, #a5305c, #f0a35e)" }}>
        <span className="mt-14 block text-center text-[74px] leading-none font-extrabold tabular-nums text-[#fff]">{due ? "4:00" : "3:59"}</span>
        <span className="mt-2 block text-center text-[20px] font-semibold text-[#fff]">Saturday</span>
        <Pop on={due && !done} from="below" delay={0.15} className="mx-3 mt-12">
          <Notice small />
        </Pop>
        <Pop on={done} delay={0.2} className="absolute inset-x-0 bottom-16 grid place-items-center">
          <span className="grid h-[150px] w-[150px] place-items-center rounded-full bg-[#fff] text-[#1c9a62]">
            <Check className="h-24 w-24" strokeWidth={3.4} />
          </span>
        </Pop>
      </motion.div>
    </div>
  );
}

function Notice({ pressed = false, small = false }: { pressed?: boolean; small?: boolean }) {
  return (
    <motion.span initial={false} animate={{ scale: pressed ? 0.95 : 1 }} className={cn("flex gap-4 rounded-3xl bg-[#fff] shadow-[0_18px_40px_-12px_rgba(40,20,30,0.5)] transition-shadow duration-200", small ? "flex-col p-5" : "items-center p-5", pressed && "ring-4 ring-(--tone)")}>
      <motion.span animate={{ rotate: [0, -16, 14, -10, 6, 0] }} transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1.2 }} className="grid h-[60px] w-[60px] shrink-0 place-items-center rounded-2xl bg-[#fff1cf] text-[#b06b00]">
        <BellRing className="h-9 w-9" />
      </motion.span>
      <span className="leading-snug">
        <span className="block text-[18px] font-semibold text-zinc-600">To-do reminder</span>
        <span className="block text-[21px] font-bold">{TASK}</span>
      </span>
    </motion.span>
  );
}
