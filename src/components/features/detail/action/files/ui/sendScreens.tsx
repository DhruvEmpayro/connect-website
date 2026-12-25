"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { CROP, EditorToolbar, PenBar, PhotoBlock } from "@/components/connect-ui/AttachmentEditorParts";
import { arc, toPath } from "@/components/connect-ui/inkPath";
import { cn } from "@/lib/utils";
import { Pop, type BoardProps } from "../../messaging/boardKit";
import { Chat, EASE, FileCard, KindChip, Msg, Screen, Thumb, Toast, Typed, useRun, View, type Cursor, type FileItem } from "./kit";

const FIVE: FileItem[] = [
  { name: "team.jpg", kind: "image", scene: 2, size: "2.1 MB" },
  { name: "office.jpg", kind: "image", scene: 0, size: "1.8 MB" },
  { name: "tour.mp4", kind: "video", scene: 1, size: "38 MB" },
  { name: "launch-plan.pdf", kind: "pdf", size: "4.2 MB" },
  { name: "budget.xlsx", kind: "sheet", size: "860 KB" },
];

const DROP_SAYS = ["Drag your files over the chat", "Let go, and they are attached", "Check them and press Send", "Check them and press Send", "Keep chatting while they upload", "Download all of them as one ZIP", "Download all of them as one ZIP"];
export const DROP_TIMES = [1500, 1300, 1500, 700, 2400, 1900, 2800] as const;
/** Sending: files are dragged into a chat, wait in the message box, go up by themselves and leave as one ZIP. */
export function DropScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [{ x: 860, y: 90 }, { x: 500, y: 200 }, { x: 912, y: 394 }, { x: 912, y: 394, tap: true }, null, { x: 500, y: 210 }, { x: 500, y: 210, tap: true }];
  const sent = step >= 4;
  const carried = step < 2;
  return (
    <Screen says={DROP_SAYS} step={step} cursor={cursor[step]}>
      <Chat
        sendHot={step === 2 || step === 3}
        typed={step === 4 ? <Typed key="chatting" text="Meanwhile, lunch at one?" live /> : undefined}
        attached={
          step === 2 || step === 3 ? (
            <div className="mb-2 flex gap-2 border-b border-slate-100 pb-2">
              {FIVE.map((file, i) => (
                <motion.span key={file.name} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06, duration: 0.35, ease: EASE }} className="relative">
                  <Thumb file={file} className="h-14 w-[74px] rounded-lg ring-1 ring-slate-200" />
                  <span className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-slate-700 text-[11px] text-[#fff]"><Icon icon="mdi:close" aria-hidden /></span>
                </motion.span>
              ))}
            </div>
          ) : undefined
        }
        over={
          step === 1 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-3 grid items-end justify-center rounded-2xl border-[3px] pb-24 border-dashed border-[#0078d4] bg-[#e8f4fd]/90 text-[20px] font-bold text-[#0f4c81]">
              Drop files to attach
            </motion.div>
          ) : null
        }
      >
        {sent ? (
          <Msg mine time="10:04 AM" seen={step > 4} wide>
            <span className="relative block">
              <span className="mb-1.5 grid grid-cols-3 gap-1">
                {FIVE.slice(0, 3).map((file) => <Thumb key={file.name} file={file} className="h-[62px] rounded-lg" />)}
              </span>
              <span className="flex flex-col gap-1.5">{FIVE.slice(3).map((file) => <FileCard key={file.name} file={file} />)}</span>
              {step === 4 ? <Going /> : null}
            </span>
          </Msg>
        ) : (
          <Msg time="10:02 AM">Can you send me the launch files?</Msg>
        )}
      </Chat>
      <Pop on={step >= 5} className="absolute top-[158px] left-[368px] z-10 w-[196px] rounded-xl bg-[#fff] p-1.5 text-[13.5px] font-medium shadow-[0_16px_40px_-10px_rgba(15,23,42,0.45),0_0_0_1px_rgba(15,23,42,0.08)]">
        {[["Forward", "mdi:share-outline"], ["Download all", "mdi:folder-zip-outline"], ["Pin", "mdi:pin-outline"]].map(([label, icon]) => (
          <span key={label} className={cn("flex items-center gap-2.5 rounded-lg px-2.5 py-2", label === "Download all" && "bg-sky-100 font-semibold text-[#0f4c81]")}>
            <Icon icon={icon} className="text-[18px]" aria-hidden /> {label}
          </span>
        ))}
      </Pop>
      <Toast on={step === 6}>chat-attachments.zip saved</Toast>
      {/* The files, held by the pointer. */}
      <motion.div initial={false} animate={{ x: step === 0 ? 700 : 380, y: step === 0 ? 40 : 150, opacity: carried ? 1 : 0, scale: carried ? 1 : 0.6 }} transition={{ type: "spring", stiffness: 90, damping: 18 }} className="absolute top-0 left-0 z-20 h-[90px] w-[170px]">
        {FIVE.slice(0, 4).map((file, i) => (
          <span key={file.name} className="absolute rounded-xl border-4 border-[#fff] bg-[#fff] shadow-lg" style={{ left: i * 22, top: i * 7, rotate: `${i * 6 - 10}deg` }}>
            <Thumb file={file} className="h-[62px] w-[82px] rounded-lg" />
          </span>
        ))}
        <span className="absolute top-0 right-0 grid h-7 w-7 place-items-center rounded-full bg-[#0078d4] text-[14px] font-bold text-[#fff]">5</span>
      </motion.div>
    </Screen>
  );
}

