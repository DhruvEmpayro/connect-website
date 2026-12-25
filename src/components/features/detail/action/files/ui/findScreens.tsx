"use client";

import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Pop, type BoardProps } from "../../messaging/boardKit";
import { Av, Chat, EASE, FileCard, KindChip, Msg, Rail, Screen, Thumb, Typed, useRun, View, type Cursor, type FileItem } from "./kit";
import { PdfPage } from "./sendScreens";

type Shared = FileItem & { from: string; chat: string; day: string };
const FILES: Shared[] = [
  { name: "team-day.jpg", kind: "image", scene: 2, size: "2.1 MB", from: "Neha", chat: "Design team", day: "Today, 10:42 AM" },
  { name: "launch-plan.pdf", kind: "pdf", size: "4.2 MB", from: "You", chat: "Web platform", day: "Today, 9:15 AM" },
  { name: "budget.xlsx", kind: "sheet", size: "860 KB", from: "Priya", chat: "", day: "Yesterday, 4:20 PM" },
  { name: "banner.png", kind: "image", scene: 0, size: "1.4 MB", from: "You", chat: "Design team", day: "Yesterday, 11:05 AM" },
  { name: "tour.mp4", kind: "video", scene: 1, size: "38 MB", from: "Kabir", chat: "", day: "Dec 21, 2:30 PM" },
  { name: "contract.docx", kind: "doc", size: "320 KB", from: "You", chat: "Rahul", day: "Dec 21, 9:10 AM" },
  { name: "beach.jpg", kind: "image", scene: 3, size: "3.0 MB", from: "Priya", chat: "Web platform", day: "Dec 20, 6:00 PM" },
  { name: "song.mp3", kind: "audio", size: "5.6 MB", from: "Neha", chat: "", day: "Dec 19, 1:15 PM" },
];
const place = ({ from, chat }: Shared) => (chat ? `${from} · ${chat}` : `From ${from}`);

const VIEWED = [FILES[0], FILES[1], FILES[2], FILES[5], FILES[4]];
const TYPES = ["JPG image", "PDF document", "Excel spreadsheet", "Word document", "MP4 video"];
const LOOK_SAYS = ["Click any file in the chat", "It opens right here. Zoom in or rotate", "It opens right here. Zoom in or rotate", "Press → for the next file: a PDF", "Excel opens with its rows and sheets", "Word files open too", "And videos play, with nothing to install"];
export const LOOK_TIMES = [1700, 1300, 1700, 1700, 1900, 1700, 3000] as const;

