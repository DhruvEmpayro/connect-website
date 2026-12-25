"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileThumbnail } from "@/components/connect-ui/FileThumbnail";
import { cn } from "@/lib/utils";
import { Room, type RoomKind } from "../calling/callKit";
import { dev, vikram, zoya } from "../group/peopleBoards";
import type { BoardProps, Person } from "../messaging/boardKit";
import { AppWindow, CallBar, CallCard, CallScreen, CallTile, ChatHead, Face, FileChip, Folding, full, Ic, Message, Mouse, PEOPLE, Pop, Pressed, Reply, ThreadSide } from "./appKit";
import { ChatPage, type SideChat } from "./chatPage";
import { Preview } from "./preview";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;
const TITLE = "Group call · Sales Team";
const CHATS: SideChat[] = [
  { who: neha, text: "You: Sent the report", time: "9:40", favorite: true },
  { name: "Sales Team", time: "10:08", pinned: true },
  { name: "Design team", time: "9:30", unread: 4 },
  { name: "General", icon: "mdi:pound", time: "Yesterday" },
  { who: priya, text: "Thanks!", time: "9:52" },
  { who: kabir, text: "See you at 4", time: "Yesterday" },
  { who: rahul, text: "New prices are in", time: "Tue" },
];

export const JOIN_TIMES = [1500, 1100, 500, 1900, 500, 900, 3800] as const;
/** Joining late: Join in the group's header, a look at the camera, and into the running call. */
export function JoinScreen({ step }: BoardProps) {
  // Stays under the opening call, so the chat does not flash in between.
  const asks = step >= 3;
  const inside = step >= 6;
  const team = [rahul, priya, arjun, neha, kabir];
  return (
    <>
      <ChatPage
        chats={CHATS}
        open="Sales Team"
        head={
          <ChatHead
            group="Sales Team"
            sub="6 members"
            action={
              <Pressed on={step === 1 || step === 2} down={step === 2} className="flex h-[42px] items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-5 text-[17px] font-bold text-emerald-800">
                <Ic i="mdi:headphones" size={22} className="animate-pulse" /> Join
              </Pressed>
            }
          />
        }
      >
        <Message who={rahul} group time="10:05 AM">We are on the call</Message>
        <Message who={meera} me group time="10:07 AM">With a customer, joining soon</Message>
        <Message who={priya} group time="10:08 AM">Come when you can 😊</Message>
      </ChatPage>

      <Preview on={asks} title="Join Connect with Sales Team" who={meera} camera={false} talking={asks} go="Join Connect" busy={step >= 5} spot={step === 3 || step === 4 ? "go" : undefined} down={step === 4} />

      <motion.div initial={false} animate={{ clipPath: inside ? "circle(120% at 50% 60%)" : "circle(0% at 50% 60%)" }} transition={{ duration: inside ? 0.6 : 0.1, ease: "easeInOut" }} className="absolute inset-0 z-30">
        <CallScreen title={TITLE} time="12:40" count={6}>
          <div className="grid h-full grid-cols-3 grid-rows-2 gap-4">
            {team.map((who, i) => (
              <CallTile key={who.name} who={who} host={who === rahul} talking={inside && who === priya} muted={i > 2} room={who === kabir ? "office" : who === arjun ? "study" : undefined} />
            ))}
            <Pop on={inside} delay={0.55} className="relative">
              <CallTile who={meera} you room="home" className="h-full" />
            </Pop>
          </div>
        </CallScreen>
      </motion.div>
    </>
  );
}

const STAFF: { who: Person; mail: string; pick?: number }[] = [
  { who: zoya, mail: "zoya@acme.com", pick: 4 },
  { who: dev, mail: "In call" },
  { who: vikram, mail: "vikram@acme.com", pick: 5 },
  { who: meera, mail: "meera@acme.com" },
];

export function Drawer({ title, back = false, children }: { title: string; back?: boolean; children: React.ReactNode }) {
  return (
    <div className="m-4 ml-0 flex w-[350px] shrink-0 flex-col overflow-hidden rounded-3xl border border-[#3c4043] bg-[#292a2d]">
      <span className="flex items-center gap-3 border-b border-[#3c4043] px-5 py-4 text-[23px]">
        <Ic i={back ? "mdi:arrow-left" : "mdi:close"} size={25} className="text-[#fff]/80" /> {title}
      </span>
      {children}
    </div>
  );
}

