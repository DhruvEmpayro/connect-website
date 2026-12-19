import { useEffect, useId } from "react";
import { Icon } from "@iconify/react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { Av, CallHistory, useShown } from "./ConnectBento";
import { CallDock } from "./CallDock";

const GROUP = [
  { name: "Sneha Pillai", speaking: true },
  { name: "Rohan Desai" },
  { name: "Priya Shah", hand: true },
  { name: "Rahul Mehta", muted: true },
];
const DIRECT = [{ name: "Sneha Pillai", speaking: true }];

const DOCK = [
  { icon: "mdi:microphone", label: "Mute" },
  { icon: "mdi:video-outline", label: "Camera" },
  { icon: "mdi:monitor-share", label: "Present now", tone: "on" },
  { icon: "mdi:draw", label: "Draw on shared screen", tone: "on" },
  { icon: "mdi:hand-back-right-outline", label: "Raise hand" },
  { icon: "mdi:emoticon-outline", label: "React" },
  { icon: "mdi:message-reply-text-outline", label: "Thread" },
];

const EVENTS = [
  { icon: "mdi:comment-text-outline", tone: "text-violet-500", text: "Rohan commented on PR #218", seen: "just now" },
  { icon: "mdi:rocket-launch-outline", tone: "text-sky-600", text: "web-api deployed to production", seen: "3s ago" },
  { icon: "mdi:check-circle", tone: "text-emerald-500", text: "Build #412 passed · 38 tests", seen: "6s ago" },
];

const KPIS = [
  { label: "Active users", value: "1,236", delta: "▲ 4.2%" },
  { label: "Requests / min", value: "1,100", delta: "▲ 1.8%" },
  { label: "Error rate", value: "0.23%", delta: "▼ 0.1%" },
];

/* The chart is a fixed picture (nothing moves); only the pencil strokes animate over it. */
const VALUES = [22, 30, 34, 48, 68, 72, 62, 60, 68, 66, 63, 70, 76, 68, 55, 38, 31, 28, 20, 18, 30, 40, 34, 28, 34, 38, 38, 52, 72, 82, 76];
const toY = (v) => 92 - v * 0.8;
const CHART = VALUES.map((v, i) => [(i / (VALUES.length - 1)) * 100, toY(v)]);
const toPath = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
const LINE = toPath(CHART);
const LAST_Y = CHART[CHART.length - 1][1];

const arc = (cx, cy, rx, ry, from, to, n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
const quad = ([x0, y0], [x1, y1], [x2, y2], n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2];
  });

// Pencil strokes in chart percentages: a ring round the spike, then an arrow pointing at it.
const TIP = [83.5, 31];
const RING = arc(93, 34, 8.5, 26, -100, 270, 60);
const ARROW = [...quad([50, 12], [68, 4], TIP, 20), [81.4, 20.8], TIP, [79.5, 30.6]];
// The pencil reaches the start of each stroke first, then the line follows its tip.
const STROKES = [
  { pts: RING, from: 0.9, to: 2.7 },
  { pts: ARROW, from: 3.3, to: 4.9 },
];

const CYCLE = 9;
const HOLD_END = 7.6;
const FADE_END = 8.4;

const ease = (x) => x * x * (3 - 2 * x);
const span = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const lerp = (a, b, k) => a + (b - a) * k;

/** Point a fraction `f` (0–1) of the way along a polyline of evenly spaced samples. */
const pointAt = (pts, f) => {
  const k = f * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(k));
  const r = k - i;
  return [lerp(pts[i][0], pts[i + 1][0], r), lerp(pts[i][1], pts[i + 1][1], r)];
};
const drawnPath = (pts, f) => (f <= 0 ? "" : toPath([...pts.slice(0, Math.floor(f * (pts.length - 1)) + 1), pointAt(pts, f)]));

/** Where the pencil tip is at time `v`: waiting at the first stroke, then always at the head of the line being drawn. */
const penAt = (v) => {
  let at = STROKES[0].pts[0];
  let since = 0;
  for (const { pts, from, to } of STROKES) {
    if (v < from) {
      const k = ease(span(v, since, from));
      return [lerp(at[0], pts[0][0], k), lerp(at[1], pts[0][1], k)];
    }
    if (v < to) return pointAt(pts, ease(span(v, from, to)));
    at = pts[pts.length - 1];
    since = to;
  }
  return at;
};

