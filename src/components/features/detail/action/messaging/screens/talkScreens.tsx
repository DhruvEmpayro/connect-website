"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AppWindow, ChatHead, FileChip } from "../../connect/appKit";
import type { BoardProps } from "../boardKit";
import { Bubble, Caret, Come, Day, Dots, Emoji, Explained, Face, full, Hand, Head, Ic, Lines, Mention, Open, PEOPLE, Talk, Tap, Tick, Typing, Writer, type MenuItem } from "./chatParts";
import { AppTabs, SideHead, SideRow, SideSection, type SideChat } from "./sidebar";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;
const TEAM = "Launch team";

const FAVORITES: SideChat[] = [{ who: neha, text: "Photo", time: "9:48", unread: 2, favorite: true }];
const GROUPS: SideChat[] = [{ name: "Design team", time: "9:30", unread: 4 }, { name: "General", icon: "mdi:pound", time: "Yesterday" }];
const DIRECT: SideChat[] = [{ who: priya, text: "See you at lunch!", time: "10:02" }, { who: rahul, text: "You: Thanks!", time: "Tue" }, { who: meera, text: "New colours are in", time: "Mon" }];
export const LIVE_TIMES = [1700, 1900, 1900, 1900, 1500, 3200] as const;
/** The whole app: a chat goes on, someone is mentioned, and the message is seen. */
export function LiveScreen({ step }: BoardProps) {
  return (
    <Explained guide={["See who is typing", "Mention someone with @", "Know when it is seen"]} at={[0, 0, 1, 1, 2, 2][step]}>
      <AppWindow tabs={<AppTabs />}>
        <div className="flex w-[296px] shrink-0 flex-col border-r border-slate-200">
          <SideHead />
          <SideSection name="Favorites" count={1} />
          {FAVORITES.map((chat) => <SideRow key={chat.time} chat={chat} />)}
          <SideSection name="Groups" count={3} />
          <SideRow open chat={{ name: TEAM, time: step < 4 ? "10:24" : "10:25", pinned: true, ...(step ? {} : { text: "Priya is typing...", typing: true }) }} />
          {GROUPS.map((chat) => <SideRow key={chat.time} chat={chat} />)}
          <SideSection name="Direct messages" count={3} />
          {DIRECT.map((chat) => <SideRow key={chat.time} chat={chat} />)}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <ChatHead group={TEAM} sub="8 members · 5 online" />
          <Talk>
            <Bubble who={neha} time="10:15 AM">Good morning! ☕</Bubble>
            <Bubble who={kabir} time="10:21 AM">The new page is live 🚀</Bubble>
            {step === 0 ? <Dots who={priya} /> : null}
            <Come on={step >= 1}>
              <Bubble who={priya} time="10:24 AM">
                <Mention>Arjun</Mention> are we ready for Friday?
              </Bubble>
            </Come>
            <Come on={step >= 4}>
              <Bubble
                who={arjun}
                me
                time="10:25 AM"
                ticks={step === 5 ? "seen" : "sent"}
                foot={
                  <span className="flex items-center gap-2">
                    <Emoji on={step === 5}>🎉 3</Emoji>
                    <motion.span initial={false} animate={{ opacity: step === 5 ? 1 : 0 }} className="flex items-center gap-1.5 pt-1.5 text-[14px] font-medium text-slate-600">
                      Seen by
                      <span className="flex -space-x-2">
                        {[priya, neha, kabir].map((who) => (
                          <Face key={who.name} who={who} size={28} />
                        ))}
                      </span>
                    </motion.span>
                  </span>
                }
              >
                <Mention blue>Neha</Mention> is testing it, we are ready!
              </Bubble>
            </Come>
          </Talk>
          <Writer
            press={step === 3 ? "send" : undefined}
            top={
              <Open on={step === 2} origin="bottom left" className="bottom-[96px] left-6 w-[290px]">
                {[neha, meera].map((who, i) => (
                  <span key={who.name} className={cn("relative m-1.5 flex items-center gap-3 rounded-xl px-2.5 py-1.5 text-[16px] font-medium", !i && "bg-[#e1f0fc]")}>
                    <Face who={who} size={36} /> {full(who)}
                    <Hand on={step === 2 && !i} className="left-[75%]" />
                  </span>
                ))}
              </Open>
            }
          >
            {step === 2 ? (
              <>
                @N
                <Caret />
              </>
            ) : step === 3 ? (
              <>
                <Mention>Neha</Mention> <Typing text="is testing it, we are ready!" />
              </>
            ) : undefined}
          </Writer>
        </div>
      </AppWindow>
    </Explained>
  );
}

