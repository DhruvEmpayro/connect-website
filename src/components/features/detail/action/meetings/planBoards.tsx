"use client";

import { motion } from "framer-motion";
import { CalendarDays, Check, Clock, Hourglass, Mail, Search, Send, Sparkles, UsersRound, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Face, PEOPLE, Pop, type BoardProps, type Person } from "../messaging/boardKit";
import { AMBER, Caption, GLIDE, GREEN, GREY, HONEY, Key, LIGHT, MINT, Mouse, RED, ROSE, SHEET, STAGE, Status, TONE, Typed } from "./meetingKit";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;

const PLAN_LINES = ["Write a title and an agenda", "AI makes the agenda clear", "Pick the day, the time, and the length", "Choose your team, and add guests by email", "Look it over, then send", "Everyone has the invite"];
const PLAN_MOUSE = [undefined, [560, 424], [330, 560], [540, 618], [540, 618], undefined] as const;
const STEPS = ["Details", "People", "Review"];
export const PLAN_TIMES = [2100, 2000, 2100, 2500, 1900, 3600] as const;
/** The three steps of a new meeting on the left; on the right its invitation fills up along the way. */
export function PlanBoard({ step }: BoardProps) {
  const page = step < 3 ? 0 : step === 3 ? 1 : 2;
  const dated = step >= 2;
  const sent = step >= 5;
  return (
    <div className={STAGE}>
      <Caption lines={PLAN_LINES} step={step} />
      <div className={cn(SHEET, "absolute top-[100px] left-0 h-[568px] w-[640px] overflow-hidden")}>
        <div className="flex h-[88px] items-center gap-3 border-b-2 border-line px-7">
          {STEPS.map((name, i) => {
            const done = i < page || sent;
            return (
              <span key={name} className={cn("flex items-center gap-3", i && "flex-1")}>
                {i ? <span className="h-1 flex-1 rounded-full transition-colors duration-500" style={{ background: i <= page ? TONE : "#e4dfd6" }} /> : null}
                <span className="grid h-11 w-11 place-items-center rounded-full text-[19px] font-bold transition-colors duration-500" style={i <= page ? { background: TONE, color: "#fff" } : { background: "#ece8e0", color: GREY }}>
                  {done ? <Check className="h-6 w-6" strokeWidth={3} /> : i + 1}
                </span>
                <span className="text-[19px] font-bold">{name}</span>
              </span>
            );
          })}
        </div>
        <motion.div initial={false} animate={{ x: -640 * page }} transition={GLIDE} className="flex h-[390px] w-[1920px]">
          <div className="flex w-[640px] flex-col justify-center gap-4 px-7">
            <Field label="Title">
              <Typed text="Client demo" on />
            </Field>
            <div>
              <span className="text-[17px] font-bold">Agenda</span>
              <div className="relative mt-1.5 h-[124px] rounded-2xl border-[3px] px-4 py-3 text-[19px] leading-snug font-medium transition-colors duration-300" style={{ borderColor: step === 1 ? TONE : "#e4dfd6" }}>
                <motion.span initial={false} animate={{ opacity: step ? 0 : 1 }} className="absolute">
                  show new build, talk
                </motion.span>
                <Pop on={step >= 1} delay={0.7} from="below">
                  1. See the new build
                  <br />
                  2. Answer their questions
                </Pop>
                <Key down={step === 1} background={LIGHT} colour={TONE} className="absolute right-3 bottom-3 h-11 px-4 text-[17px]">
                  <Sparkles className="h-5 w-5" /> Improve with AI
                </Key>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Date", text: "22 Dec" },
                { label: "Time", text: "2:30 PM" },
                { label: "Length", text: "45 min" },
              ].map(({ label, text }, i) => (
                <Field key={label} label={label} lit={dated}>
                  <Pop on={dated} delay={0.3 + i * 0.35}>
                    {text}
                  </Pop>
                </Field>
              ))}
            </div>
          </div>

          <div className="flex w-[640px] flex-col justify-center gap-4 px-7">
            <div className="grid grid-cols-2 gap-3">
              {[priya, neha, kabir, meera].map((who, i) => (
                <span key={who.name} className="flex items-center gap-3 rounded-2xl border-[3px] border-line p-3 text-[20px] font-bold">
                  <Face who={who} size={62} /> {who.name}
                  <span className="ml-auto grid h-9 w-9 place-items-center rounded-full border-[3px] border-[#d9d3c8]">
                    <Pop on={step >= 3} delay={0.4 + i * 0.25} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#7a2fb0] text-[#fff]">
                      <Check className="h-5 w-5" strokeWidth={3.4} />
                    </Pop>
                  </span>
                </span>
              ))}
            </div>
            <Pop on={step >= 3} delay={1.4} from="below" className="flex items-center gap-4 rounded-2xl p-3 text-[20px] font-bold" >
              <span className="grid h-[62px] w-[62px] place-items-center rounded-full" style={{ background: HONEY, color: AMBER }}>
                <Mail className="h-7 w-7" />
              </span>
              rahul@acme.com
              <Status background={HONEY} colour={AMBER} className="ml-auto">
                Guest
              </Status>
            </Pop>
            <span className="flex items-center gap-2.5 text-[18px] font-medium text-zinc-600">
              <UsersRound className="h-6 w-6" /> Up to 100 people
            </span>
          </div>

          <div className="flex w-[640px] flex-col justify-center gap-5 px-9 text-[22px] font-bold">
            {[
              { Icon: CalendarDays, text: "Tuesday, 22 December" },
              { Icon: Clock, text: "2:30 PM, for 45 minutes" },
              { Icon: UsersRound, text: "4 teammates and 1 guest" },
            ].map(({ Icon, text }, i) => (
              <Pop key={text} on={page === 2} delay={0.2 + i * 0.2} from="right" className="flex items-center gap-5">
                <span className="grid h-[68px] w-[68px] place-items-center rounded-2xl" style={{ background: LIGHT, color: TONE }}>
                  <Icon className="h-8 w-8" />
                </span>
                {text}
              </Pop>
            ))}
          </div>
        </motion.div>
        <div className="flex h-[90px] items-center justify-end border-t-2 border-line px-7">
          <Key background={sent ? GREEN : TONE} className="h-[58px] w-[190px]">
            {sent ? <Check className="h-6 w-6" strokeWidth={3} /> : page === 2 ? <Send className="h-6 w-6" /> : null}
            {sent ? "Sent" : page === 2 ? "Schedule" : "Next"}
          </Key>
        </div>
      </div>

      {/* The invitation: a ticket with a torn edge. */}
      <motion.div initial={false} animate={{ rotate: sent ? 0 : 2.5, y: sent ? -8 : 0 }} transition={GLIDE} className="absolute top-[120px] left-[676px] h-[528px] w-[384px] overflow-hidden rounded-3xl bg-[#fff] shadow-[0_26px_50px_-22px_rgba(70,20,110,0.6)]">
        <div className="px-7 pt-7 pb-6 text-[#fff]" style={{ background: TONE }}>
          <span className="text-[18px] font-bold">You are invited</span>
          <span className="mt-1 block text-[34px] leading-tight font-bold">
            <Typed text="Client demo" on />
          </span>
        </div>
        <div className="flex h-[118px] items-center border-b-[3px] border-dashed border-[#d9cbe6] px-7 text-[19px] leading-snug font-medium">
          <Pop on={step >= 1} delay={0.9}>
            1. See the new build
            <br />
            2. Answer their questions
          </Pop>
        </div>
        <div className="flex flex-col gap-5 px-7 pt-6">
          <Pop on={dated} delay={0.8} className="flex items-center gap-3 text-[21px] font-bold">
            <CalendarDays className="h-7 w-7" style={{ color: TONE }} /> 22 Dec, 2:30 PM
          </Pop>
          <div className="flex -space-x-3">
            {[priya, neha, kabir, meera, rahul].map((who, i) => (
              <Pop key={who.name} on={step >= 3} delay={0.6 + i * 0.22} className="relative">
                <Face who={who} size={72} />
                <Pop on={sent} delay={0.2 + i * 0.14} className="absolute -right-0.5 -bottom-1 z-10 grid h-8 w-8 place-items-center rounded-full border-[3px] border-[#fff] bg-[#12704a] text-[#fff]">
                  <Mail className="h-4 w-4" strokeWidth={2.6} />
                </Pop>
              </Pop>
            ))}
          </div>
        </div>
        <Pop on={sent} delay={0.9} from="below" className="absolute inset-x-7 bottom-6 flex items-center justify-center gap-2.5 rounded-2xl py-3.5 text-[19px] font-bold" >
          <Check className="h-6 w-6" strokeWidth={3} style={{ color: GREEN }} /> Invites sent
        </Pop>
      </motion.div>
      <Mouse at={PLAN_MOUSE[step]} down={step === 1} />
    </div>
  );
}