/** The preview: opened from a chat, then on to a PDF, a sheet, a Word file and a video. */
export function LookScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [{ x: 250, y: 230, tap: true }, { x: 722, y: 34 }, { x: 722, y: 34, tap: true }, { x: 916, y: 210, tap: true }, { x: 916, y: 210, tap: true }, { x: 916, y: 210, tap: true }, null];
  const open = Math.max(0, step - 2);
  const file = VIEWED[open];
  const zoomed = step === 2;
  return (
    <Screen says={LOOK_SAYS} step={step} cursor={cursor[step]} dark={step > 0}>
      <View id={step ? "preview" : "chat"}>
        {step === 0 ? (
          <Chat with="Design team" group>
            <Msg who="Kabir" time="10:38 AM">Did we get the pictures from Friday?</Msg>
            <Msg who="Neha" time="10:42 AM" wide>
              <Thumb file={FILES[0]} className="mb-1.5 h-[92px] rounded-xl ring-4 ring-sky-300" />
              <FileCard file={FILES[1]} />
            </Msg>
          </Chat>
        ) : (
          <div className="absolute inset-0 flex flex-col bg-[#0b1220] text-[#fff]">
            <div className="flex h-[66px] shrink-0 items-center gap-3 px-4">
              <KindChip kind={file.kind} size={42} />
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold">{file.name}</span>
                <span className="mt-1 flex items-center gap-2 text-[11.5px] text-slate-300">
                  <span className="rounded-md bg-[#fff]/15 px-1.5 py-0.5 text-[10.5px] font-semibold text-[#fff] uppercase">{TYPES[open]}</span>
                  {file.size} · Shared by {file.from}
                </span>
              </span>
              <span className="ml-auto flex items-center gap-2 text-[18px]">
                {file.kind === "image" ? (
                  <span className="flex items-center gap-3 rounded-xl bg-[#fff]/10 px-3 py-2">
                    <Icon icon="mdi:magnify-minus-outline" aria-hidden />
                    <span className="w-10 text-center text-[13px] font-semibold">{zoomed ? "200%" : "100%"}</span>
                    <Icon icon="mdi:magnify-plus-outline" className={cn(step < 3 && "text-sky-300")} aria-hidden />
                    <Icon icon="mdi:rotate-right" aria-hidden />
                  </span>
                ) : null}
                <span className="flex h-9 items-center gap-1.5 rounded-xl bg-[#fff] px-3 text-[13.5px] font-semibold text-slate-900"><Icon icon="mdi:download" className="text-[17px]" aria-hidden /> Download</span>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fff]/10"><Icon icon="mdi:close" aria-hidden /></span>
              </span>
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div key={file.name} initial={{ opacity: 0, x: 160 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -160 }} transition={{ duration: 0.45, ease: EASE }} className="absolute inset-y-2 left-1/2 -ml-[300px] w-[600px] overflow-hidden rounded-xl">
                  {file.kind === "image" ? (
                    <motion.div initial={false} animate={{ scale: zoomed ? 2 : 1 }} transition={{ duration: 0.6, ease: EASE }} className="absolute inset-0 origin-[70%_55%]"><Thumb file={file} className="h-full w-full" /></motion.div>
                  ) : file.kind === "pdf" ? <PdfPage /> : file.kind === "sheet" ? <Sheet /> : file.kind === "doc" ? <Letter /> : <Player file={file} />}
                </motion.div>
              </AnimatePresence>
              {["left", "right"].map((side) => (
                <span key={side} className={cn("absolute top-1/2 -mt-[22px] grid h-11 w-11 place-items-center rounded-full border border-slate-600 bg-slate-800 text-[28px]", side === "left" ? "left-5" : "right-5", side === "left" && !open && "opacity-0", side === "right" && open === 4 && "opacity-0")}>
                  <Icon icon={`mdi:chevron-${side}`} aria-hidden />
                </span>
              ))}
            </div>
            <div className="flex h-[74px] shrink-0 items-center justify-center gap-3">
              {VIEWED.map((item, i) => (
                <span key={item.name} className={cn("rounded-lg transition-all duration-300", i === open ? "scale-110 ring-2 ring-[#38bdf8] ring-offset-2 ring-offset-[#0b1220]" : "opacity-50")}><Thumb file={item} className="h-12 w-12 rounded-lg" /></span>
              ))}
            </div>
          </div>
        )}
      </View>
    </Screen>
  );
}

const ROWS = [["Item", "Plan", "Spent", "Left"], ["Design", "40,000", "32,500", "7,500"], ["Video", "65,000", "61,200", "3,800"], ["Events", "80,000", "48,000", "32,000"], ["Travel", "25,000", "19,400", "5,600"], ["Print", "12,000", "9,900", "2,100"], ["Total", "222,000", "171,000", "51,000"]];
function Sheet() {
  return (
    <span className="absolute inset-0 flex flex-col bg-[#fff] text-[13px] text-slate-800">
      <span className="grid flex-1 grid-cols-[40px_repeat(4,1fr)] grid-rows-[24px_repeat(7,1fr)]">
        {["", "A", "B", "C", "D"].map((letter, i) => <span key={i} className="grid place-items-center border-r border-b border-slate-300 bg-slate-100 text-[12px] text-slate-600">{letter}</span>)}
        {ROWS.flatMap((row, r) => [
          <span key={r} className="grid place-items-center border-r border-b border-slate-300 bg-slate-100 text-[12px] text-slate-600">{r + 1}</span>,
          ...row.map((cell, c) => <span key={`${r}-${c}`} className={cn("flex items-center border-r border-b border-slate-200 px-2.5", c > 0 && "justify-end", (r === 0 || r === 6) && "font-semibold")}>{cell}</span>),
        ])}
      </span>
      <span className="flex h-8 border-t border-slate-200 bg-slate-50 px-2 text-[12.5px] font-medium">
        <span className="grid place-items-center border-x border-b-2 border-x-slate-200 border-b-[#137333] bg-[#fff] px-4">Budget</span>
        <span className="grid place-items-center px-4 text-slate-600">Suppliers</span>
      </span>
    </span>
  );
}

