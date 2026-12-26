"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CallTile, Folding, Mouse, PEOPLE, Reply, ThreadSide } from "../../connect/appKit";
import type { BoardProps } from "../../messaging/boardKit";
import { Btn, DayGroup, DaySide, Hand, Ic, MeetCall, MeetCard, MeetPage, Month, Pop, SPRING, Toast, Told, type Meeting } from "./meetParts";
import { DOTS, List } from "./planScreens";

const { arjun, priya, neha, rahul } = PEOPLE;
const DEMO: Meeting = { title: "Client demo", time: "2:30 PM", min: 45, host: "Arjun Nair (You)", agenda: "See the new build", people: [["Priya Shah", "yes"], ["Neha Patel", "yes"], ["Rahul Mehta", "mail"]] };

const TODAY_DOTS = { ...DOTS, 22: [["11:00 AM", "Design review", "ended"], ["2:30 PM", "Client demo"]] } as const;

/** What somebody else has on their screen. */
function Theirs({ who, children }: { who: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl bg-[#fff] shadow-lg">
      <span className="flex h-[48px] shrink-0 items-center justify-center bg-[#14243a] text-[17px] font-semibold text-[#fff]">{who}</span>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

const Go = ({ press = false, children }: { press?: boolean; children: ReactNode }) => (
  <span className="relative rounded-md bg-[#0068b8] px-3 py-1 text-[15px] font-semibold text-[#fff]">
    {children}
    <Hand on={press} />
  </span>
);
export const ALERT_TIMES = [1500, 2500, 2500, 2900, 3600] as const;
/** Ten minutes before the start: the host's alert, then what the team and a guest get. */
export function AlertScreen({ step }: BoardProps) {
  return (
    <Told guide={["The host is reminded", "Start it from there", "The team is told too", "Guests get an email"]} at={[0, 0, 1, 2, 3][step]}>
      {step < 3 ? (
        <MeetPage view="Calendar" upcoming={2} over={<Toast on={step === 1} icon="📅" action={<Go press={step === 1}>Start</Go>}>“Client demo” is starting in 10 minutes. Click to start.</Toast>}>
          <Month day={22} today={22} dots={TODAY_DOTS} />
          <DaySide day="Tuesday, December 22" count={2}>
            <MeetCard meeting={{ title: "Design review", kind: "ended", time: "11:01 AM – 11:28 AM", min: 27, host: "Priya Shah" }} />
            <MeetCard meeting={DEMO} open={step === 2}>
              <Btn icon="mdi:video" wide press={step === 2}>Start meeting</Btn>
            </MeetCard>
          </DaySide>
        </MeetPage>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full gap-5 bg-[#dfe7f0] p-5">
          <Theirs who="What Priya sees in Connect">
            <div className="px-5 pt-[132px]">
              <MeetCard zoom={1.1} meeting={{ ...DEMO, host: "Arjun Nair", agenda: undefined, people: [["Priya Shah", "yes", true], ["Neha Patel", "yes"]] }} open>
                <span className="flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-[14.5px] font-medium text-[#0068b8]">
                  <Ic i="mdi:account-clock-outline" size={19} /> Waiting for the host to start this meeting
                </span>
              </MeetCard>
            </div>
            <motion.span initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...SPRING, delay: 0.3 }} className="absolute inset-x-5 top-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-[#fff] px-4 py-3 text-[16px] leading-snug font-medium shadow-xl">
              <span className="text-[24px]">📅</span> “Client demo” is starting in 10 minutes. You can join once the host starts it.
              <Go>View</Go>
            </motion.span>
          </Theirs>
          <Theirs who="What Rahul, a guest, gets by email">
            <Pop on={step === 4} from="below" delay={0.2} className="flex h-full flex-col px-6 py-5 leading-snug">
              <span className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e1f0fc]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/connect-mark.webp" alt="" className="h-7 w-auto" />
                </span>
                <span>
                  <span className="block text-[17px] font-semibold">Your Connect meeting starts soon: Client demo</span>
                  <span className="block text-[14.5px] text-slate-600">To rahul@client.com · 2:20 PM</span>
                </span>
              </span>
              <span className="mt-4 text-[17px]">Dear Rahul,</span>
              <span className="mt-2 text-[17px]">Your Connect meeting starts in about 10 minutes. Use the button below and verify with the code we email you; you will join as soon as the host starts.</span>
              <span className="mt-4 block rounded-xl bg-slate-50 px-4 py-3 text-[16px] ring-1 ring-slate-200">
                <b>Client demo</b>
                <span className="block text-slate-600">Tuesday, 22 December · 2:30 PM · 45 min</span>
                <span className="block text-slate-600">Hosted by Arjun Nair</span>
              </span>
              <span className="mt-5 self-start rounded-lg bg-[#0078d4] px-7 py-2.5 text-[17px] font-semibold text-[#fff]">Join Meeting</span>
            </Pop>
          </Theirs>
        </motion.div>
      )}
    </Told>
  );
}

const Tile = ({ on, children }: { on: boolean; children: ReactNode }) => (
  <Pop on={on} className="grid min-h-0 min-w-0">
    {children}
  </Pop>
);
export const LIVE_TIMES = [2300, 2200, 1500, 2600, 2300, 3200] as const;
/** The card of a meeting before, while and after it starts, with the call it opens. */
export function LiveScreen({ step }: BoardProps) {
  const live = step >= 2;
  const meeting: Meeting = live ? { ...DEMO, kind: "active", left: "43 min left", people: [["Priya Shah", "in"], ["Neha Patel", "in"], ["Rahul Mehta", "in"]] } : DEMO;
  return (
    <Told guide={["Start the meeting", "Everyone joins the call", "See the time left", "Copy the link"]} at={[0, 0, 1, 1, 2, 3][step]}>
      <MeetPage view="Upcoming" upcoming={3} over={<Toast on={step === 5}>Meeting link copied to clipboard</Toast>}>
        <List filter="All Upcoming">
          <DayGroup day="Today" count={2}>
            <span className="grid grid-cols-[1.35fr_1fr] items-start gap-4">
              <MeetCard
                meeting={{ ...meeting, agenda: undefined }}
                open
                foot={live ? <><Btn kind="line" small icon="mdi:link-variant" press={step === 4}>Copy link</Btn><span className="flex-1" /><Btn kind="soft" small icon="mdi:account-switch-outline">Hand over</Btn></> : <><span className="flex-1" /><Btn kind="line" small icon="mdi:pencil-outline">Edit</Btn><Btn kind="soft" small icon="mdi:account-switch-outline">Hand over</Btn><Btn kind="red" small icon="mdi:close-circle-outline">Cancel</Btn></>}
              >
                {live ? (
                  <span className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[14.5px] font-medium text-emerald-900">
                    <span className="flex items-center gap-2"><Ic i="mdi:check-circle" size={19} className="text-emerald-600" /> You&apos;re in this meeting</span>
                    <Btn kind="line" small icon="mdi:arrow-expand">Open call</Btn>
                  </span>
                ) : step ? (
                  <Btn icon="mdi:video" wide press>Start meeting</Btn>
                ) : (
                  <Btn kind="off" icon="mdi:clock-outline" wide>Start available from Dec 22, 2026, 2:15 PM</Btn>
                )}
              </MeetCard>
              <MeetCard meeting={{ title: "Team talk", time: "5:00 PM", min: 15, host: "Neha Patel" }} />
            </span>
          </DayGroup>
        </List>
      </MeetPage>
      <Folding on={step === 2 || step === 3}>
        <MeetCall title="Meeting · Client demo" time={step < 3 ? "00:04" : "01:32"} count={step < 3 ? 1 : 4}>
          <div className={cn("grid h-full gap-4", step < 3 ? "grid-cols-1" : "grid-cols-2 grid-rows-2")}>
            <CallTile who={arjun} you host talking room="office" />
            {step < 3 ? null : [priya, neha, rahul].map((who, i) => <Tile key={who.name} on><CallTile who={who} room={(["study", "home", "beach"] as const)[i]} /></Tile>)}
          </div>
        </MeetCall>
      </Folding>
    </Told>
  );
}

const CODE = [..."482916"];
export const GUEST_TIMES = [2300, 3000, 2600, 2400, 3500] as const;
/** The page a guest gets with the link: invitation, code, camera check, waiting room, and in. */
export function GuestScreen({ step }: BoardProps) {
  const waiting = step === 3;
  return (
    <Told guide={["Open the invitation", "Type the email code", "Check camera and mic", "Wait for the host"]} at={Math.min(step, 3)}>
      <div className="flex h-full flex-col bg-[#f3f6fa]">
        <span className="flex h-[54px] shrink-0 items-center gap-2.5 border-b border-slate-200 bg-[#fff] px-6 text-[18px] font-semibold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/connect-mark.webp" alt="" className="h-8 w-auto" /> Connect
          <span className="ml-auto flex items-center gap-1.5 text-[14.5px] font-medium text-slate-600"><Ic i="mdi:shield-check-outline" size={19} className="text-emerald-700" /> Secure guest page</span>
        </span>
        <div className="relative grid min-h-0 flex-1 place-items-center">
          {step === 0 ? (
            <Card>
              <When />
              <span className="mt-4 block"><Btn icon="mdi:shield-check-outline" wide press>Verify &amp; Join Meeting</Btn></span>
              <span className="mt-3 flex justify-center gap-1.5 text-[14px] text-slate-600"><Ic i="mdi:lock-outline" size={17} /> Only the invited email can join.</span>
            </Card>
          ) : step === 1 ? (
            <Card>
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#e1f0fc] text-[#0078d4]"><Ic i="mdi:email-check-outline" size={31} /></span>
              <span className="mt-2 block text-center text-[21px] font-semibold">Check your email</span>
              <span className="block text-center text-[15.5px] leading-snug text-slate-600">We sent a 6-digit code to <b className="text-slate-800">ra•••@client.com</b></span>
              <span className="mt-4 flex justify-center gap-2.5">
                {CODE.map((digit, i) => (
                  <span key={i} className="grid h-[58px] w-[48px] place-items-center rounded-xl border-2 border-[#0078d4]/60 text-[26px] font-semibold">
                    <motion.span initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 + i * 0.16 }}>{digit}</motion.span>
                  </span>
                ))}
              </span>
              <span className="mt-4 mb-1 block text-[14.5px] font-medium">Your Display Name</span>
              <span className="mb-4 block rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-[16px]">Rahul Mehta</span>
              <Btn wide>Verify &amp; continue</Btn>
            </Card>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex w-[960px] items-start gap-7 rounded-2xl border border-slate-200 bg-[#fff] p-7 shadow-sm">
              <div className="w-[540px] shrink-0">
                <span className="grid h-[304px]">
                  <CallTile who={rahul} room="office" talking={!waiting} />
                </span>
                <span className="mt-4 flex justify-center gap-3">
                  {["mdi:microphone", "mdi:video", "mdi:image-filter-center-focus", "mdi:cog-outline"].map((icon, i) => (
                    <span key={icon} className={cn("grid h-[50px] w-[50px] place-items-center rounded-full border", i < 2 ? "border-transparent bg-[#0078d4] text-[#fff]" : "border-slate-300 text-slate-700")}><Ic i={icon} size={25} /></span>
                  ))}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <When compact />
                <span className="mt-3 flex items-center gap-1.5 text-[14.5px] font-medium text-emerald-800"><Ic i="mdi:check-decagram" size={20} /> Email verified · joining as <b>Rahul</b></span>
                <span className="mt-4 block">
                  {waiting ? (
                    <motion.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-start gap-3 rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-3.5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f59e0b] text-[#fff]"><Ic i="mdi:account-clock-outline" size={25} /></span>
                      <span className="text-[15px] leading-snug text-slate-700">
                        <b className="block text-[15.5px] text-[#78350f]">Waiting for Host</b>
                        The host hasn&apos;t started yet. You&apos;ll join automatically when they do.
                      </span>
                    </motion.span>
                  ) : (
                    <Btn icon="mdi:door-open" wide press={step === 2}>Enter Waiting Room</Btn>
                  )}
                </span>
              </div>
            </motion.div>
          )}
          <Pop on={step === 1} from="right" delay={0.25} className="absolute top-6 right-6 flex w-[258px] items-center gap-3 rounded-2xl border border-slate-200 bg-[#fff] p-3.5 shadow-xl">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fef3c7] text-[#92400e]"><Ic i="mdi:email-outline" size={25} /></span>
            <span className="text-[14.5px] leading-snug text-slate-600">New email: your code is <b className="block text-[20px] tracking-[0.12em] text-slate-900">482 916</b></span>
          </Pop>
        </div>
      </div>
      <Folding on={step === 4}>
        <MeetCall title="Meeting · Client demo" time="00:06" count={3}>
          <div className="grid h-full grid-cols-3 gap-4">
            <CallTile who={arjun} host talking room="office" />
            <CallTile who={priya} room="study" />
            <CallTile who={rahul} you room="beach" />
          </div>
        </MeetCall>
        <Toast on={step === 4}>The host started the meeting. You&apos;re in!</Toast>
      </Folding>
    </Told>
  );
}

