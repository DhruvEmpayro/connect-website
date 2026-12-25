"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { TYPES, VIEWS } from "./filesPageData";

/** Title, how many files are shown, Grid / List, the type filter and the search. */
export function FilesToolbar({ count, view, onView, type, onType, open, onOpen, query, onQuery }) {
  return (
    <div className="relative z-20 flex shrink-0 items-center gap-2 border-b border-gray-200/80 bg-white px-4 py-2.5">
      <h3 className="text-[15px] font-semibold tracking-tight text-slate-900">Files</h3>
      <span role="status" className="rounded-full bg-sky-50 px-2 py-0.5 text-[11.5px] font-semibold text-[#0f4c81] tabular-nums">
        {count}
        <span className="sr-only"> files shown</span>
      </span>

      <span className="ml-auto inline-flex rounded-xl border border-slate-200 bg-white p-0.5" role="group" aria-label="Files view">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={view === v.id}
            onClick={() => onView(v.id)}
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[10px] px-2.5 text-[12px] font-semibold transition-colors duration-200 ${
              view === v.id ? "bg-[#0078d4] text-white" : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <Icon icon={v.icon} className="text-[16px]" aria-hidden />
            {v.label}
          </button>
        ))}
      </span>

      <TypeFilter value={type} onChange={onType} open={open} onOpen={onOpen} />

      <label className="relative w-[34%] min-w-[9rem]">
        <span className="sr-only">Search files by name</span>
        <Icon icon="mdi:magnify" className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[17px] text-slate-400" aria-hidden />
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search files by name..."
          autoComplete="off"
          spellCheck={false}
          className="h-9 w-full rounded-xl border border-slate-200 bg-white pr-8 pl-8.5 text-[12.5px] text-slate-800 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0078d4] focus:ring-3 focus:ring-[#0078d4]/15"
        />
        {query ? (
          <button type="button" onClick={() => onQuery("")} aria-label="Clear search" className="absolute top-1/2 right-1.5 grid h-6 w-6 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600">
            <Icon icon="mdi:close" className="text-[14px]" aria-hidden />
          </button>
        ) : null}
      </label>
    </div>
  );
}

function TypeFilter({ value, onChange, open, onOpen }) {
  const box = useRef(null);
  const current = TYPES.find((t) => t.id === value);
  const on = value !== "all";
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => {
      if (!box.current?.contains(e.target)) onOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open, onOpen]);
  return (
    <div
      ref={box}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape") onOpen(false);
      }}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => onOpen(!open)}
        className={`inline-flex h-9 w-[8.75rem] cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 text-[12.5px] font-medium transition-colors duration-200 ${
          on || open ? "border-[#0078d4]/40 bg-sky-50 text-[#0f4c81]" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
        }`}
      >
        <Icon icon={current.icon} className="text-[16px]" aria-hidden />
        {current.label}
        <Icon icon="mdi:chevron-down" className={`ml-auto text-[16px] transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open ? (
        <ul aria-label="File type" className="absolute top-full left-0 mt-1.5 w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(15,42,92,0.35)]">
          {TYPES.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                aria-pressed={t.id === value}
                onClick={() => {
                  onChange(t.id);
                  onOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] transition-colors ${
                  t.id === value ? "bg-sky-50 font-semibold text-[#0f4c81]" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Icon icon={t.icon} className="text-[17px]" aria-hidden />
                {t.label}
                {t.id === value ? <Icon icon="mdi:check" className="ml-auto text-[16px] text-[#0078d4]" aria-hidden /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
