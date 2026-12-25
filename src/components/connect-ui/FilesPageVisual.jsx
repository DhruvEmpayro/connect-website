"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { motion, useInView } from "framer-motion";
import { DemoStill } from "@/components/features/demos/primitives";
import { ChromeTabStrip } from "./ChromeTabStrip";
import { useShown } from "./ConnectBento";
import { FileThumbnail } from "./FileThumbnail";
import { FilesToolbar } from "./FilesToolbar";
import { findFiles, KINDS, TABS } from "./filesPageData";
import { HF_EASE } from "./tokens";

/*
 * The Files page of the Connect app, drawn after Connect-Frontend's FilesPage, FilesWorkspace and
 * FileMediaCard. Tabs, search, type filter, Grid / List and the preview all work. Until someone
 * uses it, it shows itself: a search, a filter, then the list.
 */

/** The file's name, with the part that was searched for marked. */
function Name({ text, query }) {
  const at = query.trim() ? text.toLowerCase().indexOf(query.trim().toLowerCase()) : -1;
  if (at < 0) return text;
  const end = at + query.trim().length;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-[3px] bg-[#cde8fb] text-[#0f4c81]">{text.slice(at, end)}</mark>
      {text.slice(end)}
    </>
  );
}

/** The button turns into a tick for a moment, as the file is saved. */
function Download({ file, saved, onSave, className }) {
  const done = saved === file.name;
  return (
    <button type="button" aria-label={done ? `${file.name} downloaded` : `Download ${file.name}`} onClick={() => onSave(file.name)} className={`${className} ${done ? "border-emerald-300 bg-emerald-50 text-emerald-600" : "border-slate-200 text-slate-500 hover:border-[#0078d4]/40 hover:bg-sky-50 hover:text-[#0078d4]"}`}>
      <Icon icon={done ? "mdi:check" : "mdi:download"} className="text-[17px]" aria-hidden />
    </button>
  );
}

const ICON_BUTTON = "relative z-10 grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-lg border bg-white transition-colors duration-200";

/** Cards and rows glide to their new place when the search or the filter changes. */
const glide = (index, show, reduce) => ({
  layout: reduce ? false : "position",
  initial: reduce ? false : { opacity: 0, scale: 0.94 },
  animate: show ? { opacity: 1, scale: 1 } : undefined,
  transition: { duration: 0.35, delay: Math.min(index, 8) * 0.03, ease: HF_EASE, layout: { duration: 0.45, ease: HF_EASE } },
});

function FileCard({ file, index, show, reduce, query, saved, onSave, onView }) {
  return (
    <motion.li {...glide(index, show, reduce)} className="group relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#0078d4]/50 hover:shadow-[0_14px_28px_-12px_rgba(0,120,212,0.4)]">
      <div className="relative min-h-0 flex-1">
        <FileThumbnail file={file} />
      </div>
      <div className="flex shrink-0 items-center gap-2 py-2 pr-2 pl-3">
        <div className="min-w-0 flex-1">
          <button type="button" onClick={() => onView(file.name)} aria-label={`Preview ${file.name}`} className="block w-full cursor-pointer truncate text-left text-[12.5px] leading-tight font-semibold text-slate-800 outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-[#0078d4] focus-visible:after:ring-inset">
            <Name text={file.name} query={query} />
          </button>
          <p className="mt-1 truncate text-[11px] leading-tight text-slate-500">
            {file.size} · {file.date.split(",")[0]}
          </p>
        </div>
        <Download file={file} saved={saved} onSave={onSave} className={ICON_BUTTON} />
      </div>
    </motion.li>
  );
}

