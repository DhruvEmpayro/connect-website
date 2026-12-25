"use client";

import { Icon } from "@iconify/react";
import { AnimatePresence } from "framer-motion";
import { Av } from "./ConnectBento";
import { ModalShell } from "./MeetingHostDialogs";
import { ActionButton } from "./SecurityParts";
import { SettingsPage, useSettingsClock } from "./SettingsPage";
import { Switch } from "./SettingsSwitch";

/*
 * Settings → Member Permissions, drawn after Connect-Frontend's MemberPermissionsTable and CompanyAccessModal:
 * two members get a right each, then one is given access to another company of the group.
 */

const AT = { invite: 1500, manage: 3400, hover: 5200, open: 5800, tick: 7100, press: 8000, busy: 8400, done: 9300 };
const CYCLE = 13000;

const RIGHTS = [
  { id: "create", label: "Create Group", icon: "mdi:account-multiple-plus-outline" },
  { id: "remove", label: "Delete Group", icon: "mdi:account-multiple-minus-outline" },
  { id: "invite", label: "Meeting Invite Guests", icon: "mdi:video-plus-outline" },
  { id: "manage", label: "Manage Employees", icon: "mdi:account-cog-outline" },
];

const MEMBERS = [
  { name: "Dhruv Patel", email: "dhruv@company.com", admin: true, has: ["create", "remove", "invite", "manage"] },
  { name: "Aarav Sharma", email: "aarav@company.com", has: ["create", "remove", "invite"], later: { manage: AT.manage }, companies: 2 },
  { name: "Sneha Pillai", email: "sneha@company.com", has: ["create"], later: { invite: AT.invite } },
  { name: "Rahul Mehta", email: "rahul@company.com", has: ["invite"], companies: 1 },
  { name: "Kabir Rao", email: "kabir@company.com", has: ["create"] },
  { name: "Meera Iyer", email: "meera@partner.com", guest: true, has: [] },
];
/** Who is given another company. */
const PICKED = "Sneha Pillai";
const COMPANIES = [
  { name: "Example Retail", note: "Company · EXR" },
  { name: "Example Pune", note: "Branch · EXP" },
];
const GRID = "grid grid-cols-[2.75rem_minmax(0,1.9fr)_repeat(5,minmax(0,1fr))] items-center";

function SearchBox() {
  return (
    <span className="flex h-8 w-52 shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50/80 px-2.5 text-[12px] text-slate-400">
      <Icon icon="mdi:magnify" className="text-[16px]" aria-hidden />
      Search members…
    </span>
  );
}

function CompaniesCell({ member, count, hot }) {
  if (member.admin) return <span className="text-[12px] font-semibold text-slate-500">All</span>;
  if (member.guest)
    return (
      <span className="inline-flex items-center gap-1 text-[11.5px] text-slate-400">
        <Icon icon="mdi:minus-circle-outline" className="text-[14px]" aria-hidden />
        Not available
      </span>
    );
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold transition-all duration-200 ${
        count ? "border-sky-200 bg-sky-50 text-[#0078d4]" : "border-slate-300 bg-white text-slate-600"
      } ${hot ? "scale-105 ring-2 ring-[#0078d4]/40" : ""}`}
    >
      <Icon icon={count ? "mdi:office-building-outline" : "mdi:office-building-plus-outline"} className="text-[14px]" aria-hidden />
      {count ? `${count} ${count === 1 ? "company" : "companies"}` : "Add"}
    </span>
  );
}

function CompaniesDialog({ t }) {
  const busy = t >= AT.busy;
  return (
    <ModalShell
      title="Other companies"
      footer={
        <>
          <ActionButton tone="outline">Cancel</ActionButton>
          <ActionButton disabled={t < AT.tick} hotNow={t >= AT.press && !busy} busy={busy}>
            {busy ? "Saving…" : "Save"}
          </ActionButton>
        </>
      }
    >
      <p className="text-[12px] leading-relaxed text-slate-600">
        <span className="font-semibold text-slate-800">{PICKED}</span> can also use the companies you tick. They join as a <span className="font-semibold">Member</span> with the same sign-in, and
        switch to it from the sidebar.
      </p>
      <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200">
        {COMPANIES.map((c, i) => {
          const on = i === 0 && t >= AT.tick;
          return (
            <li key={c.name} className="flex items-center gap-3 px-3 py-2.5">
              <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${on ? "border-[#0078d4] bg-[#0078d4] text-white" : "border-slate-400 bg-white text-transparent"}`}>
                <Icon icon="mdi:check-bold" className="text-[11px]" aria-hidden />
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-[#0078d4]">
                <Icon icon="mdi:office-building-outline" className="text-[17px]" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold text-slate-800">{c.name}</span>
                <span className="block text-[11px] text-slate-500">{c.note}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </ModalShell>
  );
}

