import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { Av, useShown } from "./ConnectBento";
import { CallFrame, CameraFeed, useCallSeconds } from "./callStageParts";
import { arc, drawnPath, ease, lerp, penAt, quad, span, toPath } from "./inkPath";

const PEER = "Sneha Pillai";
const SELF = "Aarav Sharma";

const PLANS = [
  { name: "Starter", price: "₹0", perks: ["5 members", "Chat & calls"] },
  { name: "Pro", price: "₹499", perks: ["HD meetings", "Recordings"], popular: true },
  { name: "Business", price: "₹999", perks: ["SSO & audit", "Priority support"] },
];

/*
 * Two people draw at once, each in their avatar colour (as the app does), and every stroke fades
 * 5 s after it was drawn (HUDDLE_ANNOTATE_TTL_MS). Coordinates are percentages of the shared page.
 */
const TTL = 5;
const FADE = 0.5;
const CYCLE = 11.6;
const ARROW_TIP = [73.5, 86.5];
const PENS = [
  {
    who: SELF,
    label: "You",
    color: "#B45309",
    enter: 1.0,
    start: [30, 22],
    end: [38, 30],
    strokes: [{ pts: arc(49.5, 47.5, 14, 8, -100, 262, 64), from: 1.8, to: 3.3 }],
  },
  {
    who: PEER,
    label: "Sneha",
    color: "#9D174D",
    enter: 3.2,
    start: [64, 46],
    end: [58, 70],
    strokes: [
      { pts: [...quad([46, 74], [54, 92], ARROW_TIP, 24), [70.2, 83.4], ARROW_TIP, [70.4, 90.6]], from: 4.0, to: 5.1 },
      { pts: quad([4, 94.5], [17, 96], [30, 94], 16), from: 5.5, to: 6.1 },
    ],
  },
];
const pens = PENS.map((p) => {
  const last = p.strokes[p.strokes.length - 1];
  return { ...p, leave: last.to + TTL, settle: last.to + 0.8 };
});
const DRAW_ON = [0.9, pens[0].leave];

const strokeAlpha = (v, { from, to }) => (v < from ? 0 : 1 - span(v, to + TTL, to + TTL + FADE));
const cursorAt = (v, p) => {
  const last = p.strokes[p.strokes.length - 1];
  if (v <= last.to) return penAt(v, p.strokes, p.start);
  const k = ease(span(v, last.to, p.settle));
  const tip = last.pts[last.pts.length - 1];
  return [lerp(tip[0], p.end[0], k), lerp(tip[1], p.end[1], k)];
};

function Ink({ t, pts, from, to, color }) {
  const d = useTransform(t, (v) => drawnPath(pts, ease(span(v, from, to))));
  const opacity = useTransform(t, (v) => strokeAlpha(v, { from, to }));
  return (
    <motion.g style={{ opacity }}>
      <motion.path d={d} fill="none" stroke={color} strokeOpacity={0.18} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <motion.path d={d} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </motion.g>
  );
}

/** Another person's pointer on the shared screen: their colour, their name, a ripple while they draw. */
function Cursor({ t, pen }) {
  const left = useTransform(t, (v) => `${cursorAt(v, pen)[0]}%`);
  const top = useTransform(t, (v) => `${cursorAt(v, pen)[1]}%`);
  const opacity = useTransform(t, (v) => span(v, pen.enter, pen.enter + 0.3) * (1 - span(v, pen.leave, pen.leave + 0.4)));
  const ripple = useTransform(t, (v) => (pen.strokes.some((s) => v >= s.from && v <= s.to) ? 0.25 : 0));
  return (
    <motion.span className="pointer-events-none absolute z-20 h-0 w-0" style={{ left, top, opacity }} aria-hidden>
      <motion.span className="absolute -left-2 -top-2 h-4 w-4 rounded-full" style={{ backgroundColor: pen.color, opacity: ripple }} />
      <span className="absolute -left-[3px] -top-[3px] flex items-start">
        <Icon icon="ph:cursor-fill" className="text-[17px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]" style={{ color: pen.color }} />
        <span className="ml-0.5 mt-3 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold text-white shadow-sm" style={{ backgroundColor: pen.color }}>
          {pen.label}
        </span>
      </span>
    </motion.span>
  );
}

