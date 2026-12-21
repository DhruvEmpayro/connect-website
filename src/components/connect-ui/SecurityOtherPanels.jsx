import { Icon } from "@iconify/react";
import { ActionButton, FormField, Notice, PanelCard } from "./SecurityParts";
import { Switch } from "./SettingsSwitch";
import { span } from "./inkPath";

/* The Desktop PIN, Devices and Two-Factor Policy panels of Settings → Security. */

const between = (t, a, b) => t >= a && t < b;

/* ── Desktop PIN ── */
const PIN = { old: 300, newFrom: 1400, newTo: 2400, confirmFrom: 2700, confirmTo: 3700, hover: 4200, press: 4600, saved: 5300 };
export const PIN_SCENE_MS = 7200;

export function PinPanel({ t }) {
  const saved = t >= PIN.saved;
  const saving = t >= PIN.press && !saved;
  const oldDots = saved ? 0 : Math.round(span(t, PIN.old, PIN.newFrom - 200) * 11);
  const newDots = saved ? 0 : Math.round(span(t, PIN.newFrom, PIN.newTo) * 6);
  const confirmDots = saved ? 0 : Math.round(span(t, PIN.confirmFrom, PIN.confirmTo) * 6);
  return (
    <PanelCard icon="mdi:dialpad" tint="border-violet-100 bg-violet-50 text-violet-700" title="Set PIN" help="You can set a 6-digit PIN for faster, secure sign-in on this device.">
      <div className="space-y-4 p-4">
        <FormField label="Current Password" icon="mdi:key-outline" dots={oldDots} placeholder="Enter current password" focus={t < PIN.newFrom} required={false} />
        <FormField label="New PIN" icon="mdi:dialpad" dots={newDots} placeholder="Enter 6-digit PIN" focus={between(t, PIN.newFrom, PIN.confirmFrom - 100)} required={false} />
        <FormField label="Confirm PIN" icon="mdi:dialpad" dots={confirmDots} placeholder="Confirm 6-digit PIN" focus={between(t, PIN.confirmFrom, PIN.hover)} required={false} />
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="min-w-0 space-y-0.5">
            <span className="text-[12px] font-semibold text-gray-800">Prefer PIN on Device Startup</span>
            <p className="text-[10.5px] text-gray-500">The desktop app opens on PIN sign-in.</p>
          </div>
          <Switch on label="Prefer PIN on device startup" />
        </div>
        {saved ? <Notice>PIN saved. Sign out and open the desktop app again — you will see Sign in with PIN on this device.</Notice> : null}
        <div className="flex justify-end">
          <ActionButton hotNow={between(t, PIN.hover, PIN.press)} busy={saving}>
            {saving ? "Saving PIN..." : "Set PIN"}
          </ActionButton>
        </div>
      </div>
    </PanelCard>
  );
}

/* ── Devices ── */
const GROUPS = [
  { kind: "Mobile app", icon: "mdi:cellphone", tint: "bg-emerald-50 text-emerald-700 ring-emerald-100", items: [{ id: "ip", name: "iPhone 15 Pro", sub: "2 h ago · Signed in 19 Dec 2026, 8:40 AM · 49.36.112.8" }] },
  { kind: "Desktop app", icon: "mdi:monitor", tint: "bg-violet-50 text-violet-700 ring-violet-100", items: [{ id: "win", name: "Windows · Empayro Connect", current: true, sub: "Signed in 21 Dec 2026, 9:02 AM · 103.21.60.4" }] },
  { kind: "Website", icon: "mdi:web", tint: "bg-sky-50 text-sky-700 ring-sky-100", items: [{ id: "web", name: "Chrome on macOS", sub: "3 days ago · Signed in 18 Dec 2026, 6:25 PM · 182.72.9.14", unknown: true }] },
];
export const DEVICES_SCENE_MS = 7600;
export const DEVICE_AT = { hover: 1500, modal: 2300, confirm: 3600, busy: 4000, gone: 4700 };