export const PersonRow = ({ who, sub, you = false, host = false, children }: { who: Person; sub: string; you?: boolean; host?: boolean; children?: React.ReactNode }) => (
  <span className="flex h-[58px] items-center gap-3 px-3.5">
    <Face who={who} size={42} />
    <span className="min-w-0 flex-1 leading-tight">
      <span className="flex items-center gap-1.5 truncate text-[16px] font-medium">
        {full(who)} {you ? "(You)" : ""} {host ? <span className="rounded bg-[#f9ab00] px-1.5 text-[11px] font-bold text-zinc-900 uppercase">Host</span> : null}
      </span>
      <span className={cn("block text-[13.5px]", sub === "In call" ? "text-red-300" : sub === "Calling…" ? "text-[#8ab4f8]" : "text-[#fff]/60")}>{sub}</span>
    </span>
    {children}
  </span>
);

export const INVITE_TIMES = [1300, 500, 900, 700, 800, 1200, 500, 2200, 3800] as const;
/** Adding people from the People panel: pick them, they ring, and their tiles join the grid. */
export function InviteScreen({ step }: BoardProps) {
  const picking = step >= 2 && step < 7;
  const rings = step === 7;
  const inside = step >= 8;
  const picked = step >= 5 ? 2 : step >= 4 ? 1 : 0;
  const here = [arjun, priya, neha, kabir, ...(inside ? [zoya, vikram] : [])];
  return (
    <CallScreen
      title={TITLE}
      time={inside ? "08:31" : "08:12"}
      count={here.length}
      open="people"
      side={
        picking ? (
          <Drawer title="Add people" back>
            <div className="flex flex-1 flex-col p-4">
              <span className="flex h-11 items-center gap-2 rounded-xl border border-[#3c4043] bg-[#1f242c] px-3 text-[15px] text-[#fff]/60">
                <Ic i="mdi:magnify" size={21} /> Search team
              </span>
              <span className="mt-2 text-[13.5px] text-[#fff]/60">Invite anyone from your company into this Connect</span>
              <div className="mt-3 flex flex-col overflow-hidden rounded-2xl bg-[#1f242c]">
                {STAFF.map(({ who, mail, pick }) => {
                  const on = pick !== undefined && step >= pick;
                  const busy = who === dev;
                  return (
                    <span key={who.name} className={cn("relative transition-colors duration-200", on && "bg-sky-500/20", busy && "opacity-70")}>
                      <PersonRow who={who} sub={mail}>
                        {busy ? (
                          <span className="text-[13.5px] font-medium text-red-300">Busy</span>
                        ) : (
                          <span className={cn("grid h-6 w-6 place-items-center rounded-lg border-2", on ? "border-sky-500 bg-sky-500" : "border-[#fff]/40")}>{on ? <Ic i="mdi:check" size={18} /> : null}</span>
                        )}
                      </PersonRow>
                      <Mouse on={pick !== undefined && (step === pick || (step === 3 && pick === 4))} down={pick === step} className="left-[88%]" />
                    </span>
                  );
                })}
              </div>
              <span className="relative mt-auto">
                <motion.span initial={false} animate={{ scale: step === 6 ? 0.93 : 1 }} className={cn("flex h-12 items-center justify-center gap-2 rounded-xl text-[16.5px] font-bold transition-colors", picked ? "bg-sky-600" : "bg-[#fff]/10 text-[#fff]/60")}>
                  <Ic i="mdi:account-plus-outline" size={23} /> {picked ? `Add (${picked})` : "Add people"}
                </motion.span>
                <Mouse on={step === 6} down />
              </span>
            </div>
          </Drawer>
        ) : (
          <Drawer title="People">
            <div className="flex flex-1 flex-col gap-3 p-4">
              <span className="relative">
                <motion.span initial={false} animate={{ scale: step === 1 ? 0.93 : 1 }} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-sky-600 text-[16.5px] font-bold">
                  <Ic i="mdi:account-plus-outline" size={23} /> Add people
                </motion.span>
                <Mouse on={step < 2} down={step === 1} />
              </span>
              {rings ? (
                <div className="rounded-2xl border border-[#8ab4f8]/50 bg-[#1f242c]">
                  {[zoya, vikram].map((who) => (
                    <PersonRow key={who.name} who={who} sub="Calling…">
                      <span className="flex items-center gap-1 rounded-full bg-[#8ab4f8]/20 px-2.5 py-1 text-[13.5px] font-medium text-[#8ab4f8]">
                        <Ic i="mdi:phone-ring" size={17} className="animate-pulse" /> Ringing
                      </span>
                    </PersonRow>
                  ))}
                </div>
              ) : null}
              <div className="rounded-2xl bg-[#1f242c] pb-1">
                <span className="flex justify-between px-4 pt-3 pb-1.5 text-[15px] font-medium">
                  Contributors <span className="text-[#fff]/65">{here.length}</span>
                </span>
                {here.map((who) => (
                  <PersonRow key={who.name} who={who} sub={who === arjun ? "Meeting host" : "In Connect"} you={who === arjun} host={who === arjun}>
                    <Ic i="material-symbols:mic-outline-rounded" size={21} className="text-[#fff]/80" />
                  </PersonRow>
                ))}
              </div>
            </div>
          </Drawer>
        )
      }
    >
      <div className="grid h-full grid-cols-2 gap-4">
        {here.map((who, i) => (
          <motion.div key={who.name} layout initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 190, damping: 22, delay: i > 3 ? (i - 4) * 0.25 : 0 }} className="min-h-0">
            <CallTile who={who} you={who === arjun} host={who === arjun} talking={who === (inside ? zoya : priya)} room={who === kabir ? "office" : who === arjun ? "home" : undefined} className="h-full" />
          </motion.div>
        ))}
      </div>
    </CallScreen>
  );
}

