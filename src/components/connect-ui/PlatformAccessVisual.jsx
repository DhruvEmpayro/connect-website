"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, animate, motion, useMotionValue } from "framer-motion";
import { MemberAccessTable } from "./MemberAccessTable";
import { SaveButton, SettingsPage, useSettingsClock } from "./SettingsPage";
import { Switch } from "./SettingsSwitch";
import { HF_EASE } from "./tokens";

/*
 * Settings → Device & Platform Access (platform switches, device login limit, member access),
 * drawn after Connect-Frontend's ConnectPlatformAccessSettings and DeviceLoginLimit.
 */

const PLATFORMS = [
  { id: "web", title: "Web Browsers", subtitle: "Chrome, Safari, Edge and Firefox on desktop, mobile and tablet devices", icon: "mdi:laptop", box: "bg-blue-50 text-blue-600" },
  { id: "desktop", title: "Desktop Application", subtitle: "EMPAYRO Software for Windows & macOS", icon: "mdi:monitor-dashboard", box: "bg-indigo-50 text-indigo-600" },
  { id: "mobile", title: "Mobile Application", subtitle: "Android & iOS Native Apps (Required for Mobile Selfie Attendance)", icon: "mdi:cellphone-wireless", box: "bg-emerald-50 text-emerald-600" },
];

const LIMITS = [
  { id: "web", label: "Web browsers", short: "Web", icon: "mdi:laptop", hint: "Any browser: computer, phone or tablet" },
  { id: "desktop", label: "Desktop app", short: "Desktop", icon: "mdi:monitor-dashboard", hint: "The installed desktop app" },
  { id: "mobile", label: "Mobile app", short: "Mobile", icon: "mdi:cellphone-sound", hint: "The phone app" },
];

const HINTS = [
  "Each platform has its own limit: a full web limit never stops the desktop app or the mobile app.",
  "A device that is already signed in can always sign in again.",
  "Super Admin is never limited.",
  "Give one person their own limit in Member access below, under each platform.",
];

const AT = { dirty: 1500, toLimits: 2900, open: 4300, hover: 5000, pick: 5600, press: 6700, busy: 7200, saved: 7900, toMembers: 9100, member: 10700 };
const CYCLE = 14500;
const OPTIONS = ["No limit", "1 device", "2 devices", "3 devices", "4 devices"];
const devices = (n) => (n ? `${n} device${n === 1 ? "" : "s"}` : "No limit");

