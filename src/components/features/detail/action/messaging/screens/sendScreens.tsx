"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Pop } from "../../connect/appKit";
import type { BoardProps } from "../boardKit";
import { Bubble, Come, Emoji, Explained, Face, full, Hand, Head, Ic, Lines, Open, PEOPLE, Talk, Tap, Typing, Writer } from "./chatParts";
import { AppTabs } from "./sidebar";

const { arjun, priya, neha, kabir, meera } = PEOPLE;
const TEAM = "Launch team";
const HOT = "bg-[#e1f0fc]";

const FORMATS = ["mdi:format-bold", "mdi:format-italic", "mdi:format-underline", "mdi:format-strikethrough", "mdi:link-variant", "mdi:format-list-numbered", "mdi:format-list-bulleted", "mdi:format-quote-close", "mdi:code-tags", "mdi:code-braces-box"];
const TODO = ["Check the page", "Send the email", "Celebrate 🎉"];
function Plan({ bold, list, link }: { bold: boolean; list: boolean; link: string }) {
  return (
    <span className="block">
      <span className={cn("block", bold ? "font-bold" : "font-normal")}>Friday&apos;s launch</span>
      {TODO.map((line, i) => (
        <motion.span key={line} initial={false} animate={{ x: list ? 24 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 22, delay: list ? i * 0.1 : 0 }} className="relative block">
          <Pop on={list} delay={i * 0.1} className="absolute top-[9px] -left-4 h-2 w-2 rounded-full bg-current" />
          {line}
        </motion.span>
      ))}
      <span className={cn("underline underline-offset-4", link)}>connect.example/launch-plan</span>
    </span>
  );
}
export const WRITE_TIMES = [1800, 1900, 1700, 2700, 1900, 1700, 3200] as const;
/** The writing box with its format bar, the message with its link opened up, and a text note. */
export function WriteScreen({ step }: BoardProps) {
  const writing = step <= 2;
  return (
    <Explained guide={["Make it clear: bold and lists", "A link shows what is inside", "Share code as a text note"]} at={writing ? 0 : step === 3 ? 1 : 2}>
      <div className="flex h-full flex-col">
        <Head group={TEAM} sub="8 members · 5 online" />
        <Talk>
          {step < 4 ? <Bubble who={neha} time="9:55 AM">Two days to go!</Bubble> : null}
          {step < 4 ? <Bubble who={priya} time="9:58 AM">What is left for Friday?</Bubble> : null}
          <Come on={!writing}>
            <Bubble who={arjun} me wide time="10:00 AM" ticks={step > 3 ? "seen" : "sent"}>
              <Plan bold list link="text-[#fff]" />
              <span className="mt-2.5 flex w-[420px] overflow-hidden rounded-xl border border-gray-300 bg-[#fff] text-slate-900">
                <svg viewBox="0 0 100 84" className="h-[84px] w-[100px] shrink-0">
                  <rect width="100" height="84" fill="#a8d5f3" />
                  <circle cx="76" cy="22" r="9" fill="#ffd45e" />
                  <path d="M0 84 32 34l22 30 18-20 28 40Z" fill="#0b5c9e" />
                </svg>
                <span className="self-center px-4 leading-snug">
                  <span className="block text-[16.5px] font-bold">Our launch plan</span>
                  <span className="block text-[14.5px] text-slate-600">Every step until Friday, on one page</span>
                </span>
              </span>
            </Bubble>
          </Come>
          <Come on={step === 6}>
            <Bubble who={kabir} time="10:04 AM" wide>
              <span className="mt-1.5 block w-[440px] overflow-hidden rounded-xl border border-slate-200">
                <span className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-3 py-2">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e1f0fc] text-[#0078d4]">
                    <Ic i="lucide:file-text" size={21} />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[16px] font-semibold">Start the launch</span>
                    <span className="block text-[13.5px] text-slate-600">JavaScript · 2 lines</span>
                  </span>
                  <span className="ml-auto flex gap-2 text-slate-600">
                    <Ic i="lucide:copy" size={19} />
                    <Ic i="lucide:download" size={19} />
                  </span>
                </span>
                <span className="block bg-slate-50/60 px-4 py-2.5 font-mono text-[15.5px] leading-relaxed">
                  <span className="text-[#a3480a]">launch</span>(<span className="text-[#177245]">&quot;Friday&quot;</span>);
                  <br />
                  <span className="text-[#a3480a]">notify</span>(<span className="text-[#177245]">&quot;everyone&quot;</span>);
                </span>
              </span>
            </Bubble>
          </Come>
        </Talk>
        <Writer
          press={step === 2 ? "send" : step === 4 ? "more" : undefined}
          open={writing ? "format" : step === 5 ? "more" : undefined}
          bar={
            writing ? (
              <span className="flex gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">
                {FORMATS.map((icon, i) => (
                  <Tap key={icon} on={(step === 0 && i === 0) || (step === 1 && i === 6)} className={cn("grid h-9 w-9 place-items-center rounded-lg", ((step === 1 && i === 0) || (step === 2 && i === 6)) && "bg-[#0078d4] text-[#fff]")}>
                    <Ic i={icon} size={22} />
                  </Tap>
                ))}
              </span>
            ) : null
          }
          top={
            <Open on={step === 5} origin="bottom left" className="bottom-[58px] left-6 w-[260px]">
              <Lines items={[["Attach a file", "mdi:paperclip"], ["Text note", "mdi:file-document-outline"]]} hot={step === 5 ? "Text note" : undefined} />
            </Open>
          }
        >
          {writing ? <Plan bold={step >= 1} list={step >= 2} link="text-[#0068b8]" /> : undefined}
        </Writer>
      </div>
    </Explained>
  );
}

