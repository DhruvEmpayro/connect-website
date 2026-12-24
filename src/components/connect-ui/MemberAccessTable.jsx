import { Icon } from "@iconify/react";
import { Av } from "./ConnectBento";
import { Switch } from "./SettingsSwitch";

/* Settings → Device & Platform Access → Member access, drawn after Connect-Frontend's ConnectMemberPlatformAccess. */

const COLS = [
  { id: "web", label: "Web Browsers", icon: "mdi:laptop" },
  { id: "desktop", label: "Desktop App", icon: "mdi:monitor-dashboard" },
  { id: "mobile", label: "Mobile App", icon: "mdi:cellphone-sound" },
];

const MEMBERS = [
  { name: "Dhruv Patel", code: "EX-001", admin: true },
  { name: "Aarav Sharma", code: "EX-014" },
  { name: "Sneha Pillai", code: "EX-022" },
  { name: "Rahul Mehta", code: "EX-031", off: "desktop" },
  { name: "Meera Iyer", code: "EX-037" },
];
/** The member whose mobile app is switched off while the page plays. */
const CHANGED = "Sneha Pillai";
const GRID = "grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.05fr)_minmax(0,1fr)_repeat(3,minmax(0,1.1fr))] items-center";

export function MemberAccessTable({ removed, mobileLimit, reduce }) {
  const limits = { web: "2 devices", desktop: "1 device", mobile: mobileLimit ? "1 device" : "No limit" };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3.5">
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-slate-800">Member access</p>
          <p className="mt-0.5 text-[12px] text-slate-500">
            Turn a platform off for one person, or on for one person when it is off for the company. Under each platform: how many devices they can use it on at once.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] font-semibold">
            <span className="rounded-md bg-white px-2.5 py-1 text-slate-800 shadow-sm">All members</span>
            <span className="px-2.5 py-1 text-slate-500">Own rule ({removed ? 2 : 1})</span>
          </span>
          <span className="flex h-8 w-40 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-[12px] text-slate-400">
            <Icon icon="mdi:magnify" className="text-[16px]" aria-hidden />
            Search members
          </span>
        </div>
      </div>

      <div className={`${GRID} border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[11px] font-semibold text-slate-600`}>
        <span>Member</span>
        <span>Access</span>
        <span className="flex items-center justify-center gap-1">
          <Icon icon="mdi:chat-outline" className="text-[14px] text-slate-400" aria-hidden />
          Connect Access
        </span>
        {COLS.map((c) => (
          <span key={c.id} className="flex items-center justify-center gap-1">
            <Icon icon={c.icon} className="text-[14px] text-slate-400" aria-hidden />
            {c.label}
          </span>
        ))}
      </div>

      {MEMBERS.map((m) => {
        const off = m.off ?? (removed && m.name === CHANGED ? "mobile" : null);
        return (
          <div key={m.name} className={`${GRID} border-b border-slate-100 px-4 last:border-b-0`}>
            <span className="flex min-w-0 items-center gap-2.5 pr-2">
              <Av name={m.name} size="h-8 w-8 text-[13px]" />
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold text-slate-800">{m.name}</span>
                {m.admin ? (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-sky-100 px-1.5 py-0.5 text-[9px] font-bold text-[#0f2a5c] ring-1 ring-sky-200">
                    <Icon icon="mdi:shield-crown-outline" className="text-[10px]" aria-hidden />
                    Super Admin
                  </span>
                ) : (
                  <span className="block truncate text-[11px] text-slate-500">{m.code}</span>
                )}
              </span>
            </span>
            <span>
              {m.admin ? (
                <span className="text-[11px] text-slate-500">Always every platform</span>
              ) : (
                <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 transition-colors duration-300 ${off ? "bg-amber-50 text-amber-700 ring-amber-200" : "bg-slate-100 text-slate-600 ring-slate-200"}`}>
                  <Icon icon={off ? "mdi:account-lock-outline" : "mdi:domain"} className="text-[12px]" aria-hidden />
                  {off ? "Own rule" : "Company setting"}
                </span>
              )}
            </span>
            <span className="flex items-center justify-center gap-2">
              <Switch on muted={m.admin} label={`Connect access for ${m.name}`} reduce={reduce} />
              <span className="text-[11px] font-semibold text-emerald-700">On</span>
            </span>
            {COLS.map((c) => (
              <span key={c.id} className="flex flex-col items-center gap-1.5 py-2">
                <Switch on={off !== c.id} muted={m.admin} label={`${c.label} for ${m.name}`} reduce={reduce} />
                {m.admin ? (
                  <span className="text-[12px] font-medium text-slate-500">Any number</span>
                ) : (
                  <span className={`flex h-[26px] w-[116px] items-center justify-between rounded-lg border border-slate-300 bg-white px-2 text-[12px] font-semibold text-slate-700 ${off === c.id ? "opacity-50" : ""}`}>
                    {limits[c.id]}
                    <Icon icon="mdi:chevron-down" className="text-[14px] text-slate-400" aria-hidden />
                  </span>
                )}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
