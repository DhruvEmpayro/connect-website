"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { ChromeTabStrip } from "./ChromeTabStrip";
import { useShown } from "./ConnectBento";
import { HF_EASE } from "./tokens";

/*
 * The Files page of the Connect app (All / Sent by you / Shared with you, Grid / List),
 * drawn after Connect-Frontend's FilesPage, FilesWorkspace and FileMediaCard.
 */

const TABS = [
  { id: "all", label: "All", icon: "mdi:file-multiple-outline" },
  { id: "created", label: "Sent by you", icon: "mdi:account-arrow-up-outline" },
  { id: "shared", label: "Shared with you", icon: "mdi:account-arrow-down-outline" },
];

const VIEWS = [
  { id: "grid", label: "Grid", icon: "mdi:view-grid-outline" },
  { id: "list", label: "List", icon: "mdi:view-list-outline" },
];

const KINDS = {
  pdf: { icon: "mdi:file-pdf-box", box: "bg-rose-50 text-rose-600" },
  sheet: { icon: "mdi:file-excel-box", box: "bg-emerald-50 text-emerald-600" },
  doc: { icon: "mdi:file-word-box", box: "bg-blue-50 text-blue-600" },
  archive: { icon: "mdi:folder-zip-outline", box: "bg-amber-50 text-amber-600" },
  image: { icon: "mdi:image-outline", box: "bg-sky-50 text-sky-600" },
  video: { icon: "mdi:video-outline", box: "bg-purple-50 text-purple-600" },
};

const FILES = [
  { name: "Q4-launch.pdf", kind: "pdf", from: "Priya Shah · Web platform", size: "4.2 MB", date: "Today, 10:42 AM", mine: false },
  { name: "hero-banner.png", kind: "image", from: "You · Design team", size: "2.1 MB", date: "Today, 9:15 AM", mine: true },
  { name: "budget-2027.xlsx", kind: "sheet", from: "From Aarav Sharma", size: "860 KB", date: "Yesterday, 4:20 PM", mine: false },
  { name: "walkthrough.mp4", kind: "video", from: "You · Web platform", size: "38 MB", date: "Yesterday, 11:05 AM", mine: true },
  { name: "onboarding.docx", kind: "doc", from: "From Meera Iyer", size: "96 KB", date: "12 Dec, 3:30 PM", mine: false },
  { name: "design-assets.zip", kind: "archive", from: "You · Design team", size: "12 MB", date: "10 Dec, 6:12 PM", mine: true },
  { name: "brand-guide.pdf", kind: "pdf", from: "From Neha Kapoor", size: "6.8 MB", date: "9 Dec, 2:05 PM", mine: false },
  { name: "team-offsite.png", kind: "image", from: "You · People team", size: "3.4 MB", date: "8 Dec, 5:40 PM", mine: true },
  { name: "sprint-review.mp4", kind: "video", from: "From Rahul Mehta", size: "54 MB", date: "6 Dec, 1:15 PM", mine: false },
  { name: "sales-pipeline.xlsx", kind: "sheet", from: "You · Sales west", size: "1.3 MB", date: "5 Dec, 10:20 AM", mine: true },
  { name: "api-contract.docx", kind: "doc", from: "From Vikram Rao", size: "210 KB", date: "3 Dec, 4:45 PM", mine: false },
  { name: "icons-v3.zip", kind: "archive", from: "From Sneha Pillai", size: "8.6 MB", date: "1 Dec, 11:30 AM", mine: false },
  { name: "press-kit.pdf", kind: "pdf", from: "You · Marketing", size: "9.4 MB", date: "30 Nov, 5:10 PM", mine: true },
  { name: "office-tour.mp4", kind: "video", from: "From Meera Iyer", size: "72 MB", date: "28 Nov, 12:40 PM", mine: false },
  { name: "payroll-nov.xlsx", kind: "sheet", from: "From Aarav Sharma", size: "540 KB", date: "27 Nov, 9:30 AM", mine: false },
  { name: "release-notes.docx", kind: "doc", from: "You · Web platform", size: "128 KB", date: "26 Nov, 6:25 PM", mine: true },
  { name: "app-shots.png", kind: "image", from: "From Priya Shah", size: "5.2 MB", date: "25 Nov, 3:15 PM", mine: false },
  { name: "client-contract.pdf", kind: "pdf", from: "From Vikram Rao", size: "1.1 MB", date: "24 Nov, 11:50 AM", mine: false },
  { name: "fonts-license.zip", kind: "archive", from: "You · Design team", size: "3.7 MB", date: "21 Nov, 2:20 PM", mine: true },
  { name: "event-poster.png", kind: "image", from: "From Neha Kapoor", size: "4.6 MB", date: "20 Nov, 10:05 AM", mine: false },
];

