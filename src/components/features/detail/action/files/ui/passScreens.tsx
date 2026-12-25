"use client";

import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Pop, type BoardProps } from "../../messaging/boardKit";
import { Av, Chat, EASE, FileCard, KindChip, Msg, Rail, Screen, Toast, Typed, View, type Cursor, type FileItem } from "./kit";

const PLAN: FileItem = { name: "brochure.pdf", kind: "pdf", size: "3.4 MB" };
const TO = [
  { name: "Priya", about: "Person" },
  { name: "Design team", about: "Group", group: true },
  { name: "Rahul", about: "Person" },
  { name: "Sales", about: "Group", group: true },
  { name: "Neha", about: "Person" },
];
const PASS_SAYS = ["Open the message menu and choose Forward", "Pick up to 5 people or groups", "Pick up to 5 people or groups", "Add a message of your own", "One click, and everybody has it", "One click, and everybody has it"];
export const PASS_TIMES = [1900, 900, 2200, 2100, 900, 3000] as const;

/** The Forward window: five chats, one note, one click. */
export function PassScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [{ x: 560, y: 240, tap: true }, { x: 420, y: 170 }, { x: 420, y: 300, tap: true }, { x: 650, y: 296 }, { x: 838, y: 386, tap: true }, null];
  const dialog = step >= 1 && step <= 4;
  const picked = step >= 2 ? 5 : 0;
  return (
    <Screen says={PASS_SAYS} step={step} cursor={cursor[step]}>
      <Chat with="Meera">
        <Msg who="Meera" time="4:05 PM" wide><FileCard file={PLAN} hot={step === 0} /><span className="mt-1.5 block">The new brochure is ready</span></Msg>
      </Chat>
      <Pop on={step === 0} className="absolute top-[180px] left-[466px] w-[170px] rounded-xl bg-[#fff] p-1.5 text-[13.5px] font-medium shadow-[0_16px_40px_-10px_rgba(15,23,42,0.45),0_0_0_1px_rgba(15,23,42,0.08)]">
        {[["Reply", "mdi:reply-outline"], ["Forward", "mdi:share-outline"], ["Save", "mdi:bookmark-outline"]].map(([label, icon]) => (
          <span key={label} className={cn("flex items-center gap-2.5 rounded-lg px-2.5 py-2", label === "Forward" && "bg-sky-100 font-semibold text-[#0f4c81]")}><Icon icon={icon} className="text-[18px]" aria-hidden /> {label}</span>
        ))}
      </Pop>
      <AnimatePresence>
        {dialog ? (
          <motion.div key="dialog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="absolute inset-0 bg-slate-900/40">
            <motion.div initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.4, ease: EASE }} className="absolute inset-x-[70px] inset-y-2 flex flex-col rounded-2xl bg-[#fff]">
              <div className="flex h-12 shrink-0 items-center border-b border-slate-200 px-5 text-[16px] font-semibold">Forward message <Icon icon="mdi:close" className="ml-auto text-[20px] text-slate-500" aria-hidden /></div>
              <div className="grid min-h-0 flex-1 grid-cols-2 gap-6 px-5 pt-3">
                <div>
                  <span className="flex h-9 items-center gap-2 rounded-xl border border-slate-300 px-3 text-[13px] text-slate-500"><Icon icon="mdi:magnify" className="text-[18px]" aria-hidden /> Search for channel or person...</span>
                  <div className="mt-2 rounded-xl border border-slate-200 p-1">
                    {TO.map(({ name, about, group }, i) => (
                      <motion.span key={name} initial={false} animate={{ backgroundColor: picked ? "#deeefa" : "#ffffff" }} transition={{ delay: picked ? i * 0.3 : 0, duration: 0.2 }} className="mb-0.5 flex h-[40px] items-center gap-3 rounded-lg px-2.5">
                        <Av name={name} group={group} size={30} />
                        <span className="flex-1 leading-tight"><span className="block text-[13.5px] font-medium">{name}</span><span className="text-[11.5px] text-slate-600">{about}</span></span>
                        <span className="relative h-[22px] w-[22px] text-[22px] text-slate-300">
                          <Icon icon="mdi:circle-outline" className="absolute inset-0" aria-hidden />
                          <Pop on={!!picked} delay={i * 0.3} className="absolute inset-0 text-[#0f4c81]"><Icon icon="mdi:check-circle" aria-hidden /></Pop>
                        </span>
                      </motion.span>
                    ))}
                  </div>
                  <p className="mt-1.5 text-[12px] leading-tight text-slate-600">You can select up to 5 recipients.</p>
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-slate-600">Message preview</p>
                  <div className="mt-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <span className="mb-2 flex items-center gap-2 text-[13px] font-semibold"><Av name="Meera" size={26} /> Meera <span className="text-[11.5px] font-normal text-slate-500">4:05 PM</span></span>
                    <span className="flex items-center gap-2.5"><KindChip kind="pdf" /><span className="leading-tight"><span className="block text-[13px] font-medium">{PLAN.name}</span><span className="text-[11.5px] text-slate-600">PDF · {PLAN.size}</span></span></span>
                  </div>
                  <p className="mt-3 text-[12px] font-semibold text-slate-600">Add a message (optional)</p>
                  <div className={cn("mt-1.5 h-[72px] rounded-xl border p-3 text-[14px]", step === 3 ? "border-[#0078d4] ring-2 ring-sky-200" : "border-slate-300")}>
                    {step >= 3 ? <Typed text="This is the final one 🎉" live={step === 3} /> : <span className="text-slate-500">Add a message, if you&apos;d like.</span>}
                  </div>
                </div>
              </div>
              <div className="flex h-14 shrink-0 items-center justify-end gap-3 border-t border-slate-200 px-5 text-[13.5px] font-semibold">
                <span className="rounded-lg border border-slate-300 px-4 py-2">Cancel</span>
                <span className={cn("rounded-lg bg-[#0078d4] px-5 py-2 text-[#fff] transition-all", step === 4 && "ring-4 ring-sky-300/60")}>Forward</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <Toast on={step === 5}>Message forwarded</Toast>
      {/* The five chats, each with the file in it. */}
      <div className="absolute top-[100px] right-5 flex w-[330px] flex-col gap-1.5">
        {TO.map(({ name, group }, i) => (
          <Pop key={name} on={step === 5} from="right" delay={0.3 + i * 0.12} className="flex h-[46px] items-center gap-3 rounded-xl bg-[#fff] px-3 shadow-[0_10px_26px_-10px_rgba(15,23,42,0.4),0_0_0_1px_rgba(15,23,42,0.08)]">
            <Av name={name} group={group} />
            <span className="flex-1 leading-tight">
              <span className="block text-[13.5px] font-semibold">{name}</span>
              <span className="flex items-center gap-1 text-[12px] text-slate-600">
                <Icon icon="mdi:file-pdf-box" className="text-[15px] text-rose-600" aria-hidden /> You: {PLAN.name}
              </span>
            </span>
            <Icon icon="mdi:check" className="text-[18px] text-slate-500" aria-hidden />
          </Pop>
        ))}
      </div>
    </Screen>
  );
}

