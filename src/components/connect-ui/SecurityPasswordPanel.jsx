import { Icon } from "@iconify/react";
import { ActionButton, FormField, Notice, PanelCard } from "./SecurityParts";
import { span } from "./inkPath";

/* Settings → Security → Change Password: type a new password, watch the rules turn green, update. */

const OLD_LEN = 11;
const NEW_PASSWORD = "Connect#2026";
const AT = { old: 300, newFrom: 1500, newTo: 3300, confirmFrom: 3700, confirmTo: 4700, hover: 5200, press: 5600, saved: 6400 };
export const PASSWORD_SCENE_MS = 8400;

const RULES = [
  { key: "minLength", label: "At least 8 characters long", test: (p) => p.length >= 8 },
  { key: "hasUpper", label: "At least one uppercase letter (A-Z)", test: (p) => /[A-Z]/.test(p) },
  { key: "hasLower", label: "At least one lowercase letter (a-z)", test: (p) => /[a-z]/.test(p) },
  { key: "hasNumber", label: "At least one number (0-9)", test: (p) => /\d/.test(p) },
  { key: "hasSpecial", label: "At least one special symbol (!@#$%^&*)", test: (p) => /[!@#$%^&*]/.test(p) },
];
const LEVELS = [
  { label: "Weak", bar: "bg-rose-500", text: "text-rose-600" },
  { label: "Fair", bar: "bg-amber-500", text: "text-amber-600" },
  { label: "Good", bar: "bg-sky-500", text: "text-sky-600" },
  { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-600" },
];

const strengthOf = (p, c) => {
  const score = Number(c.minLength) + Number(c.hasUpper && c.hasLower) + Number(c.hasNumber) + Number(c.hasSpecial);
  return { score: Math.max(1, score), ...LEVELS[Math.max(1, score) - 1] };
};

function Strength({ password }) {
  const c = Object.fromEntries(RULES.map((r) => [r.key, r.test(password)]));
  const s = strengthOf(password, c);
  return (
    <div className="space-y-2 pt-1">
      <div className="flex items-center justify-between text-[11.5px]">
        <span className="font-medium text-gray-500">Password strength</span>
        <span className={`font-semibold ${s.text}`}>{s.label}</span>
      </div>
      <div className="grid h-1.5 w-full grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className={`h-full rounded-full transition-all duration-300 ${s.score >= n ? s.bar : "bg-gray-100"}`} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 rounded-xl border border-slate-300 bg-slate-50/80 p-2.5 text-[10.5px]">
        {RULES.map((r) => (
          <div key={r.key} className={`flex items-center gap-1.5 transition-colors ${c[r.key] ? "font-medium text-emerald-700" : "text-gray-400"}`}>
            <Icon icon={c[r.key] ? "mdi:check-circle" : "mdi:circle-outline"} className="shrink-0 text-[13px]" />
            <span>{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PasswordPanel({ t }) {
  const saved = t >= AT.saved;
  const saving = t >= AT.press && !saved;
  const oldDots = saved ? 0 : Math.round(span(t, AT.old, AT.newFrom - 200) * OLD_LEN);
  const typed = saved ? 0 : Math.round(span(t, AT.newFrom, AT.newTo) * NEW_PASSWORD.length);
  const confirm = saved ? 0 : Math.round(span(t, AT.confirmFrom, AT.confirmTo) * NEW_PASSWORD.length);
  const newFocus = t >= AT.newFrom && t < AT.confirmFrom - 100;
  const matched = confirm === NEW_PASSWORD.length;
  const ready = matched && !saved;

  return (
    <PanelCard icon="mdi:key" tint="border-blue-100/70 bg-blue-50 text-[#0078d4]" title="Change Password" help="Update your password regularly to maintain high account security.">
      <div className="space-y-4 p-4">
        <FormField label="Current Password" icon="mdi:key-outline" dots={oldDots} placeholder="Enter your current password" focus={t < AT.newFrom && !saved} />
        <div className="space-y-2">
          <FormField label="New Password" icon="mdi:lock-outline" dots={typed} placeholder="Enter a new password" focus={newFocus} />
          {newFocus && typed ? <Strength password={NEW_PASSWORD.slice(0, typed)} /> : null}
        </div>
        <FormField
          label="Confirm New Password"
          icon="mdi:lock-check-outline"
          dots={confirm}
          placeholder="Confirm your new password"
          focus={t >= AT.confirmFrom && !matched && !saved}
          ok={matched}
          chip={matched ? "Passwords match" : null}
        />
        <div className="flex items-start gap-2.5 rounded-xl border border-[#0078d4] bg-sky-50 px-3 py-2 ring-1 ring-[#0078d4]">
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#0078d4] text-white">
            <Icon icon="mdi:check" className="text-[12px]" />
          </span>
          <span className="min-w-0">
            <span className="block text-[12px] font-medium text-slate-800">Stay signed in everywhere</span>
            <span className="mt-0.5 block text-[10.5px] leading-snug text-slate-500">Only change the password. You stay signed in on all devices.</span>
          </span>
        </div>
        {saved ? <Notice>Password changed successfully!</Notice> : null}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-3">
          <p className="text-[10.5px] text-gray-400">Account protected with encrypted credentials</p>
          <div className="flex items-center gap-2">
            <ActionButton tone="outline" disabled={!oldDots && !typed}>
              Cancel
            </ActionButton>
            <ActionButton hotNow={t >= AT.hover && t < AT.press} disabled={!ready && !saving} busy={saving}>
              {saving ? "Updating Password..." : "Update"}
            </ActionButton>
          </div>
        </div>
      </div>
    </PanelCard>
  );
}