const TYPED = "Sending it to the client now";
export const THREAD_TIMES = [1200, 1700, 1500, 1500, 1500, 1000, 500, 3900] as const;
/** The thread beside the call; when the call is left, the same thread is found in the group. */
export function ThreadScreen({ step }: BoardProps) {
  const over = step >= 7;
  return (
    <>
      <ChatPage chats={CHATS} open="Sales Team" head={<ChatHead group="Sales Team" sub="6 members" />}>
        <Message who={rahul} group time="9:58 AM">Quick call about the new prices?</Message>
        <Pop on={over} delay={0.45} from="below">
          <CallCard time="10:27 AM" text="With Neha Patel, Rahul Mehta and Priya Shah · lasted 25 min" replies={3} mouse={over} />
        </Pop>
        <Message who={priya} group time="10:28 AM">The price list is in the call&apos;s thread 👆</Message>
      </ChatPage>
      <Folding on={!over}>
        <CallScreen
          title={TITLE}
          time="16:20"
          count={4}
          open="thread"
          spot={step === 5 || step === 6 ? "leave" : undefined}
          down={step === 6}
          side={
            <ThreadSide note={step === 3 ? <Typing text={TYPED} /> : undefined}>
                <Pop on={step >= 1} from="below">
                  <Reply who={neha} time="10:15 AM">
                    New price list
                    <FileChip dark sheet name="Prices.xlsx" size="860 KB" />
                    <Pop on={step >= 3} className="absolute -right-3 -bottom-3 rounded-full border border-[#fff]/20 bg-[#3c4043] px-2.5 py-0.5 text-[15px] font-semibold">
                      👍 2
                    </Pop>
                  </Reply>
                </Pop>
                <Pop on={step >= 2} from="below">
                  <Reply who={rahul} time="10:16 AM">Got it, looks good</Reply>
                </Pop>
                <Pop on={step >= 4} from="below">
                  <Reply who={arjun} me time="10:16 AM">
                    {TYPED}
                  </Reply>
                </Pop>
            </ThreadSide>
          }
        >
          <div className="grid h-full grid-cols-2 grid-rows-2 gap-4">
            <CallTile who={neha} talking={step < 4} />
            <CallTile who={arjun} you host room="home" />
            <CallTile who={rahul} muted />
            <CallTile who={priya} room="study" talking={step >= 4 && !over} />
          </div>
        </CallScreen>
      </Folding>
    </>
  );
}

function Typing({ text }: { text: string }) {
  return (
    <motion.span initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 1.1, ease: "linear" }} className="block truncate text-[#fff]">
      {text}
    </motion.span>
  );
}