const SECRET: FileItem = { name: "contract.pdf", kind: "pdf", size: "1.2 MB" };
const NOISE = ["x7#Kq", "9%z2&", "w?Lm4", "$tvB!"];
const COMPANIES = [
  { code: "EX", name: "Exalron", colour: "linear-gradient(135deg,#0ea5e9,#6366f1)", files: [{ name: "launch-plan.pdf", kind: "pdf", size: "4.2 MB" }, { name: "budget.xlsx", kind: "sheet", size: "860 KB" }, { name: "team-day.jpg", kind: "image", scene: 2, size: "2.1 MB" }] },
  { code: "NS", name: "Northside", colour: "linear-gradient(135deg,#f97316,#db2777)", files: [{ name: "menu.docx", kind: "doc", size: "210 KB" }, { name: "shop-front.jpg", kind: "image", scene: 3, size: "1.7 MB" }] },
] satisfies { code: string; name: string; colour: string; files: FileItem[] }[];
const PLATFORMS = [
  { title: "Web Browsers", about: "Chrome, Safari, Edge and Firefox", icon: "mdi:laptop", box: "bg-blue-50 text-blue-600" },
  { title: "Desktop Application", about: "Windows and macOS", icon: "mdi:monitor-dashboard", box: "bg-indigo-50 text-indigo-600" },
  { title: "Mobile Application", about: "Android and iOS", icon: "mdi:cellphone-wireless", box: "bg-emerald-50 text-emerald-600" },
];
const GUARD_SAYS = ["You send a file to Priya", "On the way it is locked and unreadable", "Priya opens it as usual", "Files belong to one company only", "Another company never sees them", "Admins choose where Connect may be used", "Admins choose where Connect may be used"];
export const GUARD_TIMES = [1300, 2300, 1700, 1700, 2000, 1600, 3000] as const;

