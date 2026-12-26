"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChatPage, type SideChat } from "../../connect/chatPage";
import { Ic, PEOPLE } from "../../connect/appKit";
import type { BoardProps } from "../../messaging/boardKit";
import { Bubble, Explained, Hand, Head, Lines, Open, Tap, Typing } from "../../messaging/screens/chatParts";
import { THEIRS } from "../../messaging/screens/talkScreens";
import { BUTTON, Field, MAIN, Modal, Month, QUIET, Times, Toast, WorkItem, WorkPage, type Work } from "./workParts";

const { arjun, priya, kabir, rahul } = PEOPLE;
export const TEAM = "Sales Team";
export const CHATS: SideChat[] = [
  { name: TEAM, time: "2:40 PM", favorite: true },
  { name: "Design team", time: "11:05 AM" },
  { who: priya, text: "Thanks!", time: "1:12 PM" },
  { who: rahul, text: "See you at 4", time: "12:30 PM" },
  { who: kabir, text: "You: Sent the report", time: "10:02 AM" },
];
const ASK = "Can you check the new price list before we send it?";

const Talked = ({ lit = false }: { lit?: boolean }) => (
  <>
    <Bubble who={rahul} time="2:31 PM">The client wants our prices this week</Bubble>
    <Bubble who={arjun} me time="2:34 PM" ticks="seen">Good, we are nearly ready 👍</Bubble>
    <Bubble who={priya} time="2:40 PM" lit={lit}>{ASK}</Bubble>
  </>
);

export const REMIND_TIMES = [1600, 1900, 2800, 1900, 1900, 1700, 2600, 3400] as const;
/** From the menu of a message to a reminder on it, which can be moved or removed later. */
export function RemindScreen({ step }: BoardProps) {
  const set = step >= 6;
  const day = step >= 4 ? 11 : 10;
  return (
    <Explained guide={["Press Remind me", "Add a note, pick a time", "Move or remove it later"]} at={step < 2 ? 0 : step < 6 ? 1 : 2}>
      <ChatPage chats={CHATS} open={TEAM} head={<Head group={TEAM} sub="6 members · 4 online" />}>
        <Talked lit={step === 1} />
        <Hand on={step === 0} className="top-[82%] left-[30%]" />
        <Open on={step === 1} origin="bottom left" className="bottom-3 left-[490px] w-[232px]">
          <Lines items={THEIRS} hot={step === 1 ? "Remind me" : undefined} dense />
        </Open>
      </ChatPage>
      <Modal
        on={(step >= 2 && step < 6) || step === 7}
        title="Remind me about this message"
        foot={
          <>
            <span className={QUIET}>Cancel</span>
            <Tap on={step === 5} className={MAIN}>{set ? "Update reminder" : "Set reminder"}</Tap>
          </>
        }
      >
        <span className="truncate rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[15px] text-slate-600">{ASK}</span>
        {set ? (
          <span className="flex items-center gap-3 rounded-lg border border-[#fde68a] bg-[#fffbeb] px-3.5 py-2.5 text-[15px] leading-snug text-[#78350f]">
            <Ic i="mdi:alarm" size={22} />
            <span className="flex-1">
              Reminder set for <b>Tomorrow at 9:00 AM</b>. Change the date or time to move it.
            </span>
            <span className="relative font-semibold text-red-600">
              Remove <Hand on={step === 7} />
            </span>
          </span>
        ) : null}
        <Field label="Note (optional)" side={step >= 2 ? "22/400" : "0/400"} hot={step === 2}>
          {step === 2 ? <Typing text="Compare with last year" /> : "Compare with last year"}
        </Field>
        <span className="flex gap-4">
          <Field label="Date" need icon="mdi:calendar-month-outline" hot={step === 3} over={<Month on={step === 3} day={day} press={step === 3 ? 11 : undefined} className="bottom-[54px] left-0" />}>
            {day} Dec 2026
          </Field>
          <Field label="Time" need icon="mdi:clock-outline" hot={step === 4} over={<Times on={step === 4} pick="9:00 AM" />}>
            {step >= 5 ? "9:00 AM" : "3:00 PM"}
          </Field>
        </span>
      </Modal>
      <Toast on={step === 6}>I&apos;ll remind you tomorrow at 9:00 AM</Toast>
    </Explained>
  );
}