const PRESETS: RoomKind[] = ["office", "study", "beach"];
/** What the camera shows at each step, and the button that made it so. */
const LOOKS: { room: RoomKind; blur?: boolean; pick: string }[] = [
  { room: "home", pick: "None" },
  { room: "home", pick: "None" },
  { room: "home", pick: "None" },
  { room: "home", blur: true, pick: "Medium" },
  { room: "office", pick: "office" },
  { room: "beach", pick: "beach" },
  { room: "photo", pick: "photo" },
];
export const EFFECTS_TIMES = [1300, 600, 1400, 2000, 1900, 1900, 3200] as const;
/** The Background effects panel, opened during the call: blur, ready pictures, and one's own. `pair`: a call of two. */
export function EffectsScreen({ step, pair = false }: BoardProps & { pair?: boolean }) {
  const { room, blur = false, pick } = LOOKS[step];
  const choice = (label: string) => (
    <span key={label} className="relative">
      <span className={cn("block rounded-xl border px-4 py-1.5 text-[15.5px] font-semibold transition-colors duration-200", pick === label ? "border-[#8ab4f8] bg-[#8ab4f8]/20 text-[#8ab4f8]" : "border-[#5f6368]")}>{label}</span>
      <Mouse on={step > 2 && pick === label} />
    </span>
  );
  const picture = (kind: RoomKind) => (
    <span key={kind} className="relative">
      <span className={cn("relative block h-[56px] w-[84px] overflow-hidden rounded-xl transition-shadow duration-200", pick === kind ? "shadow-[0_0_0_3px_#8ab4f8]" : "shadow-[0_0_0_1px_#5f6368]")}>
        <Room kind={kind} />
      </span>
      <Mouse on={pick === kind} />
    </span>
  );
  const heading = (text: string) => <span className="mt-3 mb-1.5 block text-[13px] font-semibold tracking-wide text-[#fff]/65 uppercase">{text}</span>;
  return (
    <CallScreen
      title={pair ? "Call with Priya Shah" : TITLE}
      time="02:18"
      count={pair ? 2 : 4}
      spot={step < 2 ? "effects" : undefined}
      down={step === 1}
      open={step >= 2 ? "effects" : undefined}
      float={
        <Pop on={step >= 2} from="below" className="absolute right-5 bottom-[88px] z-30 w-[366px] rounded-3xl border border-[#3c4043] bg-[#202124] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
          <span className="flex items-center justify-between text-[18px] font-semibold">
            Background effects <Ic i="mdi:close" size={22} />
          </span>
          {heading("Original")}
          <span className="flex">{choice("None")}</span>
          {heading("Blur")}
          <span className="flex gap-2">{["Low", "Medium", "High"].map(choice)}</span>
          {heading("Virtual backgrounds")}
          <span className="flex gap-3">{PRESETS.map(picture)}</span>
          {heading("Custom (JPEG, JPG, PNG, WebP)")}
          <span className="flex items-center gap-3">
            {picture("photo")}
            <span className="flex h-[46px] items-center gap-2 rounded-xl border border-[#5f6368] px-4 text-[15.5px] font-semibold">
              <Ic i="mdi:upload" size={20} /> Replace
            </span>
          </span>
        </Pop>
      }
    >
      <div className="grid h-full grid-cols-[1.75fr_1fr] grid-rows-3 gap-4">
        <CallTile
          who={arjun}
          you
          host={!pair}
          talking
          className="row-span-3"
          behind={
            <AnimatePresence initial={false}>
              <motion.span key={`${room}${blur}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { delay: 0.35 } }} transition={{ duration: 0.45 }} className={cn("absolute -inset-4", blur && "blur-[11px]")}>
                <Room kind={room} />
              </motion.span>
            </AnimatePresence>
          }
        />
        <CallTile who={priya} className={pair && step < 2 ? "row-span-3" : undefined} />
        {pair ? null : (
          <>
            <CallTile who={kabir} muted />
            <CallTile who={neha} />
          </>
        )}
      </div>
    </CallScreen>
  );
}

const FILES = [
  { name: "Q4-launch.pdf", kind: "pdf", from: "Priya Shah" },
  { name: "budget-2027.xlsx", kind: "sheet", from: "Kabir Khan" },
  { name: "hero-banner.png", kind: "image", scene: 0, from: "You" },
  { name: "walkthrough.mp4", kind: "video", scene: 1, length: "2:14", from: "Neha Patel" },
  { name: "team-photo.png", kind: "image", scene: 2, from: "Rahul Mehta" },
  { name: "contract.docx", kind: "doc", from: "You" },
];
export const WORK_TIMES = [1500, 1000, 500, 1700, 500, 4000] as const;
/** The group call made small while a file is found and opened on the Files page. */
export function WorkScreen({ step }: BoardProps) {
  const small = step >= 3;
  const open = step >= 5;
  return (
    <>
      <AppWindow page="Files" bar={<CallBar on={small} name="Sales Team" />}>
        <div className="flex min-w-0 flex-1 flex-col bg-[#f8fafc] p-5">
          <span className="flex items-center gap-3">
            <span className="text-[24px] font-semibold text-slate-900">Files</span>
            {["All", "Sent by you", "Shared with you"].map((tab, i) => (
              <span key={tab} className={cn("rounded-lg px-3.5 py-1.5 text-[15.5px] font-semibold", i ? "text-slate-600" : "bg-[#deeefa] text-[#0078d4]", open && i === 2 && "hidden")}>
                {tab}
              </span>
            ))}
            <span className="ml-auto flex h-11 w-[230px] items-center gap-2 rounded-xl border border-slate-200 bg-[#fff] px-3 text-[15.5px] text-slate-500">
              <Ic i="mdi:magnify" size={21} /> Search files
            </span>
          </span>
          <div className={cn("mt-4 grid min-h-0 flex-1 gap-4", open ? "grid-cols-2 grid-rows-3" : "grid-cols-3 grid-rows-2")}>
            {FILES.map((file, i) => (
              <motion.span key={file.name} layout transition={{ type: "spring", stiffness: 190, damping: 25 }} className={cn("relative flex min-h-0 flex-col rounded-2xl border bg-[#fff]", open && i === 1 ? "border-[#0078d4] shadow-[0_0_0_2px_#0078d4]" : "border-slate-200")}>
                <span className="relative min-h-0 flex-1 overflow-hidden rounded-t-2xl">
                  <FileThumbnail file={file} />
                </span>
                <span className="px-3.5 py-2 leading-tight">
                  <span className="block truncate text-[16px] font-semibold text-slate-800">{file.name}</span>
                  <span className="block text-[13.5px] text-slate-500">{file.from}</span>
                </span>
                <Mouse on={i === 1 && (step === 3 || step === 4)} down={step === 4} />
              </motion.span>
            ))}
          </div>
        </div>
        <motion.div initial={false} animate={{ width: open ? 440 : 0 }} transition={{ type: "spring", stiffness: 190, damping: 26 }} className="shrink-0 overflow-hidden">
          <div className="flex h-full w-[440px] flex-col border-l border-slate-200 p-5">
            <span className="flex items-center gap-3">
              <Ic i="mdi:file-excel-box" size={38} className="text-emerald-600" />
              <span className="leading-tight">
                <span className="block text-[18px] font-semibold text-slate-900">budget-2027.xlsx</span>
                <span className="block text-[14px] text-slate-500">Kabir Khan · 860 KB</span>
              </span>
              <Ic i="mdi:close" size={24} className="ml-auto text-slate-500" />
            </span>
            <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 text-[16px]">
              {[
                ["Team", "2026", "2027"],
                ["Sales", "24 L", "32 L"],
                ["Design", "12 L", "15 L"],
                ["Support", "9 L", "11 L"],
                ["Office", "6 L", "7 L"],
                ["Total", "51 L", "65 L"],
              ].map((row, i) => (
                <span key={row[0]} className={cn("grid flex-1 grid-cols-3 items-center border-b border-slate-100 px-4", !i ? "bg-emerald-50 font-semibold text-emerald-800" : i === 5 && "bg-slate-50 font-semibold")}>
                  {row.map((cell, k) => (
                    <span key={cell} className={k ? "text-right tabular-nums" : undefined}>
                      {cell}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </AppWindow>
      <Folding on={!small}>
        <CallScreen title={TITLE} time="21:05" count={5} spot={step === 1 || step === 2 ? "small" : undefined} down={step === 2}>
          <div className="grid h-full grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-4">
            <CallTile who={priya} room="study" talking={!small} className="row-span-2" />
            <CallTile who={arjun} you host room="home" />
            <CallTile who={neha} />
            <CallTile who={kabir} room="office" muted />
            <CallTile who={rahul} />
          </div>
        </CallScreen>
      </Folding>
    </>
  );
}
