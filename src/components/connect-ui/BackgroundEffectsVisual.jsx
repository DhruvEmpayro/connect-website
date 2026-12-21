import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { CALL_FRAME, CallTopBar, CameraFeed, FloatingDock, callDockItems } from "./callDrawerParts";

const BLUR = [
  { id: "low", label: "Low", px: 3 },
  { id: "medium", label: "Medium", px: 6 },
  { id: "high", label: "High", px: 10 },
];

/* The app's five preset backgrounds, drawn with CSS instead of photos. */
const PRESETS = [
  {
    id: "vb-1",
    label: "Modern Office",
    scene:
      "repeating-linear-gradient(90deg, rgba(255,255,255,0.6) 0 3px, transparent 3px 22%), linear-gradient(180deg, #9cc3e2 0%, #dbe9f4 58%, #8d9aa6 58%, #6b7783 100%)",
  },
  {
    id: "vb-2",
    label: "Home Studio",
    scene:
      "radial-gradient(circle at 78% 30%, rgba(255,214,150,0.9) 0 6%, transparent 24%), linear-gradient(180deg, #3b3240 0%, #5a4a55 62%, #2a2228 62%, #1f191d 100%)",
  },
  {
    id: "vb-3",
    label: "Minimal Wall",
    scene: "linear-gradient(180deg, #f0ece6 0%, #e2ddd5 70%, #cfc8be 70%, #c2baae 100%)",
  },
  {
    id: "vb-4",
    label: "Executive Study",
    scene:
      "linear-gradient(180deg, transparent 0 30%, #2e1f15 30% 33%, transparent 33% 60%, #2e1f15 60% 63%, transparent 63%), repeating-linear-gradient(90deg, #8b5a3c 0 5%, #a0522d 5% 9%, #6b4226 9% 13%, #c08a5b 13% 16%)",
  },
  {
    id: "vb-5",
    label: "Sunlit Loft",
    scene:
      "radial-gradient(ellipse at 18% 12%, rgba(255,244,210,0.95), transparent 45%), linear-gradient(135deg, #f6d9a8 0%, #e8b77a 45%, #9fb7a0 100%)",
  },
];

/* One tap each: None → Blur (Medium) → Sunlit Loft. `view` is what the camera shows; it catches up after "Updating preview…". */
const PHASES = [
  { sel: "none", view: "none", ms: 2200 },
  { sel: "medium", view: "none", busy: true, ms: 650 },
  { sel: "medium", view: "medium", ms: 2600 },
  { sel: "vb-5", view: "medium", busy: true, ms: 650 },
  { sel: "vb-5", view: "vb-5", ms: 2800 },
  { sel: "none", view: "vb-5", busy: true, ms: 650 },
];
const STILL = 2;

const SELECTED = "border-[#8ab4f8] bg-[#8ab4f8]/20 text-[#8ab4f8]";
const IDLE = "border-[#3c4043]";

function Section({ title, children }) {
  return (
    <div>
      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">{title}</p>
      {children}
    </div>
  );
}

function Choice({ on, children }) {
  return (
    <span className={`rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition-colors duration-300 ${on ? SELECTED : IDLE}`}>
      {children}
    </span>
  );
}

/** The in-call "Background effects" panel (dark call style), with `sel` chosen. */
function EffectsPanel({ sel, busy }) {
  return (
    <div className="flex w-[268px] shrink-0 flex-col self-start rounded-2xl border border-[#3c4043] bg-[#202124] p-3 text-white shadow-2xl" aria-hidden>
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-[13px] font-semibold">Background effects</p>
        <span className="flex h-7 w-7 items-center justify-center rounded-full" title="Close background effects">
          <Icon icon="mdi:close" className="text-[17px]" />
        </span>
      </div>
      <AnimatePresence initial={false}>
        {busy ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="mb-2 flex items-center gap-2 text-[11px] text-slate-300">
              <Icon icon="mdi:loading" className="animate-spin text-[15px]" />
              Updating preview…
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <div className={`space-y-3 transition-opacity duration-200 ${busy ? "opacity-50" : ""}`}>
        <Section title="Original">
          <Choice on={sel === "none"}>None</Choice>
        </Section>
        <Section title="Blur">
          <div className="flex flex-wrap gap-1.5">
            {BLUR.map((b) => (
              <Choice key={b.id} on={sel === b.id}>
                {b.label}
              </Choice>
            ))}
          </div>
        </Section>
        <Section title="Virtual backgrounds">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <span
                key={p.id}
                title={p.label}
                className={`h-12 w-16 overflow-hidden rounded-lg border transition-shadow duration-300 ${
                  sel === p.id ? "border-[#8ab4f8] ring-2 ring-[#8ab4f8]" : IDLE
                }`}
                style={{ background: p.scene }}
              />
            ))}
          </div>
        </Section>
        <Section title="Custom (JPEG, JPG, PNG, WebP)">
          <span className="inline-flex h-12 items-center gap-1.5 rounded-lg border border-[#3c4043] px-3 text-[11px] font-semibold">
            <Icon icon="mdi:upload" className="text-[15px]" />
            Upload
          </span>
        </Section>
      </div>
    </div>
  );
}

/** Background effects: the call's self-view next to the real panel, cycling None → Blur → a virtual background. */
export function BackgroundEffectsVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const [i, setI] = useState(0);
  const playing = show && onScreen && !reduce;

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % PHASES.length), PHASES[i].ms);
    return () => clearTimeout(t);
  }, [i, playing]);

  const phase = PHASES[reduce ? STILL : i];
  const blur = BLUR.find((b) => b.id === phase.view)?.px || 0;
  const scene = PRESETS.find((p) => p.id === phase.view)?.scene || "";

  return (
    <div ref={ref} className={CALL_FRAME}>
      <CallTopBar title="Design review" count={3} />
      <div className="relative flex min-h-0 flex-1 gap-3 p-3 pb-[68px]">
        <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl bg-[#3c4043] shadow-lg ring-2 ring-white/10">
          <CameraFeed blur={blur} scene={scene} />
          <span
            title="Unmuted"
            className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-white"
            aria-hidden
          >
            <Icon icon="material-symbols:mic-rounded" className="text-[15px]" />
          </span>
          <span className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white">
            Aarav Sharma (You)
          </span>
        </div>
        <EffectsPanel sel={phase.sel} busy={Boolean(phase.busy)} />
        <FloatingDock items={callDockItems(true)} />
      </div>
    </div>
  );
}