function Field({ label, lit = false, children }: { label: string; lit?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <span className="text-[17px] font-bold">{label}</span>
      <div className="mt-1.5 flex h-[58px] items-center rounded-2xl border-[3px] px-4 text-[20px] font-bold transition-colors duration-300" style={{ borderColor: lit ? TONE : "#e4dfd6" }}>
        {children}
      </div>
    </div>
  );
}

const DAY = 22;
/** Days with meetings, and how many. December 2026 starts on a Tuesday. */
const BUSY: Record<number, number> = { 2: 1, 4: 2, 8: 1, 10: 1, 15: 2, 17: 1, 22: 1, 24: 1, 29: 2 };
const REPLIES: { who: Person; name?: string; reply: "yes" | "no" | "wait" }[] = [
  { who: arjun, name: "You", reply: "yes" },
  { who: priya, reply: "yes" },
  { who: neha, reply: "yes" },
  { who: kabir, reply: "no" },
  { who: rahul, reply: "wait" },
];
const REPLY = {
  yes: { Icon: Check, text: "Accepted", background: MINT, colour: GREEN },
  no: { Icon: X, text: "Declined", background: ROSE, colour: RED },
  wait: { Icon: Hourglass, text: "Pending", background: HONEY, colour: AMBER },
};
const CALENDAR_LINES = ["Your meetings, on one calendar", "Press a day to open its meeting", "Say yes or no with one press", "Say yes or no with one press", "See who is coming, and who is not"];
const CALENDAR_MOUSE = [undefined, [128, 520], [700, 600], [700, 600], undefined] as const;
export const CALENDAR_TIMES = [1700, 1500, 1700, 700, 4000] as const;
/** The month on the left; a pressed day opens its meeting, and the replies come in one by one. */
export function MonthBoard({ step }: BoardProps) {
  const open = step >= 2;
  const answered = step >= 4;
  return (
    <div className={STAGE}>
      <Caption lines={CALENDAR_LINES} step={step} />
      <div className={cn(SHEET, "absolute top-[100px] left-0 h-[568px] w-[568px] p-6")}>
        <div className="flex items-center justify-between">
          <span className="text-[25px] font-bold">December</span>
          <span className="flex rounded-2xl p-1 text-[17px] font-bold" style={{ background: LIGHT }}>
            {["Calendar", "Upcoming", "Past"].map((name, i) => (
              <span key={name} className="rounded-xl px-4 py-1.5" style={i ? { color: GREY } : { background: "#fff", color: TONE }}>
                {name}
              </span>
            ))}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
            <span key={i} className="pb-1 text-[17px] font-bold text-zinc-600">
              {day}
            </span>
          ))}
          <span />
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
            const picked = day === DAY && step >= 1;
            return (
              <motion.span key={day} initial={false} animate={{ scale: day === DAY && step === 1 ? [1, 0.86, 1.08, 1] : 1 }} transition={{ duration: 0.6, delay: 0.5 }} className="flex h-[78px] flex-col items-center justify-center gap-1.5 rounded-2xl text-[21px] font-bold transition-colors duration-300" style={{ background: picked ? TONE : BUSY[day] ? LIGHT : "#faf8f5", color: picked ? "#fff" : undefined, transitionDelay: picked ? "600ms" : "0ms" }}>
                {day}
                <span className="flex h-2.5 gap-1">
                  {Array.from({ length: BUSY[day] ?? 0 }, (_, dot) => (
                    <span key={dot} className="h-2.5 w-2.5 rounded-full" style={{ background: picked ? "#fff" : TONE }} />
                  ))}
                </span>
              </motion.span>
            );
          })}
        </div>
      </div>

      <Pop on={!open} className="absolute top-[100px] left-[600px] grid h-[568px] w-[460px] place-items-center rounded-3xl border-4 border-dashed border-[#d3b6e8]">
        <CalendarDays className="h-28 w-28 text-[#c59be2]" strokeWidth={1.4} />
      </Pop>
      <Pop on={open} from="left" className={cn(SHEET, "absolute top-[100px] left-[600px] flex h-[568px] w-[460px] flex-col p-6")}>
        <span className="text-[27px] font-bold">Client demo</span>
        <span className="mt-1 flex items-center gap-2.5 text-[19px] font-medium text-zinc-600">
          <Clock className="h-5 w-5" /> 22 Dec, 2:30 PM · 45 min
        </span>
        <div className="mt-4 flex flex-1 flex-col justify-between border-t-2 border-line pt-3">
          {REPLIES.map(({ who, name, reply }, i) => {
            const { Icon, text, background, colour } = REPLY[reply];
            return (
              <span key={who.name} className="flex items-center gap-4 text-[20px] font-bold">
                <Face who={who} size={60} /> {name ?? who.name}
                <Pop on={i ? answered || (i === 1 && open) : answered} delay={i * 0.35} className="ml-auto">
                  <Status background={background} colour={colour}>
                    <Icon className="h-5 w-5" strokeWidth={3} /> {text}
                  </Status>
                </Pop>
              </span>
            );
          })}
        </div>
        <div className="relative mt-4 h-[66px]">
          <Pop on={!answered} className="absolute inset-0 grid grid-cols-2 gap-3">
            <Key down={step === 3} background={GREEN}>
              <Check className="h-6 w-6" strokeWidth={3} /> Accept
            </Key>
            <Key background={ROSE} colour={RED}>
              <X className="h-6 w-6" strokeWidth={3} /> Decline
            </Key>
          </Pop>
          <Pop on={answered} delay={1.7} from="below" className="absolute inset-0 flex items-center justify-center gap-3 rounded-2xl text-[20px] font-bold" >
            <UsersRound className="h-7 w-7" style={{ color: TONE }} /> 3 of 5 are coming
          </Pop>
        </div>
      </Pop>
      <Mouse at={CALENDAR_MOUSE[step]} down={step === 3} />
    </div>
  );
}

