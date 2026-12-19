"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Av, useAfter, useShown } from "./ConnectBento";
import { MessagePoliciesPanel } from "./MessagePoliciesPanel";
import { Switch } from "./SettingsSwitch";

/*
 * Settings → admin sections of the Connect app (Member Permissions, Message Policies),
 * drawn after Connect-Frontend's ChatSettingsWorkspace.
 */

const RIGHTS = [
  { label: "Create Group", icon: "mdi:account-multiple-plus-outline" },
  { label: "Delete Group", icon: "mdi:account-multiple-minus-outline" },
  { label: "Invite Guests", icon: "mdi:video-plus-outline" },
];

const MEMBERS = [
  { name: "Dhruv Patel", superAdmin: true, rights: [1, 1, 1] },
  { name: "Aarav Sharma", rights: [1, 1, 1] },
  { name: "Sneha Pillai", rights: [1, 0, 1] },
  { name: "Rahul Mehta", rights: [0, 0, 1] },
  { name: "Meera Iyer", guest: true, rights: [0, 0, 0] },
];

const TABS = [
  { id: "permissions", label: "Member Permissions", icon: "mdi:shield-account-outline", badge: MEMBERS.length },
  { id: "policies", label: "Message Policies", icon: "mdi:tune-variant" },
];

function PermissionsTable({ show, settled, reduce }) {
  const [rights, setRights] = useState(() => MEMBERS.map((m) => m.rights));
  const toggle = (mi, ri) => setRights((all) => all.map((row, i) => (i === mi ? row.map((v, j) => (j === ri ? 1 - v : v)) : row)));

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 px-3.5 py-2.5">
        <p className="text-[14px] font-semibold text-slate-800">Member Permissions</p>
        <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-[#0078d4]">
          <Icon icon="mdi:account-group" className="text-[12px]" aria-hidden />
          {MEMBERS.length} Members
        </span>
      </div>
      <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] items-center">
        <span className="bg-slate-50 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.06em] text-slate-400">Member</span>
        {RIGHTS.map((r) => (
          <span key={r.label} className="flex items-center justify-center gap-1 bg-slate-50 py-2 text-center text-[11.5px] font-bold text-slate-500">
            <Icon icon={r.icon} className="shrink-0 text-[14px]" aria-hidden />
            <span className="truncate">{r.label}</span>
          </span>
        ))}
        {MEMBERS.map((m, mi) => (
          <div key={m.name} className="contents">
            <span className="flex min-w-0 items-center gap-2 border-t border-slate-100 px-3.5 py-2.5">
              <Av name={m.name} size="h-8 w-8 text-[13px]" />
              <span className="truncate text-[13.5px] font-semibold text-slate-800">{m.name}</span>
              {m.superAdmin ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-[#0f2a5c] ring-1 ring-sky-200">
                  <Icon icon="mdi:shield-crown-outline" className="text-[11px]" aria-hidden />
                  Admin
                </span>
              ) : null}
              {m.guest ? (
                <span className="shrink-0 rounded-full bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 ring-1 ring-amber-200">Guest</span>
              ) : null}
            </span>
            {RIGHTS.map((r, ri) => (
              <span key={r.label} className="flex h-full items-center justify-center border-t border-slate-100">
                <Switch
                  on={Boolean(rights[mi][ri]) && show}
                  onToggle={m.superAdmin ? undefined : () => toggle(mi, ri)}
                  label={`${r.label} for ${m.name}`}
                  delay={settled ? 0 : 250 + (mi * 3 + ri) * 45}
                  reduce={reduce}
                  muted={m.superAdmin}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminVisual() {
  const [ref, show, reduce] = useShown(0.35);
  const settled = useAfter(show, 1800, reduce);
  const [tab, setTab] = useState("permissions");

  return (
    <div ref={ref} className="flex h-full flex-col gap-3">
      <div role="tablist" aria-label="Admin settings" className="flex gap-1.5">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-300 ${
              tab === t.id ? "border-sky-200 bg-sky-50 text-[#0078d4]" : "border-slate-200 bg-white text-slate-500 hover:text-slate-700"
            }`}
          >
            <Icon icon={t.icon} className="text-[14px]" aria-hidden />
            {t.label}
            {t.badge ? <span className="rounded-full bg-[#0078d4] px-1.5 text-[10px] font-bold text-white">{t.badge}</span> : null}
          </button>
        ))}
      </div>
      {tab === "permissions" ? <PermissionsTable show={show} settled={settled} reduce={reduce} /> : <MessagePoliciesPanel settled={settled} reduce={reduce} />}
    </div>
  );
}