function Going() {
  const percent = Math.round(useRun(4, 100, 2.3));
  return (
    <span className="mt-2 block">
      <span className="flex justify-between text-[11.5px] font-semibold text-slate-700">
        Uploading 5 files <span className="text-[#005a9e]">{percent}%</span>
      </span>
      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-300"><span className="block h-full rounded-full bg-[#0078d4]" style={{ width: `${percent}%` }} /></span>
    </span>
  );
}

const NOTED: FileItem[] = [
  { name: "launch-plan.pdf", kind: "pdf", size: "4.2 MB" },
  { name: "logo.png", kind: "image", scene: 0, size: "640 KB" },
  { name: "team.jpg", kind: "image", scene: 2, size: "2.1 MB" },
];
const NOTE_SAYS = ["You see your files before they go", "Write a message for the first file", "Record a voice clip for the next one", "Record a voice clip for the next one", "Press + to add one more file", "Send. Each file keeps its own message"];
export const NOTE_TIMES = [1600, 2000, 900, 2300, 1900, 3400] as const;
const BARS = [30, 60, 90, 50, 100, 70, 40, 80, 55, 95, 45, 70, 35, 60, 85, 40, 65, 90, 50, 30];

/** The review step: every file gets a message or a voice clip of its own. */
export function NoteScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [{ x: 480, y: 200 }, { x: 330, y: 380 }, { x: 118, y: 306, tap: true }, null, { x: 188, y: 306, tap: true }, null];
  const active = step < 2 ? 0 : step < 4 ? 1 : 2;
  const files = NOTED.slice(0, step >= 4 ? 3 : 2);
  const file = NOTED[active];
  const sent = step === 5;
  return (
    <Screen says={NOTE_SAYS} step={step} cursor={cursor[step]} dark={!sent}>
      <View id={sent ? "chat" : "review"}>
        {sent ? (
          <Chat rail={false}>
            <Msg mine wide><FileCard file={NOTED[0]} /><span className="mt-1.5 block">Please check page 2</span></Msg>
            <Msg mine wide><FileCard file={NOTED[1]} /><Clip /></Msg>
            <Msg mine time="10:12 AM" wide><FileCard file={NOTED[2]} /><span className="mt-1.5 block">See you there! 🎉</span></Msg>
          </Chat>
        ) : (
          <div className="absolute inset-0 flex flex-col bg-slate-900 text-[#fff]">
            <div className="flex h-12 shrink-0 items-center px-4">
              <Icon icon="mdi:close" className="text-[22px]" aria-hidden />
              <span className="flex-1 text-center text-[14px] font-medium">{file.name}</span>
              <span className="text-[12px] text-slate-300">{active + 1}/{files.length}</span>
            </div>
            <div className="relative min-h-0 flex-1">
              <motion.div key={file.name} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE }} className="absolute inset-y-1 left-1/2 -ml-[170px] w-[340px]">
                {file.kind === "pdf" ? <PdfPage /> : <Thumb file={file} className="h-full w-full rounded-xl" />}
              </motion.div>
            </div>
            <div className="shrink-0 border-t border-slate-800 bg-[#0b1222] px-5 pt-3 pb-4">
              <div className="flex items-center gap-3">
                {files.map((item, i) => (
                  <motion.span key={item.name} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={cn("rounded-lg", i === active && "ring-2 ring-[#38bdf8] ring-offset-2 ring-offset-slate-900")}>
                    <Thumb file={item} className="h-14 w-14 rounded-lg" />
                  </motion.span>
                ))}
                <span className="grid h-14 w-14 place-items-center rounded-lg border-2 border-dashed border-[#fff]/45 text-[24px] text-slate-200"><Icon icon="mdi:plus" aria-hidden /></span>
                <Pop on={step === 3} from="right" className="ml-auto flex items-center gap-3 rounded-xl bg-[#fff] px-4 py-2.5 text-slate-800">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-rose-600" />
                  <Wave live={step === 3} />
                  <span className="text-[13px] font-semibold">0:08</span>
                </Pop>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span className={cn("flex h-12 flex-1 items-center rounded-xl bg-[#fff] px-4 text-[14.5px] text-slate-800 ring-2", step === 1 || step === 4 ? "ring-[#38bdf8]" : "ring-transparent")}>
                  {step === 1 ? <Typed key="one" text="Please check page 2" live /> : step === 4 ? <Typed key="three" text="See you there! 🎉" live /> : <span className="text-slate-500">Write a message for this file…</span>}
                  <Icon icon="mdi:microphone" className={cn("ml-auto text-[22px]", step === 2 || step === 3 ? "text-rose-600" : "text-slate-500")} aria-hidden />
                </span>
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#0078d4] text-[22px]">
                  <Icon icon="mdi:send" aria-hidden />
                  <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-[#fff] text-[11px] font-bold text-[#005a9e]">{files.length}</span>
                </span>
              </div>
            </div>
          </div>
        )}
      </View>
    </Screen>
  );
}