const PARENT = "Which photo should we use on the first page?";
export const THREAD_TIMES = [1800, 1500, 1900, 2100, 1700, 3200] as const;
/** A thread opens beside the chat; one reply is shared with everybody. */
export function ThreadScreen({ step }: BoardProps) {
  const open = step >= 1;
  const sent = step >= 5;
  return (
    <Explained guide={["Open the thread", "Reply on the side", "Share it with everyone"]} at={[0, 0, 1, 1, 2, 2][step]}>
      <div className="flex h-full">
        <div className="flex min-w-0 flex-1 flex-col">
          <Head group={TEAM} sub="8 members · 5 online" />
          <Talk>
            <Bubble
              who={priya}
              time="11:02 AM"
              foot={
                <span className="mt-1.5 flex items-center gap-2 border-l-[3px] border-[#0078d4]/50 bg-[#e6f2fc] py-1 pr-3 pl-2.5 text-[15.5px] font-semibold text-[#0068b8]">
                  <Tap on={step === 0} className="flex items-center gap-2">
                    <Ic i="mdi:message-reply-text-outline" size={19} /> {step < 2 ? 2 : sent ? 4 : 3} replies · View thread
                  </Tap>
                </span>
              }
            >
              {PARENT}
            </Bubble>
            <Bubble who={kabir} time="11:15 AM">Lunch at one? 🍕</Bubble>
            <Come on={sent}>
              <Bubble who={arjun} me time="11:20 AM" ticks="sent" head={<span className="block truncate text-[14px]">replied to a thread: {PARENT}</span>}>
                We take the blue one 💙
              </Bubble>
            </Come>
          </Talk>
          <Writer />
        </div>
        <motion.div initial={false} animate={{ width: open ? 470 : 0 }} transition={{ type: "spring", stiffness: 190, damping: 26 }} className="shrink-0 overflow-hidden border-l border-slate-200">
          <div className="flex h-full w-[470px] flex-col">
            <span className="flex h-[66px] shrink-0 items-center gap-3 border-b border-slate-200 px-5 text-[18.5px] font-semibold">
              Thread <span className="flex items-center gap-1 rounded-full bg-sky-50 px-3 py-0.5 text-[14px] text-[#0068b8]"><Ic i="mdi:pound" size={16} />{TEAM}</span>
              <Ic i="mdi:close" size={22} className="ml-auto text-slate-500" />
            </span>
            <Talk>
              <Bubble who={priya} time="11:02 AM">{PARENT}</Bubble>
              <Day>Replies</Day>
              <Bubble who={meera} time="11:06 AM">I like the blue one</Bubble>
              <Come on={step >= 2}>
                <Bubble who={neha} time="11:18 AM">Blue for me too 👍</Bubble>
              </Come>
              <Come on={sent}>
                <Bubble who={arjun} me time="11:20 AM" ticks="sent">We take the blue one 💙</Bubble>
              </Come>
            </Talk>
            <div className="shrink-0 border-t border-slate-200 px-4 py-3">
              <span className="flex h-[48px] items-center rounded-xl border border-slate-300 pr-1.5 pl-4 text-[17px]">
                <span className="min-w-0 flex-1 truncate">{step === 3 || step === 4 ? <Typing text="We take the blue one 💙" /> : <span className="text-slate-500">Reply...</span>}</span>
                <span className="grid h-9 w-11 place-items-center rounded-lg bg-[#0078d4] text-[#fff]">
                  <Ic i="mdi:send" size={19} />
                </span>
              </span>
              <span className="mt-2.5 flex items-center gap-2.5 text-[15.5px] font-medium">
                <span className="relative">
                  <Tick on={step >= 4} />
                  <Hand on={step === 4} />
                </span>
                Also send to #{TEAM}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </Explained>
  );
}

