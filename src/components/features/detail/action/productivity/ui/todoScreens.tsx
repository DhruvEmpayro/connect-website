"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AppWindow, Ic } from "../../connect/appKit";
import { ChatPage } from "../../connect/chatPage";
import { PEOPLE, type BoardProps } from "../../messaging/boardKit";
import { Bubble, Explained, full, Hand, Head, Open, Tap, Tick, Typing, Writer } from "../../messaging/screens/chatParts";
import { AppTabs } from "../../messaging/screens/sidebar";
import { CHATS, Steps, TEAM } from "./reminderScreens";
import { BUTTON, Field, MAIN, Modal, Month, QUIET, Times, Toast, WorkItem, WorkPage, type Work } from "./workParts";

const { priya, neha, kabir, meera, arjun } = PEOPLE;

const LIST: Work[] = [
  { title: "Reply to the new customer", note: "They asked about the yearly plan", tone: "later", when: "Tomorrow, 9:00 AM" },
  { title: "Order the welcome gifts", note: "Two people start on Monday", when: "Today, 10:12 AM" },
  { title: "Read the new contract", note: "Page 4 has a question from Kabir", tone: "today", when: "Today, 5:30 PM" },
  { title: "Prepare the Friday demo", note: "Show the new file page first", tone: "later", when: "Dec 11, 11:00 AM" },
  { title: "Send photos to Meera", note: "From the team day", when: "Yesterday, 4:15 PM" },
];
const ROUGH = "call acme team abt new prices n contract";
const BETTER = "Call the Acme team about the new prices and the contract";
const FORMATS = ["mdi:format-bold", "mdi:format-italic", "mdi:format-underline", "mdi:link-variant", "mdi:format-list-numbered", "mdi:format-list-bulleted", "mdi:format-quote-close"];
export const NEAT_TIMES = [1600, 2500, 1900, 2500, 1700, 1700, 3400] as const;
/** Writing a to-do: rough words, better words, neat steps, and into the list. */
export function NeatScreen({ step }: BoardProps) {
  const saved = step >= 6;
  return (
    <Explained guide={["Write it down", "Enhance with AI", "Bold words and steps", "Edit or delete it"]} at={step < 2 ? 0 : step < 4 ? 1 : step < 6 ? 2 : 3}>
      <WorkPage todo total={saved ? 6 : 5} done={40} press={step === 0 ? "new" : undefined}>
        {saved ? <WorkItem todo work={{ title: <Steps />, when: "Today, 2:45 PM" }} press="edit" lit /> : null}
        {LIST.map((work) => (
          <WorkItem key={work.note} todo work={work} />
        ))}
      </WorkPage>
      <Modal
        wide
        on={step >= 1 && !saved}
        title="Create New To-do"
        foot={
          <>
            <span className={QUIET}>Cancel</span>
            <Tap on={step === 5} className={MAIN}>
              <Ic i="mdi:plus" size={20} /> Create To-do
            </Tap>
          </>
        }
      >
        <span className="flex justify-between text-[15px] font-semibold text-slate-800">
          <span>Description <span className="text-rose-600">*</span></span>
          <span className="font-medium text-slate-500">{step < 3 ? ROUGH.length : step === 3 ? BETTER.length : 77} / 2000</span>
        </span>
        <span className="relative -mt-2 block rounded-xl border border-[#0078d4] shadow-[0_0_0_3px_rgba(0,120,212,0.15)]">
          <span className="block min-h-[170px] px-4 py-3.5 text-[18px] leading-relaxed text-slate-900">
            {step >= 4 ? (
              <Steps />
            ) : step === 3 ? (
              <motion.span initial={{ opacity: 0, clipPath: "inset(0% 100% 0% 0%)" }} animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }} transition={{ duration: 0.8 }} className="block">
                {BETTER}
              </motion.span>
            ) : step === 1 ? <Typing text={ROUGH} /> : ROUGH}
          </span>
          <span className="flex items-center gap-1 border-t border-slate-200 px-3 py-2 text-slate-600">
            {FORMATS.map((icon) => (
              <span key={icon} className={cn("relative grid h-9 w-9 place-items-center rounded-lg", step === 4 && /bold|numbered/.test(icon) && "bg-[#e1f0fc] text-[#0068b8]")}>
                <Ic i={icon} size={22} />
                <Hand on={step === 4 && /numbered/.test(icon)} />
              </span>
            ))}
            <span className={cn("ml-auto flex h-9 items-center gap-2 rounded-lg px-3 text-[15px] font-semibold text-[#0068b8]", step === 2 && "bg-[#e1f0fc]")}>
              <Ic i="mdi:creation" size={21} /> Enhance with AI
            </span>
          </span>
          <Open on={step === 2} origin="bottom right" className="right-2 bottom-[60px] w-[240px] p-2">
            {[["Clearer", "lucide:sparkles", "#9333ea"], ["Professional", "lucide:wand-sparkles", "#2563eb"]].map(([label, icon, colour], i) => (
              <span key={label} className={cn("relative flex items-center gap-3 rounded-xl p-2 text-[17px] font-semibold", !i && "bg-[#e1f0fc]")}>
                <span className="grid h-9 w-9 place-items-center rounded-xl text-[#fff]" style={{ background: colour }}>
                  <Ic i={icon} size={19} />
                </span>
                {label}
                <Hand on={step === 2 && !i} className="left-[75%]" />
              </span>
            ))}
          </Open>
        </span>
      </Modal>
    </Explained>
  );
}

