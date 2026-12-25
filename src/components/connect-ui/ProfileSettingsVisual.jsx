"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Av } from "./ConnectBento";
import { span } from "./inkPath";
import { SaveButton, SettingsPage, useSettingsClock } from "./SettingsPage";

/*
 * Settings → Profile: your card (cover, photo, contact details) beside the form,
 * drawn after Connect-Frontend's SettingsProfileCard and ConnectSetupSettings.
 */

const AT = { hover: 1000, cover: 1800, erase: 3700, dirty: 3800, write: 4300, written: 5700, press: 6500, busy: 7000, saved: 7800 };
const CYCLE = 11500;
const OLD = "Designer";
const NEW = "Design Lead";
const EMAIL = "neha@company.com";
const PHONE = "+91 98765 43210";

function InfoRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-slate-100 py-2 text-[11.5px] first:border-t-0">
      <span className="text-slate-500">{label}</span>
      <span className="truncate font-medium text-slate-800">{children}</span>
    </div>
  );
}

function ProfileCard({ t, reduce }) {
  const designation = t >= AT.saved ? NEW : OLD;
  const pressed = t >= AT.hover && t < AT.cover;
  return (
    <aside className="h-fit w-[264px] shrink-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="relative h-28 overflow-hidden bg-slate-200">
        {/* The new cover: evening hills. */}
        <motion.svg
          viewBox="0 0 264 112"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          initial={false}
          animate={{ opacity: t >= AT.cover ? 1 : 0, scale: t >= AT.cover ? 1 : 1.12 }}
          transition={{ duration: reduce || t < AT.cover ? 0 : 0.7 }}
          aria-hidden
        >
          <rect width="264" height="112" fill="#fcd9b6" />
          <circle cx="196" cy="46" r="17" fill="#fff4e0" />
          <path d="M0 78 Q44 40 92 70 T180 62 T264 72 V112 H0Z" fill="#7fb3c8" />
          <path d="M0 96 Q60 62 122 90 T264 84 V112 H0Z" fill="#17607f" />
        </motion.svg>
        <span
          className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-all duration-200 ${pressed ? "scale-110 ring-2 ring-[#0078d4]/40" : ""}`}
        >
          <Icon icon="mdi:camera-outline" className="text-[17px]" aria-hidden />
        </span>
      </div>
      <div className="px-4 pb-4 text-center">
        <div className="relative mx-auto -mt-10 h-20 w-20 rounded-full bg-white p-1 shadow-md ring-1 ring-slate-200">
          <Av name="Neha Verma" size="h-full w-full text-2xl" />
          <span className="absolute right-0 bottom-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#0078d4] text-white ring-2 ring-white">
            <Icon icon="mdi:pencil" className="text-[13px]" aria-hidden />
          </span>
        </div>
        <p className="mt-3 text-[16px] font-bold text-slate-900">Neha Verma</p>
        <motion.span
          key={designation}
          initial={reduce ? false : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-1.5 inline-flex rounded-full bg-sky-50 px-3 py-0.5 text-[11.5px] font-semibold text-[#0078d4] ring-1 ring-sky-200"
        >
          {designation}
        </motion.span>
        <div className="mt-3 rounded-xl border border-slate-200 px-3 text-left">
          <InfoRow label="Email">{EMAIL}</InfoRow>
          <InfoRow label="Phone">{PHONE}</InfoRow>
          <InfoRow label="Designation">{designation}</InfoRow>
        </div>
      </div>
    </aside>
  );
}

function Field({ label, value, placeholder, icon, focus = false, locked = false, required = false }) {
  return (
    <div className="space-y-1.5">
      <span className="block text-[12px] font-semibold text-gray-700">
        {label} {required ? <span className="text-red-500">*</span> : null}
      </span>
      <div
        className={`flex h-10 items-center gap-2.5 rounded-xl border px-3 text-[13px] transition-all duration-200 ${
          focus ? "border-[#0078d4] bg-white ring-2 ring-[#0078d4]/15" : locked ? "border-slate-200 bg-slate-100 text-slate-500" : "border-slate-300 bg-white text-gray-800"
        }`}
      >
        <Icon icon={icon} className="shrink-0 text-[17px] text-gray-400" aria-hidden />
        <span className="min-w-0 flex-1 truncate">
          {value || <span className="text-gray-400">{placeholder}</span>}
          {focus ? <span className="ml-px inline-block h-[15px] w-px translate-y-[3px] animate-pulse bg-slate-700" /> : null}
        </span>
        {locked ? <Icon icon="mdi:lock-outline" className="shrink-0 text-[15px] text-slate-400" aria-hidden /> : null}
      </div>
    </div>
  );
}

/** A new cover photo goes up, then the designation is changed and saved. */
export function ProfileSettingsVisual() {
  const [ref, t, reduce] = useSettingsClock(CYCLE, AT.saved + 2600);
  const designation =
    t < AT.write ? OLD.slice(0, Math.round(OLD.length * (1 - span(t, AT.erase, AT.write)))) : NEW.slice(0, Math.round(NEW.length * span(t, AT.write, AT.written)));
  const said = (at) => t >= at && t < at + 1700;

  return (
    <SettingsPage
      pageRef={ref}
      tab="profile"
      title="Profile"
      subtitle="Personal information & photo"
      action={<SaveButton t={t} at={AT} />}
      toast={said(AT.cover) ? "Cover photo updated" : said(AT.saved) ? "Profile updated" : null}
      side={<ProfileCard t={t} reduce={reduce} />}
    >
      <div className="grid grid-cols-2 gap-x-4 gap-y-4 p-5">
        <Field label="First Name" value="Neha" icon="mdi:account-outline" required />
        <Field label="Middle Name" placeholder="Optional" icon="mdi:account-outline" />
        <Field label="Last Name" value="Verma" icon="mdi:account-outline" />
        <Field label="Nick Name" value="Neha V" icon="mdi:tag-outline" />
        <Field label="Work Email" value={EMAIL} icon="mdi:email-outline" locked />
        <Field label="Designation" value={designation} icon="mdi:briefcase-outline" focus={t >= AT.erase && t < AT.press} />
        <Field label="Phone Number" value={PHONE} icon="mdi:phone-outline" />
        <div>
          <Field label="Role" value="Employee" icon="mdi:shield-account-outline" locked />
          <p className="mt-1 text-[11px] text-slate-500">Only your admin can change your role.</p>
        </div>
      </div>
    </SettingsPage>
  );
}