export const THEIRS: MenuItem[] = [["Reply", "mdi:reply-outline"], ["Thread", "mdi:message-reply-text-outline"], ["React", "mdi:emoticon-outline"], ["Forward", "mdi:share-outline"], ["Copy", "mdi:content-copy"], ["Pin", "mdi:pin-outline"], ["Save", "mdi:bookmark-outline"], ["Remind me", "mdi:alarm"], ["Mark as unread", "mdi:message-badge-outline"], ["Select", "mdi:checkbox-marked-circle-outline"]];
const MINE: MenuItem[] = [["Reply", "mdi:reply-outline"], ["React", "mdi:emoticon-outline"], ["Edit", "mdi:pencil-outline"], ["Forward", "mdi:share-outline"], ["Copy", "mdi:content-copy"], ["Pin", "mdi:pin-outline"], ["Save", "mdi:bookmark-outline"], ["Remind me", "mdi:alarm"], ["Info", "mdi:information-outline"], ["Select", "mdi:checkbox-marked-circle-outline"], ["Delete", "mdi:trash-can-outline"]];
/** What each tool does, in the order of the menu: first on a message from Neha, then on your own. */
const DOES = [["Reply", "Answer exactly this message"], ["React", "Say it with an emoji"], ["Forward", "Send it on, to up to 5 chats"], ["Pin", "Everybody finds it under Pins"], ["Save", "Keep it for yourself under Saved"], ["Remind me", "Come back to it at the right time"], ["Mark as unread", "Read it again later"], ["Select", "Choose up to 50 messages at once"], ["Edit", "Fix a small mistake"], ["Info", "See who got it and who read it"], ["Delete", "Take it back"]] as const;
const OWN = 8;
export const TOOL_TIMES = DOES.map(() => 1800);
/** The menu of a message. The mouse goes down it, and every tool shows what it does. */
export function ToolScreen({ step }: BoardProps) {
  const [tool, does] = DOES[step];
  const own = step >= OWN;
  const is = (name: string) => tool === name;
  const done = (name: string) => step >= DOES.findIndex(([label]) => label === name) && !own;
  return (
    <Explained guide={["Answer it", "Keep it", "Tidy up", "Change your own"]} at={step < 3 ? 0 : step < 6 ? 1 : own ? 3 : 2}>
      <div className="flex h-full">
        <div className="flex min-w-0 flex-1 flex-col">
          <Head group={TEAM} sub="8 members · 5 online" />
          <Talk className="justify-center">
            <div className={cn("transition-opacity duration-300", own && "opacity-45")}>
              <div className="flex items-center gap-3">
                {is("Select") ? <Tick on /> : null}
                <Bubble
                  who={neha}
                  time="2:40 PM"
                  lit={!own}
                  head={
                    <span className="flex gap-3 text-[14px] font-semibold empty:hidden">
                      {done("Pin") ? <span className="flex items-center gap-1 text-[#b4231c]"><Ic i="mdi:pin" size={16} /> Pinned</span> : null}
                      {done("Save") ? <span className="flex items-center gap-1 text-[#0068b8]"><Ic i="mdi:bookmark-check" size={16} /> Saved</span> : null}
                      {is("Mark as unread") ? <span className="flex items-center gap-1 text-[#0068b8]"><Ic i="mdi:message-badge-outline" size={16} /> Unread</span> : null}
                    </span>
                  }
                  foot={<Emoji on={done("React")}>❤️ 2</Emoji>}
                >
                  The final poster is ready! 🎨
                </Bubble>
              </div>
            </div>
            <Bubble who={arjun} me time="2:42 PM" ticks="seen" lit={own}>
              {is("Delete") ? <i className="flex items-center gap-2"><Ic i="mdi:cancel" size={18} /> This message was deleted</i> : <>We print it {step >= OWN ? <b>on Thursday</b> : "on Tuesday"}</>}
            </Bubble>
            <motion.span key={tool} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.3 }} className="mx-auto mt-3 flex items-center gap-3 rounded-full bg-[#17263a] py-2.5 pr-6 pl-3 text-[17.5px] font-semibold text-[#fff]">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0078d4]">
                <Ic i={(own ? MINE : THEIRS).find(([label]) => label === tool)![1]} size={21} />
              </span>
              {does}
              {is("Info") ? <span className="flex -space-x-2">{[neha, priya, kabir].map((who) => <Face key={who.name} who={who} size={30} />)}</span> : null}
              {is("Forward") ? <span className="flex -space-x-2">{[rahul, meera].map((who) => <Face key={who.name} who={who} size={30} />)}</span> : null}
            </motion.span>
          </Talk>
          {is("Select") ? (
            <span className="flex h-[118px] shrink-0 items-center gap-5 border-t border-slate-200 px-6 text-[17px] font-semibold">
              <Ic i="mdi:close" size={24} /> 1 selected
              <span className="ml-auto flex gap-6 text-slate-600">
                {["mdi:share-outline", "mdi:bookmark-outline", "mdi:pin-outline", "mdi:trash-can-outline"].map((icon) => (
                  <Ic key={icon} i={icon} size={25} />
                ))}
              </span>
            </span>
          ) : (
            <Writer
              top={
                is("Reply") ? (
                  <span className="mb-2 block rounded-lg border-l-4 border-[#0078d4] bg-[#eef6fd] px-3 py-1.5 text-[15px] leading-snug">
                    <b className="block text-[#0068b8]">Neha Patel</b>
                    The final poster is ready! 🎨
                  </span>
                ) : null
              }
            >
              {is("Reply") ? <Typing text="Love it, Neha!" /> : undefined}
            </Writer>
          )}
        </div>
        <div className="grid w-[330px] shrink-0 place-items-center border-l border-slate-200 bg-[#eef4f9]">
          <div className="relative h-[430px] w-[270px]">
            {[THEIRS, MINE].map((items, i) => (
              <Open key={i} on={own === !!i} origin="top left" className="inset-x-0 top-0">
                <Lines items={items} hot={own === !!i ? tool : undefined} dense />
              </Open>
            ))}
          </div>
        </div>
      </div>
    </Explained>
  );
}