const KEPT: Work[] = [
  { title: "Send the payroll sheet", note: "Ask Neha if a number is missing", tone: "late", when: "Overdue · 1 hour ago" },
  { title: "Message from Priya Shah", note: "Compare with last year", tone: "today", when: "Due in 2 hours", message: true },
  { title: "Call the Acme team", note: "Talk about the start date", tone: "today", when: "Due in 4 hours" },
  { title: "Message from Kabir Khan", note: "Read the contract", tone: "later", when: "Due Dec 14 at 9:00 AM", message: true },
  { title: "Plan the team lunch", note: "Book a table for eight", tone: "later", when: "Due Dec 16 at 11:00 AM" },
  { title: "Message from Rahul Mehta", note: "Answer about the yearly plan", tone: "later", when: "Due Dec 17 at 2:00 PM", message: true },
  { title: "Renew the office licence", note: "The form is in Files", tone: "later", when: "Due Dec 21 at 10:00 AM" },
  { title: "Thank the design team", note: "The new page is live", tone: "later", when: "Due Dec 22 at 5:00 PM" },
];
const OWN: Work = { title: "Book a room for Monday", note: "For ten people, with a screen", tone: "later", when: "Due Dec 11 at 4:00 PM" };
export const SHELF_TIMES = [1700, 2900, 1500, 2300, 2700, 1700, 1700, 3400] as const;
/** The Reminders page: make your own, go back to a message, and see everything as cards or as a list. */
export function ShelfScreen({ step }: BoardProps) {
  const list = step >= 6;
  const works = step >= 3 ? [KEPT[0], KEPT[1], OWN, ...KEPT.slice(2)] : KEPT;
  return (
    <Explained guide={["Create your own reminder", "Open the message again", "See cards or a list"]} at={step < 3 ? 0 : step < 5 ? 1 : 2}>
      {step === 4 ? (
        <ChatPage chats={CHATS} open={TEAM} head={<Head group={TEAM} sub="6 members · 4 online" />}>
          <Talked lit />
        </ChatPage>
      ) : (
        <WorkPage total={works.length} done={step === 7 ? 50 : 40} list={list} press={step === 0 ? "new" : step === 5 ? "view" : undefined}>
          {works.map((work, i) => (
            <WorkItem key={`${list}${work.title}${work.note}`} work={step === 7 && !i ? { ...work, tone: "done", when: "Thu, Dec 10, 1:00 PM" } : work} list={list} press={step === 3 && i === 1 ? "open" : step === 6 && !i ? "check" : undefined} lit={step === 3 && i === 2} />
          ))}
        </WorkPage>
      )}
      <Modal
        on={step === 1 || step === 2}
        title="Create reminder"
        foot={
          <>
            <span className={QUIET}>Cancel</span>
            <Tap on={step === 2} className={MAIN}>Save</Tap>
          </>
        }
      >
        <Field label="Title" need side="22/100" hot={step === 1}>
          {step === 1 ? <Typing text="Book a room for Monday" /> : "Book a room for Monday"}
        </Field>
        <span className="flex gap-4">
          <Field label="When" need icon="mdi:calendar-month-outline">11 Dec 2026</Field>
          <Field label="Time" need icon="mdi:clock-outline">4:00 PM</Field>
        </span>
        <Field label="Description" need side="29/400" className="min-h-[84px] items-start py-3">For ten people, with a screen</Field>
      </Modal>
    </Explained>
  );
}

const TASK = "Call the Acme team";
const STEPS = ["Share the new prices", "Agree on a start date", "Send the contract"];
export const Steps = ({ title = TASK }: { title?: string }) => (
  <>
    <b className="font-semibold">{title}</b>
    {STEPS.map((line, i) => (
      <span key={line} className="block text-[15px] font-normal">{i + 1}. {line}</span>
    ))}
  </>
);