type Ticket = { title: string; when: string; host: Person; mine?: boolean; state: "yes" | "wait" | "ended" | "cancelled"; past?: boolean };
const TICKETS: Ticket[] = [
  { title: "Client demo", when: "Today, 2:30 PM", host: arjun, mine: true, state: "yes" },
  { title: "Design sync", when: "Tomorrow, 11:00 AM", host: neha, state: "wait" },
  { title: "Sales plan", when: "Tomorrow, 4:00 PM", host: arjun, mine: true, state: "yes" },
  { title: "Product demo", when: "Thursday, 3:00 PM", host: priya, state: "yes" },
  { title: "Hiring review", when: "Friday, 10:00 AM", host: meera, state: "wait" },
  { title: "Budget talk", when: "Friday, 1:00 PM", host: kabir, state: "yes" },
  { title: "Release review", when: "Last Friday", host: priya, state: "ended", past: true },
  { title: "Vendor call", when: "Last Thursday", host: kabir, state: "cancelled", past: true },
  { title: "Team update", when: "Last Monday", host: meera, state: "ended", past: true },
  { title: "Price talk", when: "11 December", host: rahul, state: "ended", past: true },
  { title: "Welcome call", when: "9 December", host: neha, state: "ended", past: true },
  { title: "Office move", when: "4 December", host: kabir, state: "cancelled", past: true },
];
const STATE = {
  yes: { text: "Accepted", background: MINT, colour: GREEN },
  wait: { text: "Pending invite", background: HONEY, colour: AMBER },
  ended: { text: "Ended", background: "#ece8e0", colour: GREY },
  cancelled: { text: "Cancelled", background: ROSE, colour: RED },
};
const SHOWS: ((ticket: Ticket) => boolean)[] = [(t) => !t.past, (t) => !t.past && t.title.includes("demo"), (t) => !!t.mine, (t) => t.state === "wait", (t) => !!t.past];
const FIND_LINES = ["A busy week? Find one meeting fast", "Search by its name", "Show only the ones you host", "See the invites you still have to answer", "Look back at the ones that are over"];
const FIND_MOUSE = [undefined, [330, 142], [172, 222], [336, 222], [932, 146]] as const;
const CHIPS = ["All", "My hosted", "Pending invites", "Accepted"];
const PAST_CHIPS = ["All", "Completed", "Cancelled", "Overdue"];
export const FIND_TIMES = [1700, 2700, 2300, 2300, 3400] as const;
/** All meetings lie on the table; searching and filtering leaves only the right ones, which move together. */
export function FindBoard({ step }: BoardProps) {
  const past = step === 4;
  const lit = step === 2 ? 1 : step === 3 ? 2 : 0;
  const shown = TICKETS.filter(SHOWS[step]);
  // Only a pair left: both grow, two in a row.
  const large = shown.length < 3;
  return (
    <div className={STAGE}>
      <Caption lines={FIND_LINES} step={step} />
      <div className={cn(SHEET, "absolute top-[100px] left-0 flex h-[70px] w-[730px] items-center gap-4 border-4 px-6 text-[23px] font-bold")} style={{ borderColor: step === 1 ? TONE : "#fff" }}>
        <Search className="h-8 w-8" style={{ color: TONE }} strokeWidth={2.6} />
        {step === 1 ? <Typed text="demo" on /> : <span className="font-medium text-zinc-600">Search my meetings...</span>}
      </div>
      <div className={cn(SHEET, "absolute top-[100px] right-0 flex h-[70px] w-[306px] items-center p-2 text-[20px] font-bold")}>
        {["Upcoming", "Past"].map((name, i) => (
          <span key={name} className="grid h-full flex-1 place-items-center rounded-2xl transition-colors duration-300" style={past === !!i ? { background: TONE, color: "#fff" } : { color: GREY }}>
            {name}
          </span>
        ))}
      </div>
      <div className="absolute top-[190px] left-0 flex gap-3">
        {(past ? PAST_CHIPS : CHIPS).map((name, i) => (
          <span key={name} className="rounded-full px-6 py-2.5 text-[19px] font-bold transition-colors duration-300" style={i === lit ? { background: TONE, color: "#fff" } : { background: "#fff", color: GREY }}>
            {name}
          </span>
        ))}
      </div>
      <span className="absolute top-[200px] right-2 text-[19px] font-bold" style={{ color: TONE }}>
        {shown.length} found
      </span>
      {TICKETS.map((ticket) => {
        const place = shown.indexOf(ticket);
        const on = place >= 0;
        const { text, background, colour } = STATE[ticket.state];
        return (
          <motion.div key={ticket.title} initial={false} animate={on ? { x: large ? place * 542 : (place % 3) * 362, y: Math.floor(place / 3) * 208, opacity: 1, scale: large ? 1.54 : 1 } : { opacity: 0, scale: 0.7 }} transition={on ? { ...GLIDE, opacity: { duration: 0.3, delay: 0.15 } } : { duration: 0.25 }} className={cn(SHEET, "absolute top-[262px] left-0 flex h-[190px] w-[336px] origin-top-left flex-col overflow-hidden pt-6 pl-8")}>
            <span className="absolute inset-y-0 left-0 w-3" style={{ background: ticket.past ? "#cfc8bb" : TONE }} />
            <span className="text-[24px] leading-tight font-bold">{ticket.title}</span>
            <span className="mt-1 text-[18px] font-medium text-zinc-600">{ticket.when}</span>
            <span className="mt-auto mb-4 flex items-center gap-2.5 pr-4 text-[17px] font-bold">
              <Face who={ticket.host} size={52} /> {ticket.mine ? "You host" : ticket.host.name}
              <Status background={background} colour={colour} className="ml-auto px-3 text-[16px]">
                {text}
              </Status>
            </span>
          </motion.div>
        );
      })}
      <Mouse at={FIND_MOUSE[step]} />
    </div>
  );
}