const WAVE = [8, 14, 22, 12, 27, 18, 10, 24, 30, 16, 11, 26, 20, 13, 28, 15, 9, 19, 25, 12, 17, 23, 10, 15];
const Wave = ({ colour, live = false }: { colour: string; live?: boolean }) => (
  <span className="flex h-9 items-center gap-[3.5px]">
    {WAVE.map((height, i) => (
      <span key={i} className={cn("w-[4px] rounded-full", live && "motion-safe:animate-[voice-bar_0.9s_ease-in-out_infinite]")} style={{ height, background: colour, animationDelay: `${((i * 37) % 90) * -10}ms` }} />
    ))}
  </span>
);
export const VOICE_TIMES = [1700, 2300, 1300, 3000, 2500, 1800, 2800] as const;
/** A voice message is recorded and played; then photos and a file, and a photo that opens once. */
export function VoiceScreen({ step }: BoardProps) {
  const played = step >= 3;
  const info = step === 3;
  return (
    <Explained guide={["Record your voice", "See who played it", "Photos and files", "Opens only once"]} at={[0, 0, 1, 1, 2, 3, 3][step]}>
      <div className="flex h-full flex-col">
        <Head who={priya} sub={<span className="text-emerald-700">Online</span>} />
        <div className="relative flex min-h-0 flex-1 flex-col">
          <Talk>
            <Bubble who={priya} direct time="3:05 PM">Hi Arjun! 👋</Bubble>
            <Bubble who={arjun} me direct time="3:08 PM" ticks="seen">Just back from the customer</Bubble>
            <Bubble who={priya} direct time="3:10 PM">How was the meeting?</Bubble>
            <Come on={step >= 2}>
              <Bubble who={arjun} me direct time="3:12 PM" ticks={played ? "seen" : "sent"}>
                <span className="mt-1 flex items-center gap-3 rounded-2xl border border-blue-100 bg-[#fff] px-3 py-2">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0078d4] text-[#fff]">
                    <Ic i={info ? "mdi:pause" : "mdi:play"} size={24} />
                  </span>
                  <span className="relative">
                    <Wave colour="#a9c9e6" />
                    <motion.span initial={false} animate={{ clipPath: played ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" }} transition={{ duration: info ? 2.4 : 0, ease: "linear" }} className="absolute inset-0">
                      <Wave colour="#0078d4" />
                    </motion.span>
                  </span>
                  <span className="text-[14.5px] font-semibold tabular-nums">0:12</span>
                </span>
              </Bubble>
            </Come>
            <Come on={step >= 4}>
              <Bubble who={priya} direct time="3:15 PM">
                <span className="flex gap-2">
                  <Picture />
                  <Picture video />
                  <span className="self-center">
                    <FileChip name="Meeting notes.pdf" size="1.2 MB" />
                  </span>
                </span>
              </Bubble>
            </Come>
            <Come on={step >= 5}>
              <Bubble who={arjun} me direct time="3:16 PM" ticks={step === 6 ? "seen" : "sent"}>
                <span className="mt-1 flex w-[270px] items-center gap-3 rounded-xl border border-slate-200 bg-[#fff] px-3 py-2">
                  <span className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-dashed border-[#0078d4] text-[19px] font-bold text-[#0078d4]">1</span>
                  <span className="leading-tight">
                    <span className="flex items-center gap-1 text-[16px] font-semibold"><Ic i="mdi:image-outline" size={18} /> Photo</span>
                    <motion.span key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn("block text-[14.5px] font-medium", step === 6 ? "text-emerald-700" : "text-slate-600")}>
                      {step === 6 ? "Opened" : "Not opened yet"}
                    </motion.span>
                  </span>
                </span>
              </Bubble>
            </Come>
          </Talk>
          <Writer
            without={["poll"]}
            press={step === 0 ? "mic" : undefined}
            open={step === 1 ? "mic" : undefined}
            top={
              <Open on={step === 1} origin="bottom left" className="bottom-[92px] left-[120px] flex h-[72px] items-center gap-4 border-blue-200 px-4">
                <span className="h-3.5 w-3.5 animate-pulse rounded-full bg-red-600" />
                <span className="rounded-xl bg-[#eaf4fd] px-3">
                  <Wave colour="#0078d4" live={step === 1} />
                </span>
                <span className="text-[16px] font-semibold tabular-nums">0:12</span>
                <Tap on={step === 1} className="grid h-11 w-11 place-items-center rounded-full bg-[#0078d4] text-[#fff]">
                  <Ic i="mdi:check-bold" size={22} />
                </Tap>
              </Open>
            }
          />
          <Open on={info} origin="center" className="top-8 left-10 w-[400px] p-5">
            <span className="block text-[19px] font-semibold">Message info</span>
            <span className="mt-3 flex gap-5 border-b border-slate-200 text-[15.5px] font-semibold text-slate-600">
              <span className="-mb-px border-b-[3px] border-[#0078d4] pb-2 text-[#0068b8]">Played (1)</span>
              <span>Seen (1)</span>
              <span>Delivered (1)</span>
            </span>
            <span className="mt-4 flex items-center gap-3 text-[17px] font-semibold">
              <Face who={priya} size={52} />
              <span className="leading-tight">
                Priya Shah <span className="block text-[14.5px] font-medium text-slate-600">Played today, 3:14 PM</span>
              </span>
              <span className="ml-auto text-[30px]">🎧</span>
            </span>
          </Open>
        </div>
      </div>
    </Explained>
  );
}

function Picture({ video = false }: { video?: boolean }) {
  return (
    <span className="relative block h-[104px] w-[132px] overflow-hidden rounded-xl">
      <svg viewBox="0 0 132 104" className="h-full w-full">
        <rect width="132" height="104" fill={video ? "#cfe3d2" : "#bfe0f5"} />
        <circle cx="100" cy="26" r="12" fill="#ffd45e" />
        <path d={video ? "M0 104V70c30-20 60-16 80-4s36 10 52 0v38Z" : "M0 104 42 40l28 38 22-22 40 48Z"} fill={video ? "#2f8f62" : "#2f6fae"} />
      </svg>
      {video ? (
        <span className="absolute inset-0 grid place-items-center text-[#fff]">
          <Ic i="mdi:play-circle" size={44} />
        </span>
      ) : null}
    </span>
  );
}