export function MemberPermissionsVisual() {
  const [ref, t, reduce] = useSettingsClock(CYCLE, AT.done + 2600);
  const said = (at) => t >= at && t < at + 1600;
  return (
    <SettingsPage
      pageRef={ref}
      tab="permissions"
      title={
        <span className="flex items-center gap-2">
          Member Permissions
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-normal text-[#0078d4]">
            <Icon icon="mdi:account-group" className="text-[12px]" aria-hidden />
            {MEMBERS.length} Members
          </span>
        </span>
      }
      subtitle="Group & employee access rights"
      action={<SearchBox />}
      toast={said(AT.invite) || said(AT.manage) ? "Permissions updated" : said(AT.done) ? "Company access updated" : null}
    >
      <div className="min-h-0 flex-1 overflow-hidden px-5 py-4">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
          <div className={`${GRID} border-b border-slate-200 bg-slate-50 px-2 py-2.5 text-[11px] font-bold leading-tight text-slate-600`}>
            <span className="text-center">#</span>
            <span>Workspace Member</span>
            {[...RIGHTS, { id: "companies", label: "Companies", icon: "mdi:office-building-cog-outline" }].map((r) => (
              <span key={r.id} className="flex items-center justify-center gap-1 px-1 text-center">
                <Icon icon={r.icon} className="shrink-0 text-[14px]" aria-hidden />
                {r.label}
              </span>
            ))}
          </div>
          {MEMBERS.map((m, i) => (
            <div key={m.name} className={`${GRID} min-h-0 flex-1 border-b border-slate-100 px-2`}>
              <span className="text-center text-[12px] font-semibold text-slate-500">{i + 1}</span>
              <span className="flex min-w-0 items-center gap-2.5 pr-2">
                <Av name={m.name} size="h-8 w-8 text-[13px]" />
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate text-[12.5px] font-semibold text-slate-800">{m.name}</span>
                    {m.admin ? (
                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-sky-100 px-1.5 py-0.5 text-[9px] font-bold text-[#0078d4] ring-1 ring-sky-200">
                        <Icon icon="mdi:shield-crown-outline" className="text-[10px]" aria-hidden />
                        Super Admin
                      </span>
                    ) : null}
                    {m.guest ? <span className="shrink-0 rounded-full border border-orange-200 bg-orange-50 px-1.5 text-[10px] font-semibold text-orange-700">Guest</span> : null}
                  </span>
                  <span className="block truncate text-[11px] text-slate-500">{m.email}</span>
                </span>
              </span>
              {RIGHTS.map((r) => (
                <span key={r.id} className="flex justify-center">
                  <Switch on={m.has.includes(r.id) || t >= (m.later?.[r.id] ?? Infinity)} muted={m.admin} label={`${r.label} for ${m.name}`} reduce={reduce} />
                </span>
              ))}
              <span className="flex justify-center">
                <CompaniesCell
                  member={m}
                  count={m.companies ?? (m.name === PICKED && t >= AT.done ? 1 : 0)}
                  hot={m.name === PICKED && t >= AT.hover && t < AT.open}
                />
              </span>
            </div>
          ))}
          <div className="flex shrink-0 items-center justify-between px-4 py-2 text-[11.5px] text-slate-500">
            <span>
              Rows per page <span className="font-semibold text-slate-800">10</span>
            </span>
            <span>
              Showing <span className="font-semibold text-slate-800">1–{MEMBERS.length}</span> of <span className="font-semibold text-slate-800">{MEMBERS.length}</span>
            </span>
          </div>
        </div>
      </div>
      <AnimatePresence>{t >= AT.open && t < AT.done ? <CompaniesDialog key="companies" t={t} /> : null}</AnimatePresence>
    </SettingsPage>
  );
}