function Wave({ live = false }: { live?: boolean }) {
  return (
    <span className="flex h-7 items-center gap-[3px]">
      {BARS.map((high, i) => (
        <motion.span key={i} animate={live ? { scaleY: [0.4, 1, 0.4] } : { scaleY: 0.8 }} transition={live ? { duration: 0.7, repeat: Infinity, delay: i * 0.05 } : { duration: 0 }} className="w-[3px] rounded-full bg-[#0078d4]" style={{ height: `${high}%` }} />
      ))}
    </span>
  );
}

const Clip = () => (
  <span className="mt-1.5 flex items-center gap-2.5">
    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0078d4] text-[17px] text-[#fff]"><Icon icon="mdi:play" aria-hidden /></span>
    <Wave /> <span className="text-[12px] text-slate-600">0:08</span>
  </span>
);

/** The first page of the plan. */
export function PdfPage() {
  return (
    <span className="absolute inset-0 overflow-hidden rounded-t-md bg-[#fff] px-8 pt-6 text-slate-800">
      <span className="block text-[19px] font-bold">Launch plan</span>
      <span className="mt-1 block text-[11px] text-slate-500">Web platform · January 2027</span>
      <span className="mt-3 block h-1 w-12 rounded-full bg-rose-500" />
      {["Goals", "Dates", "Who does what"].map((title, i) => (
        <span key={title} className="mt-3 block">
          <span className="text-[13px] font-semibold">{i + 1}. {title}</span>
          <span className="mt-1.5 block h-1.5 rounded-full bg-slate-200" />
          <span className="mt-1.5 block h-1.5 w-4/5 rounded-full bg-slate-200" />
        </span>
      ))}
    </span>
  );
}

const EDIT_SAYS = ["The photo is sideways: press Rotate", "The photo is sideways: press Rotate", "Crop away what you do not need", "Crop away what you do not need", "Draw to point at something", "Turn on View once and send", "It opens one time in the mobile app, then it is gone"];
export const EDIT_TIMES = [1500, 1300, 1000, 1500, 2200, 1700, 3200] as const;
const RING = toPath(arc(214, 106, 46, 46, -90, 280, 40));

