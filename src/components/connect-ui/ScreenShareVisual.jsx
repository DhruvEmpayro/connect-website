import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { Av, CallHistory, useShown } from "./ConnectBento";
import { CallDock } from "./CallDock";
import { arc, drawnPath, ease, penAt, quad, span, toPath } from "./inkPath";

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

/* The slide Sneha presents: weekly active teams, with the jump after Threads launched in week 7. */
const WEEKS = [
  { w: "W1", v: 412 },
  { w: "W2", v: 428 },
  { w: "W3", v: 441 },
  { w: "W4", v: 452 },
  { w: "W5", v: 466 },
  { w: "W6", v: 471 },
  { w: "W7", v: 568, launch: true },
  { w: "W8", v: 651, launch: true },
];
const PEAK = 700;

const TAKEAWAYS = [
  { icon: "mdi:trending-up", tone: "text-emerald-600 bg-emerald-50", value: "+38%", label: "Active teams" },
  { icon: "mdi:message-reply-text-outline", tone: "text-sky-700 bg-sky-50", value: "2.4k", label: "Threads / day" },
  { icon: "mdi:calendar-check-outline", tone: "text-violet-600 bg-violet-50", value: "14 Jan", label: "Release 2.9" },
];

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

function Bars() {
  return (
    <div className="absolute inset-0 flex items-end gap-[6%] px-[2.5%]" aria-hidden>
      {WEEKS.map(({ w, v, launch }) => (
        <div key={w} className="flex h-full min-w-0 flex-1 flex-col justify-end">
          <span className="mb-0.5 text-center text-[9px] font-semibold tabular-nums text-slate-500">{v}</span>
          <span
            className="block w-full rounded-t-[4px]"
            style={{ height: `${(v / PEAK) * 82}%`, background: launch ? "linear-gradient(#0078d4,#00a4ef)" : "#cfe3f6" }}
          />
        </div>
      ))}
    </div>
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

  const left = useTransform(t, (v) => `${penAt(v, STROKES)[0]}%`);
  const top = useTransform(t, (v) => `${penAt(v, STROKES)[1]}%`);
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
    <div className="@container flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5 text-[10px] text-slate-500">
        <span className="flex min-w-0 items-center gap-1.5">
          <Icon icon="mdi:presentation" className="shrink-0 text-[13px] text-[#ED6D19]" aria-hidden />
          <span className="truncate font-medium text-slate-600">Release 2.8 review</span>
        </span>
        <span className="shrink-0 tabular-nums">Slide 3 / 8</span>
      </div>
      <p className="mt-2 text-[14px] font-bold leading-tight text-slate-900">Threads lifted weekly active teams</p>
      {/* On a narrow slide the chart needs the room of this line and of the three figures below. */}
      <p className="hidden items-center gap-2 text-[10.5px] text-slate-500 @[19rem]:flex">
        Weekly active teams · last 8 weeks
        <span className="ml-auto flex items-center gap-1 text-[9.5px]">
          <span className="h-2 w-2 rounded-sm bg-[#0078d4]" aria-hidden />
          After Threads launch
        </span>
      </p>
      <div className="relative mt-2 min-h-0 flex-1">
        <Bars />
        <span className="absolute bottom-0 top-0 border-l border-dashed border-slate-300" style={{ left: "74.5%" }} aria-hidden />
        {draw ? <PencilAnnotation reduce={reduce} name={penName} /> : null}
      </div>
      <div className="mt-1 flex border-t border-slate-100 pt-0.5" aria-hidden>
        {WEEKS.map(({ w }) => (
          <span key={w} className="flex-1 text-center text-[9px] text-slate-400">{w}</span>
        ))}
      </div>
      <div className="mt-2 hidden grid-cols-3 gap-1.5 @[19rem]:grid" aria-hidden>
        {TAKEAWAYS.map((x) => (
          <div key={x.label} className="flex min-w-0 items-center gap-1.5 rounded-lg border border-slate-200 px-2 py-1.5">
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${x.tone}`}>
              <Icon icon={x.icon} className="text-[14px]" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[12px] font-bold tabular-nums text-slate-900">{x.value}</span>
              <span className="block truncate text-[9px] text-slate-500">{x.label}</span>
            </span>
          </div>
        ))}
      </div>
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
 * One person presenting a slide while the pencil annotates it.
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
      <div className="flex min-h-[300px] flex-1 flex-col *:flex-1 [@media(max-height:500px)]:min-h-[380px]">
        <ScreenShareVisual direct />
      </div>
      <CallHistory show={show} reduce={reduce} />
    </div>
  );
}