function InkLayer({ t, reduce }) {
  const overlay = "pointer-events-none absolute inset-0 h-full w-full overflow-visible";
  if (reduce) {
    return (
      <svg className={overlay} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {pens.flatMap((p) =>
          p.strokes.map((s, i) => (
            <path key={`${p.label}${i}`} d={toPath(s.pts)} fill="none" stroke={p.color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          )),
        )}
      </svg>
    );
  }
  return (
    <>
      <svg className={overlay} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {pens.flatMap((p) => p.strokes.map((s, i) => <Ink key={`${p.label}${i}`} t={t} color={p.color} {...s} />))}
      </svg>
      {pens.map((p) => (
        <Cursor key={p.label} t={t} pen={p} />
      ))}
    </>
  );
}

function PlanCard({ name, price, perks, popular }) {
  return (
    <div className={`relative rounded-lg border px-2.5 pb-2.5 pt-2 ${popular ? "border-[#0078d4] bg-sky-50/60" : "border-slate-200"}`}>
      <p className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
        {name}
        {popular ? <span className="rounded-full bg-[#0078d4] px-1.5 py-px text-[8.5px] font-bold uppercase tracking-wide text-white">Popular</span> : null}
      </p>
      <p className="mt-1 flex items-baseline gap-0.5">
        <span className="text-[19px] font-bold leading-tight tabular-nums text-slate-900">{price}</span>
        <span className="text-[10px] text-slate-500">/mo</span>
      </p>
      <ul className="mt-1.5 space-y-1">
        {perks.map((x) => (
          <li key={x} className="flex items-center gap-1 text-[9.5px] text-slate-600">
            <Icon icon="mdi:check" className="shrink-0 text-[11px] text-emerald-500" />
            <span className="truncate">{x}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The window Sneha shares: a checkout page under review. */
function SharedPage({ t, reduce }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-white">
      <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-2.5">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="h-2 w-2 rounded-full" style={{ backgroundColor: c }} />
        ))}
        <span className="ml-2 flex h-4 flex-1 items-center gap-1 rounded bg-white px-2 text-[9px] text-slate-400 ring-1 ring-slate-200">
          <Icon icon="mdi:lock" className="text-[10px]" />
          app.empayro.com/checkout
        </span>
      </div>
      <div className="relative flex min-h-0 flex-1 flex-col px-3 pb-2.5 pt-2.5">
        <p className="text-[14px] font-semibold text-slate-900">Choose your plan</p>
        <p className="text-[10px] text-slate-500">Billed monthly · cancel anytime</p>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {PLANS.map((p) => (
            <PlanCard key={p.name} {...p} />
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-2.5">
          <p className="text-[11px] text-slate-600">
            Total <span className="font-semibold text-slate-900">₹499 / month</span>
          </p>
          <span className="rounded-lg bg-[#0078d4] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm">Continue to pay</span>
        </div>
        <InkLayer t={t} reduce={reduce} />
      </div>
    </div>
  );
}

function FilmTile({ name, self = false, speaking = false, reduce }) {
  return (
    <div
      className={`relative flex aspect-[4/3] min-h-0 items-center justify-center overflow-hidden rounded-xl bg-[#3c4043] ring-2 ${
        speaking ? "ring-[#8ab4f8]" : "ring-white/10"
      }`}
    >
      {self ? <CameraFeed who="aarav" reduce={reduce} /> : <Av name={name} size="h-8 w-8 text-[13px]" />}
      <span className="absolute bottom-1.5 left-1.5 max-w-[calc(100%-12px)] truncate rounded bg-black/55 px-1.5 py-0.5 text-[9.5px] font-medium text-white">
        {self ? "You" : name}
      </span>
    </div>
  );
}

/** Screen share + annotation: Sneha presents a checkout page while both of you draw on it. */
export function ScreenAnnotateVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const live = show && onScreen && !reduce;
  const t = useMotionValue(0);
  const [penOn, setPenOn] = useState(false);
  const drawing = reduce || penOn;
  const elapsed = useCallSeconds(live, 412);

  useEffect(() => {
    if (!live) return undefined;
    const controls = animate(t, CYCLE, { duration: CYCLE, ease: "linear", repeat: Infinity });
    return () => controls.stop();
  }, [live, t]);

  useMotionValueEvent(t, "change", (v) => {
    const on = v >= DRAW_ON[0] && v < DRAW_ON[1];
    if (on !== penOn) setPenOn(on);
  });

  const dock = [
    { icon: "material-symbols:mic-rounded", label: "Mute" },
    { icon: "material-symbols:videocam-rounded", label: "Turn camera off" },
    { icon: "mdi:monitor-share", label: "Present now" },
    { icon: "mdi:pencil", label: drawing ? "Stop drawing" : "Draw on shared screen", tone: drawing ? "red" : undefined },
    { icon: "mdi:hand-back-left", label: "Raise hand" },
    { icon: "mdi:emoticon-outline", label: "React" },
  ];

  return (
    <CallFrame ref={ref} title={`Call with ${PEER}`} elapsed={elapsed} dock={dock}>
      <div className="flex min-h-0 flex-1 gap-2.5 px-3 pt-3">
        <div className="relative flex min-w-0 flex-1 flex-col rounded-xl bg-[#2d3440] p-2">
          <div className="mb-1.5 flex items-center justify-between gap-2 px-0.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-medium text-white/90">
              <Icon icon="mdi:monitor-share" className="text-[12px]" />
              {PEER} is presenting
            </span>
            <motion.span
              animate={{ opacity: drawing ? 1 : 0, y: drawing ? 0 : -4 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ea4335]/90 px-2 py-0.5 text-[10px] font-semibold text-white"
            >
              <Icon icon="mdi:pencil" className="text-[11px]" />
              Drawing · fades in 5s
            </motion.span>
          </div>
          {show ? <SharedPage t={t} reduce={reduce} /> : <div className="flex-1 rounded-lg bg-white" />}
        </div>
        <div className="flex shrink-0 flex-col gap-2 self-start" style={{ width: 104 }}>
          <FilmTile name={PEER} speaking reduce={reduce} />
          <FilmTile name={SELF} self reduce={reduce} />
        </div>
      </div>
    </CallFrame>
  );
}