function PlatformCard({ item, on, reduce }) {
  return (
    <div className={`flex flex-col rounded-xl border p-4 transition-colors duration-300 ${on ? "border-slate-300 bg-white shadow-sm" : "border-dashed border-rose-300 bg-rose-50/20"}`}>
      <div className="flex items-start justify-between gap-2">
        <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.box}`}>
          <Icon icon={item.icon} className="text-[20px]" aria-hidden />
        </span>
        <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-semibold ring-1 ${on ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-rose-50 text-rose-700 ring-rose-200"}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-emerald-500" : "bg-rose-500"}`} />
          {on ? "Connect Active" : "Restricted"}
        </span>
      </div>
      <div className="mt-2.5 flex-1">
        <p className="text-[14px] font-semibold text-slate-800">{item.title}</p>
        <p className="mt-0.5 text-[12px] leading-relaxed text-slate-500">{item.subtitle}</p>
      </div>
      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${on ? "border-sky-200 bg-sky-50 text-sky-600" : "border-rose-200 bg-rose-50 text-rose-600"}`}>
            <Icon icon="solar:chat-round-dots-bold-duotone" className="text-[21px]" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[12px] font-bold text-slate-800">EMPAYRO Connect</span>
            <span className="block truncate text-[10px] text-slate-400">Messages & Chat</span>
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className={`text-[10px] font-semibold ${on ? "text-emerald-700" : "text-rose-600"}`}>{on ? "Allowed" : "Restricted"}</span>
          <Switch on={on} label={`EMPAYRO Connect on ${item.title}`} reduce={reduce} />
        </span>
      </div>
    </div>
  );
}

function LimitSelect({ value, open = false, hover }) {
  return (
    <div className="relative">
      <div className={`flex h-10 items-center justify-between rounded-lg border bg-white px-3 text-[13px] text-slate-800 transition-all duration-200 ${open ? "border-[#0078d4] ring-2 ring-[#0078d4]/15" : "border-slate-300"}`}>
        {value}
        <Icon icon="mdi:chevron-down" className={`text-[18px] text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden />
      </div>
      <AnimatePresence>
        {open ? (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: HF_EASE }}
            className="absolute inset-x-0 top-11 z-20 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.35)]"
          >
            {OPTIONS.map((o) => (
              <li key={o} className={`px-3 py-[6px] text-[12.5px] transition-colors duration-150 ${o === value ? "bg-[#0078d4] text-[#fff]" : o === hover ? "bg-sky-100 text-slate-900" : "text-slate-700"}`}>
                {o}
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function DeviceLimitCard({ t }) {
  const limits = { web: 2, desktop: 1, mobile: t >= AT.pick ? 1 : null };
  const saved = { ...limits, mobile: t >= AT.saved ? 1 : null };
  const unsaved = t >= AT.pick && t < AT.saved;

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start gap-3 rounded-t-xl border-b border-slate-100 bg-slate-50/60 px-5 py-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
          <Icon icon="mdi:cellphone-link" className="text-[20px]" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-slate-900">Device login limit</p>
          <p className="mt-0.5 text-[12px] leading-relaxed text-slate-500">
            On how many devices one person can be signed in to Connect at the same time, for each platform. A new device past the limit is refused with “You’ve reached the device limit. Please log out on another device, then sign in here.”
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {unsaved ? <span className="rounded-full bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">Unsaved</span> : null}
          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700 ring-1 ring-sky-200">
            <Icon icon="mdi:cellphone-lock" className="text-[14px]" aria-hidden />
            {LIMITS.map((p) => `${p.short} ${saved[p.id] ?? "No limit"}`).join(" · ")}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="grid grid-cols-3 gap-3">
          {LIMITS.map((p) => {
            const value = limits[p.id];
            const open = p.id === "mobile" && t >= AT.open && t < AT.pick;
            return (
              <div key={p.id} className={`flex flex-col gap-2.5 rounded-lg border px-3.5 py-3 transition-colors duration-300 ${value ? "border-sky-200 bg-sky-50/40" : "border-slate-200 bg-slate-50/70"}`}>
                <div className="flex min-w-0 items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-slate-600 ring-1 ring-slate-200">
                    <Icon icon={p.icon} className="text-[16px]" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium text-slate-800">{p.label}</p>
                    <p className="text-[11px] text-slate-500">{p.hint}</p>
                  </div>
                </div>
                <LimitSelect value={devices(value)} open={open} hover={t >= AT.hover ? "1 device" : null} />
                <p className="text-[11px] text-slate-500">{value ? `Up to ${devices(value)} per person.` : "Any number of devices."}</p>
              </div>
            );
          })}
        </div>
        <ul className="space-y-1 text-[12px] leading-relaxed text-slate-500">
          {HINTS.map((h) => (
            <li key={h} className="flex items-start gap-1.5">
              <Icon icon="mdi:information-outline" className="mt-[3px] shrink-0 text-[14px] text-slate-400" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Desktop is switched back on, phones get a one-device limit, then one member loses the mobile app. */
export function PlatformAccessVisual() {
  const [ref, t, reduce] = useSettingsClock(CYCLE, 0);
  const viewRef = useRef(null);
  const pageRef = useRef(null);
  const y = useMotionValue(0);
  const stage = t >= AT.toMembers ? 2 : t >= AT.toLimits ? 1 : 0;

  // The page scrolls itself to the card the admin is working on.
  useEffect(() => {
    const view = viewRef.current;
    const page = pageRef.current;
    const target = page?.children[stage];
    if (!view || !target) return undefined;
    const lowest = Math.max(0, page.offsetHeight - view.clientHeight);
    const to = -Math.min(lowest, stage ? target.offsetTop - page.offsetTop : 0);
    const run = animate(y, to, { duration: reduce ? 0 : 0.9, ease: HF_EASE });
    return () => run.stop();
  }, [stage, reduce, y]);

  return (
    <SettingsPage
      pageRef={ref}
      tab="platform-access"
      title="Device & Platform Access"
      subtitle="Software, browser & mobile limits"
      action={<SaveButton t={t} at={AT} label="Save Platform Policy" />}
      toast={t >= AT.saved && t < AT.saved + 1700 ? "Platform access policy updated" : null}
    >
      <div ref={viewRef} className="relative min-h-0 flex-1 overflow-hidden">
        <motion.div ref={pageRef} style={{ y }} className="space-y-5 px-5 py-4">
          <div className="grid grid-cols-3 gap-4">
            {PLATFORMS.map((p) => (
              <PlatformCard key={p.id} item={p} on={p.id !== "desktop" || t >= AT.dirty || reduce} reduce={reduce} />
            ))}
          </div>
          <DeviceLimitCard t={t} />
          <MemberAccessTable removed={t >= AT.member} mobileLimit={t >= AT.saved ? 1 : null} reduce={reduce} />
        </motion.div>
      </div>
    </SettingsPage>
  );
}
