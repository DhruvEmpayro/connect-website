"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { AlarmClock, BellRing, Check, CheckCheck, FileText, Hash, MessageSquareReply, Phone, Pin, Search } from "lucide-react";
import { Face, Pop, useSteps, type SceneProps } from "@/components/home/whyConnectKit";
import { cn } from "@/lib/utils";

/* The same moments, solved inside a small Connect window. */

/** A small Connect window in the app's own colours. */
function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="ui-true mx-auto flex h-full max-w-lg flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-[0_30px_60px_-28px_rgba(15,23,42,0.45)]">
      <div className="flex shrink-0 items-center gap-2 bg-[#0068b8] px-4 py-3 text-white">
        <Hash className="h-4 w-4" />
        <p className="text-sm font-semibold">{title}</p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">{children}</div>
    </div>
  );
}

function Message({ who, time, children }: { who: string; time: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <Face name={who} />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold">
          {who} <span className="text-xs font-normal text-slate-500">{time}</span>
        </p>
        <div className="mt-0.5 text-[13px] text-slate-700">{children}</div>
      </div>
    </div>
  );
}

function FileChip({ name, note }: { name: string; note: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
      <FileText className="h-6 w-6 shrink-0 text-rose-600" />
      <div className="min-w-0">
        <p className="truncate text-[13px] font-semibold text-slate-900">{name}</p>
        <p className="text-xs text-slate-500">{note}</p>
      </div>
    </div>
  );
}

const Mention = ({ children }: { children: ReactNode }) => (
  <span className="rounded bg-sky-100 px-1 font-semibold text-sky-800">{children}</span>
);

export function BuriedAfter({ still }: SceneProps) {
  return (
    <Window title="client-acme">
      <Pop still={still} delay={2.2} className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-[13px] font-semibold text-amber-900">
        <Pin className="h-4 w-4 shrink-0" /> Pinned: Proposal_Final.pdf
      </Pop>
      <Pop still={still} delay={0.3}>
        <Message who="Riya" time="9:02 AM">
          <Mention>@Aman</Mention> which proposal is final?
        </Message>
      </Pop>
      <Pop still={still} delay={1.2} className="ml-9 border-l-2 border-sky-200 pl-3">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-sky-800">
          <MessageSquareReply className="h-3.5 w-3.5" /> Reply in thread
        </p>
        <Message who="Aman" time="9:03 AM">
          This one 👇
          <div className="mt-1.5">
            <FileChip name="Proposal_Final.pdf" note="PDF · 2.4 MB" />
          </div>
        </Message>
      </Pop>
      <Pop still={still} delay={3} className="mt-auto flex items-center justify-end gap-1.5 text-xs font-semibold text-sky-800">
        <CheckCheck className="h-4 w-4" /> Seen by Riya and Neha
      </Pop>
    </Window>
  );
}

export function CallsAfter({ still }: SceneProps) {
  return (
    <Window title="client-acme">
      <Pop still={still} delay={0.3} className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3">
        <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white">
          {still ? null : (
            <motion.span
              className="absolute inset-0 rounded-full bg-emerald-500"
              animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
              transition={{ duration: 1.2, repeat: 2 }}
            />
          )}
          <Phone className="relative h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold">Voice call · 4 min</p>
          <p className="text-xs text-slate-600">Started from this chat, saved in call history</p>
        </div>
      </Pop>
      <p className="text-xs font-semibold text-slate-500">From the in-call chat</p>
      <Pop still={still} delay={1.2}>
        <Message who="Aman" time="9:07 AM">
          Agreed: we deliver on <b>Friday</b>.
        </Message>
      </Pop>
      <Pop still={still} delay={1.9}>
        <Message who="Riya" time="9:07 AM">
          Friday it is 👍
        </Message>
      </Pop>
      <Pop still={still} delay={2.7} className="mt-auto flex items-center gap-2 rounded-xl bg-sky-50 px-3 py-2 text-[13px] font-semibold text-sky-900">
        <Check className="h-4 w-4 shrink-0" /> One answer, written down for everyone
      </Pop>
    </Window>
  );
}

const QUERY = "proposal";

export function FilesAfter({ still }: SceneProps) {
  const typed = useSteps(QUERY.length, 110, still);
  const found = typed >= QUERY.length;
  return (
    <Window title="client-acme · Files & links">
      <div className="flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2.5 text-sm">
        <Search className="h-4 w-4 text-slate-500" />
        <span>{QUERY.slice(0, typed)}</span>
        {still ? null : <motion.span className="-ml-1.5 h-4 w-px bg-slate-800" animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }} />}
      </div>
      {found ? (
        <>
          <Pop still={still} delay={0.2} className="rounded-2xl border-2 border-[#0068b8] p-3">
            <div className="mb-3 space-y-2 rounded-xl bg-slate-100 p-3 sm:p-4">
              <p className="text-sm font-bold">Proposal for Acme</p>
              {["w-full", "w-11/12", "w-2/3"].map((w) => (
                <span key={w} className={cn("block h-2 rounded-full bg-slate-300", w)} />
              ))}
            </div>
            <FileChip name="Proposal_Final.pdf" note="Shared by Aman · 9:03 AM" />
          </Pop>
          <Pop still={still} delay={1} className="mt-auto flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-[13px] font-semibold text-emerald-900">
            <Check className="h-4 w-4 shrink-0" /> Right file, sent first time
          </Pop>
        </>
      ) : null}
    </Window>
  );
}

export function FollowUpAfter({ still }: SceneProps) {
  return (
    <Window title="client-acme">
      <Pop still={still} delay={0.2}>
        <Message who="Aman" time="9:08 AM">
          <Mention>@Riya</Mention> please send the proposal by 5 PM.
        </Message>
      </Pop>
      <Pop still={still} delay={0.9} className="ml-9 flex items-center gap-2 self-start rounded-xl border border-slate-200 px-3 py-2 text-[13px] font-semibold shadow-sm">
        <AlarmClock className="h-4 w-4 text-[#0068b8]" /> Remind me · today, 4:30 PM
      </Pop>
      <motion.div
        initial={still ? false : { opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: still ? 0 : 1.8 }}
        className="flex items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-lg"
      >
        <motion.span animate={still ? undefined : { rotate: [0, -18, 18, -12, 12, 0] }} transition={{ duration: 0.7, delay: 2.2 }}>
          <BellRing className="h-5 w-5 text-amber-300" />
        </motion.span>
        <div>
          <p className="text-sm font-semibold">Reminder · 4:30 PM</p>
          <p className="text-xs text-slate-300">Send the proposal by 5 PM</p>
        </div>
      </motion.div>
      <Pop still={still} delay={3} className="mt-auto flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-[13px] font-semibold text-emerald-900">
        <Check className="h-4 w-4 shrink-0" /> Sent at 4:35 PM, reminder completed
      </Pop>
    </Window>
  );
}
