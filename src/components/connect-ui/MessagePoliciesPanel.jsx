"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Switch } from "./SettingsSwitch";

/*
 * Settings → Message Policies (edit/delete time limits and read receipts),
 * drawn after Connect-Frontend's ChatSettingsWorkspace policies form.
 */

const PRESETS = ["1", "4", "12", "24"];

const LIMITS = [
  { key: "group", title: "Group Channels & Chats", note: "Time window for members to edit or delete their own messages in groups", icon: "mdi:account-group-outline" },
  { key: "direct", title: "Direct Messages (1:1)", note: "Time window for users to edit or delete their own 1:1 messages", icon: "mdi:chat-outline" },
];

const RECEIPTS = [
  { key: "group", title: "Group Read Receipts", note: "Double blue checkmarks in group channels", icon: "mdi:account-group-outline" },
  { key: "direct", title: "Direct Message Read Receipts", note: "Delivery checkmarks in 1:1 direct chats", icon: "mdi:chat-outline" },
];

function SectionTitle({ icon, title, note }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-200/60 bg-sky-50 text-[#0078d4]">
        <Icon icon={icon} className="text-[18px]" aria-hidden />
      </span>
      <div>
        <h4 className="text-[14px] font-bold text-slate-800">{title}</h4>
        <p className="text-[12px] text-slate-500">{note}</p>
      </div>
    </div>
  );
}

function IconBadge({ icon, active }) {
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${active ? "bg-[#0078d4] text-white" : "bg-slate-200/80 text-slate-600"}`}
      aria-hidden
    >
      <Icon icon={icon} className="text-[18px]" />
    </span>
  );
}

function LimitCard({ item, state, onToggle, onHours, settled, reduce }) {
  return (
    <div
      className={`flex flex-col rounded-2xl border p-3.5 transition-all duration-200 ${
        state.on ? "border-sky-400 bg-gradient-to-b from-sky-50/60 to-white ring-1 ring-sky-300/50" : "border-slate-300 bg-slate-50/50"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2.5">
          <IconBadge icon={item.icon} active={state.on} />
          <span className="min-w-0">
            <span className="block truncate text-[13.5px] font-bold leading-tight text-slate-900">{item.title}</span>
            <span className="mt-0.5 block truncate text-[11.5px] text-slate-500">{item.note}</span>
          </span>
        </span>
        <Switch on={state.on} onToggle={onToggle} label={`${item.title} time limit`} delay={settled ? 0 : 200} reduce={reduce} />
      </div>

      <div className="mt-3 min-h-[80px] space-y-2.5 border-t border-slate-200 pt-3">
        {state.on ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-semibold text-slate-700">Active Time Limit:</span>
              <span className="flex items-center gap-1.5">
                <span className="w-16 rounded-xl border border-slate-300 bg-white px-2 py-1 text-center text-[12.5px] font-bold text-slate-800">{state.hours}</span>
                <span className="text-[12.5px] font-semibold text-slate-500">Hours</span>
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">Presets:</span>
              {PRESETS.map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => onHours(h)}
                  className={`cursor-pointer rounded-lg px-2.5 py-0.5 text-[12px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sky-300 ${
                    state.hours === h ? "bg-[#0078d4] text-white" : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {h}h
                </button>
              ))}
            </div>
          </>
        ) : (
          <p className="flex items-center gap-2 py-1 text-[12px] font-medium text-slate-500">
            <Icon icon="mdi:infinity" className="text-[17px] text-slate-400" aria-hidden />
            No restriction · Messages can always be edited or deleted
          </p>
        )}
      </div>
    </div>
  );
}

function ReceiptCard({ item, on, onToggle, settled, reduce }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all duration-200 ${
        on ? "border-sky-300 bg-gradient-to-b from-sky-50/50 to-white ring-1 ring-sky-300/40" : "border-slate-300 bg-slate-50/50"
      }`}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <IconBadge icon={item.icon} active={on} />
        <span className="min-w-0">
          <span className="block truncate text-[13.5px] font-bold leading-tight text-slate-900">{item.title}</span>
          <span className="mt-0.5 block truncate text-[11.5px] text-slate-500">{item.note}</span>
        </span>
      </span>
      <Switch on={on} onToggle={onToggle} label={item.title} delay={settled ? 0 : 350} reduce={reduce} />
    </div>
  );
}

/** `values` ({ limits, receipts }) plays a scripted scene instead of the visitor's own clicks; `bare` drops the card around it. */
export function MessagePoliciesPanel({ settled, reduce, values, bare = false }) {
  const [ownLimits, setLimits] = useState({ group: { on: true, hours: "4" }, direct: { on: true, hours: "24" } });
  const [ownReceipts, setReceipts] = useState({ group: true, direct: true });
  const { limits, receipts } = values ?? { limits: ownLimits, receipts: ownReceipts };

  const patchLimit = (key, patch) => setLimits((s) => ({ ...s, [key]: { ...s[key], ...patch } }));

  return (
    <div className={bare ? "space-y-4" : "space-y-4 rounded-xl border border-slate-200/80 bg-white p-4"}>
      <SectionTitle icon="mdi:clock-edit-outline" title="Message Edit & Delete Time Limits" note="Set how long members can modify or retract sent messages (0.5 to 24 hours)" />
      <div className="grid grid-cols-2 gap-3">
        {LIMITS.map((item) => (
          <LimitCard
            key={item.key}
            item={item}
            state={limits[item.key]}
            onToggle={() => patchLimit(item.key, { on: !limits[item.key].on })}
            onHours={(hours) => patchLimit(item.key, { hours })}
            settled={settled}
            reduce={reduce}
          />
        ))}
      </div>

      <div className="border-t border-slate-200 pt-4">
        <SectionTitle icon="mdi:check-all" title="Read Receipts & Seen Indicators" note="Control delivery and read checkmark visibility across team communications" />
        <div className="mt-3 grid grid-cols-2 gap-3">
          {RECEIPTS.map((item) => (
            <ReceiptCard
              key={item.key}
              item={item}
              on={receipts[item.key]}
              onToggle={() => setReceipts((s) => ({ ...s, [item.key]: !s[item.key] }))}
              settled={settled}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
