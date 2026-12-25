import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { HF_EASE } from "./tokens";

/* The photo stage and toolbars of Connect's attachment review (ImageEditorStage), drawn on a sample photo. */

export const PHOTO_W = 360;
export const PHOTO_H = 270;
export const CROP = { x: 0.1, y: 0.14, w: 0.8, h: 0.74 };
const CW = Math.round(PHOTO_W * CROP.w);
const CH = Math.round(PHOTO_H * CROP.h);

const SHELL = "rounded-xl border border-slate-500/60 bg-slate-700/95 shadow-[0_6px_20px_rgba(0,0,0,0.3)] backdrop-blur-md";
const PEN_COLORS = ["#EF4444", "#F59E0B", "#22C55E", "#0078d4", "#FFFFFF", "#111827"];
const SHAPES = ["mdi:draw", "mdi:square-outline", "mdi:circle-outline", "mdi:minus", "mdi:arrow-top-right"];

function Photo() {
  return (
    <svg width={PHOTO_W} height={PHOTO_H} viewBox={`0 0 ${PHOTO_W} ${PHOTO_H}`} className="block" aria-hidden>
      <defs>
        <linearGradient id="ar-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b21b6" />
          <stop offset="0.45" stopColor="#f97316" />
          <stop offset="1" stopColor="#fde68a" />
        </linearGradient>
      </defs>
      <rect width={PHOTO_W} height={PHOTO_H} fill="url(#ar-sky)" />
      <circle cx="250" cy="150" r="64" fill="#fde68a" opacity="0.28" />
      <circle cx="250" cy="150" r="34" fill="#fff7ed" opacity="0.96" />
      <path d="M0 190 L70 130 L120 170 L190 110 L260 175 L320 140 L360 165 V270 H0Z" fill="#7c2d12" opacity="0.88" />
      <path d="M0 228 Q90 192 180 222 T360 212 V270 H0Z" fill="#3b1308" />
      <path d="M60 60 q6 -8 12 0 q6 -8 12 0 M110 82 q5 -7 10 0 q5 -7 10 0" stroke="#1e1b4b" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function ToolButton({ icon, label, active = false, hot = false, disabled = false, tone = "default" }) {
  const toneCls =
    tone === "apply"
      ? "text-emerald-300"
      : tone === "discard"
        ? "text-rose-300"
        : active
          ? "bg-[#0078d4] text-white shadow-sm shadow-sky-900/40"
          : "text-slate-100";
  return (
    <span
      title={label}
      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200 ${toneCls} ${disabled ? "opacity-35" : ""} ${hot ? "scale-110 bg-white/15 ring-2 ring-[#0078d4]/70" : ""}`}
    >
      <Icon icon={icon} className="text-[18px]" />
    </span>
  );
}

export function EditorToolbar({ tool, hot, canUndo }) {
  return (
    <div className={`flex items-center gap-0.5 p-1 ${SHELL}`} role="toolbar" aria-label="Edit image">
      <ToolButton icon="mdi:crop" label="Crop" active={tool === "crop"} hot={hot === "crop"} />
      <ToolButton icon="mdi:rotate-right" label="Rotate" hot={hot === "rotate"} />
      <ToolButton icon="mdi:pencil" label="Pencil" active={tool === "draw"} hot={hot === "draw"} />
      <span className="mx-0.5 h-5 w-px bg-white/15" aria-hidden />
      <ToolButton icon="mdi:undo" label="Undo" disabled={!canUndo} />
      <ToolButton icon="mdi:restore" label="Back to the original" disabled={!canUndo} />
      {tool ? (
        <>
          <span className="mx-0.5 h-5 w-px bg-white/15" aria-hidden />
          <ToolButton icon="mdi:check" label="Apply" tone="apply" hot={hot === "apply"} />
          <ToolButton icon="mdi:close" label="Discard this change" tone="discard" />
        </>
      ) : null}
    </div>
  );
}

/** Shape and colour pickers shown under the toolbar while the pencil is open. */
export function PenBar({ shape, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.25, ease: HF_EASE }}
      className={`absolute left-1/2 top-full z-20 mt-1.5 flex w-max -translate-x-1/2 items-center gap-1.5 px-2.5 py-1.5 ${SHELL}`}
    >
      <div className="flex items-center gap-0.5">
        {SHAPES.map((icon, i) => (
          <span
            key={icon}
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors duration-200 ${i === shape ? "bg-[#0078d4] text-white" : "text-slate-200"}`}
          >
            <Icon icon={icon} className="text-[17px]" />
          </span>
        ))}
      </div>
      <span className="h-5 w-px bg-white/15" aria-hidden />
      <div className="flex items-center gap-1.5">
        {PEN_COLORS.map((c) => (
          <span
            key={c}
            className="flex h-[22px] w-[22px] items-center justify-center rounded-full transition-shadow duration-200"
            style={{ backgroundColor: c, boxShadow: c === color ? "0 0 0 1px #334155, 0 0 0 2px #f8fafc" : "inset 0 0 0 1px rgba(255,255,255,0.22)" }}
          >
            {c === color ? <Icon icon="mdi:check" className={`text-[11px] ${c === "#F59E0B" ? "text-slate-900" : "text-white"}`} /> : null}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/**
 * The photo as it is after the edits so far: cropped, rotated, with ink on top.
 * `box` is the crop frame while cropping; `ink` is a list of ready SVG paths; `dot` is the pen tip.
 * @param {{ cropped: boolean, rotated: boolean, box?: { x: number, y: number, w: number, h: number } | null, ink?: any[], dot?: any }} props
 */
export function PhotoBlock({ cropped, rotated, box = null, ink = [], dot = null }) {
  const w = cropped ? CW : PHOTO_W;
  const h = cropped ? CH : PHOTO_H;
  const sideways = rotated;
  return (
    <motion.div
      animate={{ width: sideways ? h : w, height: sideways ? w : h }}
      initial={false}
      transition={{ duration: 0.5, ease: HF_EASE }}
      className="relative overflow-hidden leading-none shadow-xl"
    >
      <motion.div
        initial={false}
        animate={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, rotate: rotated ? 90 : 0 }}
        transition={{ duration: 0.5, ease: HF_EASE }}
        className="absolute left-1/2 top-1/2 overflow-hidden"
      >
        <motion.div
          initial={false}
          animate={{ x: cropped ? -CROP.x * PHOTO_W : 0, y: cropped ? -CROP.y * PHOTO_H : 0 }}
          transition={{ duration: 0.5, ease: HF_EASE }}
        >
          <Photo />
        </motion.div>
      </motion.div>
      {box ? (
        <div
          className="absolute border-2 border-white"
          style={{
            left: `${box.x * 100}%`,
            top: `${box.y * 100}%`,
            width: `${box.w * 100}%`,
            height: `${box.h * 100}%`,
            boxShadow: "0 0 0 9999px rgba(0,0,0,0.55)",
            transition: "all 100ms linear",
          }}
        >
          {["left-0 top-0", "right-0 top-0", "bottom-0 left-0", "bottom-0 right-0"].map((c) => (
            <span key={c} className={`absolute h-3.5 w-3.5 rounded-sm bg-white ${c}`} />
          ))}
        </div>
      ) : null}
      {ink.length ? (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {ink.map((s, i) => (
            <path key={i} d={s.d} stroke={s.color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      ) : null}
      {dot ? <span className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow ring-2 ring-white/40" style={{ left: `${dot[0]}%`, top: `${dot[1]}%` }} /> : null}
    </motion.div>
  );
}
