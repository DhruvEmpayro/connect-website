import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Av, useShown } from "./ConnectBento";
import { CallFrame, CallStage, CallTile, CameraFeed, TileGrid, useCallSeconds } from "./callStageParts";
import { HF_EASE } from "./tokens";

const PEER = "Sneha Pillai";
const SELF = "Aarav Sharma";
// "Calling …" until the call room is up, then "Call with …" while she rings, then she joins.
const STEP_MS = [1400, 3200];
const JOINED = STEP_MS.length;

function PersonRow({ name, sub, subTone = "text-white/50", children }) {
  return (
    <div className="flex items-center gap-2.5 px-3 py-2.5">
      <Av name={name} size="h-7 w-7 text-[11px]" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12px] font-medium text-white">{name}</p>
        <p className={`truncate text-[10.5px] ${subTone}`}>{sub}</p>
      </div>
      {children}
    </div>
  );
}

/** HuddlePeopleDrawer while the other person is being rung: "Calling…" and the pulsing Ringing pill. */
function RingingDrawer({ reduce }) {
  return (
    <motion.aside
      initial={reduce ? false : { opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 18 }}
      transition={{ duration: 0.4, ease: HF_EASE }}
      className="absolute bottom-0 right-3 top-3 z-10 flex w-[250px] flex-col overflow-hidden rounded-3xl border border-[#3c4043] bg-[#292a2d] text-white shadow-[0_8px_40px_rgba(0,0,0,0.55)]"
    >
      <div className="flex items-center gap-1.5 border-b border-[#3c4043] px-3 pb-2.5 pt-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80">
          <Icon icon="mdi:close" className="text-[19px]" aria-hidden />
        </span>
        <p className="text-[18px] tracking-tight">People</p>
      </div>
      <div className="flex flex-col gap-4 p-3">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-white/40">In the Meeting</p>
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1F242C]">
            <p className="flex items-center justify-between px-3 py-2 text-[12px] font-medium">
              Contributors
              <span className="flex items-center gap-1 text-white/60">
                1
                <Icon icon="mdi:chevron-up" className="text-[16px]" aria-hidden />
              </span>
            </p>
            <div className="border-t border-white/[0.06]">
              <PersonRow name={`${SELF} (You)`} sub="In Connect">
                <span className="flex items-center gap-1 text-[15px] text-white/75" aria-hidden>
                  <Icon icon="material-symbols:videocam-rounded" />
                  <Icon icon="material-symbols:mic-rounded" />
                </span>
              </PersonRow>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-white/50">Calling</p>
          <div className="overflow-hidden rounded-xl border border-[#8ab4f8]/40">
            <PersonRow name={PEER} sub="Calling…" subTone="text-[#8ab4f8]">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#8ab4f8]/15 px-2.5 py-1 text-[10.5px] font-medium text-[#8ab4f8]">
                <Icon icon="mdi:phone-ring-outline" className="animate-pulse text-[12px] motion-reduce:animate-none" aria-hidden />
                Ringing
              </span>
            </PersonRow>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

/** A 1:1 call started from a chat: "Calling…" while she rings, then her camera, live timer and the call dock. */
export function DirectCallVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const [step, setStep] = useState(0);
  const [peerTalks, setPeerTalks] = useState(true);
  const stage = reduce ? JOINED : step;
  const joined = stage === JOINED;

  useEffect(() => {
    if (!show || reduce || joined) return undefined;
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS[step]);
    return () => clearTimeout(t);
  }, [show, reduce, joined, step]);

  useEffect(() => {
    if (!joined || reduce || !onScreen) return undefined;
    const t = setInterval(() => setPeerTalks((v) => !v), 2600);
    return () => clearInterval(t);
  }, [joined, reduce, onScreen]);

  const elapsed = useCallSeconds(stage > 0 && onScreen && !reduce, reduce ? 252 : 0);
  const tileMotion = (delay) => ({
    initial: reduce ? false : { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.45, delay, ease: HF_EASE },
  });

  return (
    <CallFrame
      ref={ref}
      title={stage === 0 ? `Calling ${PEER}` : `Call with ${PEER}`}
      net={stage === 0 ? { status: "Connecting…" } : {}}
      elapsed={elapsed}
      people={joined ? 2 : 1}
    >
      <CallStage className={joined ? "" : "pr-[270px]"}>
        <TileGrid solo={!joined}>
          <motion.div key={joined ? "self-beside" : "self-alone"} {...tileMotion(0)}>
            <CallTile name={SELF} self speaking={joined && !peerTalks} feed={<CameraFeed who="aarav" reduce={reduce} />} />
          </motion.div>
          {joined ? (
            <motion.div {...tileMotion(0.15)}>
              <CallTile name={PEER} speaking={peerTalks} feed={<CameraFeed who="sneha" reduce={reduce} />} />
            </motion.div>
          ) : null}
        </TileGrid>
        <AnimatePresence>{joined ? null : <RingingDrawer key="people" reduce={reduce} />}</AnimatePresence>
      </CallStage>
    </CallFrame>
  );
}