const PRESETS = ["In 1 hour", "Tomorrow at 9:00 AM", "Monday at 9:00 AM"];
const PLANNED = [
  { when: "Tomorrow at 9:00 AM", to: TEAM, group: true, text: "Good morning, team! Today is the big day ☀️" },
  { when: "Monday at 9:00 AM", to: full(priya), text: "Shall we look at the numbers together?" },
];
const DRAFTS = [
  { when: "Draft", to: "Design team", group: true, text: "The new colours look great, but maybe we" },
  { when: "Draft", to: full(meera), text: "Thank you for" },
];
export const LATER_TIMES = [1900, 1900, 1900, 2600, 1700, 3200] as const;
/** The menu beside the send button, and the page where everything planned and every draft waits. */
export function LaterScreen({ step }: BoardProps) {
  const page = step >= 3;
  const drafts = step === 5;
  return (
    <Explained guide={["Choose when it goes out", "Change it until then", "Drafts save themselves"]} at={step < 3 ? 0 : step < 5 ? 1 : 2}>
      <div className="relative flex h-full flex-col">
        <AppTabs open={page ? "Scheduled" : "All"} />
        {page ? (
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 220, damping: 26 }} className="flex-1 px-8 py-6">
            <span className="block text-[25px] font-bold">Scheduled &amp; Drafts</span>
            <span className="mt-4 flex gap-6 border-b border-slate-200 text-[17px] font-semibold">
              {[["Scheduled", "mdi:clock-outline"], ["Drafts", "mdi:square-edit-outline"]].map(([label, icon], i) => (
                <span key={label} className={cn("relative -mb-px flex items-center gap-2 border-b-[3px] px-1 pb-2.5", drafts === !!i ? "border-[#0078d4] text-[#0068b8]" : "border-transparent text-slate-600")}>
                  <Ic i={icon} size={20} /> {label} <span className="rounded-full bg-[#e1f0fc] px-2 text-[14px] text-[#0068b8]">2</span>
                  <Hand on={step === 4 && i === 1} />
                </span>
              ))}
            </span>
            {(drafts ? DRAFTS : PLANNED).map(({ when, to, group, text }, i) => (
              <motion.div key={to} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.12, type: "spring", stiffness: 240, damping: 24 }} className="mt-5 flex items-start gap-4 rounded-2xl border border-gray-200 p-5">
                <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl", drafts ? "bg-[#fff4d6] text-[#8a5300]" : "bg-[#e1f0fc] text-[#0068b8]")}>
                  <Ic i={drafts ? "mdi:square-edit-outline" : "mdi:clock-outline"} size={26} />
                </span>
                <span className="leading-snug">
                  <span className="flex gap-2 text-[14.5px] font-semibold">
                    <span className={cn("rounded-full border px-3", drafts ? "border-[#f3d48a] bg-[#fff8e6] text-[#8a5300]" : "border-sky-200 bg-sky-50 text-[#0068b8]")}>{when}</span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 text-slate-600">{group ? "Group" : "DMs"}</span>
                  </span>
                  <span className="mt-1.5 block text-[18px] font-bold">{to}</span>
                  <span className="block text-[16.5px] text-slate-600">{text}</span>
                </span>
                <span className="ml-auto flex gap-2.5">
                  {[
                    ...(drafts ? [] : [["mdi:send", "#d9f5e6", "#0f7a4d"]]),
                    ["mdi:clock-outline", "#e1f0fc", "#0068b8"],
                    ["mdi:pencil-outline", "#e6e8fd", "#4549c4"],
                    ["mdi:trash-can-outline", "#fde6e8", "#c8252c"],
                  ].map(([icon, back, colour]) => (
                    <span key={icon} className="relative grid h-11 w-11 place-items-center rounded-xl" style={{ background: back, color: colour }}>
                      <Ic i={icon} size={22} />
                      <Hand on={step === 3 && !i && icon === "mdi:clock-outline"} />
                    </span>
                  ))}
                </span>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <>
            <Head group={TEAM} sub="8 members · 1 online" />
            <Talk>
              <Bubble who={kabir} time="11:12 PM">Everything is ready for tomorrow</Bubble>
              <Bubble who={arjun} me time="11:15 PM" ticks="seen">Great work today! 👏</Bubble>
              <Bubble who={neha} time="11:20 PM">Good night everybody 🌙</Bubble>
            </Talk>
            <Writer
              press={step === 0 ? "later" : undefined}
              open={step === 1 ? "later" : undefined}
              top={
                <Open on={step === 1} origin="bottom right" className="right-4 bottom-[64px] w-[300px] py-2">
                  <span className="block px-5 py-1.5 text-[13.5px] font-semibold tracking-wide text-slate-600 uppercase">Schedule message</span>
                  {[...PRESETS, "Custom time"].map((when, i) => (
                    <span key={when} className={cn("relative mx-1.5 block rounded-xl px-3.5 py-2 text-[17px]", i === 1 && HOT, i === 3 && "mt-1 border-t border-gray-200")}>
                      {when}
                      <Hand on={step === 1 && i === 1} className="left-[78%]" />
                    </span>
                  ))}
                </Open>
              }
              chip={
                <Pop on={step === 2}>
                  <Tap on={step === 2} className="flex h-[36px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 text-[15px] font-semibold text-[#0068b8]">
                    <Ic i="mdi:clock-outline" size={18} /> 1 scheduled
                  </Tap>
                </Pop>
              }
            >
              {step < 2 ? "Good morning, team! Today is the big day ☀️" : undefined}
            </Writer>
          </>
        )}
      </div>
    </Explained>
  );
}