/** Protection in the app: a locked trip, a workspace for each company, and the admin's platform switches. */
export function GuardScreen({ step }: BoardProps) {
  const cursor: Cursor[] = [null, null, null, { x: 40, y: 30, tap: true }, { x: 220, y: 102, tap: true }, { x: 306, y: 270 }, { x: 306, y: 270, tap: true }];
  const company = COMPANIES[step === 4 ? 1 : 0];
  const off = step === 6;
  return (
    <Screen says={GUARD_SAYS} step={step} cursor={cursor[step]}>
      <View id={step < 3 ? "trip" : step < 5 ? "company" : "admin"}>
        {step < 3 ? (
          <div className="absolute inset-0 bg-[#e8eef6]">
            <span className="absolute top-3 left-5 text-[13.5px] font-semibold text-slate-700">Your screen</span>
            <span className="absolute top-3 right-4 w-[326px] text-[13.5px] font-semibold text-slate-700">Priya&apos;s screen</span>
            <div className="absolute top-10 bottom-4 left-4 w-[330px] overflow-hidden rounded-xl bg-[#fff] ring-1 ring-slate-200"><Chat rail={false}><Msg mine time="5:20 PM" seen={step === 2}><span className="block w-[230px]"><FileCard file={SECRET} /></span></Msg></Chat></div>
            <div className="absolute top-10 right-4 bottom-4 w-[330px] overflow-hidden rounded-xl bg-[#fff] ring-1 ring-slate-200"><Chat rail={false} with="Rahul">{step === 2 ? <Msg who="Rahul" time="5:20 PM"><span className="block w-[230px]"><FileCard file={SECRET} hot /></span></Msg> : null}</Chat></div>
            <span className="absolute top-[208px] left-[346px] h-2 w-[268px] bg-[repeating-linear-gradient(90deg,#1f62b5_0_10px,transparent_10px_18px)] opacity-40" />
            <motion.div initial={false} animate={{ x: step === 0 ? 250 : step === 1 ? 405 : 640, opacity: step === 1 ? 1 : 0, scale: step === 1 ? 1 : 0.6 }} transition={{ duration: 0.7, ease: EASE }} className="absolute top-[126px] left-0 flex h-[172px] w-[150px] flex-col items-center justify-center gap-2 rounded-2xl bg-[#1f3f73] text-[#fff] shadow-xl">
              <Icon icon="mdi:lock" className="text-[46px]" aria-hidden />
              {NOISE.slice(0, 3).map((text, i) => <motion.span key={text} animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} className="font-mono text-[15px] tracking-widest">{text}{NOISE[3][i]}</motion.span>)}
            </motion.div>
          </div>
        ) : step < 5 ? (
          <div className="absolute inset-0 flex">
            <Rail active="files" company={company.code} colour={company.colour} />
            <div className="flex-1 bg-slate-50 pl-[250px]">
              <div className="flex h-14 items-center border-b border-slate-200 bg-[#fff] px-5 text-[17px] font-semibold">Files <span className="ml-3 rounded-full bg-slate-100 px-3 py-1 text-[13px] text-slate-700">{company.name}</span></div>
              <div className="m-5 overflow-hidden rounded-xl border border-slate-200 bg-[#fff]">
                {company.files.map((file, i) => (
                  <motion.div key={file.name} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.4, ease: EASE }} className="flex h-[62px] items-center gap-3 border-b border-slate-200 px-4 last:border-0">
                    <KindChip kind={file.kind} size={40} />
                    <span className="flex-1 text-[15px] font-semibold">{file.name}</span><span className="text-[13px] text-slate-600">{file.size}</span>
                  </motion.div>
                ))}
              </div>
              <p className="flex items-center gap-2 px-6 text-[14px] font-medium text-slate-700"><Icon icon="mdi:lock-outline" className="text-[19px] text-(--tone)" aria-hidden /> Only {company.name} members can open these</p>
            </div>
            <div className="absolute top-3 left-[76px] w-[226px] rounded-xl bg-[#fff] p-2 shadow-[0_16px_40px_-10px_rgba(15,23,42,0.45),0_0_0_1px_rgba(15,23,42,0.08)]">
              {COMPANIES.map(({ code, name, colour }) => (
                <span key={code} className={cn("flex items-center gap-3 rounded-lg p-2.5 text-[14.5px] font-semibold", code === company.code && "bg-sky-100")}>
                  <span className="grid h-9 w-9 place-items-center rounded-lg text-[12px] text-[#fff]" style={{ background: colour }}>{code}</span>{name}
                  {code === company.code ? <Icon icon="mdi:check" className="ml-auto text-[20px] text-[#0f4c81]" aria-hidden /> : null}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex">
            <Rail active="settings" />
            <div className="relative flex-1 bg-slate-50">
              <div className="border-b border-slate-200 bg-[#fff] px-6 py-3.5 leading-tight"><span className="block text-[17px] font-semibold">Device & Platform Access</span><span className="text-[12.5px] text-slate-600">Software, browser & mobile limits</span></div>
              <div className="grid grid-cols-3 gap-4 p-6">
                {PLATFORMS.map(({ title, about, icon, box }, i) => {
                  const closed = i === 0 && off;
                  return (
                    <div key={title} className={cn("rounded-xl border p-4 transition-colors duration-300", closed ? "border-dashed border-rose-300 bg-rose-50" : "border-slate-300 bg-[#fff] shadow-sm")}>
                      <span className="flex items-start justify-between">
                        <span className={cn("grid h-11 w-11 place-items-center rounded-lg text-[24px]", box)}><Icon icon={icon} aria-hidden /></span>
                        <span className={cn("rounded-md px-2 py-1 text-[11.5px] font-semibold ring-1", closed ? "bg-rose-50 text-rose-700 ring-rose-200" : "bg-emerald-50 text-emerald-700 ring-emerald-200")}>{closed ? "Restricted" : "Connect Active"}</span>
                      </span>
                      <span className="mt-3 block text-[15px] font-semibold">{title}</span>
                      <span className="mt-0.5 block h-9 text-[12.5px] text-slate-600">{about}</span>
                      <span className="mt-2 flex items-center justify-between border-t border-slate-200 pt-3 text-[13px] font-semibold">
                        <span className={closed ? "text-rose-700" : "text-emerald-700"}>{closed ? "Restricted" : "Allowed"}</span>
                        <span className={cn("flex h-6 w-11 rounded-full p-0.5 transition-colors duration-300", closed ? "bg-slate-300" : "bg-[#0078d4]")}><motion.span initial={false} animate={{ x: closed ? 0 : 20 }} className="h-5 w-5 rounded-full bg-[#fff] shadow" /></span>
                      </span>
                    </div>
                  );
                })}
              </div>
              <Toast on={off}>Platform access policy updated</Toast>
            </div>
          </div>
        )}
      </View>
    </Screen>
  );
}