/** Sky, far hill and near hill of each picture's thumbnail. */
const SCENES = [
  ["from-sky-300 to-indigo-400", "#6366f1", "#4338ca"],
  ["from-amber-200 to-rose-300", "#fb7185", "#be185d"],
  ["from-teal-200 to-sky-300", "#2dd4bf", "#0f766e"],
  ["from-violet-300 to-fuchsia-300", "#a855f7", "#6b21a8"],
];

/** The first page of a document, peeking up from the bottom of the card. */
function Page({ kind }) {
  return (
    <div className="absolute inset-x-[27%] top-[20%] bottom-0 rounded-t-md bg-white px-[9%] pt-[7%] shadow-[0_2px_10px_rgba(15,23,42,0.12)] transition-transform duration-300 group-hover:-translate-y-1">
      {kind === "sheet" ? (
        <div className="grid grid-cols-3 gap-[3px]">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={`h-[5px] rounded-[1px] ${i < 3 ? "bg-emerald-300" : "bg-slate-200"}`} />
          ))}
        </div>
      ) : (
        <div className="space-y-[4px]">
          <span className={`block h-[5px] w-1/2 rounded-full ${kind === "pdf" ? "bg-rose-300" : "bg-blue-300"}`} />
          {["w-full", "w-full", "w-4/5"].map((w, i) => (
            <span key={i} className={`block h-[3px] rounded-full bg-slate-200 ${w}`} />
          ))}
        </div>
      )}
    </div>
  );
}

function Preview({ kind, scene }) {
  const k = KINDS[kind];
  if (kind === "image") {
    const [sky, far, near] = SCENES[scene % SCENES.length];
    return (
      <div className={`h-full w-full bg-gradient-to-b ${sky}`}>
        <svg viewBox="0 0 160 70" preserveAspectRatio="xMidYMax slice" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden>
          <circle cx="118" cy="20" r="8" fill="#fff" opacity="0.85" />
          <path d="M0 70V50L38 24l30 26 26-18 66 38Z" fill={far} opacity="0.75" />
          <path d="M0 70V60l46-14 40 16 42-20 32 16v12Z" fill={near} />
        </svg>
      </div>
    );
  }
  if (kind === "video") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-indigo-950">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff] text-indigo-950 shadow-md transition-transform duration-300 group-hover:scale-110">
          <Icon icon="mdi:play" className="text-[19px]" aria-hidden />
        </span>
      </div>
    );
  }
  if (kind === "archive") {
    return (
      <div className={`flex h-full w-full items-center justify-center ${k.box}`}>
        <Icon icon="mdi:folder-zip" className="text-[36px] text-amber-400 transition-transform duration-300 group-hover:scale-110" aria-hidden />
      </div>
    );
  }
  return (
    <div className={`h-full w-full ${k.box}`}>
      <Page kind={kind} />
      <Icon icon={k.icon} className="absolute bottom-1 left-1.5 text-[20px]" aria-hidden />
    </div>
  );
}

