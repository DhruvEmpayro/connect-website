"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { BoardProps } from "../messaging/boardKit";
import { CallBar, CallCard, CallScreen, CallTile, ChatHead, Face, FileChip, Folding, full, Ic, Message, PEOPLE, Pop, Pressed } from "./appKit";
import { ChatPage, type SideChat } from "./chatPage";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;

const CHATS: SideChat[] = [
  { who: neha, text: "Is the price list final?", time: "10:06", unread: 1, favorite: true },
  { name: "Sales Team", time: "9:40", pinned: true },
  { name: "Design team", time: "9:30", unread: 4 },
  { who: priya, text: "Call started", time: "10:02" },
  { who: kabir, text: "Thanks!", time: "Yesterday" },
  { who: rahul, text: "See you at lunch!", time: "Tue" },
  { who: meera, text: "You: Sent the report", time: "Mon" },
];

export const SMALLCALL_TIMES = [1700, 1100, 500, 1500, 500, 1600, 1600, 3600] as const;
/** Minimize folds the call into the bar at the bottom; another chat is opened and answered while it goes on. */
export function SmallCallScreen({ step }: BoardProps) {
  const small = step >= 3;
  const other = step >= 5;
  return (
    <>
      <ChatPage
        chats={CHATS}
        open={full(other ? neha : priya)}
        mouse={step === 3 || step === 4 ? "Neha Patel" : undefined}
        down={step === 4}
        bar={<CallBar on={small} name="Priya Shah" />}
        head={<ChatHead who={other ? neha : priya} sub={other ? <span className="text-emerald-700">Online</span> : <span className="text-sky-700">In call</span>} />}
      >
        {other ? (
          <>
            <Message who={neha} time="10:06 AM">Is the price list final?</Message>
            <Pop on={step >= 6} from="below">
              <Message who={arjun} me time="10:07 AM">Almost, I am on a call with Priya about it</Message>
            </Pop>
            <Pop on={step >= 7} from="below">
              <Message who={neha} time="10:07 AM">Perfect, no hurry 🙌</Message>
            </Pop>
          </>
        ) : (
          <Message who={priya} time="10:01 AM">Can we talk about the new prices?</Message>
        )}
      </ChatPage>
      <Folding on={!small}>
        <CallScreen title="Call with Priya Shah" time="04:12" count={2} spot={step === 1 || step === 2 ? "small" : undefined} down={step === 2}>
          <div className="grid h-full grid-cols-2 gap-5">
            <CallTile who={priya} room="study" talking={!small} />
            <CallTile who={arjun} room="home" you />
          </div>
        </CallScreen>
      </Folding>
    </>
  );
}

export function Computer({ label, icon, className, children }: { label: string; icon: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("absolute flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-[#fff] shadow-[0_30px_60px_-24px_rgba(15,42,92,0.55)]", className)}>
      <span className="flex h-[42px] shrink-0 items-center gap-2 bg-slate-100 px-4 text-[16px] font-semibold text-slate-700">
        {["#f87171", "#fbbf24", "#34d399"].map((dot) => (
          <span key={dot} className="h-3 w-3 rounded-full" style={{ background: dot }} />
        ))}
        <Ic i={icon} size={21} className="ml-3 text-[#0078d4]" /> {label}
      </span>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/** The app on a computer where the call is not: its top bar, and a chat below it. */
export function PlainApp({ alert }: { alert?: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col">
      <span className="flex h-[60px] shrink-0 items-center gap-3 border-b border-slate-200 px-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/connect-mark.webp" alt="" className="h-8 w-auto" />
        <span className="flex h-10 flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 text-[15px] text-slate-500">
          <Ic i="mdi:magnify" size={20} /> Search
        </span>
        {alert}
        <Face who={arjun} size={42} online />
      </span>
      <div className="flex flex-1 flex-col gap-3 bg-[#f8fafc] p-4">
        <Message who={neha} time="10:06 AM">Is the price list final?</Message>
        <Message who={arjun} me time="10:07 AM">Almost done</Message>
      </div>
    </div>
  );
}

export function SmallCall({ time }: { time: string }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#202124] text-[#fff]">
      <span className="flex h-[52px] shrink-0 items-center gap-3 border-b border-[#3c4043] bg-[#1a1b1e] px-4 text-[16px] font-semibold">
        Call with Priya Shah
        <span className="flex items-center gap-1.5 rounded-full border border-[#3c4043] bg-[#292a2d] px-3 py-0.5 text-[14px] font-medium">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> {time}
        </span>
      </span>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-3 p-4">
        <CallTile who={priya} room="study" talking />
        <CallTile who={arjun} you />
      </div>
      <span className="flex justify-center gap-2.5 pb-4">
        {["material-symbols:mic-rounded", "material-symbols:videocam-rounded", "mdi:monitor-share", "mdi:phone-hangup"].map((icon, i) => (
          <span key={icon} className={cn("grid h-11 w-11 place-items-center rounded-full", i === 3 ? "bg-[#ea4335]" : "bg-[#3c4043]")}>
            <Ic i={icon} size={23} />
          </span>
        ))}
      </span>
    </div>
  );
}