const ROUGH = "hey can u send the report asap its urgent, client call at 4";
const POLISHED = "Hi Priya, could you please send the report soon? We need it for the client call at 4 PM. Thank you!";
export const AI_TIMES = [2900, 1800, 1300, 2600, 1500, 3000] as const;
/** The writing box with its helper: a rough note becomes a polite message. */
export function AiScreen({ step }: BoardProps) {
  const better = step >= 3;
  const sent = step >= 5;
  return (
    <Explained guide={["Write it quickly", "Clearer or Professional", "Send it, or press Ctrl+Z"]} at={[0, 1, 1, 2, 2, 2][step]}>
      <div className="flex h-full flex-col">
        <Head who={priya} sub={<span className="text-emerald-700">Online</span>} />
        <Talk>
          <Bubble who={arjun} me direct time="2:20 PM" ticks="seen">How is it going?</Bubble>
          <Bubble who={priya} direct time="2:28 PM">I finished the report this morning 😊</Bubble>
          <Come on={sent}>
            <Bubble who={arjun} me direct wide time="2:31 PM" ticks="seen" foot={<Emoji on={sent}>👍 1</Emoji>}>{POLISHED}</Bubble>
          </Come>
        </Talk>
        <div className="relative">
          <motion.span initial={false} animate={{ opacity: step === 2 ? 1 : 0 }} className="pointer-events-none absolute inset-x-3 top-2 bottom-2 z-20 rounded-2xl border-[3px] border-[#7c5cf0] bg-[#ece8ff]/60">
            <span className="flex h-full items-center justify-center gap-3 text-[20px] font-bold text-[#4b32b8]">
              <Ic i="mdi:creation" size={34} className="animate-pulse" /> Making it better...
            </span>
          </motion.span>
          <Writer
            without={["poll"]}
            press={step === 0 ? "ai" : step === 4 ? "send" : undefined}
            open={step === 1 || step === 2 ? "ai" : undefined}
            top={
              <Open on={step === 1} origin="bottom left" className="bottom-[62px] left-[245px] w-[270px] p-2">
                <span className="flex items-center gap-2 px-2.5 py-1.5 text-[15px] font-medium text-slate-600">
                  <Ic i="mdi:creation" size={19} className="text-[#0078d4]" /> <b className="text-[#0068b8]">Ai</b> Improve message
                </span>
                {[["Clearer", "lucide:sparkles", "#9333ea"], ["Professional", "lucide:wand-sparkles", "#2563eb"]].map(([label, icon, colour], i) => (
                  <span key={label} className={cn("relative flex items-center gap-3 rounded-xl px-2 py-2 text-[17.5px] font-semibold", i === 1 && HOT)}>
                    <span className="grid h-10 w-10 place-items-center rounded-xl text-[#fff]" style={{ background: colour }}>
                      <Ic i={icon} size={20} />
                    </span>
                    {label}
                    <Hand on={step === 1 && i === 1} className="left-[80%]" />
                  </span>
                ))}
              </Open>
            }
            chip={
              <Pop on={better && !sent} className="flex items-center gap-1.5 text-[14.5px] font-medium text-slate-600">
                <kbd className="rounded-md border border-slate-300 bg-slate-50 px-2 font-sans">Ctrl + Z</kbd> brings your words back
              </Pop>
            }
          >
            {sent ? undefined : (
              <span className="block min-h-[54px]">
                {better ? (
                  <motion.span initial={{ opacity: 0, clipPath: "inset(0% 100% 0% 0%)" }} animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }} transition={{ duration: 0.8 }} className="block">
                    {POLISHED}
                  </motion.span>
                ) : step ? ROUGH : <Typing text={ROUGH} speed={26} />}
              </span>
            )}
          </Writer>
        </div>
      </div>
    </Explained>
  );
}

