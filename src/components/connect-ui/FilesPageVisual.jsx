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
  pdf: { label: "PDF", icon: "mdi:file-pdf-box", badge: "bg-rose-50 text-rose-700 border-rose-200/80", box: "bg-rose-50 text-rose-600" },
  sheet: { label: "XLSX", icon: "mdi:file-excel-box", badge: "bg-emerald-50 text-emerald-700 border-emerald-200/80", box: "bg-emerald-50 text-emerald-600" },
  doc: { label: "DOCX", icon: "mdi:file-word-box", badge: "bg-blue-50 text-blue-700 border-blue-200/80", box: "bg-blue-50 text-blue-600" },
  archive: { label: "ZIP", icon: "mdi:folder-zip-outline", badge: "bg-amber-50 text-amber-700 border-amber-200/80", box: "bg-amber-50 text-amber-600" },
  image: { label: "PNG", icon: "mdi:image-outline", badge: "bg-sky-50 text-sky-700 border-sky-200/80", box: "bg-sky-50 text-sky-600" },
  video: { label: "MP4", icon: "mdi:video-outline", badge: "bg-purple-50 text-purple-700 border-purple-200/80", box: "bg-purple-50 text-purple-600" },
};

const FILES = [
  { name: "Q4-launch-deck.pdf", kind: "pdf", from: "Priya Shah · Web platform", size: "4.2 MB", date: "Today, 10:42 AM", mine: false },
  { name: "hero-banner.png", kind: "image", from: "You · Design team", size: "2.1 MB", date: "Today, 9:15 AM", mine: true },
  { name: "budget-2027.xlsx", kind: "sheet", from: "From Aarav Sharma", size: "860 KB", date: "Yesterday, 4:20 PM", mine: false },
  { name: "product-walkthrough.mp4", kind: "video", from: "You · Web platform", size: "38 MB", date: "Yesterday, 11:05 AM", mine: true },
  { name: "onboarding-checklist.docx", kind: "doc", from: "From Meera Iyer", size: "96 KB", date: "12 Dec, 3:30 PM", mine: false },
  { name: "design-assets.zip", kind: "archive", from: "You · Design team", size: "12 MB", date: "10 Dec, 6:12 PM", mine: true },
];

function Preview({ kind }) {
  const k = KINDS[kind];
  if (kind === "image") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-600 text-white/80">
        <Icon icon="mdi:image-outline" className="text-[38px]" aria-hidden />
      </div>
    );
  }
  if (kind === "video") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25">
          <Icon icon="mdi:play" className="text-[24px]" aria-hidden />
        </span>
      </div>
    );
  }
  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-1 ${k.box}`}>
      <Icon icon={k.icon} className="text-[38px]" aria-hidden />
      <span className="text-[11px] font-bold uppercase tracking-[0.12em] opacity-80">{k.label}</span>
    </div>
  );
}

function FileCard({ file, index, show, reduce }) {
  const k = KINDS[file.kind];
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.4, delay: 0.08 + index * 0.07, ease: HF_EASE }}
      className="flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div className="relative aspect-[11/5] overflow-hidden bg-slate-100">
        <Preview kind={file.kind} />
        <span className={`absolute left-2 top-2 rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase shadow-sm ${k.badge}`}>{k.label}</span>
      </div>
      <div className="flex flex-col gap-1.5 p-2.5">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-semibold text-slate-800">{file.name}</p>
          <p className="mt-0.5 truncate text-[11px] text-slate-500">{file.from}</p>
          <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
            <span className="font-medium text-slate-600">{file.size}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden />
            {file.date}
          </p>
        </div>
        <button
          type="button"
          className="mt-0.5 inline-flex h-7 w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white text-[11.5px] font-semibold text-slate-700 transition-colors duration-200 hover:border-sky-300 hover:bg-sky-50 hover:text-[#0078d4]"
        >
          <Icon icon="mdi:download" className="text-[14px]" aria-hidden />
          Download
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

      <div className="min-h-0 flex-1 bg-slate-50 p-3.5">
        {view === "grid" ? (
          <div key={`${tab}-grid`} className="grid grid-cols-3 items-start gap-2.5">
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