function Letter() {
  return (
    <span className="absolute inset-0 bg-slate-200">
      <span className="absolute inset-x-[90px] top-4 bottom-0 bg-[#fff] px-10 pt-6 text-[12.5px] leading-relaxed text-slate-800 shadow-lg">
        <span className="block text-[19px] font-bold text-[#185abc]">Service agreement</span>
        <span className="mt-2 block">This agreement starts on 1 January 2027 and runs for twelve months.</span>
        <span className="mt-3 block font-semibold">1. The work</span>
        <span className="block">Design, build, and look after the launch website, with a review each month.</span>
        <span className="mt-3 block font-semibold">2. Payment</span>
        <span className="block">Invoices are paid within thirty days.</span>
      </span>
    </span>
  );
}

function Player({ file }: { file: FileItem }) {
  const seconds = useRun(0, 14, 3);
  return (
    <span className="absolute inset-0">
      <Thumb file={{ ...file, kind: "image" }} className="h-full w-full" />
      <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-[#000]/80 to-transparent px-4 pt-8 pb-3 text-[13px] font-semibold">
        <Icon icon="mdi:pause" className="text-[24px]" aria-hidden />
        <span className="tabular-nums">0:{String(Math.floor(seconds)).padStart(2, "0")}</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#fff]/35"><span className="block h-full bg-[#38bdf8]" style={{ width: `${(seconds / 42) * 100}%` }} /></span>
        0:42 <Icon icon="mdi:volume-high" className="text-[20px]" aria-hidden />
      </span>
    </span>
  );
}

const HUB = [
  { tab: 0, keep: () => true },
  { tab: 1, keep: ({ from }: Shared) => from === "You" },
  { tab: 0, keep: () => true, menu: true },
  { tab: 0, keep: ({ kind }: Shared) => kind === "image", images: true },
  { tab: 0, keep: () => true, list: true },
  { tab: 0, keep: ({ chat }: Shared) => chat === "Design team" },
];
const HUB_SAYS = ["Open Files: everything from all your chats", "Sent by you, or shared with you", "Pick a type to see only images", "Pick a type to see only images", "Switch from cards to a list", "Each chat has its own Files & links tab too"];
export const HUB_TIMES = [2000, 1900, 1500, 1900, 2200, 3000] as const;

/** The Files page with its tabs, type filter and list, and the files tab of a single chat. */
export function HubScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [{ x: 40, y: 172, tap: true }, { x: 190, y: 24, tap: true }, { x: 520, y: 146, tap: true }, null, { x: 440, y: 72, tap: true }, { x: 226, y: 78, tap: true }];
  const { tab, keep, menu, images, list } = HUB[step];
  const shown = FILES.filter(keep);
  const inChat = step === 5;
  return (
    <Screen says={HUB_SAYS} step={step} cursor={cursor[step]}>
      <View id={inChat ? "chat" : "page"}>
        {inChat ? (
          <Chat with="Design team" group tab={1}>
            <span className="mt-3 mb-auto grid grid-cols-4 gap-3">{shown.map((file) => <Card key={file.name} file={file} />)}</span>
          </Chat>
        ) : (
          <div className="absolute inset-0 flex">
            <Rail active="files" />
            <div className="flex min-w-0 flex-1 flex-col bg-slate-50">
              <div className="flex h-11 shrink-0 items-end gap-1 px-3" style={{ background: "linear-gradient(180deg,#bfdbfe,#dbeafe)" }}>
                {["All", "Sent by you", "Shared with you"].map((name, i) => (
                  <span key={name} className={cn("flex h-9 items-center gap-1.5 rounded-t-xl px-4 text-[13px] transition-colors duration-200", i === tab ? "bg-[#fff] font-semibold text-[#0f4c81]" : "font-medium text-slate-700")}>
                    <Icon icon={["mdi:file-multiple-outline", "mdi:account-arrow-up-outline", "mdi:account-arrow-down-outline"][i]} className="text-[16px]" aria-hidden /> {name}
                  </span>
                ))}
              </div>
              <div className="relative z-10 flex h-[54px] shrink-0 items-center gap-2 border-b border-slate-200 bg-[#fff] px-4 text-[12.5px]">
                <span className="mr-auto text-[16px] font-semibold">Files</span>
                <span className="flex rounded-xl border border-slate-200 p-0.5 font-semibold">
                  {["Grid", "List"].map((name, i) => (
                    <span key={name} className={cn("flex h-8 items-center gap-1.5 rounded-lg px-2.5", (i === 1) === !!list ? "bg-sky-100 text-[#0f4c81]" : "text-slate-600")}><Icon icon={i ? "mdi:view-list-outline" : "mdi:view-grid-outline"} className="text-[16px]" aria-hidden /> {name}</span>
                  ))}
                </span>
                <span className={cn("relative flex h-9 w-[140px] items-center justify-between rounded-xl border px-3", menu || images ? "border-[#0078d4] text-[#0f4c81]" : "border-slate-200 text-slate-700")}>
                  {images ? "Images" : "All types"} <Icon icon="mdi:chevron-down" className="text-[17px]" aria-hidden />
                  <Pop on={!!menu} className="absolute top-10 left-0 w-[160px] rounded-xl bg-[#fff] p-1.5 text-slate-700 shadow-[0_16px_40px_-10px_rgba(15,23,42,0.45),0_0_0_1px_rgba(15,23,42,0.08)]">
                    {["All types", "Images", "Videos", "Audio", "Documents"].map((type) => <span key={type} className={cn("block rounded-lg px-3 py-1.5 text-[13px]", type === "Images" && "bg-sky-100 font-semibold text-[#0f4c81]")}>{type}</span>)}
                  </Pop>
                </span>
                <span className="flex h-9 w-[110px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-slate-700"><Icon icon="mdi:calendar-month-outline" className="text-[16px]" aria-hidden /> Any time</span>
                <span className="flex h-9 w-[200px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-slate-500"><Icon icon="mdi:magnify" className="text-[17px]" aria-hidden /> Search files by name...</span>
              </div>
              {list ? (
                <div className="m-4 overflow-hidden rounded-xl border border-slate-200 bg-[#fff]">
                  {shown.slice(0, 6).map((file, i) => (
                    <motion.div key={file.name} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05, duration: 0.35, ease: EASE }} className="flex h-[48px] items-center gap-3 border-b border-slate-200 px-4 last:border-0">
                      <KindChip kind={file.kind} size={34} />
                      <span className="flex-1 leading-tight"><span className="block text-[13.5px] font-semibold">{file.name}</span><span className="text-[12px] text-slate-600">{place(file)} · {file.size}</span></span>
                      <span className="text-[12px] text-slate-500">{file.day}</span>
                      <span className="flex gap-1.5 text-[16px]">
                        <span className="grid h-8 w-8 place-items-center rounded-lg border border-sky-200 text-sky-700"><Icon icon="mdi:eye-outline" aria-hidden /></span>
                        <span className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-200 text-emerald-700"><Icon icon="mdi:download" aria-hidden /></span>
                      </span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-3 p-4">
                  <AnimatePresence initial={false} mode="popLayout">
                    {shown.map((file) => (
                      <motion.div key={file.name} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.4, ease: EASE }}><Card file={file} /></motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        )}
      </View>
    </Screen>
  );
}

function Card({ file }: { file: Shared }) {
  return (
    <span className="block overflow-hidden rounded-xl border border-slate-200 bg-[#fff] shadow-sm">
      <Thumb file={file} className="h-[76px] w-full" />
      <span className="block px-2.5 py-2 leading-tight">
        <span className="block truncate text-[12.5px] font-semibold">{file.name}</span>
        <span className="mt-1 block truncate text-[11px] text-slate-600">{place(file)} · {file.size}</span>
        <span className="mt-0.5 block text-[11px] text-slate-500">{file.day}</span>
      </span>
    </span>
  );
}

const HITS: (Shared & { stays: number })[] = [
  { name: "launch-poster.jpg", kind: "image", scene: 2, size: "2.4 MB", from: "Neha", chat: "Design team", day: "Tue", stays: 4 },
  { name: "colours.pdf", kind: "pdf", size: "1.1 MB", from: "Neha", chat: "Design team", day: "Mon", stays: 3 },
  { name: "old-poster.jpg", kind: "image", scene: 0, size: "1.9 MB", from: "Neha", chat: "Design team", day: "2 Nov", stays: 2 },
  { name: "holiday.jpg", kind: "image", scene: 3, size: "3.2 MB", from: "Neha", chat: "Web platform", day: "28 Oct", stays: 1 },
  { name: "sales.xlsx", kind: "sheet", size: "740 KB", from: "Rahul", chat: "Sales", day: "Wed", stays: 0 },
];
const CHIPS = [["mdi:account-outline", "From: Neha"], ["mdi:pound", "In: Design team"], ["mdi:calendar-month-outline", "Last 7 days"]];
const SEEK_SAYS = ["Search from the top of the app", "Who sent it? Add From", "Which chat? Add In", "When? Add Last 7 days", "Type a word, and there it is"];
export const SEEK_TIMES = [1700, 1700, 1700, 1800, 3400] as const;

/** The search box: every filter leaves fewer files, until one is left. */
export function SeekScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [{ x: 460, y: 40, tap: true }, { x: 268, y: 98, tap: true }, { x: 384, y: 98, tap: true }, { x: 520, y: 98, tap: true }, null];
  const hits = HITS.filter(({ stays }) => stays >= step);
  return (
    <Screen says={SEEK_SAYS} step={step} cursor={cursor[step]}>
      <div className="absolute inset-0 opacity-60"><Chat with="Design team" group><Msg who="Kabir" time="10:38 AM">Where is the new poster?</Msg></Chat></div>
      <div className="absolute inset-0 bg-slate-900/25" />
      <div className="absolute inset-x-[130px] top-4 overflow-hidden rounded-2xl bg-[#fff] shadow-[0_30px_60px_-18px_rgba(15,23,42,0.6)]">
        <div className="flex h-[52px] items-center gap-2 border-b border-slate-200 px-4 text-[14px]">
          <Icon icon="mdi:magnify" className="text-[21px] text-[#0078d4]" aria-hidden />
          <AnimatePresence initial={false} mode="popLayout">
            {CHIPS.slice(0, Math.min(step, 3)).map(([icon, text]) => (
              <motion.span key={text} initial={{ opacity: 0, y: 24, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="flex h-8 items-center gap-1.5 rounded-lg bg-sky-100 px-2.5 text-[13px] font-semibold whitespace-nowrap text-[#0f4c81]">
                <Icon icon={icon} aria-hidden /> {text} <Icon icon="mdi:close" className="opacity-60" aria-hidden />
              </motion.span>
            ))}
          </AnimatePresence>
          {step === 4 ? <Typed text="poster" live /> : step === 0 ? <span className="text-slate-500">Search messages, files, people, menus…</span> : null}
        </div>
        <div className="flex h-[50px] items-center gap-2 border-b border-slate-100 px-4 text-[12.5px] font-medium">
          <span className="text-slate-500">Add filter</span>
          {[["From someone", 1], ["In channel", 2], ["Last 7 days", 3], ["Has a file", 0]].map(([label, at]) => (
            <span key={label} className={cn("rounded-full border px-3 py-1.5 transition-colors duration-200", at && step === at ? "border-[#0078d4] bg-sky-100 text-[#0f4c81]" : "border-slate-200 text-slate-700")}>{label}</span>
          ))}
        </div>
        <div className="flex items-center px-4 pt-3 pb-1 text-[12px] font-semibold text-slate-600">
          Files <motion.span key={hits.length} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="ml-2 rounded-full bg-[#0f4c81] px-2 py-0.5 text-[11px] text-[#fff]">{hits.length}</motion.span>
        </div>
        <div className="h-[262px] px-2">
          <AnimatePresence initial={false} mode="popLayout">
            {hits.map((file) => (
              <motion.div key={file.name} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: 80 }} transition={{ duration: 0.4, ease: EASE }} className={cn("flex h-[50px] items-center gap-3 rounded-xl px-2.5", step === 4 && "bg-sky-100")}>
                <Thumb file={file} className="h-9 w-12 rounded-lg" />
                <span className="flex-1 leading-tight"><span className="block text-[14px] font-semibold">{file.name}</span><span className="text-[12px] text-slate-600">{file.chat} · {file.size}</span></span>
                <Av name={file.from} size={26} /> <span className="w-[86px] text-[12.5px] text-slate-600">{file.from} · {file.day}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          <Pop on={step === 4} from="below" delay={0.5} className="mt-3 flex items-center gap-4 px-2.5">
            <Thumb file={HITS[0]} className="h-[150px] w-[260px] rounded-xl" />
            <span className="text-[15px] leading-relaxed"><b className="block text-[18px]">launch-poster.jpg</b>Sent by Neha on Tuesday<br />in the Design team chat</span>
          </Pop>
        </div>
      </div>
    </Screen>
  );
}