export const SWITCH_TIMES = [1700, 900, 1700, 600, 1500, 3600] as const;
/** The same account on two computers: "Switch here" on the second one takes the running call over. */
export function SwitchScreen({ step }: BoardProps) {
  const moved = step >= 4;
  return (
    <div className="absolute inset-0 [background:radial-gradient(60%_70%_at_0%_0%,#fff,transparent),linear-gradient(135deg,#e3f1fc,#cfe6f8)]">
      <Computer label="Office computer" icon="mdi:desktop-tower-monitor" className="top-8 left-8 h-[420px] w-[600px]">
        <PlainApp />
        <motion.div initial={false} animate={{ opacity: moved ? 0 : 1, scale: moved ? 0.94 : 1 }} transition={{ duration: 0.3 }} className="absolute inset-0">
          <SmallCall time="12:40" />
        </motion.div>
        <Pop on={moved} from="below" delay={0.2} className="absolute top-3 left-3 z-10 flex items-center gap-2.5 rounded-xl bg-[#fff] px-4 py-3 text-[15.5px] font-semibold text-slate-800 shadow-[0_12px_30px_-8px_rgba(15,23,42,0.5)]">
          <Ic i="mdi:check-circle" size={23} className="text-emerald-500" /> This call moved to another tab or device.
        </Pop>
      </Computer>

      <Computer label="Your laptop" icon="mdi:laptop" className="right-8 bottom-8 h-[440px] w-[640px]">
        <PlainApp
          alert={
            <Pressed on={step === 0 || step === 1} down={step === 1} className={cn("relative grid h-11 w-11 place-items-center rounded-xl text-[#d97706]", step >= 1 ? "bg-[#fef3c7]" : "bg-[#fffbeb]")}>
              <span className="absolute inset-0 animate-pulse rounded-xl ring-2 ring-[#fcd34d]" />
              <Ic i="mdi:monitor-cellphone" size={25} />
              <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#fff]" />
            </Pressed>
          }
        />
        <Pop on={step >= 2 && !moved} className="absolute top-[66px] right-5 w-[430px] origin-top-right rounded-2xl border border-slate-200 bg-[#fff] p-5 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.45)]">
          <span className="flex items-center gap-3.5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fffbeb] text-[#d97706] ring-1 ring-[#fde68a]">
              <Ic i="mdi:monitor-cellphone" size={26} />
            </span>
            <span className="leading-snug">
              <span className="block text-[17px] font-semibold text-slate-800">You&apos;re in this call on another device</span>
              <span className="block text-[15px] text-slate-500">Connect with Priya Shah</span>
            </span>
          </span>
          <span className="mt-5 grid grid-cols-2 gap-3 text-[16.5px] font-semibold">
            <Pressed on={step === 2 || step === 3} down={step === 3} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0078d4] text-[#fff]">
              <Ic i="mdi:swap-horizontal" size={23} /> Switch here
            </Pressed>
            <span className="flex h-12 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-700">Leave call</span>
          </span>
        </Pop>
        <motion.div initial={false} animate={{ clipPath: moved ? "circle(130% at 60% 45%)" : "circle(0% at 60% 45%)" }} transition={{ duration: moved ? 0.65 : 0.15, ease: "easeInOut" }} className="absolute inset-0">
          <SmallCall time={step >= 5 ? "12:49" : "12:46"} />
        </motion.div>
      </Computer>
    </div>
  );
}

const CARD_CHATS = CHATS.map((chat) => (chat.who === priya ? { ...chat, text: "A Connect happened", time: "10:27" } : chat));

export const AFTERCALL_TIMES = [1300, 1900, 1200, 500, 1600, 3800] as const;
/** After the call its card stays in the chat, and View thread opens what was shared. */
export function AfterCallScreen({ step }: BoardProps) {
  const open = step >= 4;
  return (
    <ChatPage
      chats={CARD_CHATS}
      open="Priya Shah"
      narrow={open}
      head={<ChatHead who={priya} sub={<span className="text-emerald-700">Online</span>} action={open ? <span /> : undefined} />}
      side={
        <motion.div initial={false} animate={{ width: open ? 366 : 0 }} transition={{ type: "spring", stiffness: 190, damping: 26 }} className="shrink-0 overflow-hidden">
          <div className="flex h-full w-[366px] flex-col border-l border-slate-200">
            <span className="flex h-[70px] shrink-0 items-center justify-between border-b border-slate-200 px-5 text-[19px] font-semibold text-slate-900">
              Thread <Ic i="mdi:close" size={23} className="text-slate-500" />
            </span>
            <div className="flex flex-1 flex-col gap-4 bg-[#f8fafc] p-4">
              <Pop on={open} delay={0.35} from="below">
                <Message who={priya} time="10:09 AM">
                  Here is the plan
                  <FileChip name="Plan.pdf" size="1.2 MB" />
                </Message>
              </Pop>
              <Pop on={step >= 5} from="below">
                <Message who={arjun} me time="10:14 AM">
                  And the design:{" "}
                  <span className="font-medium text-[#0078d4] underline">acme.com/design</span>
                </Message>
              </Pop>
              <span className="mt-auto rounded-xl border border-slate-200 bg-[#fff] px-4 py-3 text-center text-[14.5px] text-slate-600">This call has ended. New replies can&apos;t be added to its thread.</span>
            </div>
          </div>
        </motion.div>
      }
    >
      <Message who={priya} time="10:01 AM">Shall we go over the plan?</Message>
      <Pop on={step >= 1} from="below">
        <CallCard time="10:27 AM" text="With Priya Shah · lasted 25 min" replies={2} mouse={step === 2 || step === 3} down={step === 3} />
      </Pop>
    </ChatPage>
  );
}
