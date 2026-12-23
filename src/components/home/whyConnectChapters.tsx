import type { ComponentType, ReactNode } from "react";
import { AlarmClock, FileText, FileX2, PhoneCall, PhoneMissed, StickyNote } from "lucide-react";
import { BuriedAfter, CallsAfter, FilesAfter, FollowUpAfter } from "@/components/home/WhyConnectAfter";
import { Face, type SceneProps } from "@/components/home/whyConnectKit";
import { cn } from "@/lib/utils";

/* The four chapters of the Why Connect scroll story: the loose pieces of each problem, then its Connect scene. */

const CARD = "rounded-2xl border bg-white shadow-[0_18px_40px_-18px_rgba(64,46,22,0.45)]";

function Bubble({ children, alert }: { children: ReactNode; alert?: boolean }) {
  return (
    <p
      className={cn(
        CARD,
        "rounded-bl-sm px-3.5 py-2.5 text-[13px] sm:px-5 sm:py-3.5 sm:text-base",
        alert ? "border-rose-400 bg-rose-50 font-semibold text-rose-700" : "border-zinc-200 text-zinc-600",
      )}
    >
      {children}
    </p>
  );
}

function Quote({ who, children }: { who: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <Face name={who} />
      <Bubble alert>{children}</Bubble>
    </div>
  );
}

function Note({ icon: Icon, title, sub, alert }: { icon: typeof FileText; title: string; sub: string; alert?: boolean }) {
  return (
    <div className={cn(CARD, "flex items-center gap-2.5 px-3 py-2.5 sm:gap-3.5 sm:px-5 sm:py-4", alert ? "border-rose-400" : "border-zinc-200")}>
      <Icon className={cn("h-5 w-5 shrink-0 sm:h-7 sm:w-7", alert ? "text-rose-600" : "text-zinc-400")} />
      <div>
        <p className="text-[13px] font-semibold text-navy sm:text-base">{title}</p>
        <p className={cn("text-xs sm:text-[13px]", alert ? "text-rose-600" : "text-zinc-500")}>{sub}</p>
      </div>
    </div>
  );
}

function Sticky({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-24 w-24 flex-col justify-between rounded-md bg-[#fdeba4] p-3 text-[#5b4708] shadow-[0_18px_36px_-16px_rgba(64,46,22,0.5)] sm:h-36 sm:w-36 sm:p-4">
      <StickyNote className="h-4 w-4 sm:h-5 sm:w-5" />
      <p className="text-[13px] leading-tight font-semibold sm:text-base">{children}</p>
    </div>
  );
}

export type Chapter = {
  id: string;
  issue: string;
  before: string;
  fix: string;
  /** Up to seven loose pieces; each takes the matching slot around the stage. */
  pieces: ReactNode[];
  After: ComponentType<SceneProps>;
};

export const CHAPTERS: Chapter[] = [
  {
    id: "buried",
    issue: "Important messages get buried.",
    before: "Riya's question is lost under everyone else's chatter.",
    fix: "@mentions, threads, and pins keep answers easy to find.",
    After: BuriedAfter,
    pieces: [
      <Bubble key="q" alert>Riya: Which proposal is final?</Bubble>,
      <Bubble key="a">Happy birthday Neha! 🎂</Bubble>,
      <Bubble key="b">Did you watch the match?</Bubble>,
      <span key="n" className="block rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-[#fff] shadow-lg sm:px-6 sm:py-3 sm:text-xl">42 unread</span>,
      <Bubble key="c">Who has the parking pass?</Bubble>,
      <Bubble key="d">Good morning everyone 🌞</Bubble>,
      <Bubble key="e">Lunch at 1?</Bubble>,
    ],
  },
  {
    id: "calls",
    issue: "Phone calls leave no record.",
    before: "Two people remember the same call differently.",
    fix: "Calls start in the chat, and the notes stay there.",
    After: CallsAfter,
    pieces: [
      <Note key="a" icon={PhoneMissed} title="Missed call from Riya" sub="9:40 AM" alert />,
      <Quote key="b" who="Aman">“I said Monday!”</Quote>,
      <Quote key="c" who="Riya">“He said Friday.”</Quote>,
      <Note key="d" icon={PhoneMissed} title="Missed call from Riya" sub="9:55 AM" alert />,
      <Note key="e" icon={PhoneCall} title="Call with Riya, 4 min" sub="Nothing written down" />,
      <Bubble key="f">What did we agree on?</Bubble>,
    ],
  },
  {
    id: "files",
    issue: "Nobody knows which file is final.",
    before: "Copies everywhere, and the wrong one reaches the client.",
    fix: "Search, preview, and share from one Files panel.",
    After: FilesAfter,
    pieces: [
      <Note key="a" icon={FileX2} title="Proposal_v2.pdf" sub="Sent to the client by mistake" alert />,
      <Note key="b" icon={FileText} title="Proposal_final.pdf" sub="Personal chat" />,
      <Note key="c" icon={FileText} title="Proposal_final(1).pdf" sub="Downloads" />,
      <Note key="d" icon={FileText} title="Proposal_FINAL_new.pdf" sub="USB drive" />,
      <Note key="e" icon={FileText} title="Proposal_latest.pdf" sub="Old laptop" />,
      <Note key="f" icon={FileText} title="Proposal_v3_edit.pdf" sub="Email" />,
      <Bubble key="g">Which one is it?</Bubble>,
    ],
  },
  {
    id: "followUps",
    issue: "Follow-ups are forgotten.",
    before: "The note falls off the desk, and so does the deadline.",
    fix: "Set a reminder on any message.",
    After: FollowUpAfter,
    pieces: [
      <Sticky key="a">Send proposal by 5 PM</Sticky>,
      <Sticky key="b">Call the bank</Sticky>,
      <Note key="c" icon={AlarmClock} title="5:00 PM came and went" sub="Nobody noticed" alert />,
      <Quote key="d" who="Client">“We are still waiting…”</Quote>,
      <Sticky key="e">Book a cab</Sticky>,
      <Bubble key="f">Did anyone send it?</Bubble>,
    ],
  },
];
