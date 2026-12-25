import { Icon } from "@iconify/react";
import { E2E_RELEASED, PLAN_BILLING_RELEASED } from "@/config/release";

/* Pieces of Settings → Security in the Connect app, drawn after ChatSettingsWorkspace, SecuritySettingsSection, ChangePassword and SetNewPin in Connect-Frontend. */

export const SECTIONS = [
  { id: "password", label: "Change Password", subtitle: "Update your sign-in password", icon: "mdi:key" },
  { id: "pin", label: "Desktop PIN", subtitle: "Faster sign-in on this device", icon: "mdi:dialpad" },
  { id: "privacy", label: "Privacy", subtitle: "Message text in notifications", icon: "mdi:eye-off-outline" },
  { id: "general", label: "General", subtitle: "Week start, do not disturb", icon: "mdi:cog-outline" },
  { id: "devices", label: "Devices", subtitle: "Where you're signed in", icon: "mdi:devices" },
  ...(E2E_RELEASED ? [{ id: "backup", label: "Chat Backup", subtitle: "Restore your messages on any device", icon: "mdi:cloud-lock-outline" }] : []),
  { id: "2fa", label: "Two-Factor Policy", subtitle: "Organization 2FA & trusted devices", icon: "mdi:shield-lock-outline" },
];

const TABS = [
  { id: "profile", label: "Profile", icon: "mdi:account-outline" },
  { id: "status", label: "Availability & Status", icon: "mdi:account-badge-outline" },
  { id: "appearance", label: "Appearance & Wallpaper", icon: "mdi:palette-outline" },
  { id: "security", label: "General Settings", icon: "mdi:shield-lock-outline" },
  { id: "permissions", label: "Member Permissions", icon: "mdi:shield-account-outline" },
  { id: "policies", label: "Message Policies", icon: "mdi:tune-variant" },
  { id: "platform-access", label: "Device & Platform Access", icon: "mdi:devices" },
  ...(PLAN_BILLING_RELEASED ? [{ id: "plan", label: "Plan & Billing", icon: "mdi:package-variant-closed" }] : []),
];
const BRAND = "linear-gradient(135deg, #0078d4, #005a9e)";
const hot = "scale-105 ring-2 ring-[#0078d4]/40";

