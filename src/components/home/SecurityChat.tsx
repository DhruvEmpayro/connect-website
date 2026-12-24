"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { Building2, Check, FileText, Hash, Lock, SendHorizontal, ShieldCheck, UserPlus } from "lucide-react";
import { acceptedAt, apartAt, askAt, curtainAt, digitAt, DIGITS, inviteAt, panelAt, switchAt } from "@/components/home/securityStory";
import { cn } from "@/lib/utils";

type Progress = { progress: MotionValue<number> };

const MESSAGES = [
  { mine: false, text: "The client approved the design.", cipher: "9fK2xQ7vLm0Zt+aW8rJcE1uYh5" },
  { mine: true, text: "Great! I am sending the contract.", cipher: "Tb4pXs6kVe1Rj/oN3gHdU8qMz7" },
  { mine: true, file: true, text: "Contract_Acme.pdf", cipher: "c0WyLr9GfA5iK=2n" },
  { mine: false, text: "Thanks. Can we start on Monday?", cipher: "Pq7mBv3ZxY6tC+e0SjD4lUw1Fh" },
];

/** A Connect chat, `--d` wide, in which the four safeguards happen. Every size is in em, so it scales as one piece. */
export function SecurityChat({ progress }: Progress) {
  const windowTransform = useTransform(progress, (p) => `scale(${1 - apartAt(p) * 0.44})`);
  const curtain = useTransform(progress, (p) => {
    const { top, bottom } = curtainAt(p);
    return `inset(${top.toFixed(1)}% 0% ${(100 - bottom).toFixed(1)}% 0%)`;
  });

  return (
    <div aria-hidden className="relative h-[var(--d)] w-[var(--d)] shrink-0 text-[calc(var(--d)/26)] leading-snug">
      <OtherCompany progress={progress} side="left" />
      <OtherCompany progress={progress} side="right" />
      <OwnDatabase progress={progress} />

      <motion.div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.6em] border border-border bg-[#fff] shadow-[0_2.5em_5em_-2.5em_rgba(31,29,26,0.45)]" style={{ transform: windowTransform }}>
        <ChatHeader progress={progress} />
        <div className="relative flex-1 bg-[#f7f6f2]">
          <Messages />
          <motion.div className="absolute inset-0 bg-[#12303d]" style={{ clipPath: curtain }}>
            <Messages encrypted />
            <p className="absolute inset-x-0 bottom-[0.9em] flex items-center justify-center gap-[0.5em] text-[0.8em] font-semibold text-[#fff]">
              <Lock className="h-[1.1em] w-[1.1em] text-[#8fcbe8]" /> Encrypted
            </p>
          </motion.div>
        </div>
        <div className="flex items-center gap-[0.7em] border-t border-border p-[0.9em]">
          <span className="flex-1 rounded-full bg-[#f1f0ec] px-[1.1em] py-[0.6em] text-[0.8em] text-muted">Write a message</span>
          <span className="grid h-[2.2em] w-[2.2em] place-items-center rounded-full bg-[#17607f] text-[#fff]">
            <SendHorizontal className="h-[1em] w-[1em]" />
          </span>
        </div>
        <SignIn progress={progress} />
        <AdminPanel progress={progress} />
      </motion.div>
    </div>
  );
}

function ChatHeader({ progress }: Progress) {
  const opacity = useTransform(progress, inviteAt);
  const transform = useTransform(progress, (p) => `scale(${0.7 + inviteAt(p) * 0.3})`);
  return (
    <div className="flex items-center gap-[0.8em] border-b border-border p-[0.9em]">
      <span className="grid h-[2.5em] w-[2.5em] place-items-center rounded-[0.8em] bg-[#dcebf2] text-[#17607f]">
        <Hash className="h-[1.2em] w-[1.2em]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-navy">Acme project</span>
        <span className="block text-[0.75em] text-muted">12 people</span>
      </span>
      <motion.span className="flex items-center gap-[0.5em] rounded-full border border-[#17607f]/40 px-[1em] py-[0.5em] text-[0.8em] font-semibold text-[#17607f]" style={{ opacity, transform }}>
        <UserPlus className="h-[1.1em] w-[1.1em]" /> Invite guest
      </motion.span>
    </div>
  );
}

/** Drawn twice, one exactly over the other: readable, and as it is stored. */
const Messages = ({ encrypted = false }: { encrypted?: boolean }) => (
  <div className="absolute inset-0 flex flex-col justify-center gap-[0.75em] px-[1.2em] pb-[1.4em]">
    {MESSAGES.map(({ mine, file, text, cipher }) => (
      <span
        key={text}
        className={cn(
          "relative flex w-fit items-center gap-[0.6em] rounded-[1.2em] px-[1.1em] py-[0.65em] text-[0.9em] font-medium whitespace-nowrap",
          mine ? "self-end rounded-br-[0.3em]" : "rounded-bl-[0.3em]",
          encrypted ? "bg-[#8fcbe8] text-[#12303d]" : mine ? "bg-[#17607f] text-[#fff]" : "border border-border bg-[#fff] text-navy",
        )}
      >
        {file ? <FileText className="h-[1.2em] w-[1.2em]" /> : null}
        {/* The readable text keeps the width; the code lies over it. */}
        <span className="relative">
          <span className={cn(encrypted && "invisible")}>{text}</span>
          {encrypted ? <span className="absolute inset-0 overflow-hidden font-mono">{cipher}</span> : null}
        </span>
      </span>
    ))}
  </div>
);

