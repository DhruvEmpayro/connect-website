import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { CallFrame, CallStage, CallTile, CameraFeed, TileGrid, useCallSeconds } from "./callStageParts";
import { HF_EASE } from "./tokens";

const PEER = "Sneha Pillai";
const SELF = "Aarav Sharma";

/*
 * Copy from callNetworkStatus.js (selfNetworkNotice) and callConnectionStatus.js. While the room is
 * reconnecting the header title reads "Calling …" again; the cover only appears after a 1.2 s blip.
 */
const PHASES = [
  { ms: 3000, net: {} },
  { ms: 2600, net: { bars: 1, tone: "warning", notice: "Weak network" }, tip: "Your network is weak. Others may not hear or see you well." },
  { ms: 1500, net: { bars: 0, tone: "bad", notice: "Unstable connection" }, tip: "Your connection is unstable. Others may not hear or see you." },
  { ms: 1200, net: { bars: 0, tone: "bad", status: "Reconnecting…" }, dropped: true },
  { ms: 3000, net: { bars: 0, tone: "bad", status: "Reconnecting…" }, dropped: true, cover: true },
];
const REDUCED = 1;

/** CallReconnectingOverlay: covers the stage and dock until you are back; you can still leave. */
function ReconnectingCover() {
  return (
    <motion.div
      key="reconnecting"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 z-40 flex items-center justify-center bg-[#202124]/95 px-6 backdrop-blur-md"
    >
      <div className="flex max-w-[330px] flex-col items-center text-center">
        <span className="relative mb-4 inline-flex h-14 w-14 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border-[3px] border-white/15 border-t-[#8ab4f8] motion-reduce:animate-none" />
          <Icon icon="lucide:wifi" className="text-[24px] text-white/85" aria-hidden />
        </span>
        <p className="text-[18px] font-semibold text-white">Reconnecting…</p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/70">Your connection to the call dropped. We&apos;re getting you back in.</p>
        <p className="mt-1 text-[11px] text-white/45">Others see you as reconnecting.</p>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ea4335] px-4 py-1.5 text-[12.5px] font-semibold text-white">
          <Icon icon="material-symbols:call-end-rounded" className="text-[16px]" aria-hidden />
          Leave call
        </span>
      </div>
    </motion.div>
  );
}

/** A 1:1 call riding out a bad network: header signal good → weak → unstable, the reconnecting cover, then back. */
export function ReconnectVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const [index, setIndex] = useState(0);
  const phase = PHASES[reduce ? REDUCED : index];

  useEffect(() => {
    if (!show || reduce || !onScreen) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % PHASES.length), PHASES[index].ms);
    return () => clearTimeout(t);
  }, [show, reduce, onScreen, index]);

  const elapsed = useCallSeconds(onScreen && !reduce, 461);

  return (
    <CallFrame
      ref={ref}
      title={phase.dropped ? `Calling ${PEER}` : `Call with ${PEER}`}
      net={phase.net}
      elapsed={elapsed}
      overlay={phase.cover ? <ReconnectingCover /> : null}
    >
      <CallStage>
        <AnimatePresence mode="wait">
          {phase.tip ? (
            <motion.span
              key={phase.tip}
              initial={reduce ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: HF_EASE }}
              className="absolute inset-x-0 top-2 z-10 mx-auto w-fit rounded-md bg-[#3c4043] px-2.5 py-1 text-[10.5px] text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.6)]"
            >
              {phase.tip}
            </motion.span>
          ) : null}
        </AnimatePresence>
        <TileGrid>
          <CallTile name={SELF} self feed={<CameraFeed who="aarav" reduce={reduce} />} />
          <CallTile name={PEER} speaking={index === 0 && !reduce} feed={<CameraFeed who="sneha" reduce={reduce} />} />
        </TileGrid>
      </CallStage>
    </CallFrame>
  );
}