/** Only the name, size and day: who sent a file is in the list view. */
function FileCard({ file, index, show, reduce }) {
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.4, delay: 0.08 + index * 0.045, ease: HF_EASE }}
      className="group flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow] duration-200 hover:border-sky-300 hover:shadow-[0_8px_20px_-8px_rgba(15,23,42,0.25)]"
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Preview kind={file.kind} scene={FILES.filter((f) => f.kind === "image").indexOf(file)} />
      </div>
      <div className="flex shrink-0 items-center gap-1 border-t border-slate-100 py-1.5 pl-2.5 pr-1.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11.5px] leading-tight font-semibold text-slate-800">{file.name}</p>
          <p className="mt-0.5 truncate text-[10px] leading-tight text-slate-400">
            {file.size} · {file.date.split(",")[0]}
          </p>
        </div>
        <button
          type="button"
          aria-label={`Download ${file.name}`}
          className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors duration-200 hover:bg-sky-50 hover:text-[#0078d4]"
        >
          <Icon icon="mdi:download" className="text-[15px]" aria-hidden />
        </button>
      </div>
    </motion.article>
  );
}

function FileRow({ file, index, show, reduce }) {
  const k = KINDS[file.kind];
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, x: 12 }}
      animate={show ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.4, delay: 0.08 + index * 0.07, ease: HF_EASE }}
      className="flex items-center gap-3 border-b border-slate-200 bg-white px-3.5 py-2.5 last:border-b-0"
    >
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 ${k.box}`} aria-hidden>
        <Icon icon={k.icon} className="text-[22px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold text-slate-900">{file.name}</span>
        <span className="block truncate text-[11.5px] text-slate-500">
          {file.from} · {file.size}
        </span>
      </span>
      <span className="shrink-0 text-[11.5px] text-slate-400">{file.date}</span>
      <span className="flex shrink-0 gap-1.5">
        <button type="button" aria-label="View" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-sky-200 text-sky-600 transition-colors hover:bg-sky-50">
          <Icon icon="mdi:eye-outline" className="text-[16px]" aria-hidden />
        </button>
        <button type="button" aria-label="Download" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-emerald-200 text-emerald-600 transition-colors hover:bg-emerald-50">
          <Icon icon="mdi:download" className="text-[16px]" aria-hidden />
        </button>
      </span>
    </motion.li>
  );
}

export function FilesPageVisual() {
  const [ref, show, reduce] = useShown(0.35);
  const [tab, setTab] = useState("all");
  const [view, setView] = useState("grid");
  const files = FILES.filter((f) => tab === "all" || (tab === "created") === f.mine);

  return (
    <div ref={ref} className="flex h-full flex-col">
      <ChromeTabStrip tabs={TABS} value={tab} onChange={setTab} label="Files" />

      <div className="flex shrink-0 items-center gap-2 border-b border-gray-200/80 bg-white px-4 py-2.5">
        <h3 className="text-[15px] font-semibold tracking-tight text-slate-900">Files</h3>
        <span className="ml-auto inline-flex rounded-xl border border-slate-200 bg-white p-0.5" role="group" aria-label="Files view">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={view === v.id}
              onClick={() => setView(v.id)}
              className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-semibold transition-colors duration-200 ${
                view === v.id ? "bg-sky-50 text-[#0f4c81]" : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Icon icon={v.icon} className="text-[15px]" aria-hidden />
              {v.label}
            </button>
          ))}
        </span>
        <span className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-[11.5px] text-slate-600">
          All types
          <Icon icon="mdi:chevron-down" className="text-[14px] text-slate-400" aria-hidden />
        </span>
      </div>

      <div data-lenis-prevent className="demo-scroll min-h-0 flex-1 overflow-y-auto bg-slate-50 p-3">
        {view === "grid" ? (
          <div key={`${tab}-grid`} className="grid h-full grid-cols-5 gap-2 [grid-auto-rows:max(6.5rem,calc((100%-1.5rem)/4))]">
            {files.map((f, i) => (
              <FileCard key={f.name} file={f} index={i} show={show} reduce={reduce} />
            ))}
          </div>
        ) : (
          <ul key={`${tab}-list`} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {files.map((f, i) => (
              <FileRow key={f.name} file={f} index={i} show={show} reduce={reduce} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