const LISTS = [["Customers in Pune", "38 people"], ["Office news", "46 people"], ["Team leads", "9 people"]];
const NEWS = "The new price list is here. Any questions? Just ask me 😊";
const GETS = [neha, kabir, meera];
export const CAST_TIMES = [1800, 3000, 1500, 2200, 3300] as const;
/** The broadcast page: one message to a list, and everyone gets it alone in their own chat. */
export function CastScreen({ step }: BoardProps) {
  const open = step >= 1;
  const sent = step >= 2;
  return (
    <Explained guide={["Choose a list", "Write it once", "Each gets it alone", "Replies come to you"]} at={[0, 1, 2, 2, 3][step]}>
      <div className="flex h-full">
        <div className="w-[260px] shrink-0 border-r border-slate-200">
          <span className="flex h-[62px] items-center justify-between border-b border-slate-200 px-5 text-[20px] font-semibold">
            Broadcasts <Ic i="mdi:plus" size={25} className="text-[#0078d4]" />
          </span>
          {LISTS.map(([name, people], i) => (
            <span key={name} className={cn("relative flex items-center gap-3 px-4 py-3.5 transition-colors duration-300", open && !i && "bg-[#e1f0fc] shadow-[inset_4px_0_0_#0078d4]")}>
              <Horn />
              <span className="leading-tight">
                <span className="block text-[16px] font-semibold">{name}</span>
                <span className="block text-[14px] text-slate-600">{people}</span>
              </span>
              <Hand on={step === 0 && !i} />
            </span>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="flex h-[62px] shrink-0 items-center gap-3 border-b border-slate-200 px-5">
            <Horn />
            <span className="leading-tight">
              <span className="block text-[17.5px] font-semibold">Customers in Pune</span>
              <span className="block text-[14px] text-slate-600">38 people</span>
            </span>
          </span>
          <Talk>
            <Bubble who={arjun} me time="Monday" ticks="seen">Thank you for a great year! 🎁</Bubble>
            <Come on={sent}>
              <Bubble who={arjun} me time="9:46 AM" ticks={step >= 3 ? "seen" : "sent"} foot={<span className="mt-1.5 flex items-center gap-1.5 text-[14.5px] font-medium text-slate-600"><Ic i="mdi:bullhorn-outline" size={17} /> Sent to 38 people</span>}>
                {NEWS}
              </Bubble>
            </Come>
          </Talk>
          <Writer without={["at", "mic", "poll", "ai"]} press={step === 1 ? "send" : undefined} hint="Message everyone on the list...">
            {step === 1 ? <Typing text={NEWS} speed={24} /> : undefined}
          </Writer>
        </div>
        <div className="flex w-[330px] shrink-0 flex-col justify-center gap-4 border-l border-slate-200 bg-[#e4f0fa] px-5">
          {GETS.map((who, i) => (
            <div key={who.name} className="rounded-2xl border border-slate-200 bg-[#fff] p-3.5 shadow-[0_10px_24px_-16px_rgba(15,42,92,0.6)]">
              <span className="flex items-center gap-2.5 text-[16px] font-semibold">
                <Face who={who} size={40} /> {full(who)}
                <span className="ml-auto flex items-center gap-1 rounded-full bg-[#e1f0fc] px-2 text-[13px] text-[#0068b8]"><Ic i="mdi:lock-outline" size={14} /> Private</span>
              </span>
              <span className="relative mt-2 block h-[60px]">
                <span className="absolute inset-0 rounded-xl border-2 border-dashed border-slate-200" />
                <Pop on={step >= 3} from="left" delay={i * 0.18} className="absolute inset-0 rounded-xl rounded-bl-sm bg-[#d9ebf8] px-3 py-2 text-[15px] leading-snug font-medium">
                  {NEWS}
                </Pop>
              </span>
              {!i ? (
                <motion.span initial={false} animate={step === 4 ? { height: 40, opacity: 1 } : { height: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="block overflow-hidden">
                  <span className="mt-2 ml-auto block w-max rounded-xl rounded-br-sm bg-[#0f7a4d] px-3 py-1 text-[15px] font-medium text-[#fff]">Can we talk today?</span>
                </motion.span>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </Explained>
  );
}
const Horn = () => (
  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e1f0fc] text-[#0078d4]">
    <Ic i="mdi:bullhorn-outline" size={23} />
  </span>
);

const CITIES = ["Goa", "Udaipur", "Lonavala"];
const TALLY = [[0, 0, 0], [0, 0, 0], [1, 0, 0], [3, 2, 0], [5, 2, 1], [5, 2, 1]];
const VOTED = [[arjun, priya, neha], [kabir], [meera]];
export const POLL_TIMES = [3300, 1800, 1200, 1300, 1900, 3300] as const;
/** A poll is made in its own window, answered in the chat, and opened to see who chose what. */
export function PollScreen({ step }: BoardProps) {
  const votes = TALLY[step];
  const total = votes[0] + votes[1] + votes[2];
  const seen = step === 5;
  return (
    <Explained guide={["Create a poll", "Vote with one tap", "See who voted for what"]} at={step === 0 ? 0 : step < 4 ? 1 : 2}>
      <div className="relative flex h-full flex-col">
        <Head group={TEAM} sub="8 members · 6 online" />
        <Talk>
          <Bubble who={priya} time="4:58 PM">We should all go somewhere together!</Bubble>
          <Come on={step >= 1}>
            <Bubble who={arjun} me wide time="5:02 PM" ticks={step >= 3 ? "seen" : "sent"}>
              <span className="mt-1 block w-[470px] overflow-hidden rounded-2xl bg-[#fff] text-slate-800">
                <span className="block border-b border-slate-200 bg-[#f0f8ff] px-5 py-3">
                  <span className="flex items-center justify-between text-[14.5px] font-bold text-[#0068b8]">
                    <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#fff] px-2.5 py-0.5"><Ic i="mdi:poll" size={19} /> POLL</span>
                    <Tap on={step === 4} className="flex items-center rounded-full border border-slate-200 bg-[#fff] px-3 py-0.5 text-slate-700 tabular-nums">{total} votes <Ic i="mdi:chevron-right" size={18} /></Tap>
                  </span>
                  <span className="mt-2 block text-[19px] font-bold">Where do we go this winter?</span>
                  <span className="mt-1 flex w-max items-center gap-1.5 rounded-lg bg-[#fff4d6] px-2.5 text-[14.5px] font-medium text-[#7a4a00]"><Ic i="mdi:clock-outline" size={17} /> Closes tomorrow, 5:00 PM</span>
                </span>
                <span className="block space-y-2.5 px-5 py-3.5">
                  {CITIES.map((city, i) => {
                    const share = total ? Math.round((votes[i] / total) * 100) : 0;
                    const mine = !i && step >= 2;
                    return (
                      <span key={city} className={cn("relative flex h-[44px] items-center gap-3 rounded-xl border-2 px-3.5 text-[17px] font-semibold", mine ? "border-[#0078d4]" : "border-slate-200")}>
                        <motion.span initial={false} animate={{ scaleX: share / 100 }} transition={{ duration: 0.6, ease: "easeOut" }} className={cn("absolute inset-0 origin-left rounded-lg", mine ? "bg-[#cbe6fb]" : "bg-slate-100")} />
                        <span className={cn("relative grid h-6 w-6 place-items-center rounded-full border-2", mine ? "border-[#0078d4] bg-[#0078d4] text-[#fff]" : "border-slate-300 bg-[#fff]")}>{mine ? <Ic i="mdi:check-bold" size={15} /> : null}</span>
                        <span className="relative">{city}</span>
                        <span className="relative ml-auto tabular-nums">{share}%</span>
                        <Hand on={step === 1 && !i} />
                      </span>
                    );
                  })}
                </span>
              </span>
            </Bubble>
          </Come>
        </Talk>
        {step ? null : <Writer open="poll" />}
        <AnimatePresence>
          {step === 0 ? (
            <motion.div key="new" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 z-30 grid place-items-center bg-[#0f172a]/40">
              <motion.div initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="w-[540px] rounded-2xl bg-[#fff] px-6 py-5 text-[16px] shadow-2xl">
                <span className="flex items-center gap-3 text-[20px] font-bold"><Ic i="mdi:poll" size={28} className="text-[#0078d4]" /> Create a Poll <Ic i="mdi:close" size={23} className="ml-auto text-slate-500" /></span>
                <span className="mt-3 block text-[14.5px] font-semibold">Question</span>
                <span className="mt-1 block h-[42px] rounded-xl border-2 border-[#0078d4] px-3.5 pt-1.5 text-[17px]"><Typing text="Where do we go this winter?" speed={28} /></span>
                <span className="mt-3 block text-[14.5px] font-semibold">Options</span>
                {CITIES.map((city, i) => (
                  <motion.span key={city} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.22 }} className="mt-1.5 flex items-center gap-3">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e1f0fc] text-[14px] font-bold text-[#0068b8]">{i + 1}</span>
                    <span className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-[17px]">{city}</span>
                  </motion.span>
                ))}
                <span className="mt-3 flex items-center gap-2.5 text-[15.5px]"><Ic i="mdi:checkbox-blank-outline" size={23} className="text-slate-500" /> Allow multiple answers</span>
                <span className="mt-1 flex items-center gap-2.5 text-[15.5px]"><Ic i="mdi:checkbox-marked" size={23} className="text-[#0078d4]" /> Auto-close poll at specific date &amp; time</span>
                <span className="mt-4 flex justify-end">
                  <Create />
                </span>
              </motion.div>
            </motion.div>
          ) : null}
          {seen ? (
            <motion.div key="who" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 z-30 grid place-items-center bg-[#0f172a]/40">
              <motion.div initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="w-[560px] rounded-2xl bg-[#fff] p-6 shadow-2xl">
                <span className="flex items-center gap-3 text-[20px] font-bold"><Ic i="mdi:poll" size={28} className="text-[#0078d4]" /> Poll Results <Ic i="mdi:close" size={23} className="ml-auto text-slate-500" /></span>
                <span className="mt-4 flex gap-2.5 text-[15.5px] font-semibold">
                  {["All", ...CITIES].map((name, i) => (
                    <span key={name} className={cn("rounded-lg px-3.5 py-1", i ? "bg-slate-100" : "bg-[#0078d4] text-[#fff]")}>{name} {i ? votes[i - 1] : total}</span>
                  ))}
                </span>
                {VOTED.flatMap((people, city) => people.map((who) => ({ who, city: CITIES[city] }))).map(({ who, city }, i) => (
                  <motion.span key={who.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.1 }} className="mt-2.5 flex items-center gap-3 rounded-xl border border-slate-200 px-3.5 py-1.5 text-[17px] font-semibold">
                    <Face who={who} size={42} /> {full(who)}
                    <span className="ml-auto rounded-lg bg-[#e1f0fc] px-3 py-0.5 text-[15px] text-[#0068b8]">{city}</span>
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Explained>
  );
}
/** The button waits until the options are there. */
const Create = () => (
  <span className="relative rounded-xl bg-[#0078d4] px-6 py-2.5 text-[16.5px] font-semibold text-[#fff]">
    Create Poll
    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
      <Hand on />
    </motion.span>
  </span>
);
