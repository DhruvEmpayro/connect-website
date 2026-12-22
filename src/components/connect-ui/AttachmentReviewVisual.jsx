import { Icon } from "@iconify/react";
import { AnimatePresence, useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { useLoopClock } from "./CallPreJoinVisual";
import { CROP, EditorToolbar, PenBar, PhotoBlock } from "./AttachmentEditorParts";
import { arc, drawnPath, ease, lerp, penAt, quad, span } from "./inkPath";

const CAPTION = "Launch banner for the Pune event 🎉";
const CAPTION_CHARS = Array.from(CAPTION);
const ONCE_NOTE = "they can open it one time on the mobile app, then the photo and the message are deleted.";

/* Milliseconds into the loop: crop, rotate, draw a scribble and a circle, write a message, send as view once. */
const AT = {
  cropHover: 1200,
  cropOpen: 1800,
  boxStart: 2400,
  boxEnd: 3500,
  applyHover: 3700,
  cropped: 4000,
  rotHover: 4600,
  rotated: 5100,
  penHover: 6000,
  penOpen: 6500,
  circleShape: 8900,
  applyHover2: 10600,
  drawn: 11000,
  type: 11600,
  onceHover: 13800,
  once: 14100,
  sendHover: 15200,
  send: 15700,
};
const CYCLE = 17600;
const STILL = AT.drawn + 600;
const CHAR_MS = 55;

const SCRIBBLE = { pts: [...quad([12, 78], [35, 60], [55, 80], 14), ...quad([55, 80], [75, 98], [90, 72], 14).slice(1)], from: 7500, to: 8400, color: "#EF4444" };
const RING = { pts: arc(50, 40, 32, 20, -90, 270, 40), from: 9400, to: 10300, color: "#F59E0B" };
const STROKES = [SCRIBBLE, RING];

const between = (t, a, b) => t >= a && t < b;

const stateAt = (t) => {
  const tool = between(t, AT.cropOpen, AT.cropped) ? "crop" : between(t, AT.penOpen, AT.drawn) ? "draw" : null;
  const k = ease(span(t, AT.boxStart, AT.boxEnd));
  const hot = between(t, AT.cropHover, AT.cropOpen)
    ? "crop"
    : between(t, AT.rotHover, AT.rotated)
      ? "rotate"
      : between(t, AT.penHover, AT.penOpen)
        ? "draw"
        : between(t, AT.applyHover, AT.cropped) || between(t, AT.applyHover2, AT.drawn)
          ? "apply"
          : null;
  const ink = t >= AT.penOpen ? STROKES.filter((s) => t >= s.from).map((s) => ({ d: drawnPath(s.pts, ease(span(t, s.from, s.to))), color: s.color })) : [];
  return {
    tool,
    hot,
    cropped: t >= AT.cropped,
    rotated: t >= AT.rotated,
    box: tool === "crop" ? { x: lerp(0, CROP.x, k), y: lerp(0, CROP.y, k), w: lerp(1, CROP.w, k), h: lerp(1, CROP.h, k) } : null,
    ink,
    dot: tool === "draw" && t >= SCRIBBLE.from - 400 && t < RING.to + 300 ? penAt(t, STROKES) : null,
    canUndo: t >= AT.cropped,
    circle: t >= AT.circleShape,
    typed: Math.max(0, Math.min(CAPTION_CHARS.length, Math.floor((t - AT.type) / CHAR_MS) + 1)),
    once: t >= AT.once,
    onceHot: between(t, AT.onceHover, AT.once),
    sendHot: t >= AT.sendHover,
    sending: t >= AT.send,
  };
};

function Thumb({ s }) {
  return (
    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-700 ring-2 ring-[#0078d4] ring-offset-2 ring-offset-slate-900">
      <div className="absolute left-1/2 top-1/2" style={{ transform: "translate(-50%, -50%) scale(0.2)" }}>
        <PhotoBlock cropped={s.cropped} rotated={s.rotated} ink={s.ink} />
      </div>
      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-black/75 text-white">
        <Icon icon="mdi:close" className="text-[10px]" />
      </span>
    </div>
  );
}

function Caption({ s }) {
  const text = CAPTION_CHARS.slice(0, s.typed).join("");
  return (
    <div className="min-w-0 flex-1">
      {s.once ? (
        <p className="mb-1.5 flex items-center gap-1.5 text-[10.5px] leading-snug text-slate-300">
          <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-sky-300 text-[8px] font-bold text-sky-300">1</span>
          <span>
            <span className="font-semibold text-white">View once</span> · {ONCE_NOTE}
          </span>
        </p>
      ) : null}
      <div className="rounded-[14px] border border-slate-200 bg-white px-3 py-2">
        <p className="h-5 truncate text-[12.5px] text-slate-800">
          {text || <span className="text-slate-400">Write a message…</span>}
          {s.typed > 0 && s.typed < CAPTION_CHARS.length ? <span className="hf-caret text-[#0078d4]" aria-hidden /> : null}
        </p>
        <div className="mt-1 flex items-center gap-3 text-slate-500">
          {["mdi:format-letter-case", "mdi:emoticon-outline", "mdi:at", "mdi:microphone"].map((i) => (
            <Icon key={i} icon={i} className="text-[16px]" />
          ))}
        </div>
      </div>
    </div>
  );
}

function BottomBar({ s }) {
  return (
    <div className="shrink-0 border-t border-slate-800 px-4 pb-3 pt-3" style={{ backgroundColor: "#0b1222" }}>
      <div className="flex items-center gap-2.5 px-1">
        <Thumb s={s} />
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-dashed border-white/45 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/70 hover:text-white">
          <Icon icon="mdi:plus" className="text-[24px]" />
        </span>
        <span className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 text-[11.5px] font-semibold text-slate-200">
          <Icon icon="mdi:tray-arrow-down" className="text-[16px]" />
          Add to chat box
        </span>
      </div>
      <div className="mt-3 flex items-end gap-3">
        <Caption s={s} />
        <span
          className={`mb-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${s.once ? "bg-sky-500 text-white" : "bg-white/10 text-slate-200"} ${s.onceHot ? "scale-110 ring-2 ring-sky-300/60" : ""}`}
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-dashed border-current text-[11px] font-bold leading-none">1</span>
        </span>
        <span
          className={`mb-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0078d4] text-white shadow-lg shadow-black/30 transition-all duration-200 ${s.sending ? "scale-90 bg-[#0066b5]" : s.sendHot ? "scale-110 ring-2 ring-sky-300/60" : ""}`}
        >
          <Icon icon={s.sending ? "mdi:check" : "mdi:send"} className="text-[22px]" />
        </span>
      </div>
    </div>
  );
}

/** Connect's attachment review: crop, rotate and draw on the photo, add a message, send it as view once. */
export function AttachmentReviewVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;
  const s = stateAt(t);
  const drawShape = s.circle ? 2 : 0;
  const penColor = s.circle ? "#F59E0B" : "#EF4444";

  return (
    <div ref={ref} className="flex h-full min-h-0 flex-col overflow-hidden bg-slate-900 text-white">
      <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg text-white">
          <Icon icon="mdi:close" className="text-[22px]" />
        </span>
        <p className="min-w-0 flex-1 truncate text-center text-[13px] font-medium">launch-banner.jpg</p>
        <span className="w-9 text-right text-[11px] tabular-nums text-slate-400">1/1</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col items-center">
        <div className="relative z-20 flex shrink-0 flex-col items-center">
          <EditorToolbar tool={s.tool} hot={s.hot} canUndo={s.canUndo} />
          <AnimatePresence>{s.tool === "draw" ? <PenBar key="pen" shape={drawShape} color={penColor} /> : null}</AnimatePresence>
        </div>
        <div className="flex min-h-0 w-full flex-1 items-center justify-center pb-2 pt-12">
          <PhotoBlock cropped={s.cropped} rotated={s.rotated} box={s.box} ink={s.ink} dot={s.dot} />
        </div>
      </div>
      <BottomBar s={s} />
    </div>
  );
}