function FileRow({ file, index, show, reduce, query, saved, onSave, onView }) {
  const k = KINDS[file.kind];
  return (
    <motion.li {...glide(index, show, reduce)} className="flex items-center gap-3 border-b border-slate-200 bg-white px-3.5 py-2.5 transition-colors last:border-b-0 hover:bg-sky-50/60">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${k.box}`} aria-hidden>
        <Icon icon={k.icon} className="text-[22px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold text-slate-900">
          <Name text={file.name} query={query} />
        </span>
        <span className="block truncate text-[11.5px] text-slate-500">
          {file.from} · {file.size}
        </span>
      </span>
      <span className="shrink-0 text-[11.5px] text-slate-500">{file.date}</span>
      <button type="button" aria-label={`Preview ${file.name}`} onClick={() => onView(file.name)} className={`${ICON_BUTTON} border-slate-200 text-slate-500 hover:border-[#0078d4]/40 hover:bg-sky-50 hover:text-[#0078d4]`}>
        <Icon icon="mdi:eye-outline" className="text-[17px]" aria-hidden />
      </button>
      <Download file={file} saved={saved} onSave={onSave} className={ICON_BUTTON} />
    </motion.li>
  );
}

/** The file opened inside the app, with the ones before and after it a click away. */
function Preview({ files, name, onView, saved, onSave }) {
  const at = files.findIndex((f) => f.name === name);
  const file = files[at];
  const box = useRef(null);
  const step = (by) => onView(files[(at + by + files.length) % files.length].name);
  useEffect(() => {
    const before = document.activeElement;
    box.current?.focus({ preventScroll: true });
    return () => before?.focus?.({ preventScroll: true });
  }, []);
  const arrow = "grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-[#0f4c81] shadow-lg transition-transform hover:scale-110";
  return (
    <motion.div
      ref={box}
      role="dialog"
      aria-label={`Preview of ${file.name}`}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === "Escape") onView("");
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onView("");
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-30 flex items-center justify-center gap-4 bg-[#0b2a3f]/45 p-6 outline-none backdrop-blur-[2px]"
    >
      <button type="button" aria-label="Previous file" onClick={() => step(-1)} className={arrow}>
        <Icon icon="mdi:chevron-left" className="text-[24px]" aria-hidden />
      </button>
      <motion.div initial={{ scale: 0.9, y: 14 }} animate={{ scale: 1, y: 0 }} transition={{ duration: 0.3, ease: HF_EASE }} className="flex h-full max-h-[27rem] w-full max-w-[38rem] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex shrink-0 items-center gap-3 border-b border-slate-200 px-4 py-3">
          <Icon icon={KINDS[file.kind].icon} className={`text-[26px] ${KINDS[file.kind].box.split(" ")[1]}`} aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold text-slate-900">{file.name}</p>
            <p className="truncate text-[11.5px] text-slate-500">
              {file.from} · {file.size} · {file.date}
            </p>
          </div>
          <Download file={file} saved={saved} onSave={onSave} className={ICON_BUTTON} />
          <button type="button" aria-label="Close preview" onClick={() => onView("")} className={`${ICON_BUTTON} border-slate-200 text-slate-500 hover:bg-slate-50`}>
            <Icon icon="mdi:close" className="text-[17px]" aria-hidden />
          </button>
        </div>
        <div className="group relative min-h-0 flex-1">
          <FileThumbnail key={file.name} file={file} large />
        </div>
      </motion.div>
      <button type="button" aria-label="Next file" onClick={() => step(1)} className={arrow}>
        <Icon icon="mdi:chevron-right" className="text-[24px]" aria-hidden />
      </button>
    </motion.div>
  );
}

const START = { tab: "all", view: "grid", type: "all", query: "", open: false, preview: "" };

export function FilesPageVisual() {
  const [ref, show, reduce] = useShown(0.35);
  const still = useContext(DemoStill);
  const inView = useInView(ref, { amount: 0.35 });
  const [now, setNow] = useState(START);
  const [used, setUsed] = useState(false);
  const [saved, setSaved] = useState("");
  const [set] = useState(() => (change) => setNow((old) => ({ ...old, ...change })));
  const { tab, view, type, query, open, preview } = now;
  const files = findFiles({ tab, type, query });

  // It plays by itself until someone touches it.
  const playing = show && inView && !still && !reduce && !used;
  useEffect(() => {
    if (!playing) return undefined;
    let timer;
    const steps = [
      [2200, { query: "p" }],
      [170, { query: "pd" }],
      [170, { query: "pdf" }],
      [2300, { query: "" }],
      [1100, { open: true }],
      [900, { open: false, type: "image" }],
      [2100, { view: "list" }],
      [2300, { type: "all" }],
      [1700, { view: "grid" }],
    ];
    const run = (i) => {
      const [wait, change] = steps[i % steps.length];
      timer = setTimeout(() => {
        set(change);
        run(i + 1);
      }, wait);
    };
    run(0);
    return () => clearTimeout(timer);
  }, [playing, set]);

  useEffect(() => {
    if (!saved) return undefined;
    const timer = setTimeout(() => setSaved(""), 1600);
    return () => clearTimeout(timer);
  }, [saved]);

  // The wheel moves the files; at their end it moves the page again, without a pause.
  const list = useRef(null);
  const [wheel] = useState(() => (e) => {
    const el = list.current;
    const room = e.deltaY > 0 ? el.scrollHeight - el.clientHeight - el.scrollTop : el.scrollTop;
    el.toggleAttribute("data-lenis-prevent", room > 1);
  });

  const use = () => setUsed(true);
  const card = { show, reduce, query, saved, onSave: setSaved, onView: (name) => set({ preview: name }) };

  return (
    <div
      ref={ref}
      className="relative flex h-full flex-col"
      // A page scrolling under a resting mouse sends moves too, but those have no distance.
      onPointerMove={(e) => {
        if (!used && (e.movementX || e.movementY)) use();
      }}
      onPointerDown={use}
      onFocus={use}
    >
      <ChromeTabStrip tabs={TABS} value={tab} onChange={(id) => set({ tab: id })} label="Files" />
      <FilesToolbar
        count={files.length}
        view={view}
        onView={(id) => set({ view: id })}
        type={type}
        onType={(id) => set({ type: id })}
        open={open}
        onOpen={(yes) => set({ open: yes })}
        query={query}
        onQuery={(text) => set({ query: text })}
      />

      <motion.div ref={list} layoutScroll onWheel={wheel} className="demo-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto bg-[#f5f9fc] p-3">
        {files.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sky-100 text-[#0078d4]">
              <Icon icon="mdi:file-search-outline" className="text-[28px]" aria-hidden />
            </span>
            <p className="mt-3 text-[14px] font-semibold text-slate-800">No matching files</p>
            <p className="mt-1 text-[12px] text-slate-500">Try a different name or type.</p>
            <button type="button" onClick={() => set({ query: "", type: "all" })} className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[12px] font-semibold text-[#0f4c81] transition-colors hover:border-[#0078d4]/40 hover:bg-sky-50">
              <Icon icon="mdi:filter-off-outline" className="text-[15px]" aria-hidden /> Clear filters
            </button>
          </div>
        ) : view === "grid" ? (
          <ul key="grid" aria-label="Files" className="grid h-full grid-cols-4 gap-3 [grid-auto-rows:max(9.25rem,calc((100%-1.5rem)/3))]">
            {files.map((f, i) => (
              <FileCard key={f.name} file={f} index={i} {...card} />
            ))}
          </ul>
        ) : (
          <ul key="list" aria-label="Files" className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {files.map((f, i) => (
              <FileRow key={f.name} file={f} index={i} {...card} />
            ))}
          </ul>
        )}
      </motion.div>

      {files.some((f) => f.name === preview) ? <Preview files={files} name={preview} onView={card.onView} saved={saved} onSave={setSaved} /> : null}
    </div>
  );
}