export const DAY_TIMES = [1700, 1900, 1900, 1500, 2300, 2300, 1800, 3400] as const;
/** The bell on a to-do: give it a time, see it turn red when late, then move or remove it. */
export function DayScreen({ step }: BoardProps) {
  const again = step >= 6;
  const day = step >= 2 ? 11 : 10;
  const bell: Work = step < 4 ? { title: <Steps />, when: "Today, 2:45 PM" } : { title: <Steps />, tone: step === 4 ? "later" : "late", when: step === 4 ? "Tomorrow, 9:00 AM" : "Overdue · 1h ago" };
  return (
    <Explained guide={["Set a date and time", "A late one turns red", "Change or remove it"]} at={step < 5 ? 0 : step === 5 ? 1 : 2}>
      <WorkPage todo total={6} done={40}>
        <WorkItem todo work={bell} press={step === 0 ? "bell" : step === 5 ? "chip" : undefined} lit={step === 4 || step === 5} />
        {LIST.map((work) => (
          <WorkItem key={work.note} todo work={work} />
        ))}
      </WorkPage>
      <Modal
        wide
        on={(step >= 1 && step < 4) || again}
        title={again ? "Edit To-do Reminder" : "Set To-do Reminder"}
        foot={
          <>
            {again ? (
              <span className={cn(BUTTON, "relative mr-auto border border-rose-200 bg-rose-50 text-rose-700")}>
                <Ic i="mdi:bell-off-outline" size={20} /> Remove <Hand on={step === 7} />
              </span>
            ) : null}
            <span className={QUIET}>Cancel</span>
            <Tap on={step === 3} className={MAIN}>
              <Ic i="mdi:bell-ring-outline" size={20} /> {again ? "Update Reminder" : "Set Reminder"}
            </Tap>
          </>
        }
      >
        <span className="block rounded-xl border border-sky-100 bg-sky-50 p-4 text-[16px] leading-relaxed">
          <span className="mb-1 flex items-center gap-2 text-[13.5px] font-semibold tracking-wide text-sky-800 uppercase">
            <Ic i="mdi:checkbox-marked-circle-outline" size={19} /> Target To-do
          </span>
          <Steps />
        </span>
        <span className="flex gap-4">
          <Field label="Reminder Date" need icon="mdi:calendar-month-outline" hot={step === 1 || step === 6} over={<Month on={step === 1 || step === 6} day={again ? 14 : day} press={step === 1 ? 11 : step === 6 ? 14 : undefined} className="bottom-[54px] left-0" />}>
            {again ? 14 : day} Dec 2026
          </Field>
          <Field label="Reminder Time" need icon="mdi:clock-outline" hot={step === 2} over={<Times on={step === 2} pick="9:00 AM" />}>
            {step >= 3 ? "9:00 AM" : "3:00 PM"}
          </Field>
        </span>
      </Modal>
    </Explained>
  );
}

