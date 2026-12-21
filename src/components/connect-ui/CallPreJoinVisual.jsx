import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Av, useShown } from "./ConnectBento";
import { HF_EASE } from "./tokens";

export const SELF = "Priya Shah";
export const CALLER = "Sneha Pillai";

const BLUE = "#0078d4";
const MIC = "Headset Microphone (Jabra Evolve2 65)";
const SPEAKER = "Headphones (Jabra Evolve2 65)";
const CAMERAS = ["Integrated Webcam", "Logitech BRIO"];

const RAIL = [
  { label: "Chat", icon: "lucide:messages-square", tone: "#7DD3FC", active: true },
  { label: "Activity", icon: "mdi:bell-ring-outline", tone: "#60A5FA" },
  { label: "Files", icon: "codicon:files", tone: "#F59E0B" },
  { label: "Calls", icon: "mdi:phone-log-outline", tone: "#F97316", calls: true },
  { label: "Meetings", icon: "mdi:video-outline", tone: "#A78BFA" },
  { label: "To-dos", icon: "mdi:checkbox-marked-circle-outline", tone: "#22C55E" },
];
const CHATS = [
  { name: CALLER, last: "Got a minute for the release notes?", time: "10:41" },
  { name: "Rohan Desai", last: "Pushed the fix to staging", time: "10:12" },
  { name: "Meera Iyer", last: "Thanks! 🙌", time: "09:58" },
  { name: "Aarav Sharma", last: "See you at standup", time: "Mon" },
];

const TICK = 100;
const CYCLE = 9000;
const OPEN = 1500;
const HOVER = 2300;
const PICKED = 3000;
const TEST = 4200;
const MUTE = 5200;
const PRESS = 6600;
const CLOSE = 8300;
const STILL = 4000;

/** Milliseconds since `on` became true (paused while off), ticking every 100 ms. */
export function useLoopClock(on) {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    if (!on) return undefined;
    const id = setInterval(() => setMs((m) => m + TICK), TICK);
    return () => clearInterval(id);
  }, [on]);
  return ms;
}

