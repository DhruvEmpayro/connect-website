import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { HF_EASE } from "./tokens";
import { AppBackdrop, CALLER, ModalLayer, PreJoinModal, useLoopClock } from "./CallPreJoinVisual";

const CYCLE = 9000;
const RING_AT = 600;
const STOP = { phone: 4200, missed: 4800 };
const PANEL = 5200;
const RESET = 8400;
const STILL = 2000;

const rise = (reduce) => ({
  initial: reduce ? false : { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: HF_EASE },
});

/** Answered on the phone: the header's blinking "call on another device" control, with its panel. */
function OtherDevice({ open, reduce }) {
  return (
    <motion.span className="relative flex" {...rise(reduce)}>
      <span className={`relative flex h-8 w-8 items-center justify-center rounded-xl text-amber-600 ${open ? "bg-amber-100" : "bg-amber-50"}`}>
        <span className="absolute inset-0 animate-pulse rounded-xl ring-1 ring-amber-300 motion-reduce:animate-none" />
        <Icon icon="mdi:monitor-cellphone" className="relative text-[18px]" />
        <span className="absolute right-1 top-1 h-2 w-2 animate-pulse rounded-full bg-emerald-500 ring-2 ring-white motion-reduce:animate-none" />
      </span>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="panel"
            {...rise(reduce)}
            className="absolute right-0 top-[calc(100%+10px)] z-20 w-[310px] rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-[0_16px_40px_-12px_rgba(15,23,42,0.35)]"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-200">
                <Icon icon="mdi:monitor-cellphone" className="text-[20px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-semibold text-slate-800">You&apos;re in this call on another device</span>
                <span className="mt-0.5 block truncate text-[11px] text-slate-500">Connect with {CALLER}</span>
              </span>
              <Icon icon="mdi:close" className="-mr-1 -mt-1 shrink-0 text-[16px] text-slate-400" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <span className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#0078d4] px-3 text-[11px] font-semibold text-white">
                <Icon icon="mdi:swap-horizontal" className="text-[16px]" />
                Switch here
              </span>
              <span className="inline-flex h-9 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 px-3 text-[11px] font-semibold text-rose-600">
                Leave call
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.span>
  );
}

/** Nobody answered: the chat's "You missed a Connect" card. */
function MissedCard({ reduce }) {
  return (
    <motion.div className="flex" {...rise(reduce)}>
      <div className="inline-flex max-w-full items-start gap-2.5 rounded-xl border border-red-200 bg-gradient-to-br from-red-50 to-white px-3 py-2.5 shadow-sm">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-sm">
          <Icon icon="mdi:headphones" className="text-[19px]" />
        </span>
        <div className="min-w-0 pt-0.5">
          <p className="flex flex-wrap items-center gap-x-2">
            <span className="text-[13px] font-semibold text-slate-900">You missed a Connect</span>
            <span className="text-[11px] text-slate-500">10:42 AM</span>
          </p>
          <p className="mt-0.5 text-[11px] text-slate-600">{CALLER} was in a Connect for less than a minute.</p>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Incoming call: the join modal rings over the chat. Every other loop it is answered on the phone
 * (here it stops ringing and shows the call is on another device); otherwise it goes unanswered
 * and lands as a missed call.
 */
export function IncomingCallVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;
  const story = Math.floor(ms / CYCLE) % 2 ? "missed" : "phone";
  const ringing = show && t >= RING_AT && t < STOP[story];
  const after = t >= STOP[story] && t < RESET;

  return (
    <div ref={ref} className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.7)]">
      <AppBackdrop
        ringing={ringing}
        missed={after && story === "missed" ? 1 : 0}
        header={<AnimatePresence>{after && story === "phone" ? <OtherDevice key="other" open={t >= PANEL} reduce={reduce} /> : null}</AnimatePresence>}
      >
        <AnimatePresence>{after && story === "missed" ? <MissedCard key="missed" reduce={reduce} /> : null}</AnimatePresence>
      </AppBackdrop>
      <ModalLayer open={ringing} reduce={reduce}>
        <PreJoinModal heading={`Join Connect with ${CALLER}`} action="Join Connect" />
      </ModalLayer>
    </div>
  );
}