const MANY: Work[] = [
  { title: "Send the payroll sheet", note: "Ask Neha if a number is missing", tone: "late", when: "Overdue · 2h ago" },
  ...LIST,
  { title: "Call the bank", note: "About the new card", tone: "late", when: "Overdue · 1d ago" },
  { title: "Update the price list", note: "Add the yearly plan", tone: "later", when: "Dec 14, 10:00 AM" },
];
const FILTERS = [
  ["Status", [["In progress", 8], ["Completed", 4]]],
  ["Reminders", [["Overdue to-dos", 2], ["Upcoming reminders", 4], ["No reminder scheduled", 2]]],
] as const;
export const SORT_TIMES = [1700, 1900, 2000, 2000, 2200, 1600, 3400] as const;
/** Finding a to-do: the filter menu, a range of dates, the search, and the bar that grows with every one done. */
export function SortScreen({ step }: BoardProps) {
  const late = step === 2;
  const ranged = step === 4;
  const works = late ? MANY.filter(({ tone }) => tone === "late") : ranged ? MANY.filter(({ title }) => /price/.test(String(title))) : MANY;
  const done = step === 6;
  return (
    <Explained guide={["Show only what is late", "Pick dates or search", "See how much is done"]} at={step < 3 ? 0 : step < 5 ? 1 : 2}>
      <WorkPage
        todo
        total={works.length - (done ? 1 : 0)}
        done={done ? 50 : 40}
        press={step === 0 ? "filter" : undefined}
        filters={late ? 2 : 0}
        dates={ranged ? "1 – 14 Dec 2026" : undefined}
        search={ranged ? "price" : undefined}
        menu={
          <>
            <Open on={step === 1} origin="top left" className="top-[58px] left-[330px] w-[290px] py-3">
              <span className="block px-4 pb-1.5 text-[16px] font-bold text-slate-900">Filter by</span>
              {FILTERS.map(([part, rows]) => (
                <span key={part} className="block border-t border-slate-100 py-1.5">
                  <span className="block px-4 py-1 text-[13px] font-semibold tracking-wide text-slate-500 uppercase">{part}</span>
                  {rows.map(([name, count]) => (
                    <span key={name} className="flex items-center gap-3 px-4 py-1.5 text-[16px] text-slate-700">
                      <span className="relative">
                        <Tick on={name === "In progress" || (step >= 1 && name === "Overdue to-dos")} />
                        <Hand on={step === 1 && name === "Overdue to-dos"} />
                      </span>
                      <span className="flex-1">{name}</span>
                      <span className={cn("rounded-full px-2 text-[13.5px] font-semibold", name === "Overdue to-dos" ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-600")}>{count}</span>
                    </span>
                  ))}
                </span>
              ))}
            </Open>
            <Month on={step === 3} day={1} to={14} press={step === 3 ? 14 : undefined} className="top-[58px] right-[180px]" />
          </>
        }
      >
        {works.map((work, i) => {
          const tone = done && !i ? "done" : work.tone;
          return <WorkItem key={work.note} todo work={{ ...work, tone, when: done && !i ? "Today, 2:46 PM" : work.when }} press={step === 5 && !i ? "check" : undefined} />;
        })}
      </WorkPage>
    </Explained>
  );
}

const HELLO = "Good morning, team! Today is the big day ☀️";
type Letter = { to: string; group?: boolean; text: string; when: string };
const PLANNED: Letter[] = [
  { to: TEAM, group: true, text: HELLO, when: "Fri, Dec 11, 9:00 AM" },
  { to: full(priya), text: "Shall we look at the numbers together?", when: "Mon, Dec 14, 9:00 AM" },
];
const DRAFTS: Letter[] = [
  { to: "Design team", group: true, text: "The new colours look great, but maybe we", when: "Draft" },
  { to: full(meera), text: "Thank you for", when: "Draft" },
  { to: full(kabir), text: "I read the contract and", when: "Draft" },
];
export const AHEAD_TIMES = [2000, 1900, 2200, 1900, 1800, 1500, 1700, 3400] as const;
/** Send it later: the menu beside the send button, then the page where planned messages and drafts wait. */
export function AheadScreen({ step }: BoardProps) {
  const page = step >= 3;
  const drafts = step === 7;
  const moved = step >= 6;
  return (
    <Explained guide={["Choose when it goes out", "Edit, send now, or cancel", "Drafts save themselves"]} at={step < 3 ? 0 : step < 7 ? 1 : 2}>
      {page ? (
        <AppWindow tabs={<AppTabs open="Scheduled" />}>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="border-b border-gray-100 px-6 py-4 leading-tight">
              <span className="block text-[20px] font-semibold text-slate-900">Scheduled &amp; Drafts</span>
              <span className="mt-1 block text-[15px] text-slate-600">Manage your queued messages and saved drafts</span>
            </span>
            <span className="border-b border-slate-200 bg-slate-50 px-6 py-3">
              <span className="inline-flex gap-1 rounded-xl border border-slate-200 bg-slate-200/60 p-1 text-[15px] font-semibold">
                {([["Scheduled", "mdi:clock-outline", PLANNED], ["Drafts", "mdi:square-edit-outline", DRAFTS]] as const).map(([label, icon, all], i) => (
                  <span key={label} className={cn("relative flex items-center gap-2 rounded-lg px-4 py-1.5 transition-colors duration-200", drafts === !!i ? "bg-[#fff] text-[#0f4c81] shadow-sm" : "text-slate-600")}>
                    <Ic i={icon} size={18} /> {label}
                    <span className={cn("rounded-full px-2 text-[13px] font-bold", drafts === !!i ? "bg-sky-100" : "bg-slate-300 text-slate-700")}>{all.length}</span>
                    <Hand on={step === 6 && !!i} />
                  </span>
                ))}
              </span>
            </span>
            <div className="flex flex-col gap-3.5 p-6">
              {(drafts ? DRAFTS : PLANNED).map(({ to, group, text, when }, i) => (
                <motion.div key={to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4 rounded-2xl border border-gray-200 p-4">
                  <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl", drafts ? "bg-[#fffbeb] text-[#b45309] ring-1 ring-[#fde68a]" : "bg-[#e6f2fb] text-[#0f4c81] ring-1 ring-[#0f4c81]/15")}>
                    <Ic i={drafts ? "mdi:square-edit-outline" : "mdi:clock-outline"} size={23} />
                  </span>
                  <span className="min-w-0 flex-1 leading-snug">
                    <span className="flex gap-2 text-[13.5px] font-semibold">
                      <span className={cn("flex items-center gap-1 rounded-full border px-2.5 py-0.5", drafts ? "border-[#fde68a] bg-[#fffbeb] text-[#b45309]" : "border-sky-200 bg-sky-50 text-sky-700")}>
                        <Ic i={drafts ? "mdi:square-edit-outline" : "mdi:clock-outline"} size={15} /> {moved && !drafts && !i ? "Fri, Dec 11, 8:30 AM" : when}
                      </span>
                      <span className={cn("flex items-center gap-1 rounded-full border px-2.5 py-0.5", group ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-slate-50 text-slate-700")}>
                        <Ic i={group ? "mdi:pound" : "mdi:account-outline"} size={15} /> {group ? "Group" : "DMs"}
                      </span>
                    </span>
                    <span className="mt-2 block text-[17px] font-bold text-slate-900">{to}</span>
                    <span className="block text-[15.5px] text-slate-600">{text}</span>
                  </span>
                  <span className="flex gap-2">
                    {[
                      ...(drafts ? [] : [["mdi:send", "border-emerald-300 bg-emerald-50 text-emerald-700"]]),
                      ["mdi:clock-outline", "border-sky-300 bg-sky-50 text-sky-700"],
                      ["mdi:pencil-outline", "border-indigo-300 bg-indigo-50 text-indigo-600"],
                      ["mdi:trash-can-outline", "border-rose-300 bg-rose-50 text-rose-600"],
                    ].map(([icon, look]) => (
                      <Tap key={icon} on={step === 3 && !i && icon === "mdi:clock-outline"} className={cn("grid h-10 w-10 place-items-center rounded-xl border", look)}>
                        <Ic i={icon} size={20} />
                      </Tap>
                    ))}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </AppWindow>
      ) : (
        <ChatPage
          chats={CHATS}
          open={TEAM}
          head={<Head group={TEAM} sub="6 members · 1 online" />}
          writer={
            <Writer
              press={step === 0 ? "later" : undefined}
              top={
                <>
                  {step === 2 ? (
                    <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-2 flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-[15.5px] text-slate-700">
                      <Ic i="mdi:clock-outline" size={20} /> 1 message scheduled to be sent.
                      <span className="relative font-semibold text-[#0f4c81]">
                        See all scheduled messages <Hand on />
                      </span>
                    </motion.span>
                  ) : null}
                  <Open on={step === 1} origin="bottom right" className="right-4 bottom-[64px] w-[280px] py-2">
                    <span className="block px-5 py-1.5 text-[13.5px] font-medium tracking-wide text-slate-600 uppercase">Schedule message</span>
                    {["In 1 hour", "Tomorrow at 9:00 AM", "Monday at 9:00 AM", "Custom time"].map((when, i) => (
                      <span key={when} className={cn("relative block px-5 py-2 text-[16.5px]", i === 1 && "bg-[#e1f0fc]", i === 3 && "mt-1 border-t border-gray-200")}>
                        {when}
                        <Hand on={step === 1 && i === 1} className="left-[80%]" />
                      </span>
                    ))}
                  </Open>
                </>
              }
            >
              {step === 0 ? <Typing text={HELLO} speed={18} /> : step === 1 ? HELLO : undefined}
            </Writer>
          }
        >
          <Bubble who={kabir} time="11:12 PM">Everything is ready for tomorrow</Bubble>
          <Bubble who={arjun} me time="11:15 PM" ticks="seen">Great work today! 👏</Bubble>
          <Bubble who={neha} time="11:20 PM">Good night everybody 🌙</Bubble>
        </ChatPage>
      )}
      <Modal
        on={step === 4 || step === 5}
        title="Edit schedule"
        foot={
          <>
            <span className={QUIET}>Cancel</span>
            <Tap on={step === 5} className={MAIN}>Update schedule</Tap>
          </>
        }
      >
        <span className="flex gap-4">
          <Field label="Date" need icon="mdi:calendar-month-outline">11 Dec 2026</Field>
          <Field label="Time" need icon="mdi:clock-outline" hot={step === 4} over={<Times on={step === 4} pick="8:30 AM" />}>{step === 4 ? "9:00 AM" : "8:30 AM"}</Field>
        </span>
      </Modal>
      <Toast on={step === 6}>Schedule updated</Toast>
    </Explained>
  );
}
