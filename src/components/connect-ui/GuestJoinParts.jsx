import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { avatarInitial } from "@/lib/avatar";
import { WebcamFeed } from "./CallPreJoinVisual";

/* Pieces of the public guest page (/meeting-join/:token) from Connect: invite, email code, camera check, waiting room. */

const BLUE = "bg-[#0078d4]";
export const GUEST = { name: "Ankit Verma", email: "cl***@acme.com" };
export const MEETING = {
  title: "Client demo · Acme",
  host: "Rohan Desai",
  when: "Mon, Dec 21, 2026 · 2:30 – 3:15 PM · 45 mins",
};

const CHIP = {
  active: { label: "Active Now", cls: "bg-emerald-50 text-emerald-700 ring-emerald-200/80", dot: "bg-emerald-500" },
  scheduled: { label: "Scheduled", cls: "bg-sky-50 text-sky-700 ring-sky-200/80", dot: "bg-sky-500" },
};

export function StatusChip({ status }) {
  const c = CHIP[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide ring-1 ${c.cls}`}>
      <span className="relative flex h-1.5 w-1.5">
        {status === "active" ? <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 ${c.dot}`} /> : null}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${c.dot}`} />
      </span>
      {c.label}
    </span>
  );
}

function MetaRow({ icon, children }) {
  return (
    <div className="flex items-center gap-2.5 px-3 py-2.5">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0078d4] ring-1 ring-sky-100">
        <Icon icon={icon} className="text-[14px]" />
      </span>
      <p className="min-w-0 flex-1 text-[11.5px] font-medium leading-snug text-slate-700">{children}</p>
    </div>
  );
}

/** Title, host and schedule of the invite; `compact` is the left-aligned version beside the camera check. */
export function InviteHeader({ status, compact = false }) {
  return (
    <header className={compact ? "text-left" : "text-center"}>
      <div className={`${compact ? "mb-2" : "mb-3"} flex ${compact ? "justify-start" : "justify-center"}`}>
        <StatusChip status={status} />
      </div>
      <h1 className={`font-semibold leading-snug text-slate-900 ${compact ? "text-[16px]" : "text-[19px]"}`}>{MEETING.title}</h1>
      <p className={`${compact ? "mt-1" : "mt-2"} text-[12px] text-slate-600`}>
        Hosted by <span className="font-semibold text-slate-800">{MEETING.host}</span>
      </p>
      <div className={`${compact ? "mt-2.5" : "mt-3.5"} overflow-hidden rounded-xl bg-slate-50/90 text-left ring-1 ring-slate-200/90`}>
        <MetaRow icon="mdi:calendar-clock">{MEETING.when}</MetaRow>
        {compact ? null : (
          <>
            <div className="mx-3 border-t border-slate-200/80" />
            <MetaRow icon="mdi:email-outline">
              Invitation sent to: <span className="font-semibold text-slate-900">{GUEST.email}</span>
            </MetaRow>
          </>
        )}
      </div>
    </header>
  );
}

export function GuestButton({ icon, children, pressed = false, busy = false }) {
  return (
    <span
      className={`flex h-10 w-full items-center justify-center gap-2 rounded-lg text-[12.5px] font-semibold text-white transition-colors duration-200 ${pressed ? "bg-[#0060ad]" : BLUE} ${busy ? "opacity-70" : ""}`}
    >
      {busy ? <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Icon icon={icon} className="text-[16px]" />}
      {children}
    </span>
  );
}

export function InviteStep({ pressed, sending }) {
  return (
    <div className="space-y-4">
      <InviteHeader status="scheduled" />
      <GuestButton icon="mdi:shield-check-outline" pressed={pressed} busy={sending}>
        {sending ? "Sending code…" : "Verify & Join Meeting"}
      </GuestButton>
      <p className="flex items-start justify-center gap-1.5 text-center text-[10.5px] leading-snug text-slate-500">
        <Icon icon="mdi:lock-outline" className="mt-px shrink-0 text-[13px] text-slate-400" />
        <span>We&apos;ll email a one-time code for security. Only the invited email can join.</span>
      </p>
    </div>
  );
}

export function OtpStep({ typed, code, verifying }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center text-center">
        <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0078d4]/10 text-[#0078d4]">
          <Icon icon="mdi:email-check-outline" className="text-[22px]" />
        </span>
        <h2 className="text-[15px] font-semibold text-slate-900">Check your email</h2>
        <p className="mt-1 max-w-[300px] text-[11px] leading-relaxed text-slate-500">
          We sent a 6-digit code to <span className="font-semibold text-slate-800">{GUEST.email}</span>. Enter it below to confirm your identity.
        </p>
      </div>
      <div className="flex justify-center gap-2">
        {code.split("").map((digit, i) => (
          <span
            key={i}
            className={`flex h-10 w-9 items-center justify-center rounded-xl border bg-white text-[18px] font-semibold text-slate-900 transition-colors duration-150 ${
              i < typed ? "border-[#0078d4]/60" : i === typed && !verifying ? "border-[#0078d4] ring-2 ring-[#0078d4]/20" : "border-slate-300"
            }`}
          >
            {i < typed ? digit : ""}
          </span>
        ))}
      </div>
      <div>
        <p className="text-[11.5px] font-medium text-slate-700">Your Display Name</p>
        <p className="mt-1 flex h-9 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-[12px] text-slate-700">{GUEST.name}</p>
        <p className="mt-1 text-[10px] text-slate-500">This name was set when you were invited and can’t be changed.</p>
      </div>
      <GuestButton icon="mdi:check" busy={verifying}>
        {verifying ? "Verifying…" : "Verify & continue"}
      </GuestButton>
      <p className="text-center text-[11px] text-slate-500">
        Didn&apos;t receive the code? <span className="font-semibold text-[#0078d4]">Resend OTP</span>
      </p>
    </div>
  );
}

function ToggleButton({ on, onIcon, offIcon }) {
  return (
    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md transition-colors duration-200 ${on ? "bg-emerald-500" : "bg-[#ea4335]"}`}>
      <Icon icon={on ? onIcon : offIcon} className="text-[19px]" />
    </span>
  );
}

