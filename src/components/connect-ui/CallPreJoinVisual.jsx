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

/** The Connect chat behind the modal: the open DM with the caller, its header (Connect split button, bell, menu) and composer. */
export function AppBackdrop({ ringing = false, header = null, children = null }) {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[#f7f9fc]" aria-hidden>
      <div className="relative z-10 flex h-14 shrink-0 items-center gap-2.5 border-b border-gray-200 bg-white px-4">
        <span className="relative flex">
          {ringing ? <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#0078d4]/50 motion-reduce:animate-none" /> : null}
          <Av name={CALLER} size="relative h-9 w-9 text-[14px]" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[14px] font-semibold leading-tight text-slate-900">{CALLER}</span>
          <span className="flex items-center gap-1 text-[10.5px] leading-tight text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Active now
          </span>
        </span>
        <span className="ml-auto flex items-center gap-2">
          {header}
          <span className="flex h-8 items-stretch overflow-hidden rounded-lg border border-sky-200/80 bg-sky-50/80 text-sky-700">
            <span className="flex items-center gap-1.5 px-2.5 text-[12px] font-semibold">
              <Icon icon="mdi:headphones" className="text-[16px] text-sky-600" />
              Connect
            </span>
            <span className="my-1.5 w-px bg-sky-200/80" />
            <span className="flex w-9 items-center justify-center text-sky-600">
              <Icon icon="mdi:video" className="text-[17px]" />
            </span>
          </span>
          {["mdi:bell-outline", "mdi:dots-vertical"].map((i) => (
            <span key={i} className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-600">
              <Icon icon={i} className="text-[16px]" />
            </span>
          ))}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-5 py-4">
        <p className="max-w-[70%] self-start rounded-xl rounded-bl-md border border-gray-200 bg-white px-3.5 py-2.5 text-[12.5px] text-gray-800">
          Morning! Got a minute for the release notes?
        </p>
        <p className="max-w-[70%] self-end rounded-xl rounded-br-md bg-[#0078d4] px-3.5 py-2.5 text-[12.5px] text-white">Sure, give me a sec 👍</p>
        {children}
      </div>
      <div className="mx-4 mb-4 flex h-11 shrink-0 items-center rounded-xl border border-gray-200 bg-white px-3.5 text-[12.5px] text-slate-400">
        Type a message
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
          initial={reduce ? false : { backgroundColor: "rgba(0,0,0,0)" }}
          animate={{ backgroundColor: "rgba(0,0,0,0.75)" }}
          exit={{ backgroundColor: "rgba(0,0,0,0)", transition: { duration: 0.15 } }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 z-30 p-4"
        >
          <motion.div
            initial={reduce ? false : { scale: 0.96, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.35, ease: HF_EASE }}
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
    <span className="inline-flex w-[58px] flex-col items-center gap-0.5">
      <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full shadow-md transition-colors duration-200 ${danger ? "bg-[#ea4335] text-white" : "bg-white text-[#0078d4]"}`}>
        <Icon icon={icon} className="text-[16px]" />
      </span>
      <span className="text-[10px] font-medium leading-tight text-white">{label}</span>
    </span>
  );
}

function DevicePicker({ icon, label, value, options = [], open = false, hover = null }) {
  return (
    <div className="relative min-w-0">
      <span className="mb-1 block text-[10px] font-medium text-[#939393]">{label}</span>
      <span className={`flex items-center gap-1.5 rounded-lg border bg-white px-2 py-1.5 transition-shadow duration-200 ${open ? "border-[#0078d4] ring-2 ring-[#0078d4]/15" : "border-gray-200"}`}>
        <Icon icon={icon} className="shrink-0 text-[14px] text-[#0078d4]" />
        <span className="min-w-0 flex-1 truncate text-[10.5px] text-gray-800">{value}</span>
        <Icon icon={open ? "mdi:chevron-up" : "mdi:chevron-down"} className="shrink-0 text-[14px] text-[#939393]" />
      </span>
      <AnimatePresence>
        {open ? (
          <motion.ul
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-full left-0 z-20 mb-1.5 w-full min-w-[170px] rounded-xl border border-gray-200 bg-white py-1.5 shadow-xl"
          >
            {options.map((o) => {
              const active = o === value;
              return (
                <li
                  key={o}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] transition-colors duration-150 ${
                    active ? "bg-blue-50 font-bold text-[#0078d4]" : o === hover ? "bg-sky-50 text-gray-700" : "text-gray-700"
                  }`}
                >
                  <Icon icon={active ? "mdi:check-bold" : icon} className="shrink-0 text-[13px] text-sky-600" />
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

export function WebcamFeed() {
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
    <div className="relative flex h-[160px] shrink-0 flex-col overflow-hidden rounded-xl bg-gradient-to-br from-[#0078d4] via-[#005a9e] to-[#003d6b] px-3 pb-2.5 pt-3">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.14),transparent_55%)]" />
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        {s.cameraOn ? (
          <div className="relative aspect-video h-full max-h-[84px] overflow-hidden rounded-xl bg-black/40 shadow-lg ring-2 ring-white/20">
            {s.starting ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="relative">
                  <Av name={SELF} size="h-11 w-11 text-[16px] opacity-90 shadow-lg" />
                  <span className="absolute -inset-1.5 animate-spin rounded-full border-2 border-white/25 border-t-white" />
                </span>
                <span className="text-[10px] font-medium text-white">Starting camera…</span>
              </div>
            ) : (
              <WebcamFeed />
            )}
          </div>
        ) : (
          <span style={{ transform: `scale(${ringScale})`, transition: `transform ${TICK}ms linear` }}>
            <Av name={SELF} size="h-[72px] w-[72px] text-[24px] shadow-lg" />
          </span>
        )}
      </div>
      <div className="relative mt-2 flex shrink-0 items-start justify-center gap-1.5">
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
    <div role="dialog" aria-label={heading} className="flex max-h-full w-[440px] max-w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
      <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-200 px-4 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold" style={{ color: BLUE }}>{heading}</p>
          <p className="mt-0.5 text-[11px] text-[#939393]">Preview camera &amp; test audio before you join</p>
        </div>
        <span className="shrink-0 rounded-lg p-1 text-[#939393]">
          <Icon icon="mdi:close" className="text-[17px]" />
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2.5 px-4 py-3">
        <Preview s={s} />
        <div className="grid shrink-0 grid-cols-3 gap-2">
          <DevicePicker icon="mdi:microphone" label="Microphone" value={MIC} />
          <DevicePicker icon="mdi:video" label="Camera" value={s.camera} options={CAMERAS} open={s.picker} hover={s.hover} />
          <DevicePicker icon="mdi:volume-high" label="Speaker" value={SPEAKER} />
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-2 border-t border-gray-200">
        <span className="flex flex-col items-center gap-0.5 bg-white py-2 text-[11.5px] font-medium text-red-500">
          <Icon icon="mdi:close" className="text-[16px]" />
          Decline
        </span>
        <span className={`flex flex-col items-center gap-0.5 py-2 text-[11.5px] font-semibold text-white transition-colors duration-200 ${s.pressed ? "bg-[#0060ad]" : "bg-[#0078d4]"} ${s.busy ? "opacity-50" : ""}`}>
          <Icon icon="mdi:headphones" className="text-[16px]" />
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
