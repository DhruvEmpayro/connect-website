"use client";

import { Icon } from "@iconify/react";
import { Av } from "./ConnectBento";
import { MEETING } from "./meetingFlowData";

export function DateTile({ filled = true, big = false }) {
  return (
    <div className={`flex shrink-0 flex-col items-center self-start overflow-hidden rounded-xl border border-gray-200 bg-white text-center shadow-2xs ${big ? "w-20" : "w-16"}`}>
      <span className="w-full bg-[#0f4c81] py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">{filled ? MEETING.month : "—"}</span>
      <span className={`font-bold leading-none text-gray-900 ${big ? "pt-2 text-3xl" : "pt-1.5 text-2xl"}`}>{filled ? MEETING.day : "?"}</span>
      <span className="pb-1.5 pt-0.5 text-[11px] font-medium text-slate-500">{filled ? MEETING.weekday : ""}</span>
    </div>
  );
}

export function Card({ title, action, className = "", children }) {
  return (
    <section className={`rounded-2xl border border-gray-200 bg-white p-4 ${className}`}>
      {title ? (
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-[13.5px] font-semibold text-gray-900">{title}</h3>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function Caret() {
  return <span className="ml-px inline-block h-[15px] w-px translate-y-[3px] animate-pulse bg-[#0078d4]" aria-hidden />;
}

/** A form field as the wizard draws it; `focus` shows the typing state. */
export function FieldBox({ label, icon, value, placeholder, focus = false, counter, tall = false }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[12.5px] font-medium text-slate-900">{label}</span>
        {counter ? <span className="text-[11px] tabular-nums text-gray-400">{counter}</span> : null}
      </div>
      <div
        className={`flex rounded-lg border bg-white px-3 text-[13.5px] transition-colors duration-200 ${tall ? "h-[78px] items-start py-2" : "h-10 items-center"} ${
          focus ? "border-[#0078d4] ring-1 ring-[#0078d4]/40" : "border-gray-300"
        }`}
      >
        {icon ? <Icon icon={icon} className="mr-2 shrink-0 text-[16px] text-slate-400" aria-hidden /> : null}
        <span className={tall ? "line-clamp-3 leading-snug" : "truncate"}>
          <span className={value ? "text-slate-800" : "text-gray-400"}>{value || placeholder}</span>
          {focus ? <Caret /> : null}
        </span>
      </div>
    </div>
  );
}

/** Everyone invited so far: company people as chips, guests in amber. */
export function InvitedSection({ company, guests, readOnly = false, action = null }) {
  const total = company.length + guests.length;
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-[13.5px] font-semibold text-gray-900">Invited</p>
        <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-bold tabular-nums text-[#0f4c81]">{total}</span>
        <span className="text-[12px] text-slate-500">
          {company.length} company · {guests.length} {guests.length === 1 ? "guest" : "guests"} · you are the host
        </span>
        {action ? <span className="ml-auto">{action}</span> : null}
      </div>
      {total === 0 ? (
        <p className="mt-2.5 flex items-center gap-2 rounded-xl border border-dashed border-gray-300 px-3 py-2.5 text-[12px] text-slate-500">
          <Icon icon="mdi:gesture-tap" className="shrink-0 text-[16px] text-[#0f4c81]" aria-hidden />
          Tap people below to invite them, or add a guest by email.
        </p>
      ) : (
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {company.map((p) => (
            <li key={p.name} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 py-1 pl-1 pr-2.5 text-[12.5px] font-medium text-gray-900">
              <Av name={p.name} size="h-6 w-6 text-[10px]" />
              {p.name}
              {readOnly ? null : <Icon icon="mdi:close" className="text-[13px] text-gray-400" aria-hidden />}
            </li>
          ))}
          {guests.map((g) => (
            <li key={g.email} className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 py-1 pl-1 pr-2.5 text-[12.5px] font-medium text-amber-950">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-200 text-amber-900" aria-hidden>
                <Icon icon="mdi:email-outline" className="text-[13px]" />
              </span>
              {g.name}
              {readOnly ? null : <Icon icon="mdi:close" className="text-[13px] text-amber-700/70" aria-hidden />}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
