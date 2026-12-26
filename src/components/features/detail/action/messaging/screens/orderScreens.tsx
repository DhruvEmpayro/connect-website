"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AppWindow, Pop } from "../../connect/appKit";
import type { BoardProps, Person } from "../boardKit";
import { Bubble, Come, Day, Dim, Emoji, Explained, Face, full, GroupMark, Hand, Head, Ic, Lines, Open, PEOPLE, Switch, Talk, Tap, Tick, Writer, type MenuItem } from "./chatParts";
import { SideHead, SideRow, SideSection, type SectionName, type SideChat } from "./sidebar";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;
const TEAM = "Launch team";
const HOT = "bg-[#e1f0fc]";
const SPRING = { type: "spring", stiffness: 240, damping: 26 } as const;

const MAY = [["Add members", "Add people to this group"], ["Remove members", "Remove normal members (never other admins)"], ["Change group info", "Change the group name and description"], ["Delete members' messages", "Delete any message in the group"], ["Create polls", "Create polls in this group"]];
const GIVEN = [0, 2, 4];
export const CREW_TIMES = [1900, 2700, 2000, 1900, 2900, 3000] as const;
/** The group's own window: an admin with chosen rights, a group where only the host writes, and a new admin. */
export function CrewScreen({ step }: BoardProps) {
  const admin = step >= 2;
  const settings = step >= 3;
  const quiet = step >= 4;
  const asked = step === 1;
  const passed = step === 5;
  return (
    <Explained guide={["Make someone an admin", "Let only the host write", "Hand the group over"]} at={step < 3 ? 0 : passed ? 2 : 1}>
      <div className="relative flex h-full bg-[#dfe9f2]">
        <div className="relative m-5 flex w-[600px] shrink-0 flex-col overflow-hidden rounded-2xl bg-[#fff] shadow-lg">
          <span className="flex items-center gap-3 px-6 pt-4 text-[20px] font-bold"><GroupMark size={42} /> {TEAM}</span>
          <span className="mt-2 flex gap-8 border-b border-slate-200 px-6 text-[16.5px] font-semibold">
            {["About", "Members (8)", "Settings"].map((tab, i) => (
              <span key={tab} className={cn("relative -mb-px border-b-[3px] py-2.5", i === (settings ? 2 : 1) ? "border-[#0078d4] text-[#0068b8]" : "border-transparent text-slate-600")}>
                {tab}
                <Hand on={step === 2 && i === 2} />
              </span>
            ))}
          </span>
          {settings ? (
            <motion.div key="settings" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={SPRING} className="space-y-4 p-6">
              <span className={cn("flex items-center gap-5 rounded-2xl border-2 p-5 transition-colors duration-300", quiet ? "border-[#0078d4] bg-[#f0f8ff]" : "border-gray-200")}>
                <span className="leading-snug">
                  <span className="block text-[18px] font-bold">Only host can message</span>
                  <span className="block text-[15.5px] text-slate-600">When on, only the group admin can message. Super Admin stays active. Turn off to allow everyone again.</span>
                </span>
                <span className="relative ml-auto">
                  <Switch on={quiet} />
                  <Hand on={step === 3} />
                </span>
              </span>
              <span className={cn("flex items-center gap-4 rounded-2xl border-2 p-5 transition-colors duration-300", passed ? "border-[#0078d4] bg-[#f0f8ff]" : "border-gray-200")}>
                <span className="leading-snug">
                  <span className="block text-[18px] font-bold">Leave the group</span>
                  <span className="block text-[15.5px] text-slate-600">First, choose who takes it over.</span>
                </span>
                <span className="ml-auto text-[#0068b8]"><Ic i="mdi:logout" size={32} /></span>
              </span>
              <Pop on={passed} from="below" className="flex items-center justify-center gap-4 pt-1">
                <Face who={arjun} size={84} />
                <motion.span initial={false} animate={passed ? { x: [-14, 10, 0] } : { x: -14 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-[#0078d4]"><Ic i="mdi:arrow-right-bold" size={42} /></motion.span>
                <span className="relative">
                  <Face who={priya} size={98} />
                  <Pop on={passed} delay={0.8} className="absolute -top-7 left-1/2 -ml-6 text-[44px] leading-none">👑</Pop>
                </span>
                <span className="text-[18px] font-bold">Priya accepts, and runs it now</span>
              </Pop>
            </motion.div>
          ) : (
            <div className="px-4 py-3">
              {[arjun, priya, neha, kabir].map((who, i) => (
                <span key={who.name} className="flex h-[76px] items-center gap-3.5 border-b border-slate-100 px-2">
                  <Face who={who} size={50} online={i < 3} />
                  <span className="leading-tight">
                    <span className="flex items-center gap-2 text-[17px] font-bold">
                      {full(who)}
                      {i ? null : <span className="rounded-full bg-sky-100 px-2.5 text-[13.5px] font-semibold text-[#0068b8]">Group Owner</span>}
                      {i === 1 ? <Pop on={admin} className="rounded-full bg-[#e6e8fd] px-2.5 text-[13.5px] font-semibold text-[#4549c4]">Group Admin</Pop> : null}
                    </span>
                    <span className="block text-[14.5px] text-slate-600">{["Project lead", "Marketing", "Design", "Sales"][i]}</span>
                  </span>
                  {i ? (
                    <span className="relative ml-auto grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-[#4549c4]">
                      <Ic i="mdi:shield-account-outline" size={24} />
                      <Hand on={step === 0 && i === 1} />
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          )}
          <Dim on={asked} />
          <Open on={asked} origin="85% 35%" className="inset-x-14 top-8 p-5">
            <span className="flex items-center gap-2.5 rounded-xl bg-sky-50 px-3.5 py-2 text-[15.5px]"><Ic i="mdi:shield-account-outline" size={22} className="text-[#0078d4]" /> <span><b>Priya Shah</b> can only do what is ticked.</span></span>
            {MAY.map(([label, hint], i) => (
              <motion.span key={label} initial={false} animate={{ backgroundColor: asked && GIVEN.includes(i) ? "#f0f8ff" : "#ffffff" }} className="mt-2 flex items-center gap-3.5 rounded-xl border border-slate-200 px-3.5 py-2">
                <motion.span initial={false} animate={{ opacity: 1 }}><Ticked on={asked && GIVEN.includes(i)} late={GIVEN.indexOf(i)} /></motion.span>
                <span className="leading-tight">
                  <span className="block text-[16px] font-semibold">{label}</span>
                  <span className="block text-[14px] text-slate-600">{hint}</span>
                </span>
              </motion.span>
            ))}
            <span className="mt-4 flex justify-end">
              <Tap on={asked} className="rounded-xl bg-[#0078d4] px-6 py-2 text-[16px] font-semibold text-[#fff]">Make admin</Tap>
            </span>
          </Open>
        </div>

        {/* What the others see. */}
        <div className="my-5 mr-5 flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl bg-[#fff] shadow-lg">
          <span className="flex items-center gap-2.5 bg-[#17263a] px-4 py-2.5 text-[15.5px] font-semibold text-[#fff]"><Face who={kabir} size={34} /> What Kabir sees</span>
          <Talk>
            <Bubble who={arjun} time="9:00 AM">Big news today! 🎉</Bubble>
            <Come on={admin}><Bubble who={priya} time="9:04 AM">Happy to help with the group</Bubble></Come>
            <Come on={quiet}><Bubble who={passed ? priya : arjun} time="9:10 AM">Please read the plan first</Bubble></Come>
          </Talk>
          <div className="relative h-[72px] shrink-0 border-t border-slate-200 p-3 text-[16px]">
            <motion.span initial={false} animate={{ opacity: quiet ? 0 : 1 }} className="flex h-full items-center rounded-xl border border-slate-300 px-4 text-slate-500">Type a message...</motion.span>
            <motion.span initial={false} animate={quiet ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }} transition={SPRING} className="absolute inset-3 flex items-center justify-center gap-2 rounded-xl bg-slate-200 font-semibold text-slate-700"><Ic i="mdi:lock-outline" size={21} /> Only host can message</motion.span>
          </div>
        </div>
      </div>
    </Explained>
  );
}
const Ticked = ({ on, late }: { on: boolean; late: number }) => (
  <span className="relative block h-6 w-6">
    <Tick on={false} />
    <motion.span initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ delay: on ? 0.2 + late * 0.22 : 0, duration: 0.12 }} className="absolute inset-0"><Tick on /></motion.span>
  </span>
);

const FOUND: { who: Person; where: string; before: string; day: string; left: number }[] = [
  { who: kabir, where: "Sales", before: "Who has the", day: "3 Oct", left: 0 },
  { who: priya, where: TEAM, before: "Here is last year's", day: "12 Sep", left: 2 },
  { who: priya, where: TEAM, before: "We agreed on the", day: "Tuesday", left: 3 },
  { who: neha, where: "Direct message", before: "I need the", day: "Monday", left: 0 },
];
const ADD: MenuItem[] = [["From someone", "mdi:account-outline"], ["Include someone", "mdi:account-multiple-outline"], ["In channel", "mdi:pound"], ["Date", "mdi:calendar-month-outline"], ["Threads only", "mdi:message-reply-text-outline"]];
const JUMP = ["Today", "Yesterday", "Last week", "Last month", "The very beginning"];
export const HUNT_TIMES = [1900, 1900, 1900, 1900, 2100, 1900, 3000] as const;
/** The search, made smaller step by step, then the chat at that message and a jump to its first day. */
export function HuntScreen({ step }: BoardProps) {
  const open = step >= 4;
  const start = step === 6;
  const left = FOUND.filter(({ left: until }) => step < 2 || until >= Math.min(step, 3));
  return (
    <Explained guide={["Search by person and date", "Open the chat right there", "Jump to any day"]} at={step < 4 ? 0 : step === 4 ? 1 : 2}>
      <div className="relative flex h-full flex-col">
        <Head group={TEAM} sub="8 members · 5 online" />
        <Talk className="justify-center">
          <motion.div key={start ? "start" : "found"} initial={{ opacity: 0, y: start ? -70 : 0 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="relative space-y-4">
            <span className="relative block">
              <Day>{start ? "Friday, 5 December" : "Tuesday"}</Day>
              <Hand on={step === 4} />
              <Open on={step === 5} origin="left" className="-top-[86px] left-1/2 ml-[58px] w-[280px] py-2">
                <span className="block px-4 py-1 text-[13.5px] font-bold tracking-wide text-slate-600 uppercase">Jump to...</span>
                {JUMP.map((day, i) => (
                  <span key={day} className={cn("relative mx-1.5 block rounded-xl px-3 py-1.5 text-[16.5px] font-medium", i === 4 && HOT)}>
                    {day}
                    <Hand on={step === 5 && i === 4} className="left-[82%]" />
                  </span>
                ))}
              </Open>
            </span>
            {start ? (
              <>
                <Bubble who={neha} time="9:00 AM" lit>The project starts today! 🚀</Bubble>
                <Bubble who={kabir} time="9:05 AM">So excited!</Bubble>
              </>
            ) : (
              <>
                <Bubble who={neha} time="4:01 PM">Did we decide?</Bubble>
                <Bubble who={priya} time="4:02 PM" lit={open} foot={<Emoji on={open}>✅ 4</Emoji>}>We agreed on the budget</Bubble>
              </>
            )}
          </motion.div>
        </Talk>
        <Writer />
        <Dim on={!open} />
        <motion.div initial={false} animate={open ? { opacity: 0, scale: 0.94, y: -20 } : { opacity: 1, scale: 1, y: 0 }} transition={open ? { duration: 0.2 } : SPRING} className="absolute inset-x-[130px] top-8 z-30 h-[500px] overflow-hidden rounded-2xl bg-[#fff] shadow-2xl">
          <span className="m-4 flex h-[52px] items-center gap-3 rounded-xl border-2 border-[#0078d4] px-4 text-[19px] font-medium"><Ic i="mdi:magnify" size={26} className="text-[#0078d4]" /> budget <Ic i="mdi:filter-variant" size={25} className="ml-auto text-[#0078d4]" /></span>
          <span className="relative flex h-[44px] items-center gap-2.5 px-4 text-[15.5px] font-semibold">
            {step >= 2 ? (
              <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-2 rounded-lg bg-[#e1f0fc] px-3 py-1.5 text-[#0068b8]">From: Priya Shah <Ic i="mdi:close" size={17} /></motion.span>
            ) : null}
            <span className={cn("relative flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors duration-200", step === 3 ? "border-[#0078d4] bg-[#0078d4] text-[#fff]" : "border-slate-300 text-slate-700")}>
              <Ic i="mdi:calendar-month-outline" size={18} /> Last 7 days
              <Hand on={step === 2} />
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1.5 text-slate-700"><Ic i="mdi:paperclip" size={18} /> Has</span>
            <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-300">
              <Ic i="mdi:plus" size={22} />
              <Hand on={step === 0} />
            </span>
            <span className="ml-auto text-[15px] text-slate-600">{left.length} {left.length === 1 ? "message" : "messages"}</span>
          </span>
          <div className="relative mt-3 border-t border-slate-200">
            {FOUND.map((message) => {
              const at = left.indexOf(message);
              return (
                <motion.span key={message.day} initial={false} animate={at < 0 ? { opacity: 0, x: 80, y: 80 } : { opacity: 1, x: 0, y: at * 84 }} transition={SPRING} className={cn("absolute inset-x-0 top-0 flex h-[84px] items-center gap-4 border-b border-slate-200 bg-[#fff] px-5", step === 3 && at === 0 && "bg-[#f0f8ff]")}>
                  <Face who={message.who} size={50} />
                  <span className="leading-snug">
                    <span className="block text-[15.5px] font-semibold">{full(message.who)} <span className="ml-1 font-medium text-slate-600">{message.where}</span></span>
                    <span className="block text-[17px]">{message.before} <mark className="rounded bg-[#ffe58a] px-1 font-semibold">budget</mark></span>
                  </span>
                  <span className="ml-auto text-[15px] text-slate-600">{message.day}</span>
                  <Hand on={step === 3 && at === 0} />
                </motion.span>
              );
            })}
          </div>
          <Open on={step === 1} origin="50% 0%" className="top-[126px] left-[250px] w-[270px]">
            <Lines items={ADD} hot={step === 1 ? "From someone" : undefined} dense />
          </Open>
        </motion.div>
      </div>
    </Explained>
  );
}

const CHATS = {
  lunch: { name: "Lunch chatter", time: "10:31" },
  old: { name: "Old project", time: "10:12" },
  team: { name: TEAM, time: "9:58", unread: 5 },
  neha: { who: neha, text: "Can you check this?", time: "10:05", unread: 2 },
  priya: { who: priya, text: "See you at lunch!", time: "9:40" },
  rahul: { who: rahul, text: "Thanks!", time: "Tue" },
} satisfies Record<string, SideChat>;
type Key = keyof typeof CHATS;
type Part = { name: SectionName; count: number; chats: Key[] };
/** What stands in the list at a step, and how far down each line is. */
function listAt(step: number) {
  const groups: Key[] = step === 0 ? ["lunch", "old", "team"] : step < 5 ? ["team", "lunch", "old"] : ["team", "lunch"];
  const parts: Part[] = step === 6
    ? [{ name: "Favorites", count: 1, chats: ["neha"] }, { name: "Groups", count: 1, chats: ["team"] }]
    : [
        ...(step > 1 ? [{ name: "Favorites", count: 1, chats: ["neha"] } as Part] : []),
        { name: "Groups", count: groups.length, chats: groups },
        { name: "Direct messages", count: step > 1 ? 2 : 3, chats: step > 1 ? ["priya", "rahul"] : ["neha", "priya", "rahul"] },
        ...(step > 4 ? [{ name: "Archive", count: 1, chats: [] } as Part] : []),
      ];
  const top: Partial<Record<Key | SectionName, number>> = {};
  let y = 0;
  for (const { name, chats } of parts) {
    top[name] = y;
    y += 40;
    for (const key of chats) {
      top[key] = y;
      y += "who" in CHATS[key] ? 62 : 54;
    }
  }
  return { top, count: Object.fromEntries(parts.map(({ name, count }) => [name, count])) as Partial<Record<SectionName, number>> };
}
const PARTS: SectionName[] = ["Favorites", "Groups", "Direct messages", "Archive"];
const MENU: MenuItem[] = [["Pin", "mdi:pin-outline"], ["Favorite", "mdi:star-outline"], ["Mute notifications", "mdi:bell-off-outline"], ["Archive", "mdi:archive-outline"], ["Hide chat", "mdi:eye-off-outline"], ["Clear conversation", "mdi:eraser"]];
/** Which chat the menu belongs to, and what is chosen in it. */
const ACTS: Record<number, [chat: Key, act: string]> = { 0: ["team", "Pin"], 1: ["neha", "Favorite"], 2: ["lunch", "Mute notifications"], 4: ["old", "Archive"] };
export const LIST_TIMES = [2100, 2100, 2100, 2400, 2100, 1900, 3200] as const;
/** The list of chats itself, large: the menu of a chat pins, favorites, mutes and archives, and a filter leaves the unread. */
export function ListScreen({ step }: BoardProps) {
  const act = ACTS[step];
  const { top, count } = listAt(step);
  const menuTop = 90 + (act ? top[act[0]] ?? 0 : 0);
  const unread = step === 6;
  return (
    <Explained guide={["Pin or favorite", "Mute what is busy", "Archive what is old", "Only the unread"]} at={[0, 0, 1, 1, 2, 3, 3][step]}>
      <div className="relative flex h-full">
        <div className="relative flex w-[560px] shrink-0 flex-col border-r border-slate-200">
          <SideHead filter={unread ? "Unread" : "All"} press={step === 5 ? "Unread" : undefined} />
          <div className="relative flex-1">
            {PARTS.map((name) => (
              <motion.span key={name} initial={false} animate={{ opacity: name in top ? 1 : 0, y: top[name] ?? (name === "Archive" ? 440 : 0) }} transition={SPRING} className="absolute inset-x-0 top-0">
                <SideSection name={name} count={count[name] ?? 1} open={name !== "Archive"} />
              </motion.span>
            ))}
            {(Object.keys(CHATS) as Key[]).map((key) => (
              <motion.span key={key} initial={false} animate={key in top ? { opacity: 1, y: top[key], scale: 1 } : { opacity: 0, y: key === "old" ? 440 : 120, scale: 0.8 }} transition={SPRING} className="absolute inset-x-0 top-0 bg-[#fff]" style={{ zIndex: act?.[0] === key ? 2 : 1 }}>
                <SideRow big open={act?.[0] === key} chat={{ ...CHATS[key], pinned: key === "team" && step > 0, favorite: key === "neha" && step > 1, muted: key === "lunch" && step > 3 }} end={act?.[0] === key ? <Ic i="mdi:dots-vertical" size={22} className="text-[#0078d4]" /> : null} />
              </motion.span>
            ))}
            <Pop on={unread} from="below" delay={0.3} className="absolute inset-x-0 top-[250px] text-center text-[19px] font-semibold text-slate-600">✨ Only two chats need you</Pop>
          </div>
        </div>
        <div className="relative grid flex-1 place-items-center bg-[#f5f8fc]">
          <AnimatePresence mode="popLayout" initial={false}>
            {step === 3 ? (
              <motion.div key="mute" initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={SPRING} className="w-[380px] rounded-2xl border border-slate-200 bg-[#fff] p-5 shadow-xl">
                <span className="block text-[19px] font-bold">Mute notifications</span>
                <span className="mt-1 block text-[15.5px] leading-snug text-slate-600">No alerts from <b>Lunch chatter</b>. New messages still show up in your list.</span>
                {["1 hour", "8 hours", "1 week", "Always"].map((time, i) => (
                  <span key={time} className={cn("mt-2 flex items-center gap-3 rounded-xl border-2 px-3.5 py-2 text-[16.5px] font-medium", i === 1 ? "border-[#0078d4] bg-[#f0f8ff] text-[#0068b8]" : "border-gray-200")}>
                    <Ic i={i === 1 ? "mdi:radiobox-marked" : "mdi:radiobox-blank"} size={22} /> {time}
                  </span>
                ))}
                <span className="mt-4 flex justify-end"><Tap on className="rounded-xl bg-[#0078d4] px-6 py-2 text-[16px] font-semibold text-[#fff]">Mute</Tap></span>
              </motion.div>
            ) : act ? null : (
              <motion.div key="rest" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={SPRING} className="text-center">
                <Face who={arjun} size={190} className="mx-auto" />
                <span className="mt-4 block text-[21px] font-bold">{unread ? "Everything in its place" : "Much better!"}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* The menu opens beside its chat. */}
        <motion.div initial={false} animate={{ top: Math.min(menuTop, 330) }} transition={{ duration: 0 }} className="absolute left-[566px]">
          <Open on={!!act} origin="top left" className="w-[260px]">
            <Lines items={MENU} hot={act?.[1]} />
          </Open>
        </motion.div>
      </div>
    </Explained>
  );
}

const KINDS = [["All", "mdi:bell-outline"], ["DMs", "mdi:message-text-outline"], ["Mentions", "mdi:at"], ["Threads", "mdi:message-reply-text-outline"], ["Reactions", "mdi:emoticon-happy-outline"]];
const NEWS: { who: Person; kind: string; label?: string; text: string; time: string }[] = [
  { who: priya, kind: "DMs", text: "Can you look at the slides?", time: "2:05 PM" },
  { who: neha, kind: "Mentions", label: "Mentioned you", text: "@Arjun is this photo okay?", time: "1:58 PM" },
  { who: rahul, kind: "Threads", label: "Replied in a thread", text: "Fixed, please try again", time: "1:48 PM" },
  { who: meera, kind: "Reactions", label: "Reacted ❤️", text: "The new page is live", time: "1:40 PM" },
];
export const ACTIVITY_TIMES = [2100, 1900, 2600, 1800, 3000] as const;
/** The activity page: everything new in one list, one kind at a time, opened where it was written. */
export function ActivityScreen({ step }: BoardProps) {
  const kind = step === 1 || step === 2 ? "Mentions" : "All";
  const open = step === 2;
  const done = step === 4;
  const list = NEWS.filter((item) => kind === "All" || item.kind === kind);
  return (
    <Explained guide={["All news in one list", "Pick one kind", "Open it in its chat", "All caught up"]} at={[0, 1, 2, 3, 3][step]}>
      <AppWindow page="Activity">
        <div className="flex w-[590px] shrink-0 flex-col border-r border-slate-200">
          <span className="flex items-center gap-3 px-5 pt-4 text-[22px] font-bold">Activity <span className="ml-auto flex rounded-lg border border-slate-200 p-0.5 text-[15px] font-semibold"><span className="rounded-md bg-[#0078d4] px-3 py-0.5 text-[#fff]">All</span><span className="px-3 py-0.5 text-slate-600">Unread</span></span></span>
          <span className="mt-3 flex gap-2 px-4 pb-3 text-[14.5px] font-semibold">
            {KINDS.map(([name, icon]) => (
              <span key={name} className={cn("relative flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors duration-200", name === kind ? "border-[#0078d4] bg-[#e1f0fc] text-[#0068b8]" : "border-slate-200 text-slate-600")}>
                <Ic i={icon} size={18} /> {name}
                <Hand on={step === 0 && name === "Mentions"} />
              </span>
            ))}
          </span>
          <span className="flex items-center border-y border-slate-200 bg-slate-50 px-5 py-2 text-[15px] font-medium">
            <Ic i="mdi:checkbox-blank-outline" size={22} className="mr-2.5 text-slate-400" /> Select all
            <span className="ml-auto"><Tap on={step === 3} className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-[#fff] px-3 py-1 font-semibold text-[#0068b8]"><Ic i="mdi:check-all" size={19} /> Mark read</Tap></span>
          </span>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map(({ who, label, text, time, kind: of }) => {
              const read = done || (of === "Mentions" && step >= 2);
              return (
                <motion.span layout="position" key={who.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ duration: 0.3 }} className={cn("relative flex h-[84px] items-center gap-3.5 border-b border-slate-200 px-5", open && "bg-[#e1f0fc] shadow-[inset_4px_0_0_#0078d4]")}>
                  <Face who={who} size={52} />
                  <span className="min-w-0 leading-snug">
                    <span className={cn("block text-[17px]", read ? "font-medium" : "font-bold")}>{full(who)}</span>
                    <span className="block truncate text-[15.5px] text-slate-700">{label ? <b className="font-semibold text-[#0068b8]">{label}: </b> : null}{text}</span>
                  </span>
                  <span className="ml-auto flex shrink-0 flex-col items-end gap-1.5 text-[14px] text-slate-600">
                    {time}
                    {read ? <Ic i="mdi:check-circle" size={19} className="text-emerald-600" /> : <span className="h-3 w-3 rounded-full bg-[#0078d4]" />}
                  </span>
                  <Hand on={step === 1} />
                </motion.span>
              );
            })}
          </AnimatePresence>
        </div>
        <div className="relative flex min-w-0 flex-1 flex-col bg-[#f5f8fc]">
          <AnimatePresence mode="popLayout" initial={false}>
            {open ? (
              <motion.div key="chat" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={SPRING} className="flex flex-1 flex-col">
                <span className="flex items-center gap-3 border-b border-slate-200 bg-[#fff] px-5 py-3 text-[18px] font-semibold"><GroupMark /> Design team</span>
                <Talk>
                  <Bubble who={meera} time="1:50 PM">Here is the new photo 📷</Bubble>
                  <Bubble who={neha} time="1:58 PM" lit><b className="text-[#0068b8]">@Arjun</b> is this photo okay?</Bubble>
                </Talk>
              </motion.div>
            ) : (
              <motion.div key={done ? "done" : "rest"} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="m-auto px-6 text-center">
                <span className="relative mx-auto grid h-[150px] w-[150px] place-items-center rounded-full bg-[#fff] text-[#0078d4] shadow-md">
                  {done ? <span className="text-[80px] leading-none">🎉</span> : <Ic i="mdi:bell-ring-outline" size={74} />}
                </span>
                <span className="mt-5 block text-[21px] font-bold">{done ? "You are all caught up" : "4 new things for you"}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AppWindow>
    </Explained>
  );
}
