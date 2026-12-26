"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent } from "framer-motion";
import { CheckCheck, FileText, Globe, Hash, Lock, MessageCircle, Minus, Monitor, MonitorSmartphone, Phone, Search, SendHorizontal, Smartphone, Square, Users, Video, X } from "lucide-react";
import { StoreBadges } from "@/components/home/StoreBadges";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { useStillLayout } from "@/hooks/useStillLayout";

const SCREENS = [
  { icon: Smartphone, name: "Phone", note: "Android and iPhone" },
  { icon: Globe, name: "Browser", note: "Nothing to install" },
  { icon: Monitor, name: "Desktop", note: "Windows app" },
];
/** The size of the window as each screen. --room is the height that is free for it. */
const SIZES = [
  "h-[min(var(--room),31rem)] w-[clamp(11.5rem,calc(var(--room)*0.56),15.5rem)] rounded-[2.2rem]",
  "h-[min(var(--room),29rem,max(19rem,62vw))] w-[min(100%,50rem)] rounded-2xl",
  "h-[min(var(--room),32rem,max(21rem,62vw))] w-[min(100%,62rem)] rounded-xl",
];
/** One conversation; `from` is the screen on which each message appears. */
const TALK = [
  { from: 0, me: false, text: "Is the client deck ready?" },
  { from: 0, me: true, text: "Almost. I'm on the train, sending it soon." },
  { from: 1, me: true, text: "At my desk now. Here it is.", file: "Client-deck.pdf" },
  { from: 2, me: false, text: "Got it. Shall we go through it on a call?" },
];
const CHATS = [
  { icon: MessageCircle, name: "Neha Patel", on: true },
  { icon: Hash, name: "General" },
  { icon: Users, name: "Sales team" },
  { icon: Users, name: "Design" },
];
const MORPH = "transition-all duration-700 ease-[cubic-bezier(0.3,1.25,0.45,1)] motion-reduce:transition-none";

/** One chat window that turns from a phone into a browser and then into the desktop app, while the chat goes on. */
export function EveryScreen() {
  return useStillLayout() ? <Still /> : <Pinned />;
}

function Pinned() {
  const ref = useRef<HTMLElement>(null);
  const p = usePinnedProgress(ref);
  const [screen, setScreen] = useState(0);
  useMotionValueEvent(p, "change", (v) => setScreen(v < 0.3 ? 0 : v < 0.62 ? 1 : 2));
  const pick = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * [0.12, 0.46, 0.84][i]);
  };
  return (
    <section ref={ref} aria-label="Apps" className="relative h-[300svh] border-t border-line">
      <Stage screen={screen} pick={pick} className="sticky top-0" />
    </section>
  );
}

/** Reduced motion: nothing follows the scroll, the buttons change the screen. */
function Still() {
  const [screen, setScreen] = useState(2);
  return (
    <section aria-label="Apps" className="border-t border-line">
      <Stage screen={screen} pick={setScreen} />
    </section>
  );
}