function Kpi({ label, value, delta }) {
  return (
    <div className="rounded-lg border border-slate-200 px-2.5 py-2">
      <p className="text-[10.5px] text-slate-500">{label}</p>
      <p className="flex items-baseline gap-1.5">
        <span className="text-[20px] font-semibold leading-tight tabular-nums text-slate-900">{value}</span>
        <span className="text-[10px] font-semibold text-emerald-600">{delta}</span>
      </p>
    </div>
  );
}

function Chart() {
  const gid = useId();
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0078d4" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0078d4" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[25, 50, 75].map((y) => (
        <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#e2e8f0" strokeWidth="0.6" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
      ))}
      <path d={`${LINE} L100 100 L0 100 Z`} fill={`url(#${gid})`} />
      <path d={LINE} fill="none" stroke="#0078d4" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const strokeProps = {
  fill: "none",
  stroke: "#ED6D19",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke",
};

function Stroke({ t, pts, from, to }) {
  const d = useTransform(t, (v) => drawnPath(pts, ease(span(v, from, to))));
  const opacity = useTransform(t, (v) => (v < from ? 0 : 1 - span(v, HOLD_END, FADE_END)));
  return <motion.path d={d} style={{ opacity }} {...strokeProps} />;
}

/** One person draws on the shared screen: the pencil moves first, the line is laid down right at its tip, then it fades and repeats. */
function PencilAnnotation({ reduce, name }) {
  const t = useMotionValue(0);
  useEffect(() => {
    if (reduce) return undefined;
    const controls = animate(t, CYCLE, { duration: CYCLE, ease: "linear", repeat: Infinity });
    return () => controls.stop();
  }, [reduce, t]);

  const left = useTransform(t, (v) => `${penAt(v)[0]}%`);
  const top = useTransform(t, (v) => `${penAt(v)[1]}%`);
  const penOpacity = useTransform(t, (v) => span(v, 0, 0.4) * (1 - span(v, HOLD_END, FADE_END)));

  const overlay = "pointer-events-none absolute inset-0 h-full w-full overflow-visible";
  if (reduce) {
    return (
      <svg className={overlay} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {STROKES.map(({ pts }, i) => (
          <path key={i} d={toPath(pts)} {...strokeProps} />
        ))}
      </svg>
    );
  }
  return (
    <>
      <svg className={overlay} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {STROKES.map((s, i) => (
          <Stroke key={i} t={t} {...s} />
        ))}
      </svg>
      <motion.span className="pointer-events-none absolute z-10 h-0 w-0" style={{ left, top, opacity: penOpacity }} aria-hidden>
        {/* The pencil's tip is the bottom-left of the glyph; nudge it onto the point being drawn. */}
        <span className="absolute -bottom-[2px] -left-[2px] flex items-start gap-0.5">
          <Icon icon="mdi:pencil" className="text-[16px] text-[#ED6D19] drop-shadow" />
          <span className="rounded-md bg-[#ED6D19] px-1.5 py-0.5 text-[9.5px] font-semibold text-white">{name}</span>
        </span>
      </motion.span>
    </>
  );
}