/** The Connect window behind the modal: rail, chat list and the open DM with the caller. */
export function AppBackdrop({ ringing = false, missed = 0, header = null, children = null }) {
  const ring = (name) =>
    ringing && name === CALLER ? (
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#0078d4]/50 motion-reduce:animate-none" />
    ) : null;
  return (
    <div className="absolute inset-0 flex overflow-hidden bg-white" aria-hidden>
      <div className="flex w-[64px] shrink-0 flex-col gap-1 px-1.5 py-2.5" style={{ background: "linear-gradient(180deg, #1a2642 0%, #152038 50%, #111a30 100%)" }}>
        {RAIL.map((r) => (
          <span key={r.label} className={`flex h-[50px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl ${r.active ? "bg-[rgba(0,120,212,0.28)] shadow-[inset_0_0_0_1px_rgba(56,189,248,0.4)]" : ""}`}>
            <span className="relative flex">
              <Icon icon={r.icon} className="text-[19px]" style={{ color: r.tone }} />
              {r.calls && missed ? (
                <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9.5px] font-bold leading-none text-white ring-[1.5px] ring-[#1a2642]">
                  {missed}
                </span>
              ) : null}
            </span>
            <span className="text-[10px] font-medium leading-tight text-white/90">{r.label}</span>
          </span>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="relative z-10 flex h-12 shrink-0 items-center gap-3 border-b border-gray-200 px-3">
          <span className="flex h-8 w-[260px] items-center gap-2 rounded-xl border border-gray-200 bg-slate-50 px-2.5 text-[11.5px] text-slate-400">
            <Icon icon="mdi:magnify" className="text-[15px]" />
            Search messages, files, people, menus…
          </span>
          <span className="ml-auto flex items-center gap-2.5">
            {header}
            <Av name={SELF} size="h-8 w-8 text-[13px]" />
          </span>
        </div>

        <div className="flex min-h-0 flex-1">
          <ul className="w-[200px] shrink-0 space-y-0.5 border-r border-gray-200 bg-slate-50/70 p-2">
            {CHATS.map((c, i) => (
              <li key={c.name} className={`flex items-center gap-2 rounded-xl px-2 py-2 ${i ? "" : "bg-[#deeefa]"}`}>
                <span className="relative flex">
                  {ring(c.name)}
                  <Av name={c.name} size="relative h-8 w-8 text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-1">
                    <span className="truncate text-[12px] font-semibold text-slate-800">{c.name}</span>
                    <span className="shrink-0 text-[9.5px] text-slate-400">{c.time}</span>
                  </span>
                  <span className="block truncate text-[10.5px] text-slate-500">{c.last}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="flex min-w-0 flex-1 flex-col bg-[#f7f9fc]">
            <div className="flex h-12 shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-3">
              <span className="relative flex">
                {ring(CALLER)}
                <Av name={CALLER} size="relative h-8 w-8 text-[13px]" />
              </span>
              <span className="text-[13px] font-semibold text-slate-900">{CALLER}</span>
              <span className="ml-auto flex items-center gap-1 text-slate-500">
                <Icon icon="mdi:headphones" className="text-[18px]" />
                <Icon icon="mdi:video-outline" className="text-[18px]" />
              </span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-4 py-3">
              <p className="max-w-[78%] self-start rounded-xl rounded-bl-md border border-gray-200 bg-white px-3 py-2 text-[12px] text-gray-800">
                Morning! Got a minute for the release notes?
              </p>
              <p className="max-w-[78%] self-end rounded-xl rounded-br-md bg-[#0078d4] px-3 py-2 text-[12px] text-white">Sure, give me a sec 👍</p>
              {children}
            </div>
            <div className="mx-3 mb-3 flex h-10 shrink-0 items-center rounded-xl border border-gray-200 bg-white px-3 text-[12px] text-slate-400">
              Type a message
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The dimmed, blurred layer the real pre-join modal sits on (backdrop clicks never close it). */
export function ModalLayer({ open, reduce, children }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="layer"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 z-30 bg-black/75 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            initial={reduce ? false : { scale: 0.96, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: HF_EASE }}
            className="flex h-full w-full items-center justify-center"
          >
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ControlButton({ icon, label, danger = false }) {
  return (
    <span className="inline-flex w-[68px] flex-col items-center gap-1">
      <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full shadow-md transition-colors duration-200 ${danger ? "bg-[#ea4335] text-white" : "bg-white text-[#0078d4]"}`}>
        <Icon icon={icon} className="text-[20px]" />
      </span>
      <span className="text-[10px] font-medium leading-tight text-white">{label}</span>
    </span>
  );
}

function DevicePicker({ icon, label, value, options = [], open = false, hover = null }) {
  return (
    <div className="relative min-w-0">
      <span className="mb-1.5 block text-[11px] font-medium text-[#939393]">{label}</span>
      <span className={`flex items-center gap-2 rounded-xl border bg-white px-2.5 py-2 transition-shadow duration-200 ${open ? "border-[#0078d4] ring-2 ring-[#0078d4]/15" : "border-gray-200"}`}>
        <Icon icon={icon} className="shrink-0 text-[16px] text-[#0078d4]" />
        <span className="min-w-0 flex-1 truncate text-[12.5px] text-gray-800">{value}</span>
        <Icon icon={open ? "mdi:chevron-up" : "mdi:chevron-down"} className="shrink-0 text-[16px] text-[#939393]" />
      </span>
      <AnimatePresence>
        {open ? (
          <motion.ul
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-full left-0 z-20 mb-1.5 w-full min-w-[200px] rounded-2xl border border-gray-200 bg-white py-1.5 shadow-xl"
          >
            {options.map((o) => {
              const active = o === value;
              return (
                <li
                  key={o}
                  className={`flex items-center gap-2 px-3 py-2 text-[11px] transition-colors duration-150 ${
                    active ? "bg-blue-50 font-bold text-[#0078d4]" : o === hover ? "bg-sky-50 text-gray-700" : "text-gray-700"
                  }`}
                >
                  <Icon icon={active ? "mdi:check-bold" : icon} className="shrink-0 text-[15px] text-sky-600" />
                  <span className="min-w-0 flex-1 leading-snug">{o}</span>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function WebcamFeed() {
  return (
    <span className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#efe9e2] to-[#d9cfc4]">
      <span className="absolute left-[7%] top-[11%] h-[38%] w-[24%] rounded-sm border-2 border-[#f8fafc] bg-gradient-to-br from-[#e0f2fe] to-[#bae6fd]" />
      <span className="absolute right-[6%] top-[33%] h-[3px] w-[22%] rounded bg-[#a8977f]" />
      <span className="absolute bottom-[10%] right-[4%] h-[46%] w-[30%] rounded-full bg-[#fff7ed]/70 blur-md" />
      <span className="absolute bottom-[30%] left-1/2 h-[54%] w-[25%] -translate-x-1/2 rounded-t-full rounded-b-[40%] bg-[#2b1b14]" />
      <span className="absolute bottom-0 left-1/2 h-[30%] w-[50%] -translate-x-1/2 rounded-t-full bg-[#1e3a5f]" />
      <span className="absolute bottom-[24%] left-1/2 h-[12%] w-[9%] -translate-x-1/2 bg-[#e3a888]" />
      <span className="absolute bottom-[33%] left-1/2 h-[40%] w-[17%] -translate-x-1/2 rounded-[50%] bg-[#f2c2a3]" />
    </span>
  );
}

function Preview({ s }) {
  const ringScale = s.level > 0.06 && !s.cameraOn ? 1 + Math.min(s.level, 0.5) * 0.28 : 1;
  return (
    <div className="relative flex min-h-0 flex-[1_1_280px] flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-[#0078d4] via-[#005a9e] to-[#003d6b] px-4 pb-4 pt-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.14),transparent_55%)]" />
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        {s.cameraOn ? (
          <div className="relative aspect-video h-full max-h-[170px] overflow-hidden rounded-xl bg-black/40 shadow-lg ring-2 ring-white/20">
            {s.starting ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="relative">
                  <Av name={SELF} size="h-16 w-16 text-[22px] opacity-90 shadow-lg" />
                  <span className="absolute -inset-1.5 animate-spin rounded-full border-2 border-white/25 border-t-white" />
                </span>
                <span className="text-[11px] font-medium text-white">Starting camera…</span>
              </div>
            ) : (
              <WebcamFeed />
            )}
          </div>
        ) : (
          <span style={{ transform: `scale(${ringScale})`, transition: `transform ${TICK}ms linear` }}>
            <Av name={SELF} size="h-[104px] w-[104px] text-[30px] shadow-lg" />
          </span>
        )}
      </div>
      <div className="relative mt-3 flex shrink-0 items-start justify-center gap-2">
        <ControlButton
          danger={s.muted}
          icon={s.muted ? "material-symbols:mic-off-rounded" : "material-symbols:mic-rounded"}
          label={s.muted ? "Join muted" : "Mic on"}
        />
        <ControlButton
          danger={!s.cameraOn}
          icon={s.cameraOn ? "material-symbols:videocam-rounded" : "material-symbols:videocam-off-rounded"}
          label={s.cameraOn ? "Cam on" : "Cam off"}
        />
        <ControlButton icon={s.testing ? "mdi:volume-high" : "mdi:volume-medium"} label={s.testing ? "Playing…" : "Speaker"} />
        <ControlButton icon="mdi:image-filter-center-focus" label="Effects" />
      </div>
    </div>
  );
}

const IDLE = { level: 0, camera: CAMERAS[0], cameraOn: false, muted: false };

/** The real pre-join modal (HuddlePreviewModal): preview, Mic / Cam / Speaker / Effects, three device pickers, Decline + join. */
export function PreJoinModal({ heading, action, s = IDLE }) {
  return (
    <div role="dialog" aria-label={heading} className="flex max-h-full w-[600px] max-w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
      <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-200 px-5 py-3">
        <div className="min-w-0">
          <p className="truncate text-[16px] font-semibold" style={{ color: BLUE }}>{heading}</p>
          <p className="mt-0.5 text-[12.5px] text-[#939393]">Preview camera &amp; test audio before you join</p>
        </div>
        <span className="shrink-0 rounded-lg p-1 text-[#939393]">
          <Icon icon="mdi:close" className="text-[19px]" />
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 px-5 py-4">
        <Preview s={s} />
        <div className="grid shrink-0 grid-cols-3 gap-3">
          <DevicePicker icon="mdi:microphone" label="Microphone" value={MIC} />
          <DevicePicker icon="mdi:video" label="Camera" value={s.camera} options={CAMERAS} open={s.picker} hover={s.hover} />
          <DevicePicker icon="mdi:volume-high" label="Speaker" value={SPEAKER} />
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-2 border-t border-gray-200">
        <span className="flex flex-col items-center gap-1 bg-white py-3 text-[13px] font-medium text-red-500">
          <Icon icon="mdi:close" className="text-[19px]" />
          Decline
        </span>
        <span className={`flex flex-col items-center gap-1 py-3 text-[13px] font-semibold text-white transition-colors duration-200 ${s.pressed ? "bg-[#0060ad]" : "bg-[#0078d4]"} ${s.busy ? "opacity-50" : ""}`}>
          <Icon icon="mdi:headphones" className="text-[19px]" />
          {s.busy ? "Connecting…" : action}
        </span>
      </div>
    </div>
  );
}

const prejoinAt = (t) => {
  const cameraOn = t >= PICKED;
  return {
    level: t < PRESS && t % 3000 < 1800 ? 0.16 + 0.3 * Math.abs(Math.sin(t / 130)) : 0,
    picker: t >= OPEN && t < PICKED,
    hover: t >= HOVER ? CAMERAS[1] : null,
    camera: CAMERAS[cameraOn ? 1 : 0],
    cameraOn,
    starting: cameraOn && t < PICKED + 700,
    testing: t >= TEST && t < TEST + 600,
    muted: t >= MUTE,
    pressed: t >= PRESS,
    busy: t >= PRESS + 300,
  };
};

/** Pre-join check: the mic is heard, a new camera is picked (it turns on), speaker test, join muted, then Connect. */
export function CallPreJoinVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;

  return (
    <div ref={ref} className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.7)]">
      <AppBackdrop />
      <ModalLayer open={show && t < CLOSE} reduce={reduce}>
        <PreJoinModal heading={`Start Connect with ${CALLER}`} action="Connect" s={prejoinAt(t)} />
      </ModalLayer>
    </div>
  );
}
