"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Face, full, PEOPLE } from "../../connect/appKit";
import type { BoardProps } from "../../messaging/boardKit";
import { Caret, Come, Typing } from "../../messaging/screens/chatParts";
import { Box, Btn, DateTile, DayGroup, DaySide, Field, FormPage, Hand, Ic, MeetCard, MeetPage, Month, Pop, Toast, Told, type Meeting } from "./meetParts";

const { priya, neha, kabir, meera } = PEOPLE;

const ROUGH = "show build, answer questions";
const CLEAN = ["1. See the new build", "2. Answer their questions"];
const TEAM = [[priya, "Marketing", 3], [neha, "Design", 4], [kabir, "Sales", 9], [meera, "Support", 9]] as const;
export const PLAN_TIMES = [2300, 2300, 2300, 1700, 1700, 2500, 2500, 3200] as const;
/** The form a meeting is planned with: details, participants, review. */
export function PlanScreen({ step }: BoardProps) {
  const page = step < 3 ? 0 : step < 6 ? 1 : 2;
  const better = step >= 2;
  const invited = step < 4 ? 0 : step === 4 ? 1 : 3;
  return (
    <Told guide={["Fill in the details", "Choose who comes", "Check it and send"]} at={page}>
      <FormPage
        at={page}
        over={<Toast on={step === 7}>Meeting scheduled — invites sent</Toast>}
        foot={
          page === 2 ? (
            <Btn icon="mdi:calendar-check-outline" press={step === 6}>Schedule meeting</Btn>
          ) : (
            <Btn press={step === 2 || step === 5}>
              Next <Ic i="mdi:arrow-right" size={19} />
            </Btn>
          )
        }
      >
        {page === 0 ? (
          <div className="flex gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <Box title="About the meeting">
                <Field label="Title" live={step === 0}>{step ? "Client demo" : <Typing text="Client demo" speed={90} />}</Field>
                <span className="mt-2.5 mb-1 flex items-center justify-between text-[14px] font-medium text-slate-900">
                  Description
                  <span className="relative flex items-center gap-1 rounded-lg bg-[#efe9fd] px-2.5 py-0.5 text-[14px] font-semibold text-[#5b33b0]">
                    <Ic i="mdi:creation" size={17} /> AI
                    <Hand on={step === 1} />
                  </span>
                </span>
                <span className={cn("block h-[70px] rounded-md border px-3 py-2 text-[15.5px] leading-snug whitespace-pre-line", step === 1 ? "border-[#0078d4]" : "border-gray-300")}>
                  {better ? <Pop on>{CLEAN.join("\n")}</Pop> : step === 1 ? <Typing text={ROUGH} /> : <span className="text-slate-500">Optional agenda: topics, links, what to prepare</span>}
                </span>
              </Box>
              <Box title="Date & time">
                <span className="flex gap-3">
                  <Field label="Date" icon="mdi:calendar-outline">22 Dec 2026</Field>
                  <Field label="Time" icon="mdi:clock-outline">2:30 PM</Field>
                  <Field label="Duration" icon="mdi:timer-outline">45 minutes</Field>
                </span>
              </Box>
            </div>
            <Box className="w-[300px] self-start">
              <span className="mb-3 flex items-center gap-1.5 text-[13px] font-semibold tracking-wide text-slate-600 uppercase">
                <Ic i="mdi:eye-outline" size={17} /> Preview
              </span>
              <span className="flex gap-3.5">
                <DateTile />
                <span className="leading-snug">
                  <span className={cn("block text-[18px] font-semibold", !step && "text-slate-500")}>{step ? "Client demo" : "Meeting title"}</span>
                  <span className="block text-[15px]">2:30 PM – 3:15 PM</span>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#eaf5fe] px-2 text-[13.5px] font-semibold text-[#0068b8]">
                    <Ic i="mdi:timer-outline" size={15} /> 45 min
                  </span>
                </span>
              </span>
              <span className="mt-4 block border-t border-gray-200 pt-3 text-[13px] font-semibold text-slate-600 uppercase">Agenda</span>
              <span className="mt-1 block h-[48px] text-[15.5px] leading-snug whitespace-pre-line text-slate-700">{better ? CLEAN.join("\n") : "No agenda yet"}</span>
              <span className="mt-3 flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 text-[14px] text-slate-600">
                <Ic i="mdi:account-group-outline" size={18} className="text-[#0068b8]" /> Participants come next
              </span>
            </Box>
          </div>
        ) : page === 1 ? (
          <div className="flex flex-col gap-3">
            <Invited count={invited} />
            <div className="flex gap-3">
              <span className="block min-w-0 flex-1 rounded-2xl border border-gray-200 bg-[#fff]">
                <span className="flex items-center gap-2 border-b border-gray-200 px-4 py-2.5 text-[15.5px] font-semibold">
                  <Ic i="mdi:account-group-outline" size={20} className="text-[#0068b8]" /> Team
                  <span className="ml-auto flex h-[34px] w-[270px] items-center gap-2 rounded-lg border border-gray-300 px-3 text-[14.5px] font-normal text-slate-500">
                    <Ic i="mdi:magnify" size={18} /> Search by name or email…
                  </span>
                </span>
                <span className="grid grid-cols-2 gap-2 p-3">
                  {TEAM.map(([who, role, from]) => {
                    const added = step > from || (step >= 5 && from < 9);
                    return (
                      <span key={who.name} className={cn("relative flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors duration-300", added ? "border-[#0068b8]/40 bg-[#eaf5fe]" : "border-gray-200")}>
                        <Face who={who} size={42} />
                        <span className="min-w-0 flex-1 leading-tight">
                          <span className="block truncate text-[15.5px] font-medium">{full(who)}</span>
                          <span className="block text-[13.5px] text-slate-600">{role}</span>
                        </span>
                        <span className={cn("rounded-full px-2.5 text-[13.5px] font-semibold", added ? "bg-[#0068b8] text-[#fff]" : "bg-gray-100 text-slate-600")}>{added ? "Added" : "Add"}</span>
                        <Hand on={step === from} className="left-[84%]" />
                      </span>
                    );
                  })}
                </span>
              </span>
              <span className="block w-[310px] rounded-2xl border border-gray-200 bg-[#fff]">
                <span className="flex items-center gap-2 border-b border-gray-200 px-4 py-3 text-[15.5px] font-semibold">
                  <Ic i="mdi:email-fast-outline" size={20} className="text-[#d97706]" /> Outside guests
                  {step >= 5 ? <span className="ml-auto rounded-full bg-[#fef3c7] px-2 text-[13px] text-[#78350f]">1</span> : null}
                </span>
                <span className="flex flex-col gap-2 p-3">
                  <span className="flex gap-2">
                    <Field>{step >= 5 ? "" : step === 4 ? "Rahul" : <span className="text-slate-500">First name</span>}</Field>
                    <Field>{step >= 5 ? "" : step === 4 ? "Mehta" : <span className="text-slate-500">Last name</span>}</Field>
                  </span>
                  <Field live={step === 4}>{step === 4 ? <Typing text="rahul@client.com" speed={45} /> : <span className="text-slate-500">guest@example.com</span>}</Field>
                  <Btn kind="blue" icon="mdi:plus" wide>Add guest</Btn>
                  <span className="text-[13px] leading-snug text-slate-600">They get an email with their own link and confirm with a one-time code (OTP).</span>
                </span>
              </span>
            </div>
          </div>
        ) : (
          <div className="flex gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <Box className="[background:linear-gradient(135deg,#eef7fe,#fff)]">
                <span className="flex gap-4">
                  <DateTile big />
                  <span className="min-w-0 flex-1 leading-snug">
                    <span className="flex justify-between text-[21px] font-semibold">Client demo <Change /></span>
                    <span className="mt-1 flex items-center gap-1.5 text-[15.5px] font-medium">
                      <Ic i="mdi:clock-outline" size={18} className="text-[#0068b8]" /> Tuesday, 22 December 2026 · 2:30 PM – 3:15 PM
                    </span>
                    <span className="mt-1 block text-[14px] text-slate-600">45 min · Asia/Kolkata (IST)</span>
                  </span>
                </span>
              </Box>
              <Box title="Agenda" right={<Change />}>
                <span className="block text-[15.5px] leading-snug whitespace-pre-line">{CLEAN.join("\n")}</span>
              </Box>
              <Invited count={3} review />
            </div>
            <div className="flex w-[320px] flex-col gap-3">
              <Box title="Ready to send">
                {["Title added", "22 Dec at 2:30 PM (IST)", "3 people invited"].map((text) => (
                  <span key={text} className="mt-1 flex items-center gap-2 text-[15.5px]">
                    <Ic i="mdi:check-circle" size={20} className="text-emerald-600" /> {text}
                  </span>
                ))}
              </Box>
              <Box title="What happens next">
                {[["mdi:bell-ring-outline", "Your team gets an invite and a notification in Connect."], ["mdi:email-fast-outline", "Guests get an email with their own join link and a one-time code."], ["mdi:calendar-edit", "You can edit or cancel it any time before it starts."]].map(([icon, text]) => (
                  <span key={icon} className="mt-2 flex items-start gap-2.5 text-[14.5px] leading-snug">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eaf5fe] text-[#0068b8]"><Ic i={icon} size={18} /></span> {text}
                  </span>
                ))}
              </Box>
            </div>
          </div>
        )}
      </FormPage>
    </Told>
  );
}

export const Change = () => (
  <span className="flex items-center gap-1 text-[14px] font-semibold text-[#0068b8]">
    <Ic i="mdi:pencil-outline" size={16} /> Change
  </span>
);

export function Invited({ count, review = false }: { count: number; review?: boolean }) {
  const team = Math.min(count, 2);
  return (
    <Box className="h-[104px]">
      <span className="flex items-center gap-2 text-[15.5px] font-semibold">
        Invited <span className="rounded-full bg-[#eaf5fe] px-2 text-[13.5px] text-[#0068b8]">{count} / 100</span>
        <span className="text-[14px] font-normal text-slate-600">{team} from your team · {count - team} {count - team === 1 ? "guest" : "guests"} · you are the host</span>
        {review ? <span className="ml-auto"><Change /></span> : null}
      </span>
      {count ? (
        <span className="mt-2.5 flex gap-2">
          {[priya, neha].slice(0, team).map((who) => (
            <span key={who.name} className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 py-0.5 pr-3 pl-1 text-[15px] font-medium">
              <Face who={who} size={30} /> {full(who)}
            </span>
          ))}
          {count > 2 ? (
            <Come on>
              <span className="flex h-[36px] items-center gap-1.5 rounded-full border border-[#fde68a] bg-[#fffbeb] pr-3 pl-1 text-[15px] font-medium text-[#451a03]">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#fde68a]"><Ic i="mdi:email-outline" size={16} /></span> Rahul Mehta
              </span>
            </Come>
          ) : null}
        </span>
      ) : (
        <span className="mt-2.5 flex items-center gap-2 rounded-xl border border-dashed border-gray-400 px-3 py-1.5 text-[14.5px] text-slate-600">
          <Ic i="mdi:gesture-tap" size={18} className="text-[#0068b8]" /> Tap people below to invite them, or add a guest by email.
        </span>
      )}
    </Box>
  );
}

const DEMO: Meeting = { title: "Client demo", time: "2:30 PM", min: 45, host: "Arjun Nair (You)", agenda: "See the new build", people: [["Priya Shah", "yes"], ["Kabir Khan", "no"], ["Meera Iyer", "wait"], ["Rahul Mehta", "mail"]] };
const REVIEW: Meeting = { title: "Design review", time: "11:00 AM", min: 30, host: "Priya Shah", agenda: "Pick the new colours" };
export const DOTS = {
  3: [["10:00 AM", "Kick-off", "ended"]], 9: [["4:00 PM", "Budget", "ended"]], 14: [["9:30 AM", "Weekly sync", "ended"]], 17: [["3:00 PM", "Hiring", "ended"]],
  22: [["11:00 AM", "Design review", "pending"], ["2:30 PM", "Client demo"]], 24: [["10:00 AM", "Year plan"]],
} as const;
const FIND_DOTS = { ...DOTS, 23: [["9:30 AM", "Weekly sync"], ["5:00 PM", "Demo practice", "pending"]], 24: [] } as const;
const OPEN_DOTS = { ...DOTS, 22: [["11:00 AM", "Design review"], ["2:30 PM", "Client demo"]] } as const;
export const CALENDAR_TIMES = [1900, 1900, 2300, 1900, 2900, 3000] as const;
/** The month with a day open beside it: an invite is answered there, and a card shows what everybody answered. */
export function CalendarScreen({ step }: BoardProps) {
  const answered = step >= 3;
  const list = step === 5;
  const review: Meeting = { ...REVIEW, kind: answered ? "scheduled" : "pending", people: [["Arjun Nair", answered ? "yes" : "wait", true], ["Neha Patel", "yes"]] };
  return (
    <Told guide={["Click a day", "Accept or decline", "See every reply", "Or see it as a list"]} at={[0, 1, 1, 2, 2, 3][step]}>
      <MeetPage view={list ? "Upcoming" : "Calendar"} press={step === 4 ? "Upcoming" : undefined} pending={answered ? 0 : 1} upcoming={3} over={<Toast on={step === 3}>Meeting accepted</Toast>}>
        {list ? (
          <List filter="All Upcoming">
            <DayGroup day="Tomorrow" count={2}>
              <span className="grid grid-cols-3 gap-3">
                <MeetCard meeting={review} />
                <MeetCard meeting={DEMO} />
              </span>
            </DayGroup>
            <DayGroup day="Thursday, Dec 24" count={1}>
              <span className="grid grid-cols-3 gap-3">
                <MeetCard meeting={{ title: "Year plan", time: "10:00 AM", min: 60, host: "Neha Patel" }} />
              </span>
            </DayGroup>
          </List>
        ) : (
          <>
            <Month day={step ? 22 : 21} press={step === 0 ? 22 : undefined} dots={answered ? OPEN_DOTS : DOTS} />
            <DaySide day={step ? "Tuesday, December 22" : "Monday, December 21"} count={step ? 2 : 0}>
              {step ? (
                <>
                  <MeetCard meeting={review} open={step === 2} press={step === 1}>
                    <span className="grid grid-cols-2 gap-2">
                      <Btn kind="green" icon="mdi:check" wide small press={step === 2}>Accept</Btn>
                      <Btn kind="red" icon="mdi:close" wide small>Decline</Btn>
                    </span>
                  </MeetCard>
                  <MeetCard meeting={DEMO} open={step >= 3} foot={<><Btn kind="line" small icon="mdi:pencil-outline">Edit</Btn><Btn kind="soft" small icon="mdi:account-switch-outline">Hand over</Btn><Btn kind="red" small>Cancel</Btn></>} />
                </>
              ) : null}
            </DaySide>
          </>
        )}
      </MeetPage>
    </Told>
  );
}

const FILTERS = { Upcoming: ["All Upcoming", "My Hosted", "Pending Invites", "Accepted"], Past: ["All Past", "Completed", "Cancelled", "Overdue"] };
/** The list views: what to show on top, the days below. */
export function List({ past = false, filter, press, children }: { past?: boolean; filter: string; press?: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-slate-50">
      <span className="flex h-[46px] shrink-0 items-center gap-2 border-b border-slate-200 bg-[#fff] px-4 text-[14.5px] font-semibold">
        {FILTERS[past ? "Past" : "Upcoming"].map((name) => (
          <span key={name} className={cn("relative rounded-lg px-3 py-1 transition-colors duration-300", name === filter ? "bg-[#0068b8] text-[#fff]" : "bg-slate-100 text-slate-700")}>
            {name}
            <Hand on={press === name} />
          </span>
        ))}
      </span>
      <div className="flex flex-col gap-3 p-3.5">{children}</div>
    </div>
  );
}

const HITS = [["Client demo", "Dec 22, 2026, 2:30 PM · Arjun Nair"], ["Demo practice", "Dec 23, 2026, 5:00 PM · Neha Patel"], ["First demo", "Nov 18, 2026, 11:00 AM · Priya Shah"]];
const COMING: (Meeting & { day: number })[] = [
  { day: 0, title: "Design review", kind: "pending", time: "11:00 AM", min: 30, host: "Priya Shah" },
  { day: 0, title: "Client demo", time: "2:30 PM", min: 45, host: "Arjun Nair (You)" },
  { day: 1, title: "Weekly sync", time: "9:30 AM", min: 15, host: "Arjun Nair (You)" },
  { day: 1, title: "Demo practice", kind: "pending", time: "5:00 PM", min: 30, host: "Neha Patel" },
];
const GONE: Meeting[] = [
  { title: "Hiring", kind: "ended", time: "3:02 PM – 3:41 PM", min: 39, host: "Arjun Nair (You)" },
  { title: "Price talk", kind: "cancelled", time: "12:00 PM", min: 30, host: "Kabir Khan" },
];
export const FIND_TIMES = [1900, 2100, 2100, 2100, 2100, 3100] as const;
/** A meeting is searched by its name, then the lists are narrowed down. */
export function FindScreen({ step }: BoardProps) {
  const past = step === 5;
  const filter = step === 3 ? "My Hosted" : "Pending Invites";
  const shown = COMING.filter(({ kind, host }) => (step === 3 ? host.includes("You") : kind === "pending"));
  return (
    <Told guide={["Search by name", "Only what you host", "Invites to answer", "Look at past ones"]} at={[0, 0, 1, 1, 2, 3][step]}>
      <MeetPage
        view={past ? "Past" : step < 2 ? "Calendar" : "Upcoming"}
        press={step === 4 ? "Past" : undefined}
        pending={2}
        search={
          step < 2 ? (
            <>
              {step ? <span>demo<Caret /></span> : <Typing text="demo" speed={180} />}
              <Pop on={step === 1} className="absolute top-[42px] right-0 left-0 rounded-xl border border-slate-200 bg-[#fff] py-1 shadow-xl">
                {HITS.map(([title, when], i) => (
                  <span key={title} className={cn("relative flex items-center gap-2.5 px-3 py-2", !i && "bg-sky-50")}>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky-100 text-sky-800"><Ic i="mdi:video-outline" size={20} /></span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-[15.5px] font-semibold">{title}</span>
                      <span className="block truncate text-[13px] text-slate-600">{when}</span>
                    </span>
                    <Hand on={step === 1 && !i} />
                  </span>
                ))}
              </Pop>
            </>
          ) : undefined
        }
      >
        {step < 2 ? (
          <>
            <Month day={21} dots={FIND_DOTS} />
            <DaySide day="Monday, December 21" count={0} />
          </>
        ) : past ? (
          <List past filter="All Past">
            <DayGroup day="Thursday, Dec 17" count={2}>
              <span className="grid grid-cols-3 gap-3">{GONE.map((meeting) => <MeetCard key={meeting.title} meeting={meeting} />)}</span>
            </DayGroup>
            <DayGroup day="Monday, Dec 14" count={1}>
              <span className="grid grid-cols-3 gap-3"><MeetCard meeting={{ title: "Weekly sync", kind: "ended", time: "9:30 AM – 9:44 AM", min: 14, host: "Arjun Nair (You)" }} /></span>
            </DayGroup>
          </List>
        ) : (
          <List filter={step === 2 ? "All Upcoming" : filter} press={step === 2 ? "My Hosted" : step === 3 ? "Pending Invites" : undefined}>
            {["Tomorrow", "Wednesday, Dec 23"].map((day, i) => {
              const meetings = (step === 2 ? COMING : shown).filter((meeting) => meeting.day === i);
              return (
                <DayGroup key={day} day={day} count={meetings.length}>
                  <span className="grid grid-cols-3 gap-3">
                    {meetings.map((meeting) => <Pop key={meeting.title} on><MeetCard meeting={meeting} /></Pop>)}
                  </span>
                </DayGroup>
              );
            })}
          </List>
        )}
      </MeetPage>
    </Told>
  );
}