function SharedScreen({ draw, reduce, penName }) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold text-slate-900">Release 2.8 · Live monitoring</p>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          LIVE
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {KPIS.map((k) => (
          <Kpi key={k.label} {...k} />
        ))}
      </div>
      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-slate-200 px-2.5 py-2">
        <p className="flex justify-between text-[10.5px] text-slate-500">
          <span>Requests per minute</span>
          <span className="tabular-nums">last 60s</span>
        </p>
        <div className="relative mt-1 min-h-[88px] flex-1">
          <Chart />
          <span
            className="absolute right-0 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0078d4] ring-2 ring-white"
            style={{ top: `${LAST_Y}%` }}
            aria-hidden
          />
          {draw ? <PencilAnnotation reduce={reduce} name={penName} /> : null}
        </div>
      </div>
      <ul className="grid gap-1" aria-hidden>
        {EVENTS.map((e) => (
          <li key={e.text} className="flex items-center gap-2 rounded-md bg-slate-50 px-2 py-1 text-[10.5px] text-slate-700">
            <Icon icon={e.icon} className={`shrink-0 text-[13px] ${e.tone}`} />
            <span className="min-w-0 flex-1 truncate">{e.text}</span>
            <span className="shrink-0 text-[9.5px] text-slate-400">{e.seen}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The other person in a 1:1 call: a small self-contained tile floating over the shared screen. */
function DirectTile({ p }) {
  return (
    <div
      className={`absolute bottom-3 right-3 z-20 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-[#2d3440] ring-1 ring-white/15 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)] ${p.speaking ? "cb-speak" : ""}`}
      style={{ width: 112, height: 84 }}
    >
      <Av name={p.name} size="h-10 w-10 text-[15px]" />
      <span className="text-[10px] font-medium leading-none text-white/90">{p.name.split(" ")[0]}</span>
    </div>
  );
}

function Watcher({ p }) {
  return (
    <div className={`relative flex min-h-0 items-center justify-center rounded-lg bg-[#2d3440] ${p.speaking ? "cb-speak" : ""}`}>
      <Av name={p.name} size="h-9 w-9 text-[14px]" />
      <span className="absolute bottom-1 left-1.5 right-1.5 flex items-center gap-1 truncate text-[9.5px] font-medium text-white/85">
        {p.muted ? <Icon icon="mdi:microphone-off" className="shrink-0 text-[11px] text-rose-300" aria-hidden /> : null}
        <span className="truncate">{p.name.split(" ")[0]}</span>
      </span>
      {p.hand ? (
        <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-300 text-amber-900" title="Hand raised">
          <Icon icon="mdi:hand-back-right" className="text-[12px]" aria-hidden />
        </span>
      ) : null}
    </div>
  );
}

/**
 * One person presenting a static dashboard while the pencil annotates it.
 * `direct` is the 1:1 call (the other person only); otherwise a group call with the whole team on the rail.
 */
export function ScreenShareVisual({ direct = false }) {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const people = direct ? DIRECT : GROUP;

  return (
    <div ref={ref} className="flex h-full flex-col rounded-2xl bg-[#202124] p-2.5 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.7)]">
      <div className="flex items-center justify-between gap-2 px-1 pb-2 text-[11px] text-white/70">
        <p className="flex min-w-0 items-center gap-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
          <span className="truncate font-semibold text-white/90">{direct ? "Connect · Sneha Pillai" : "Connect · Web platform"}</span>
        </p>
        <p className="flex shrink-0 items-center gap-1 tabular-nums">
          <Icon icon="mdi:account-multiple-outline" className="text-[13px]" aria-hidden />
          {direct ? 2 : people.length}
        </p>
      </div>

      <div className={`grid min-h-0 flex-1 gap-2 ${direct ? "grid-cols-1" : "grid-cols-[minmax(0,1fr)_96px]"}`}>
        <div className="relative flex min-h-0 flex-col overflow-hidden rounded-xl bg-[#2d3440] p-2">
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-medium text-white/90">
            <Icon icon="mdi:monitor-share" className="text-[12px]" aria-hidden />
            Sneha Pillai is presenting
          </span>
          <div className="min-h-0 flex-1 rounded-lg bg-white p-3 pt-9">
            {show ? <SharedScreen draw={reduce || onScreen} reduce={reduce} penName={direct ? "Sneha" : "Rohan"} /> : null}
          </div>
          {direct ? <DirectTile p={people[0]} /> : null}
        </div>

        {direct ? null : (
          <div className="grid grid-rows-4 gap-2">
            {people.map((p) => (
              <Watcher key={p.name} p={p} />
            ))}
          </div>
        )}
      </div>

      <CallDock items={DOCK} />
    </div>
  );
}

/** The 1:1 call: just the other person, floating over the shared screen. */
export function DirectScreenShareVisual() {
  return <ScreenShareVisual direct />;
}

/** Home tour tile: the 1:1 call with its Call history underneath. */
export function DirectCallTourVisual() {
  const [ref, show, reduce] = useShown(0.3);
  return (
    <div ref={ref} className="flex h-full flex-col gap-3">
            <div className="min-h-[300px] flex-1">
        <ScreenShareVisual direct />
      </div>
      <CallHistory show={show} reduce={reduce} />
    </div>
  );
}
