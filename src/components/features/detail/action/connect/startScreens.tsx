"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { BoardProps } from "../messaging/boardKit";
import { CallScreen, CallTile, ChatHead, Face, Ic, Message, Mouse, PEOPLE, Pop } from "./appKit";
import { ChatPage, type SideChat } from "./chatPage";
import { Preview } from "./preview";
import { Computer, PlainApp, SmallCall } from "./voiceScreens";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;

const CHATS: SideChat[] = [
  { who: neha, text: "Photo", time: "9:48", unread: 2, favorite: true },
  { name: "Sales Team", time: "9:40", pinned: true },
  { name: "Design team", time: "9:30", unread: 4 },
  { who: priya, text: "Call me when you are free", time: "10:01" },
  { who: kabir, text: "Thanks!", time: "Yesterday" },
  { who: rahul, text: "See you at lunch!", time: "Tue" },
  { who: meera, text: "You: Sent the report", time: "Mon" },
];

/** The chat a call is started from. */
function PriyaChat({ mouse = false, down = false }: { mouse?: boolean; down?: boolean }) {
  return (
    <ChatPage chats={CHATS} open="Priya Shah" head={<ChatHead who={priya} sub={<span className="text-emerald-700">Online</span>} mouse={mouse} down={down} />}>
      <Message who={priya} time="9:58 AM">The new prices are ready 🎉</Message>
      <Message who={arjun} me time="10:00 AM">Nice! Let us talk about them</Message>
      <Message who={priya} time="10:01 AM">Call me when you are free</Message>
    </ChatPage>
  );
}

export const PREJOIN_TIMES = [1300, 450, 1700, 800, 450, 900, 450, 1000, 2000, 900, 450, 1900] as const;
/** The window before the call: the camera goes on, a microphone is picked, the speaker is tried. */
export function PrejoinScreen({ step }: BoardProps) {
  return (
    <>
      <PriyaChat />
      <Preview
        on
        title="Start video call with Priya Shah"
        who={arjun}
        camera={step >= 2}
        talking={step === 2 || step === 6 || step === 7}
        playing={step === 8}
        devices={{ list: step === 5 || step === 6, headset: step >= 6 }}
        go="Connect"
        busy={step >= 11}
        spot={step < 2 ? "camera" : step === 3 || step === 4 ? "mic" : step === 5 || step === 6 ? "headset" : step === 7 || step === 8 ? "speaker" : step === 9 || step === 10 ? "go" : undefined}
        down={[1, 4, 6, 10].includes(step)}
      />
    </>
  );
}

export const CALL_TIMES = [1200, 900, 450, 1200, 450, 1800, 1900, 700, 450, 3600] as const;
/** Connect beside the name in the chat, a voice call, and then the cameras. */
export function DirectCallScreen({ step }: BoardProps) {
  const inside = step >= 5;
  const there = step >= 6;
  const camera = step >= 9;
  return (
    <>
      <PriyaChat mouse={step === 1 || step === 2} down={step === 2} />
      <Preview on={step >= 3} title="Start Connect with Priya Shah" who={arjun} camera={false} talking={step === 3} go="Connect" spot={step === 3 || step === 4 ? "go" : undefined} down={step === 4} />
      <motion.div initial={false} animate={{ clipPath: inside ? "circle(120% at 50% 60%)" : "circle(0% at 50% 60%)" }} transition={{ duration: inside ? 0.6 : 0.1, ease: "easeInOut" }} className="absolute inset-0 z-30">
        <CallScreen title={there ? "Call with Priya Shah" : "Calling Priya Shah"} time={camera ? "00:09" : there ? "00:02" : "00:00"} count={there ? 2 : 1} camera={camera} spot={step === 7 || step === 8 ? "camera" : undefined} down={step === 8}>
          <div className="flex h-full items-stretch justify-center gap-5">
            <motion.div initial={false} animate={{ flexGrow: there ? 1 : 0, opacity: there ? 1 : 0 }} transition={{ type: "spring", stiffness: 170, damping: 24 }} className={cn("min-w-0 basis-0", there || "-mr-5")}>
              <CallTile who={priya} camera={camera} talking={there} room="study" className="h-full" />
            </motion.div>
            <div className="max-w-[620px] min-w-0 flex-1">
              <CallTile who={arjun} you camera={camera} room="home" className="h-full" />
            </div>
          </div>
        </CallScreen>
      </motion.div>
    </>
  );
}