/** The image editor: turned, cropped, drawn on, and sent to be opened only once. */
export function EditScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [{ x: 444, y: 68, tap: true }, null, { x: 382, y: 70, tap: true }, { x: 612, y: 292 }, { x: 575, y: 262 }, { x: 852, y: 376, tap: true }, null];
  const cropped = step >= 4;
  const sent = step === 6;
  return (
    <Screen says={EDIT_SAYS} step={step} cursor={cursor[step]} dark={!sent}>
      <View id={sent ? "chat" : "editor"}>
        {sent ? (
          <Chat>
            <Msg time="11:20 AM">Where do we meet?</Msg>
            <Msg mine time="11:22 AM" seen>
              <Once />
            </Msg>
            <Msg time="11:23 AM">Got it, the spot you circled. Thanks!</Msg>
          </Chat>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center bg-slate-900 text-[#fff]">
            <div className="flex h-11 w-full shrink-0 items-center px-4">
              <Icon icon="mdi:close" className="text-[22px]" aria-hidden />
              <span className="flex-1 text-center text-[14px] font-medium">viewpoint.jpg</span>
              <span className="text-[12px] text-slate-300">1/1</span>
            </div>
            <div className="relative z-10">
              <EditorToolbar tool={step === 2 || step === 3 ? "crop" : step === 4 ? "draw" : null} hot={step === 0 ? "rotate" : null} canUndo={step > 0} />
              {step === 4 ? <PenBar shape={2} color="#F59E0B" /> : null}
            </div>
            <div className="grid min-h-0 flex-1 place-items-center">
              <motion.div initial={false} animate={{ rotate: step === 0 ? -90 : 0, scale: step === 0 ? 0.64 : 0.86, y: step === 4 ? 18 : 0 }} transition={{ duration: 0.6, ease: EASE }} className="relative">
                <PhotoBlock cropped={cropped} rotated={false} box={step === 2 ? { x: 0, y: 0, w: 1, h: 1 } : step === 3 ? CROP : null} />
                {cropped ? (
                  <svg viewBox="0 0 288 200" className="absolute inset-0 h-full w-full">
                    <motion.path d={RING} fill="none" stroke="#F59E0B" strokeWidth={5} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, delay: 0.5 }} />
                  </svg>
                ) : null}
              </motion.div>
            </div>
            <div className="flex w-full shrink-0 items-center gap-3 border-t border-slate-800 bg-[#0b1222] px-5 py-3">
              <span className="flex h-12 flex-1 items-center rounded-xl bg-[#fff] px-4 text-[14.5px] text-slate-500">{step === 5 ? "Add a message (shown only when they open it)…" : "Write a message…"}</span>
              <span className={cn("grid h-11 w-11 place-items-center rounded-full transition-colors duration-300", step === 5 ? "bg-sky-600 ring-4 ring-sky-300/50" : "bg-[#fff]/10")}>
                <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-dashed border-current text-[13px] font-bold">1</span>
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0078d4] text-[22px]"><Icon icon="mdi:send" aria-hidden /></span>
            </div>
          </div>
        )}
      </View>
    </Screen>
  );
}

/** What stays in the chat after a view-once photo. */
function Once() {
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setOpened(true), 1300);
    return () => clearTimeout(id);
  }, []);
  return (
    <span className="flex w-[250px] items-center gap-3 rounded-xl border border-slate-200 bg-[#fff] px-3.5 py-2.5">
      <span className={cn("grid h-10 w-10 place-items-center rounded-full transition-colors duration-300", opened ? "bg-slate-200 text-slate-500" : "bg-sky-100 text-[#005a9e]")}>
        <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-dashed border-current text-[11px] font-bold">1</span>
      </span>
      <span className="leading-tight">
        <span className="flex items-center gap-1 text-[14px] font-semibold text-slate-700"><Icon icon="mdi:image-outline" aria-hidden /> Photo</span>
        <span className="text-[12px] text-slate-600">{opened ? "Opened" : "Not opened yet"}</span>
      </span>
    </span>
  );
}

const QUEUE: (FileItem & { mb: number })[] = [
  { name: "photos.zip", kind: "archive", size: "120 MB", mb: 120 },
  { name: "launch.mp4", kind: "video", scene: 1, size: "800 MB", mb: 800 },
];
const TOTAL = 920;
const LOAD_SAYS = ["Each file shows how far it is", "Changed your mind? ✕ stops the upload", "The internet drops: nothing is lost", "Press Retry, the files are still there", "It uploads again by itself", "Done, and the message is sent"];
export const LOAD_TIMES = [2600, 1900, 1900, 1100, 2700, 2600] as const;