function Stage({ screen, pick, className }: { screen: number; pick: (i: number) => void; className?: string }) {
  return (
    <div className={cn("relative flex h-svh flex-col items-center overflow-hidden px-4 pt-[5.5rem] pb-5 [--room:max(15rem,calc(100svh-26.5rem))] [@media(max-height:700px)]:[--room:max(15rem,calc(100svh-24rem))] sm:pt-[6.75rem] sm:[--room:max(15rem,calc(100svh-23rem))] [@media(max-height:500px)]:h-auto! [@media(max-height:500px)]:[--room:17rem]!", className)}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50rem_55%_at_50%_58%,rgba(23,96,127,0.2),transparent)]" />
      <div className="relative text-center">
        <Eyebrow icon={MonitorSmartphone} className="[@media(max-height:700px)]:hidden">Apps</Eyebrow>
        <h2 className="heading-display mt-2 text-3xl leading-[1.08] font-bold text-balance text-navy max-[374px]:text-[1.6rem] sm:text-5xl">
          One chat. <span className="text-orange-500">Every screen.</span>
        </h2>
      </div>

      <div className="relative mt-4 flex w-full min-h-0 flex-1 items-center justify-center">
        <Window screen={screen} />
      </div>

      <div className="relative mt-4 flex w-full max-w-xl justify-center gap-1 rounded-2xl border border-border bg-[#fff] p-1">
        {SCREENS.map(({ icon: Icon, name, note }, i) => (
          <button key={name} type="button" onClick={() => pick(i)} aria-pressed={i === screen} className={cn("focus-ring relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-2 py-2 text-left max-[374px]:gap-1.5 max-[374px]:px-1 transition-colors duration-300", i === screen ? "text-[#fff]" : "text-navy hover:bg-navy/5")}>
            {i === screen ? <motion.span layoutId="every-screen" className="absolute inset-0 rounded-xl bg-[#17607f]" transition={{ type: "spring", stiffness: 380, damping: 32 }} /> : null}
            <Icon className="relative h-5 w-5 shrink-0" aria-hidden />
            <span className="relative">
              <span className="block text-sm leading-tight font-semibold">{name}</span>
              <span className={cn("hidden text-xs leading-tight sm:block", i === screen ? "text-[#fff]/80" : "text-muted")}>{note}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="relative mt-3">
        <StoreBadges />
      </div>
    </div>
  );
}

/** A picture of Connect. Its frame, bars and side lists change with the screen; the chat in the middle is the same one throughout. */
function Window({ screen }: { screen: number }) {
  const phone = screen === 0;
  return (
    <div
      role="img"
      aria-label={`The same Connect chat on ${["a phone", "a browser", "the desktop app"][screen]}`}
      className={cn("relative flex flex-col overflow-hidden border-[#14202a] bg-[#fff] shadow-[0_50px_90px_-40px_rgba(15,50,66,0.65)]", MORPH, SIZES[screen], phone ? "border-[7px]" : "border-[3px]")}
    >
      {/* Top bar: phone status, browser tab, or window title */}
      <div className={cn("relative shrink-0 overflow-hidden text-[11px] font-semibold", MORPH, phone ? "h-6 bg-[#fff] text-navy" : screen === 1 ? "h-10 bg-[#dfe7eb] text-navy" : "h-8 bg-[#0f445a] text-[#fff]")}>
        <AnimatePresence initial={false}>
          <motion.div key={screen} className="absolute inset-0 flex items-center gap-2 px-3" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: 0.3 }}>
            {phone ? (
              <>
                <span>9:41</span>
                <span className="absolute top-1.5 left-1/2 h-3 w-14 -translate-x-1/2 rounded-full bg-[#14202a]" />
              </>
            ) : screen === 1 ? (
              <>
                {["#ed6a5e", "#f5bf4f", "#61c554"].map((colour) => (
                  <i key={colour} className="h-2.5 w-2.5 rounded-full" style={{ background: colour }} />
                ))}
                <span className="ml-2 flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-full bg-[#fff] px-3">
                  <Lock className="h-3 w-3 text-emerald-700" /> Connect
                </span>
              </>
            ) : (
              <>
                <MessageCircle className="h-3.5 w-3.5" /> Connect
                <span className="ml-auto flex gap-3">
                  <Minus className="h-3.5 w-3.5" />
                  <Square className="h-3 w-3" />
                  <X className="h-3.5 w-3.5" />
                </span>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Chat list: icons only on narrow pages */}
        <div className={cn("shrink-0 overflow-hidden bg-[#f3f7f9]", MORPH, phone ? "w-0" : "w-12 sm:w-52")}>
          <div className="w-12 space-y-1 p-1.5 sm:w-52 sm:p-2.5">
            <span className="mb-2 hidden h-8 items-center gap-2 rounded-lg bg-[#fff] px-2.5 text-xs text-muted sm:flex">
              <Search className="h-3.5 w-3.5" /> Search
            </span>
            {CHATS.map(({ icon: Icon, name, on }) => (
              <span key={name} className={cn("flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-semibold whitespace-nowrap sm:h-10", on ? "bg-[#17607f] text-[#fff]" : "text-navy")}>
                <Icon className="h-4 w-4 shrink-0" /> <span className="hidden sm:inline">{name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-12 shrink-0 items-center gap-2 border-b border-[#e3eaee] px-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#a5305c] text-xs font-bold text-[#fff]">N</span>
            <span className="min-w-0 truncate text-[13px] leading-tight font-semibold text-navy">
              Neha Patel <span className="block text-[11px] font-medium text-emerald-700">Online</span>
            </span>
            <span className="ml-auto flex gap-3 text-[#17607f]">
              <Phone className="h-4 w-4" />
              <Video className="h-4 w-4" />
            </span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden p-3">
            <AnimatePresence initial={false}>
              {TALK.filter(({ from }) => from <= screen).map(({ me, text, file }) => (
                <motion.div
                  key={text}
                  className={cn("w-fit max-w-[85%] shrink-0 rounded-2xl px-3 py-2 text-[13px] leading-snug", me ? "origin-bottom-right self-end rounded-br-sm bg-[#17607f] text-[#fff]" : "origin-bottom-left self-start rounded-bl-sm bg-[#edf2f5] text-navy")}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1, transition: { type: "spring", stiffness: 340, damping: 20, delay: 0.55 } }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                >
                  {text}
                  {file ? (
                    <span className="mt-1.5 flex items-center gap-2 rounded-lg bg-[#fff]/15 px-2 py-1.5 text-xs font-semibold">
                      <FileText className="h-4 w-4" /> {file}
                    </span>
                  ) : null}
                  {me ? <CheckCheck className="mt-0.5 ml-auto h-3.5 w-3.5 text-[#a9e1f5]" /> : null}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="mx-3 mb-3 flex h-9 shrink-0 items-center justify-between rounded-full border border-[#d6e0e5] pr-1 pl-3.5 text-xs text-muted">
            Message
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#17607f] text-[#fff]">
              <SendHorizontal className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        {/* The desktop app has room for the files as well */}
        <div className={cn("hidden shrink-0 overflow-hidden border-l bg-[#f9fbfc] lg:block", MORPH, screen === 2 ? "w-52 border-[#e3eaee]" : "w-0 border-transparent")}>
          <div className="w-52 p-3">
            <p className="text-xs font-bold text-navy">Shared files</p>
            {["Client-deck.pdf", "Pricing.xlsx", "Logo.png"].map((name) => (
              <span key={name} className="mt-2 flex items-center gap-2 rounded-lg border border-[#e3eaee] bg-[#fff] px-2.5 py-2 text-xs font-semibold text-navy">
                <FileText className="h-4 w-4 text-[#17607f]" /> {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