/** The frame that closes around the chat while it stands in its own database. */
function OwnDatabase({ progress }: Progress) {
  const opacity = useTransform(progress, apartAt);
  return (
    <motion.div className="absolute inset-x-[19%] inset-y-[14%] rounded-[1.4em] border-2 border-[#17607f] bg-[#dcebf2]" style={{ opacity }}>
      <p className="mt-[0.8em] text-center text-[0.9em] font-bold text-[#17607f]">Your company’s database</p>
    </motion.div>
  );
}

function OtherCompany({ progress, side }: Progress & { side: "left" | "right" }) {
  const opacity = useTransform(progress, apartAt);
  const transform = useTransform(progress, (p) => `translateX(${(1 - apartAt(p)) * (side === "left" ? 60 : -60)}%)`);
  return (
    <motion.div className={cn("absolute inset-y-[24%] flex w-[16.5%] flex-col items-center justify-center gap-[0.8em] rounded-[1.1em] border border-border bg-[#eceae4] text-center text-muted", side === "left" ? "left-0" : "right-0")} style={{ opacity, transform }}>
      <Building2 className="h-[1.6em] w-[1.6em]" />
      <span className="text-[0.72em] leading-tight font-semibold">
        Another
        <br />
        company
      </span>
      <Lock className="h-[1.1em] w-[1.1em]" />
    </motion.div>
  );
}

function SignIn({ progress }: Progress) {
  const transform = useTransform(progress, (p) => `translateY(${((1 - askAt(p)) * -101).toFixed(1)}%)`);
  const waiting = useTransform(progress, (p) => 1 - acceptedAt(p));
  const accepted = useTransform(progress, acceptedAt);
  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center gap-[1.3em] bg-[#fff]" style={{ transform }}>
      <span className="relative grid h-[4em] w-[4em] place-items-center rounded-full bg-[#dcebf2] text-[#17607f]">
        <motion.span style={{ opacity: waiting }}>
          <ShieldCheck className="h-[1.9em] w-[1.9em]" />
        </motion.span>
        <motion.span className="absolute inset-0 grid place-items-center rounded-full bg-[#17607f] text-[#fff]" style={{ opacity: accepted }}>
          <Check className="h-[1.9em] w-[1.9em]" strokeWidth={3} />
        </motion.span>
      </span>
      <span className="text-center">
        <span className="heading-display block text-[1.3em] font-bold text-navy">Enter your code</span>
        <span className="mt-[0.3em] block text-[0.85em] text-muted">From your authenticator app</span>
      </span>
      <span className="flex gap-[0.5em]">
        {[...DIGITS].map((digit, i) => (
          <Digit key={i} digit={digit} index={i} progress={progress} />
        ))}
      </span>
    </motion.div>
  );
}

function Digit({ digit, index, progress }: Progress & { digit: string; index: number }) {
  const on = useTransform(progress, (p) => digitAt(p, index));
  return (
    <span className="relative grid h-[3em] w-[2.5em] place-items-center rounded-[0.7em] border border-border bg-[#f7f6f2]">
      <motion.span className="absolute inset-0 rounded-[0.7em] border-2 border-[#17607f]" style={{ opacity: on }} />
      <motion.span className="heading-display text-[1.4em] font-bold text-navy" style={{ opacity: on, scale: on }}>
        {digit}
      </motion.span>
    </span>
  );
}

function AdminPanel({ progress }: Progress) {
  const transform = useTransform(progress, (p) => `translateY(${((1 - panelAt(p)) * 130).toFixed(1)}%)`);
  const off = useTransform(progress, switchAt);
  const knob = useTransform(off, (v) => `translateX(${(1 - v) * 1.2}em)`);
  const lit = useTransform(off, (v) => 1 - v);
  return (
    <motion.div className="absolute inset-x-[0.8em] bottom-[0.8em] rounded-[1.2em] border border-border bg-[#fff] p-[1.2em] shadow-[0_1em_3em_-1em_rgba(31,29,26,0.45)]" style={{ transform }}>
      <p className="text-[0.75em] font-semibold text-muted">Admin settings</p>
      <p className="mt-[0.6em] flex items-center justify-between font-semibold text-navy">
        Members can invite guests
        <span className="relative h-[1.6em] w-[2.8em] rounded-full bg-[#cfccc3]">
          <motion.span className="absolute inset-0 rounded-full bg-[#17607f]" style={{ opacity: lit }} />
          <motion.span className="absolute top-[0.2em] left-[0.2em] h-[1.2em] w-[1.2em] rounded-full bg-[#fff] shadow-[0_1px_3px_rgba(0,0,0,0.3)]" style={{ transform: knob }} />
        </span>
      </p>
    </motion.div>
  );
}