/** A big upload: progress, cancel, a dropped connection and one press on Retry. */
export function LoadScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [null, { x: 908, y: 290 }, { x: 894, y: 290 }, { x: 894, y: 290, tap: true }, null, null];
  const done = step === 5;
  return (
    <Screen says={LOAD_SAYS} step={step} cursor={cursor[step]}>
      <Chat>
        <Msg mine time="3:12 PM" seen={done}>
          <span className="block w-[386px]">
            {done ? (
              <span className="flex flex-col gap-1.5">{QUEUE.map((file) => <FileCard key={file.name} file={file} />)}</span>
            ) : (
              <UploadCard key={step < 4 ? "first" : "again"} from={step < 4 ? 0 : 1} to={step < 4 ? 58 : 100} seconds={step < 4 ? 4.4 : 2.6} failed={step === 2 || step === 3} hot={step === 1 ? "cancel" : step === 3 ? "retry" : null} />
            )}
          </span>
        </Msg>
        {done ? <Msg time="3:15 PM">Looks great! 👏</Msg> : null}
      </Chat>
    </Screen>
  );
}

function UploadCard({ from, to, seconds, failed, hot }: { from: number; to: number; seconds: number; failed: boolean; hot: "cancel" | "retry" | null }) {
  const percent = useRun(from, to, seconds);
  const loaded = (percent / 100) * TOTAL;
  const now = loaded < QUEUE[0].mb ? 0 : 1;
  return (
    <span className="block rounded-xl border border-slate-200 bg-[#fff] p-3">
      {QUEUE.map((file, i) => {
        const before = i ? QUEUE[0].mb : 0;
        const part = Math.round(Math.min(100, Math.max(0, ((loaded - before) / file.mb) * 100)));
        const ready = part >= 100;
        return (
          <span key={file.name} className={cn("flex items-center gap-3", i > 0 && "mt-2.5")}>
            <span className="relative">
              <KindChip kind={file.kind} size={44} />
              {ready || failed ? (
                <span className={cn("absolute -right-1 -bottom-1 grid h-5 w-5 place-items-center rounded-full text-[12px] text-[#fff] ring-2 ring-[#fff]", ready ? "bg-emerald-600" : "bg-rose-600")}><Icon icon={ready ? "mdi:check-bold" : "mdi:exclamation-thick"} aria-hidden /></span>
              ) : i === now ? (
                <span className="absolute inset-0 grid place-items-center rounded-lg bg-[#000]/60 text-[11px] font-bold text-[#fff]">{part}%</span>
              ) : null}
            </span>
            <span className="leading-tight">
              <span className="block text-[14px] font-semibold text-slate-800">{file.name}</span>
              <span className={cn("text-[12px]", ready ? "text-emerald-700" : "text-slate-600")}>{ready ? `${file.size} · Uploaded` : failed ? file.size : i === now ? `${Math.round((part * file.mb) / 100)} MB of ${file.size}` : `${file.size} · Waiting`}</span>
            </span>
          </span>
        );
      })}
      {failed ? (
        <span className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5">
          <span className="flex-1 leading-snug">
            <span className="block text-[13.5px] font-semibold text-rose-600">Not sent</span>
            <span className="block text-[12px] text-slate-600">Check your internet connection and try again.</span>
          </span>
          <span className="text-[12.5px] font-semibold text-slate-600">Remove</span>
          <span className={cn("flex h-8 items-center gap-1.5 rounded-lg bg-[#0078d4] px-3 text-[12.5px] font-semibold text-[#fff] transition-all", hot === "retry" && "ring-4 ring-sky-300/60")}>
            <Icon icon="mdi:refresh" className="text-[16px]" aria-hidden /> Retry
          </span>
        </span>
      ) : (
        <span className="mt-3 block border-t border-slate-100 pt-2.5">
          <span className="flex items-center text-[12.5px] font-semibold text-slate-700">
            Uploading {now + 1} of 2 files <span className="ml-auto text-[#005a9e]">{Math.round(percent)}%</span>
            <span className={cn("ml-2 grid h-6 w-6 place-items-center rounded-full text-[17px] text-slate-600 transition-all", hot === "cancel" && "bg-rose-100 text-rose-700 ring-4 ring-rose-200")}><Icon icon="mdi:close" aria-hidden /></span>
          </span>
          <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-slate-200"><span className="block h-full rounded-full bg-[#0078d4]" style={{ width: `${percent}%` }} /></span>
        </span>
      )}
    </span>
  );
}