/** The strip is scrolled to its end when one of the admin tabs is open. */
export function PillTabs({ active = "security" }) {
  const atEnd = TABS.findIndex((t) => t.id === active) > 3;
  return (
    <div className="relative shrink-0 overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
      <div className={`flex ${atEnd ? "justify-end" : ""}`}>
        <div className="flex w-max shrink-0 items-center gap-2.5">
          {TABS.map((tab) => {
            const on = tab.id === active;
            return (
              <span
                key={tab.id}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium ${
                  on ? "border-transparent text-white shadow-sm" : "border-gray-300 bg-white text-slate-800"
                }`}
                style={on ? { background: BRAND } : undefined}
              >
                <Icon icon={tab.icon} className="text-[15px]" />
                {tab.label}
              </span>
            );
          })}
        </div>
      </div>
      <span
        className={`absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm ${atEnd ? "left-1.5" : "right-1.5"}`}
      >
        <Icon icon={atEnd ? "mdi:chevron-left" : "mdi:chevron-right"} className="text-[20px]" />
      </span>
    </div>
  );
}

export function SectionHeader({ title = "General Settings", subtitle = "Password, privacy, week start, do not disturb & 2FA", menu = true, action = null }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 border-b border-slate-200 px-4 py-3">
      {menu ? (
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600">
          <Icon icon="mdi:menu" className="text-[20px]" />
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-[16px] font-semibold leading-snug tracking-tight text-slate-900">{title}</h3>
        <p className="mt-0.5 truncate text-[11.5px] leading-snug text-slate-500">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function NavRail({ active, hotId }) {
  return (
    <nav aria-label="Security sections" className="shrink-0 border-r border-slate-300" style={{ width: 226 }}>
      <ul className="flex flex-col gap-1.5 pr-2">
        {SECTIONS.map((s) => {
          const on = s.id === active;
          return (
            <li
              key={s.id}
              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-all duration-200 ${
                on ? "border-sky-300 bg-sky-50 font-semibold text-[#0078d4] shadow-xs ring-1 ring-sky-200/60" : "border-slate-300 bg-white text-slate-700"
              } ${hotId === s.id ? hot : ""}`}
            >
              <Icon icon={s.icon} className="shrink-0 text-[18px]" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-semibold">{s.label}</span>
                <span className="block truncate text-[10.5px] font-normal text-slate-400">{s.subtitle}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** The bordered card that heads every panel: a tinted icon, a title and a line of help. */
export function PanelCard({ icon, tint, title, help, children, maxWidth }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm" style={{ maxWidth }}>
      <div className="flex items-start gap-3 border-b border-slate-200 p-4" style={{ background: "linear-gradient(to right, rgba(248,250,252,0.7), #fff)" }}>
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tint}`}>
          <Icon icon={icon} className="text-[22px]" />
        </span>
        <div className="min-w-0">
          <h2 className="text-[15px] font-bold tracking-tight text-gray-900">{title}</h2>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-gray-500">{help}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

/** A labelled input as in ChangePassword / SetNewPin: left icon, masked value, eye button. */
export function FormField({ label, icon, dots = 0, placeholder, focus = false, ok = false, chip = null, required = true }) {
  const ring = ok ? "border-emerald-400 ring-1 ring-emerald-100" : focus ? "border-[#0078d4] ring-2 ring-[#0078d4]/15" : "border-slate-300";
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="block text-[12px] font-semibold text-gray-700">
          {label} {required ? <span className="text-red-500">*</span> : null}
        </span>
        {chip ? (
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10.5px] font-medium text-emerald-600">
            <Icon icon="mdi:check" className="text-xs" /> {chip}
          </span>
        ) : null}
      </div>
      <div className={`flex h-10 items-center rounded-xl border bg-white transition-all duration-200 ${ring}`}>
        <span className="flex w-10 shrink-0 justify-center text-gray-400">
          <Icon icon={icon} className="text-[18px]" />
        </span>
        <span className="min-w-0 flex-1 truncate text-[13px] text-gray-800">
          {dots ? <span style={{ letterSpacing: "0.12em" }}>{"•".repeat(dots)}</span> : <span className="text-gray-400">{placeholder}</span>}
          {focus ? <span className="ml-px inline-block h-[15px] w-px translate-y-[3px] animate-pulse bg-slate-700" /> : null}
        </span>
        <span className="flex w-10 shrink-0 justify-center text-gray-400">
          <Icon icon="mdi:eye-outline" className="text-[18px]" />
        </span>
      </div>
    </div>
  );
}

export function ActionButton({ children, tone = "primary", hotNow = false, disabled = false, busy = false, wide = false }) {
  const tones = {
    primary: "bg-[#0078d4] text-white shadow-xs",
    outline: "border border-gray-300 bg-white text-gray-700",
    lightRed: "border border-rose-200 bg-rose-50 text-rose-700",
  };
  return (
    <span
      className={`inline-flex h-[34px] items-center justify-center gap-1.5 rounded-md px-3.5 text-[12.5px] font-medium transition-all duration-200 ${tones[tone]} ${
        disabled ? "opacity-50" : ""
      } ${wide ? "w-full" : ""} ${hotNow ? hot : ""}`}
    >
      {busy ? <span className="h-3 w-3 animate-spin rounded-full border-2 border-current/30 border-t-current" /> : null}
      {children}
    </span>
  );
}

export function Notice({ children }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-[11.5px] font-medium text-emerald-800">
      <Icon icon="mdi:check-circle" className="shrink-0 text-[18px] text-emerald-600" />
      <span>{children}</span>
    </div>
  );
}