/** The question on a computer: somebody calls. */
function Asks({ on, mouse = false, down = false, wide = false }: { on: boolean; mouse?: boolean; down?: boolean; wide?: boolean }) {
  return (
    <motion.div initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 grid place-items-center bg-[#0f172a]/45">
      <Pop on={on} className={cn("rounded-2xl bg-[#fff] shadow-2xl", wide ? "w-[430px]" : "w-[390px]")}>
        <span className="flex items-center gap-3.5 px-5 py-3.5">
          <span className="relative">
            {on ? <span className="absolute inset-0 animate-ping rounded-full bg-[#0078d4]/40 [animation-duration:1.5s]" /> : null}
            <Face who={priya} size={54} className="relative" />
          </span>
          <span className="leading-snug">
            <span className="block text-[18px] font-semibold text-[#0078d4]">Join video call with Priya Shah</span>
            {wide ? <span className="block text-[14px] text-slate-500">Preview camera &amp; test audio before you join</span> : null}
          </span>
        </span>
        <span className="grid grid-cols-2 border-t border-slate-200 text-[16px] font-semibold">
          <span className="flex items-center justify-center gap-2 py-3 text-red-600">
            <Ic i="mdi:close" size={21} /> Decline
          </span>
          <span className="relative flex items-center justify-center gap-2 rounded-br-2xl bg-[#0078d4] py-3 text-[#fff]">
            <Ic i="mdi:headphones" size={21} /> Join Connect
            <Mouse on={mouse} down={down} />
          </span>
        </span>
      </Pop>
    </motion.div>
  );
}

const PhoneButton = ({ icon, label, colour, big = false }: { icon: string; label: string; colour: string; big?: boolean }) => (
  <span className="flex flex-col items-center gap-1.5 text-[14px] font-semibold text-slate-600">
    <span className={cn("grid place-items-center rounded-full", big ? "h-[70px] w-[70px] animate-bounce [animation-duration:1.4s]" : "h-[56px] w-[56px]")} style={{ background: colour, color: colour === "#fff" ? "#0078d4" : "#fff" }}>
      <Ic i={icon} size={big ? 32 : 26} />
    </span>
    {label}
  </span>
);

function Phone({ ringing, note }: { ringing: boolean; note: ReactNode }) {
  return (
    <div className="absolute top-1/2 right-9 h-[600px] w-[292px] -translate-y-1/2 rounded-[46px] bg-[#0f172a] p-[9px] shadow-[0_30px_60px_-20px_rgba(15,42,92,0.7)]">
      <div className="relative h-full overflow-hidden rounded-[38px] [background:linear-gradient(170deg,#0b3a63,#0078d4_55%,#7cc4f5)]">
        <span className="absolute inset-x-0 top-16 text-center text-[#fff]">
          <span className="block text-[58px] leading-none font-semibold tabular-nums">10:09</span>
          <span className="mt-2 block text-[16px]">Friday, 25 December</span>
        </span>
        <div className="absolute inset-x-3 top-[200px]">{note}</div>
        <motion.div initial={false} animate={{ opacity: ringing ? 1 : 0, y: ringing ? 0 : 40 }} transition={{ duration: 0.3 }} className="absolute inset-0 flex flex-col items-center px-4 pt-14 pb-6 text-slate-900 [background:linear-gradient(180deg,#fff,#f2f7fd_45%,#e4eef9)]">
          <span className="flex gap-1.5 text-[13px] font-semibold text-[#0078d4]">
            <span className="flex items-center gap-1 rounded-full bg-[#e1effb] px-3 py-1">
              <Ic i="mdi:video" size={16} /> Connect video
            </span>
            <span className="rounded-full bg-[#e1effb] px-3 py-1">Ringing</span>
          </span>
          <span className="mt-4 text-[27px] font-bold">Priya Shah</span>
          <span className="relative my-auto">
            {ringing ? <span className="absolute inset-0 animate-ping rounded-full bg-[#0078d4]/30 [animation-duration:1.5s]" /> : null}
            <Face who={priya} size={138} className="relative" />
          </span>
          <span className="flex w-full items-end justify-between px-1">
            <PhoneButton icon="mdi:phone-hangup" label="Decline" colour="#ea4335" />
            <PhoneButton icon="mdi:video" label="Accept" colour="#16a34a" big />
            <PhoneButton icon="mdi:message-text-outline" label="Message" colour="#fff" />
          </span>
          <span className="mt-4 text-[13.5px] text-slate-500">Swipe up or tap to answer</span>
        </motion.div>
        <span className="absolute top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-full bg-[#0f172a]" />
      </div>
    </div>
  );
}

export const INCOMING_TIMES = [1500, 2600, 900, 450, 3900] as const;
/** One call on three devices: it is answered on the computer, and the others go quiet. */
export function IncomingScreen({ step }: BoardProps) {
  const ringing = step >= 1 && step < 4;
  const inside = step >= 4;
  return (
    <div className="absolute inset-0 [background:radial-gradient(60%_70%_at_0%_0%,#fff,transparent),linear-gradient(135deg,#e3f1fc,#cfe6f8)]">
      <motion.div initial={false} animate={ringing ? { rotate: [0, -0.5, 0.5, -0.5, 0] } : { rotate: 0 }} transition={ringing ? { duration: 0.5, repeat: Infinity, repeatDelay: 0.7 } : { duration: 0.2 }} className="absolute inset-0">
        <Computer label="Desktop app" icon="mdi:desktop-tower-monitor" className="top-7 left-8 right-[372px] h-[378px]">
          <PlainApp />
          <Asks on={ringing} wide mouse={step === 2 || step === 3} down={step === 3} />
          <motion.div initial={false} animate={{ clipPath: inside ? "circle(130% at 60% 60%)" : "circle(0% at 60% 60%)" }} transition={{ duration: inside ? 0.6 : 0.1, ease: "easeInOut" }} className="absolute inset-0">
            <SmallCall time="00:04" />
          </motion.div>
        </Computer>
        <Computer label="Browser" icon="mdi:web" className="bottom-7 left-[90px] right-[410px] h-[246px]">
          <PlainApp />
          <Asks on={ringing} />
        </Computer>
        <Phone
          ringing={ringing}
          note={
            <span className="flex items-center gap-3 rounded-2xl bg-[#fff]/95 p-3 text-slate-800 shadow-lg">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-600">
                <Ic i="mdi:phone-missed" size={24} />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[15.5px] font-semibold">Missed call</span>
                <span className="block truncate text-[14px] text-slate-500">Kabir Khan · 9:12 AM</span>
              </span>
            </span>
          }
        />
      </motion.div>
    </div>
  );
}