/** The same alert, on the computer and on the phone. */
function Alert({ small = false }: { small?: boolean }) {
  return (
    <span className={cn("flex items-start gap-3 rounded-2xl bg-[#fff] text-slate-800", small ? "p-2.5" : "w-[420px] border border-slate-200 p-4 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.6)]")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/connect-mark.webp" alt="" className={cn("mt-1 h-auto", small ? "w-7" : "w-12")} />
      <span className="min-w-0 leading-snug">
        <span className={cn("flex justify-between gap-3 text-slate-500", small ? "text-[11px]" : "text-[13.5px]")}>Connect <span>now</span></span>
        <span className={cn("block font-semibold text-slate-900", small ? "text-[13px]" : "text-[16.5px]")}>To-do Reminder: {TASK}</span>
        {small ? null : <span className="block truncate text-[15px] text-slate-600">{TASK} Share the new prices…</span>}
      </span>
    </span>
  );
}

export const ALERT_TIMES = [1300, 2700, 1500, 2600, 1500, 3600] as const;
/** It is time: the alert comes on the computer and the phone, and one press opens that to-do. */
export function AlertScreen({ step }: BoardProps) {
  const rings = step === 1 || step === 2;
  const open = step >= 3;
  const done = step >= 5;
  const label = done ? "Completed" : "In progress";
  return (
    <Explained guide={["The alert comes on time", "It opens the right to-do", "Complete or reopen it"]} at={step < 3 ? 0 : step === 3 ? 1 : 2}>
      {open ? (
        <WorkPage todo total={4} done={done ? 60 : 40}>
          <WorkItem todo work={{ title: <Steps />, tone: done ? "done" : "today", when: done ? "Today, 4:01 PM" : "Today, 4:00 PM" }} />
          <WorkItem todo work={{ title: "Reply to the new customer", tone: "later", when: "Tomorrow, 9:00 AM" }} />
          <WorkItem todo work={{ title: "Order the welcome gifts", when: "Today, 10:12 AM" }} />
          <WorkItem todo work={{ title: "Book the meeting room", when: "Yesterday, 3:20 PM" }} />
        </WorkPage>
      ) : (
        <ChatPage chats={CHATS} open={TEAM} head={<Head group={TEAM} sub="6 members · 4 online" />}>
          <Talked />
        </ChatPage>
      )}
      <motion.div initial={false} animate={rings ? { x: 0, opacity: 1 } : { x: 460, opacity: 0 }} transition={{ type: "spring", stiffness: 210, damping: 24 }} className="absolute top-5 right-5 z-40">
        <Alert />
        <Hand on={step === 2} />
      </motion.div>
      <motion.div initial={false} animate={rings ? { y: 0 } : { y: 420 }} transition={{ type: "spring", stiffness: 190, damping: 22, delay: rings ? 0.35 : 0 }} className="absolute right-8 bottom-[-40px] z-30 h-[400px] w-[236px] rounded-[2.4rem] border-[7px] border-[#0f172a] p-2.5 shadow-2xl [background:linear-gradient(160deg,#0ea5e9,#0f4c81)]">
        <span className="mx-auto block h-5 w-20 rounded-full bg-[#0f172a]" />
        <span className="mt-6 mb-6 block text-center text-[#fff]">
          <span className="block text-[15px] font-medium">Thursday, 10 December</span>
          <span className="block text-[46px] leading-tight font-semibold">4:00</span>
        </span>
        <Alert small />
      </motion.div>
      <motion.span initial={false} animate={{ opacity: open ? 1 : 0 }} className="absolute inset-0 z-20 bg-[#0f172a]/40" />
      <motion.aside initial={false} animate={{ x: open ? "0%" : "105%" }} transition={{ type: "spring", stiffness: 210, damping: 28 }} className="absolute inset-y-0 right-0 z-30 flex w-[480px] flex-col bg-[#fff] text-slate-800 shadow-2xl">
        <span className={cn("flex items-center justify-between border-b border-slate-200 px-6 py-4 text-[19px] font-bold transition-colors duration-300", done ? "bg-emerald-50" : "bg-[#fffbeb]")}>
          To-do <Ic i="mdi:close" size={24} className="text-slate-500" />
        </span>
        <span className="flex-1 px-6 py-5">
          <span className="block text-[14px] font-semibold text-slate-500">Details</span>
          <span className="mt-1.5 block divide-y divide-slate-100 rounded-2xl border border-slate-200 px-4">
            {[
              ["Status", label, done ? "mdi:check-circle" : "mdi:progress-clock"],
              ["Reminder", "Today, 4:00 PM", "mdi:bell-outline"],
              ["Created", "Yesterday, 11:20 AM", "mdi:calendar-outline"],
            ].map(([name, value, icon]) => (
              <span key={name} className="flex items-center gap-3 py-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-600"><Ic i={icon} size={20} /></span>
                <span className="leading-snug">
                  <span className="block text-[13.5px] font-semibold text-slate-500">{name}</span>
                  <span className={cn("block text-[16px] font-medium", done && name === "Status" && "text-emerald-700")}>{value}</span>
                </span>
              </span>
            ))}
          </span>
          <span className="mt-5 block text-[14px] font-semibold text-slate-500">Description</span>
          <span className={cn("mt-1.5 block rounded-2xl border border-slate-200 p-4 text-[17px] leading-relaxed", done && "text-slate-500 line-through")}><Steps /></span>
        </span>
        <span className="grid grid-cols-[124px_repeat(3,minmax(0,1fr))] gap-2 border-t border-slate-200 bg-slate-50 px-4 py-4">
          <Tap on={step === 4} className={cn(BUTTON, "w-[124px] justify-center gap-1.5 px-1 text-[15px]", done ? "border border-slate-200 bg-[#fff] text-slate-700" : "bg-emerald-700 text-[#fff]")}>
            <Ic i={done ? "mdi:undo-variant" : "mdi:check-bold"} size={19} /> {done ? "Reopen" : "Complete"}
          </Tap>
          {[["Reminder", "mdi:bell-ring-outline"], ["Edit", "mdi:pencil-outline"], ["Delete", "mdi:trash-can-outline"]].map(([name, icon]) => (
            <span key={name} className={cn(BUTTON, "justify-center gap-1.5 border border-slate-200 bg-[#fff] px-1 text-[15px]", name === "Delete" ? "text-rose-600" : "text-slate-700")}>
              <Ic i={icon} size={18} /> {name}
            </span>
          ))}
        </span>
      </motion.aside>
    </Explained>
  );
}