const BARS = [0.55, 0.85, 1, 0.85, 0.55];

/** Your own camera / mic check: the tile with your name, the level bars, and the control row. */
export function CameraCheck({ cameraOn, level }) {
  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-[#0b2a45] shadow-lg ring-1 ring-black/10">
        {cameraOn ? (
          <WebcamFeed />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#005a9e] to-[#38bdf8] text-[22px] font-bold text-white ring-4 ring-white/10">
              {avatarInitial(GUEST.name)}
            </span>
          </span>
        )}
        <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-lg bg-black/55 px-2 py-1 text-[10.5px] font-medium text-white backdrop-blur-sm">
          <Icon icon="mdi:microphone" className="text-[12px]" />
          {GUEST.name} (Guest)
        </span>
        <span className="absolute right-2.5 top-2.5 inline-flex h-3.5 items-end gap-[2px]">
          {BARS.map((weight, i) => (
            <motion.span
              key={i}
              className={`w-[3px] rounded-full ${level > 0.08 ? "bg-emerald-400" : "bg-white/70"}`}
              animate={{ height: `${Math.max(18, Math.round(level * weight * 100))}%` }}
              transition={{ duration: 0.1 }}
            />
          ))}
        </span>
      </div>
      <div className="flex items-center justify-center gap-2.5">
        <ToggleButton on onIcon="mdi:microphone" offIcon="mdi:microphone-off" />
        <ToggleButton on={cameraOn} onIcon="mdi:video" offIcon="mdi:video-off" />
        {["mdi:image-filter-center-focus", "mdi:cog-outline"].map((icon) => (
          <span key={icon} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 shadow-md ring-1 ring-slate-200">
            <Icon icon={icon} className="text-[19px]" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function WaitingLobby() {
  return (
    <div className="rounded-xl border border-amber-200/90 bg-amber-50/80 px-3 py-2.5" role="status">
      <div className="flex items-start gap-2.5">
        <motion.span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white shadow-sm"
          animate={{ opacity: [1, 0.82, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon icon="mdi:account-clock-outline" className="text-[17px]" />
        </motion.span>
        <div className="min-w-0 flex-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-amber-800 ring-1 ring-amber-200/80">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-amber-500"
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
            Waiting for Host
          </span>
          <p className="mt-1 text-[11px] leading-snug text-slate-600">You&apos;ll join automatically when the host starts.</p>
          <span className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-800 underline underline-offset-2">
            <Icon icon="mdi:logout" className="text-[13px]" />
            Leave waiting room
          </span>
        </div>
      </div>
    </div>
  );
}
