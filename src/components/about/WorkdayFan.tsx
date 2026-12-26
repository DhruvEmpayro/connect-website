"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import { Check, FileSpreadsheet, FileText, Image as ImageIcon, ListChecks, MessageCircle, Mic, Paperclip, Phone, PhoneOff, User, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* Every size inside a card is in em, so the whole card scales with the window. */

const ChatArt = () => (
  <div className="flex flex-col gap-[0.7em]">
    <p className="self-start rounded-[1.1em] rounded-bl-[0.25em] bg-[#fff] px-[1em] py-[0.65em] text-[#1f1d1a]">Is the offer ready?</p>
    <p className="self-end rounded-[1.1em] rounded-br-[0.25em] bg-[#1f1d1a] px-[1em] py-[0.65em] text-[#fff]">Almost. Call me?</p>
    <p className="flex gap-[0.35em] self-start rounded-[1.1em] rounded-bl-[0.25em] bg-[#fff] px-[1em] py-[0.9em]">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-[0.5em] w-[0.5em] rounded-full bg-[#1f1d1a]/45" />
      ))}
    </p>
  </div>
);

const CallArt = () => (
  <div className="flex flex-col items-center">
    <span className="grid h-[5.6em] w-[5.6em] place-items-center rounded-full bg-[#fff] text-[#d13a0b] shadow-[0_0_0_0.8em_rgba(255,255,255,0.22),0_0_0_1.7em_rgba(255,255,255,0.1)]">
      <User className="h-[2.8em] w-[2.8em]" />
    </span>
    <p className="mt-[2.2em] font-bold">Priya · 02:14</p>
    <div className="mt-[0.8em] flex gap-[0.7em]">
      <span className="grid h-[2.6em] w-[2.6em] place-items-center rounded-full bg-[#fff]/25"><Mic className="h-[1.2em] w-[1.2em]" /></span>
      <span className="grid h-[2.6em] w-[2.6em] place-items-center rounded-full bg-[#1f1d1a]"><PhoneOff className="h-[1.2em] w-[1.2em]" /></span>
    </div>
  </div>
);

const PEOPLE = ["#ffd166", "#ff8a65", "#7cc7f2", "#c5a3ff"];
const MeetingArt = () => (
  <div>
    <div className="grid grid-cols-2 gap-[0.5em]">
      {PEOPLE.map((colour) => (
        <span key={colour} style={{ background: colour }} className="grid h-[4.6em] place-items-end justify-center overflow-hidden rounded-[0.9em] text-[#1f1d1a]/75">
          <User className="-mb-[0.45em] h-[3.4em] w-[3.4em] fill-current" />
        </span>
      ))}
    </div>
    <p className="mt-[0.9em] flex items-center justify-center gap-[0.5em] font-bold">
      <span className="h-[0.6em] w-[0.6em] rounded-full bg-[#fff]" /> 4 people talking
    </p>
  </div>
);

const FILES = [
  { icon: FileText, name: "Offer final.pdf" },
  { icon: FileSpreadsheet, name: "Budget.xlsx" },
  { icon: ImageIcon, name: "Site photo.jpg" },
];
const FilesArt = () => (
  <div className="flex flex-col gap-[0.6em]">
    {FILES.map(({ icon: Icon, name }) => (
      <p key={name} className="flex items-center gap-[0.7em] rounded-[0.9em] bg-[#fff] p-[0.7em] font-semibold text-[#1f1d1a]">
        <Icon className="h-[1.6em] w-[1.6em] shrink-0 text-[#0f78b6]" /> {name}
      </p>
    ))}
  </div>
);

const TODOS = ["Send the offer", "Book the visit", "Tell the team"];
const TodoArt = () => (
  <div className="flex flex-col gap-[1em] rounded-[1.1em] bg-[#fff]/14 p-[1.1em]">
    {TODOS.map((todo) => (
      <p key={todo} className="flex items-center gap-[0.7em] font-semibold">
        <span className="grid h-[1.5em] w-[1.5em] shrink-0 place-items-center rounded-full bg-[#fff] text-[#0d5fd0]">
          <Check className="h-[1em] w-[1em]" strokeWidth={3.5} />
        </span>
        {todo}
      </p>
    ))}
  </div>
);

/** One piece of work, start to done, in the colours of the Connect mark. Small screens show the middle three. */
const CARDS: { icon: typeof Phone; title: string; colour: string; ink?: string; art: ReactNode }[] = [
  { icon: MessageCircle, title: "Ask", colour: "#f5ab0a", ink: "#1f1d1a", art: <ChatArt /> },
  { icon: Phone, title: "Call", colour: "#d13a0b", art: <CallArt /> },
  { icon: Video, title: "Meet", colour: "#0d7c3e", art: <MeetingArt /> },
  { icon: Paperclip, title: "Share", colour: "#0f78b6", art: <FilesArt /> },
  { icon: ListChecks, title: "Done", colour: "#0d5fd0", art: <TodoArt /> },
];

/** A stack of cards that opens like a hand of cards, once. Pointing at a card lifts it. */
export function WorkdayFan({ className }: { className?: string }) {
  const reduce = !!useReducedMotion();
  const open = useMotionValue(0);

  useEffect(() => {
    const controls = animate(open, 1, reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 15, delay: 0.9 });
    return () => controls.stop();
  }, [open, reduce]);

  return (
    <motion.ul
      aria-hidden
      className={cn("relative mx-auto h-[21.5em] w-[14.5em] text-[2.2vw] [--step:94%] md:text-[clamp(0.68rem,1.15vw,1rem)] md:[--step:92%] lg:[--step:97%]", className)}
      style={{ "--open": open } as CSSProperties}
      initial={reduce ? false : { opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {CARDS.map(({ icon: Icon, title, colour, ink = "#fff", art }, i) => {
        const side = i - 2;
        return (
          <li
            key={title}
            className={cn("group absolute inset-x-0 top-0 h-[18em]", Math.abs(side) === 2 && "hidden md:block")}
            style={{
              zIndex: 3 - Math.abs(side),
              transform: `translate(calc(var(--step) * ${side} * var(--open)), calc(${side * side * 0.8}em * var(--open))) rotate(calc(${side * 5}deg * var(--open)))`,
            }}
          >
            <div
              style={{ background: colour, color: ink }}
              className="flex h-full flex-col rounded-[1.8em] border-[0.3em] border-[#fff] p-[1.2em] shadow-[0_1.6em_2.6em_-1.4em_rgba(31,29,26,0.55)] transition-transform duration-300 ease-out group-hover:-translate-y-[1.2em]"
            >
              <p className="heading-display flex items-center justify-between text-[1.7em] font-extrabold">
                {title} <Icon className="h-[0.95em] w-[0.95em]" />
              </p>
              <div className="flex flex-1 flex-col justify-center text-[0.9em] leading-tight font-medium">{art}</div>
            </div>
          </li>
        );
      })}
    </motion.ul>
  );
}
