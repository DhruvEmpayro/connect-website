"use client";

import { ActionButton, NavRail } from "./SecurityParts";
import { SettingsPage, useSettingsClock } from "./SettingsPage";

/* Settings → General Settings → Chat Backup, drawn after Connect-Frontend's ChatBackupSettings: back up now, then let the PIN open it too. */

const AT = { hover: 1200, busy: 1800, saved: 3300, pinHover: 5400, pin: 6000 };
const CYCLE = 10000;

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
      <p className="text-[13.5px] font-medium text-slate-900">{label}</p>
      <div className="flex items-center gap-2.5 text-[13px] text-slate-600">{children}</div>
    </div>
  );
}

export function ChatBackupVisual() {
  const [ref, t] = useSettingsClock(CYCLE, AT.pin + 2600);
  const busy = t >= AT.busy && t < AT.saved;
  const pinOn = t >= AT.pin;
  const said = (at) => t >= at && t < at + 1700;

  return (
    <SettingsPage
      pageRef={ref}
      tab="security"
      title="General Settings"
      subtitle="Password, privacy, week start, do not disturb & 2FA"
      menu
      toast={said(AT.saved) ? "Backed up" : said(AT.pin) ? "PIN on for your backup" : null}
    >
      <div className="flex min-h-0 flex-1 gap-4 overflow-hidden py-4 pl-2 pr-5">
        <NavRail active="backup" />
        <div className="h-fit min-w-0 flex-1 space-y-3.5 rounded-2xl border border-slate-200 bg-white p-5">
          <div>
            <p className="text-[16px] font-semibold text-slate-900">Backup is on</p>
            <p className="text-[13px] text-slate-600">Last saved {t >= AT.saved ? "25 Dec, 10:30 AM" : "24 Dec, 6:15 PM"}</p>
            <p className="mt-1 text-[13px] text-slate-600">Your messages are end-to-end encrypted. Your backup is protected by your account password.</p>
          </div>
          <ActionButton tone="outline" hotNow={t >= AT.hover && t < AT.busy} busy={busy}>
            {busy ? "Backing up…" : "Back up now"}
          </ActionButton>
          <Row label="Opens with">Your account password</Row>
          <Row label="Backup codes">
            6 of 6 left
            <ActionButton tone="outline">Make new codes</ActionButton>
          </Row>
          <Row label="Use my PIN">
            {pinOn ? "On" : null}
            <ActionButton tone="outline" hotNow={t >= AT.pinHover && !pinOn}>
              {pinOn ? "Turn off" : "Use my PIN"}
            </ActionButton>
          </Row>
        </div>
      </div>
    </SettingsPage>
  );
}
