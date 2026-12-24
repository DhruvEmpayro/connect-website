import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { useInView } from "framer-motion";
import { Swap, useShown } from "./ConnectBento";
import { CallFrame, CallStage, CallTile, TileGrid, useCallSeconds } from "./callStageParts";

const PEER = "Sneha Pillai";
const SELF = "Aarav Sharma";

/*
 * The app shows no control for this: noise suppression (RNNoise / Krisp on the mic) is always on,
 * with no toggle in Settings. The card under the call only illustrates what the filter removes.
 */
const NOISES = [
  { label: "Keyboard", icon: "mdi:keyboard-outline" },
  { label: "Fan", icon: "mdi:fan" },
  { label: "Traffic", icon: "mdi:car-outline" },
];
const BARS = 34;
const TICK_MS = 120;
const TICKS_PER_NOISE = 20;
const REDUCED_TICK = 7;

const hash = (n) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const voiceAt = (i, t) => {
  const envelope = Math.max(0, Math.sin(t * 0.42 - i * 0.32));
  return 3 + 28 * envelope * (0.55 + 0.45 * hash(i * 7 + t));
};
const NOISE_AT = [
  (i, t) => (hash(i * 3 + t * 11) > 0.8 ? 18 + 10 * hash(i + t) : 0),
  (i, t) => 9 + 3 * hash(i * 5 + t),
  (i, t) => 6 + 9 * (0.5 + 0.5 * Math.sin(i * 0.22 + t * 0.3)),
];

function Wave({ label, heights, tone }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-[10.5px] text-white/55">{label}</p>
      <div className="flex h-12 items-center justify-between rounded-xl bg-[#202124] px-2.5" aria-hidden>
        {heights.map((h, i) => (
          <span key={i} className={`w-[3px] rounded-full transition-[height] duration-100 ${tone}`} style={{ height: Math.min(44, h) }} />
        ))}
      </div>
    </div>
  );
}

function FilterCard({ t }) {
  const n = Math.floor(t / TICKS_PER_NOISE) % NOISES.length;
  const clean = Array.from({ length: BARS }, (_, i) => voiceAt(i, t));
  const raw = clean.map((h, i) => h + NOISE_AT[n](i, t));
  return (
    <div className="w-full rounded-2xl border border-[#3c4043] bg-[#292a2d] p-3 text-white">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[12px] font-semibold">
          <Icon icon="mdi:waveform" className="text-[16px] text-[#8ab4f8]" aria-hidden />
          Noise suppression
        </p>
        <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">Always on</span>
      </div>
      <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-3">
        <Wave label="Your mic" heights={raw} tone="bg-white/45" />
        <span className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#8ab4f8] text-[#202124]">
          <Icon icon="mdi:arrow-right" className="text-[16px]" aria-hidden />
        </span>
        <Wave label={`What ${PEER.split(" ")[0]} hears`} heights={clean} tone="bg-[#8ab4f8]" />
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {NOISES.map((x, i) => (
            <span
              key={x.label}
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors duration-300 ${
                i === n ? "bg-amber-300/15 text-amber-200" : "bg-white/[0.06] text-white/45"
              }`}
            >
              <Icon icon={x.icon} className="text-[12px]" aria-hidden />
              {x.label}
            </span>
          ))}
        </div>
        <span className="flex items-center gap-1 text-[10.5px] font-medium text-emerald-300">
          <Icon icon="mdi:check-circle" className="text-[13px]" aria-hidden />
          <Swap k={n}>{`${NOISES[n].label} noise removed`}</Swap>
        </span>
      </div>
    </div>
  );
}

/** A voice call where your keyboard, fan and street noise never reach the other side. */
export function NoiseSuppressionVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const [tick, setTick] = useState(REDUCED_TICK);
  const live = show && onScreen && !reduce;

  useEffect(() => {
    if (!live) return undefined;
    const id = setInterval(() => setTick((v) => v + 1), TICK_MS);
    return () => clearInterval(id);
  }, [live]);

  const elapsed = useCallSeconds(live, 136);

  return (
    <CallFrame ref={ref} title={`Call with ${PEER}`} elapsed={elapsed} cameraOn={false}>
      <CallStage>
        <div className="w-full max-w-[712px]"><TileGrid>
          <CallTile name={SELF} self speaking={!reduce} />
          <CallTile name={PEER} />
        </TileGrid></div>
        <FilterCard t={tick} />
      </CallStage>
    </CallFrame>
  );
}