export function DevicesPanel({ t }) {
  const gone = t >= DEVICE_AT.gone;
  const groups = GROUPS.map((g) => ({ ...g, items: g.items.filter((d) => !(gone && d.unknown)) })).filter((g) => g.items.length);
  const count = groups.reduce((n, g) => n + g.items.length, 0);
  const others = count - 1;
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold text-slate-900">Where you&apos;re signed in</h3>
          <p className="mt-0.5 text-[11.5px] text-slate-500">{count} devices signed in to Connect. Sign out any you don&apos;t recognise.</p>
        </div>
        {others ? (
          <ActionButton tone="lightRed">
            <Icon icon="mdi:logout-variant" className="text-[15px]" />
            Sign out all other devices
          </ActionButton>
        ) : null}
      </div>
      {groups.map((g) => (
        <section key={g.kind}>
          <p className="mb-2 flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">
            <Icon icon={g.icon} className="text-[14px]" />
            {g.kind} · {g.items.length}
          </p>
          <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {g.items.map((d) => (
              <li key={d.id} className="flex items-center gap-3 px-3 py-3">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${g.tint}`}>
                  <Icon icon={g.icon} className="text-[20px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate text-[13px] font-semibold text-slate-900">{d.name}</span>
                    {d.current ? <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-700 ring-1 ring-emerald-200">This device</span> : null}
                  </span>
                  <span className="mt-0.5 block truncate text-[10.5px] text-slate-500">
                    {d.current ? <span className="font-medium text-emerald-600">Active now</span> : null}
                    {d.current ? " · " : ""}
                    {d.sub}
                  </span>
                </span>
                {!d.current ? (
                  <span
                    className={`shrink-0 rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition-all duration-200 ${
                      d.unknown && between(t, DEVICE_AT.hover, DEVICE_AT.modal)
                        ? "scale-105 border-rose-200 bg-rose-50 text-rose-700 ring-2 ring-rose-200"
                        : "border-slate-200 text-slate-700"
                    }`}
                  >
                    Sign out
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function SignOutDialogBody() {
  return <p className="text-[12.5px] leading-relaxed text-slate-600">Chrome on macOS will be signed out of Connect right away and will need to sign in again.</p>;
}

/* ── Two-Factor Policy ── */
export const TFA = { hoverRequired: 1400, required: 2000, preset: 3300, hoverSave: 4500, saving: 5000, saved: 5800 };
export const TFA_SCENE_MS = 7800;
const POLICIES = [
  { id: "disabled", label: "Disabled", hint: "Password login only — no authenticator step.", icon: "mdi:shield-off-outline", tint: "bg-slate-100 text-slate-500" },
  { id: "required", label: "Required", hint: "Every user must enroll and verify after password sign-in.", icon: "mdi:shield-lock", tint: "bg-sky-50 text-sky-700" },
];

function Heading({ icon, title, help }) {
  return (
    <div className="flex items-center gap-2.5 pb-1">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-200/60 bg-sky-50 text-[#0078d4] shadow-2xs">
        <Icon icon={icon} className="text-[18px]" />
      </span>
      <div>
        <h4 className="text-[13px] font-bold text-slate-800">{title}</h4>
        <p className="text-[10.5px] font-normal text-slate-500">{help}</p>
      </div>
    </div>
  );
}

export function TwoFactorPanel({ t }) {
  const mode = t >= TFA.required ? "required" : "disabled";
  const days = t >= TFA.preset ? 60 : 30;
  const dirty = t >= TFA.required && t < TFA.saved;
  const saving = between(t, TFA.saving, TFA.saved);
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <Heading icon="mdi:shield-check" title="Organization Enforcement" help="Choose the mandatory authentication level for all accounts" />
        {POLICIES.map((p) => {
          const on = mode === p.id;
          const hovered = p.id === "required" && between(t, TFA.hoverRequired, TFA.required);
          return (
            <div
              key={p.id}
              className={`relative flex items-start gap-3 rounded-xl border p-3 transition-all duration-200 ${
                on ? "border-sky-400 bg-sky-50/70 shadow-xs ring-1 ring-sky-400/35" : "border-slate-300 bg-white"
              } ${hovered ? "border-slate-400 bg-slate-50" : ""}`}
            >
              <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${on ? "bg-[#0078d4] text-white shadow-xs" : p.tint}`}>
                <Icon icon={p.icon} className="text-[20px]" />
              </span>
              <span className="min-w-0 flex-1 pr-6">
                <span className="block text-[13px] font-bold text-slate-900">{p.label}</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-slate-500">{p.hint}</span>
              </span>
              <span className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${on ? "border-[#0078d4] bg-[#0078d4] text-white" : "border-slate-300 bg-white text-transparent"}`}>
                <Icon icon="mdi:check" className="text-[14px]" />
              </span>
            </div>
          );
        })}
      </div>
      <div className="space-y-3 border-t border-slate-200 pt-4">
        <Heading icon="mdi:laptop" title="Trusted Device Duration" help="Control how frequently verified devices must re-authenticate" />
        <div className={`space-y-2 transition-opacity duration-300 ${mode === "required" ? "" : "opacity-50"}`}>
          <span className="block text-[11.5px] font-bold text-slate-700">Trust Window (Days)</span>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-24 items-center rounded-xl border border-slate-300 bg-slate-50/50 px-3 text-[13px] font-bold text-slate-800">{days}</span>
            <span className="text-[11px] font-semibold text-slate-500">Days (1–365)</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[7, 15, 30, 60, 90].map((d) => (
              <span key={d} className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all ${days === d ? "bg-[#0078d4] text-white shadow-2xs" : "bg-slate-100 text-slate-700"}`}>
                {d} Days
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-[10.5px] text-slate-500">
          <Icon icon="mdi:shield-alert-outline" className="shrink-0 text-[16px] text-sky-600" />
          Changing policy immediately applies to the next employee sign-in session.
        </div>
      </div>
      <div className="flex justify-end border-t border-slate-200 pt-3">
        <ActionButton hotNow={between(t, TFA.hoverSave, TFA.saving)} disabled={!dirty} busy={saving}>
          {saving ? (
            "Saving…"
          ) : (
            <>
              <Icon icon="mdi:shield-check-outline" className="text-[15px]" />
              Save 2FA Policy
            </>
          )}
        </ActionButton>
      </div>
    </div>
  );
}