const Card = ({ children }: { children: ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-[500px] rounded-2xl border border-slate-200 bg-[#fff] px-9 py-6 shadow-sm">{children}</motion.div>
);
const When = ({ compact = false }: { compact?: boolean }) => (
  <span className={cn("block", !compact && "text-center")}>
    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-0.5 text-[14px] font-semibold text-sky-800 ring-1 ring-sky-200"><span className="h-2 w-2 rounded-full bg-sky-500" /> Scheduled</span>
    <span className={cn("mt-2 block font-semibold", compact ? "text-[22px]" : "text-[27px]")}>Client demo</span>
    <span className="block text-[15.5px] text-slate-600">Hosted by <b className="text-slate-800">Arjun Nair</b></span>
    <span className="mt-3 block rounded-2xl bg-slate-50 px-3 py-1 text-left ring-1 ring-slate-200">
      {[["mdi:calendar-clock", "Tue, 22 Dec · 2:30 – 3:15 PM"], ...(compact ? [] : [["mdi:email-outline", "Invitation sent to: ra•••@client.com"]])].map(([icon, text]) => (
        <span key={icon} className="flex items-center gap-3 py-2 text-[15.5px] font-medium">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-50 text-[#0078d4] ring-1 ring-sky-100"><Ic i={icon} size={20} /></span> {text}
        </span>
      ))}
    </span>
  </span>
);

const FLY = ["👏", "🎉", "❤️", "👍", "👏"];
export const TOOLS_TIMES = [1800, 2300, 2500, 3000, 3400] as const;
/** The call of the meeting: a shared screen, a line drawn on it, the chat beside it, and hands and emoji. */
export function ToolsScreen({ step }: BoardProps) {
  const shared = step >= 1;
  const chat = step === 3;
  return (
    <Told guide={["See a shared screen", "Draw on it together", "Chat beside it", "Raise a hand or react"]} at={[0, 0, 1, 2, 3][step]}>
      <MeetCall
        title="Meeting · Client demo"
        time={["12:04", "12:31", "12:58", "13:20", "13:46"][step]}
        count={4}
        draws={shared}
        spot={([undefined, "draw", "thread", undefined, "react"] as const)[step]}
        open={([undefined, undefined, "draw", "thread", "react"] as const)[step]}
        side={
          <motion.div initial={false} animate={{ width: chat ? 380 : 0 }} transition={{ duration: 0.35 }} className="h-full shrink-0 overflow-hidden">
            <ThreadSide>
              <Reply who={neha} time="2:42 PM">Here is the link: connect.example/build</Reply>
              <Reply who={rahul} time="2:43 PM">Can we have this in blue?</Reply>
              <Reply who={arjun} me time="2:43 PM">Yes, we will change it today 👍</Reply>
            </ThreadSide>
          </motion.div>
        }
        float={
          <span className="absolute inset-0 z-10 overflow-hidden">
            {step === 4 ? FLY.map((emoji, i) => (
              <motion.span key={i} initial={{ y: 0, opacity: 0 }} animate={{ y: -380, opacity: [0, 1, 1, 0] }} transition={{ duration: 2.4, delay: 1 + i * 0.28 }} className="absolute bottom-[80px] text-[46px]" style={{ left: `${38 + i * 6}%` }}>{emoji}</motion.span>
            )) : null}
          </span>
        }
      >
        <div className="flex h-full gap-4">
          {shared ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={SPRING} className="relative min-w-0 flex-1 overflow-hidden rounded-2xl bg-[#fff] p-7 text-slate-800">
              <span className="block text-[27px] font-bold">The new build</span>
              <span className="mt-4 grid grid-cols-2 gap-5">
                {[["Orders", "#0078d4", [40, 62, 55, 84, 96]], ["Visitors", "#10b981", [30, 44, 70, 64, 88]]].map(([name, colour, bars]) => (
                  <span key={name as string} className="block rounded-2xl border border-slate-200 p-4 text-[18px] font-semibold">
                    {name as string}
                    <span className="mt-3 flex h-[150px] items-end gap-2.5">
                      {(bars as number[]).map((high, i) => <span key={i} className="flex-1 rounded-t-md" style={{ height: `${high}%`, background: colour as string }} />)}
                    </span>
                  </span>
                ))}
              </span>
              <svg viewBox="0 0 700 420" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <motion.path d="M300 120C240 90 225 330 285 345C345 350 352 130 292 118" fill="none" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" initial={false} animate={{ pathLength: step >= 2 ? 1 : 0, opacity: step >= 2 ? 1 : 0 }} transition={{ duration: 1 }} />
              </svg>
              <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-[#000]/75 px-3 py-1 text-[15px] font-medium text-[#fff]"><Ic i="mdi:monitor-share" size={19} /> Priya is sharing</span>
            </motion.div>
          ) : null}
          <div className={cn("grid gap-3", shared ? "w-[210px] shrink-0 grid-rows-3" : "w-full grid-cols-2 grid-rows-2")}>
            {(shared ? [priya, rahul, arjun] : [priya, neha, rahul, arjun]).map((who) => (
              <CallTile key={who.name} who={who} small={shared} you={who === arjun} talking={who === priya} hand={who === rahul && step === 4} room={shared ? undefined : who === priya ? "study" : who === neha ? "home" : who === rahul ? "beach" : "office"} />
            ))}
          </div>
        </div>
      </MeetCall>
    </Told>
  );
}

const MORE = [5, 10, 15, 30];
export const TIME_TIMES = [1700, 2400, 2400, 2300, 3300] as const;
/** The strip that warns the host in the last five minutes, and its "+ Time" menu. */
export function TimeScreen({ step }: BoardProps) {
  const warned = step === 1 || step === 2;
  return (
    <Told guide={["A warning 5 min before", "Press + Time", "Nobody has to leave"]} at={[0, 0, 1, 2, 2][step]}>
      <div className="flex h-full flex-col bg-[#202124]">
        <motion.div initial={false} animate={{ height: warned ? 50 : 0 }} transition={{ duration: 0.35 }} className="relative z-40 shrink-0 bg-[#f59e0b] text-[16.5px] font-bold text-gray-950">
          <motion.span initial={false} animate={{ opacity: warned ? 1 : 0 }} className="flex h-[50px] items-center justify-center gap-2.5 whitespace-nowrap">
            <Ic i="mdi:alert-circle" size={22} /> Reminder: This meeting will automatically end in {step === 2 ? "4:56" : "5:00"} (30-minute limit).
            <span className="relative ml-1 flex items-center gap-1 rounded-full bg-gray-950 px-3.5 py-1 text-[15.5px] text-[#fcd34d]">
              <Ic i="mdi:plus" size={18} /> Time
              <Mouse on={step === 1} />
              <Pop on={step === 2} className="absolute top-[42px] right-0 w-[320px] rounded-xl border border-[#fff]/15 bg-[#2a2d31] p-2 text-left font-medium text-[#fff] shadow-2xl">
                <span className="block px-2.5 py-1 text-[14px] whitespace-normal text-[#fff]/75">Extend this meeting · up to 30 more min (60 min max)</span>
                {MORE.map((more) => (
                  <span key={more} className={cn("relative flex justify-between rounded-lg px-2.5 py-2 text-[17px]", more === 15 && "bg-[#fff]/15")}>
                    +{more} minutes <span className="text-[14.5px] text-[#fff]/70">{30 + more} min total</span>
                    <Hand on={step === 2 && more === 15} />
                  </span>
                ))}
              </Pop>
            </span>
          </motion.span>
        </motion.div>
        <div className="relative min-h-0 flex-1">
          <MeetCall title="Meeting · Client demo" time={["24:41", "25:00", "25:04", "25:09", "31:20"][step]} count={4}>
            <div className="grid h-full grid-cols-2 grid-rows-2 gap-4">
              <CallTile who={arjun} you host room="office" />
              <CallTile who={priya} talking room="study" />
              <CallTile who={neha} room="home" />
              <CallTile who={rahul} room="beach" />
            </div>
          </MeetCall>
          <Toast on={step === 3}>Meeting extended by 15 minutes</Toast>
          <Pop on={step === 4} className="absolute inset-x-0 top-[86px] z-30 mx-auto flex w-max items-center gap-2.5 rounded-full bg-[#fff] px-5 py-2.5 text-[17px] font-semibold text-slate-900 shadow-xl">
            <Ic i="mdi:timer-outline" size={23} className="text-emerald-600" /> Past 30 minutes, and everybody is still here
          </Pop>
        </div>
      </div>
    </Told>
  );
}
