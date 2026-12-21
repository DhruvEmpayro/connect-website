import { AnimatePresence, useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { useLoopClock } from "./CallPreJoinVisual";
import { CancelDialog, HandOverDialog, Toast } from "./MeetingHostDialogs";
import { MeetingHostCard } from "./MeetingHostCard";

const NEW_HOST = "Priya Shah";
const CANDIDATES = [
  { name: "Priya Shah", accepted: true },
  { name: "Sneha Pillai", accepted: true },
  { name: "Vivek Kulkarni", accepted: false },
  { name: "Meera Iyer", accepted: true },
];

/* Milliseconds into the loop: hand a meeting over to someone, then cancel another one. */
const AT = {
  handHover: 1800,
  handOpen: 2600,
  select: 4000,
  make: 5200,
  saving: 5600,
  handed: 6400,
  switchCard: 8000,
  cancelHover: 9200,
  cancelOpen: 10000,
  confirm: 11600,
  cancelling: 12000,
  cancelled: 12800,
  end: 14800,
};
const CYCLE = 15600;
const STILL = AT.select + 400;

const between = (t, a, b) => t >= a && t < b;

const REVIEW = {
  title: "Client demo · Acme",
  time: "2:30 PM",
  minutes: 45,
  invites: [
    { name: "Priya Shah", status: "accepted" },
    { name: "Sneha Pillai", status: "accepted" },
    { name: "Vivek Kulkarni", status: "pending" },
    { name: "Meera Iyer", status: "accepted" },
  ],
  guest: "Ankit Verma",
};
const SYNC = {
  title: "Design sync",
  time: "4:30 PM",
  minutes: 30,
  invites: [
    { name: "Neha Kapoor", status: "accepted" },
    { name: "Kabir Singh", status: "accepted" },
    { name: "Aarav Sharma", status: "pending" },
    { name: "Rahul Mehta", status: "accepted" },
  ],
  guest: "Dev Malhotra",
};

/** The Meetings page as the host: hand a meeting over to a teammate, then cancel one, each with Connect's own dialogs. */
export function MeetingHostVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;

  const handed = t >= AT.handed;
  const second = t >= AT.switchCard;
  const cancelled = t >= AT.cancelled;
  const review = { ...REVIEW, host: handed ? NEW_HOST : "Rohan Desai", mine: !handed };
  const sync = { ...SYNC, host: "Rohan Desai", mine: true, cancelled };
  const hotAction = between(t, AT.handHover, AT.handOpen) ? "hand" : between(t, AT.cancelHover, AT.cancelOpen) ? "cancel" : null;
  const toast = between(t, AT.handed, AT.handed + 1800) ? "Priya Shah is now the host" : between(t, AT.cancelled, AT.end) ? "Meeting cancelled" : null;

  return (
    <div ref={ref} className="relative flex h-full min-h-0 flex-col gap-2.5 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#f7f9fc] p-3">
      <div className="flex shrink-0 items-center justify-between gap-2">
        <span className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5 text-[10.5px]">
          {["Calendar", "Upcoming", "Past"].map((v) => (
            <span key={v} className={`rounded px-2 py-0.5 ${v === "Upcoming" ? "bg-white font-semibold text-[#0078d4] shadow-xs" : "text-slate-500"}`}>
              {v}
            </span>
          ))}
        </span>
        <span className="text-[10.5px] font-medium text-slate-500">Mon, 21 Dec 2026</span>
      </div>
      <MeetingHostCard m={review} open={!second} hotAction={hotAction === "hand" ? "hand" : null} />
      <MeetingHostCard m={sync} open={second} hotAction={hotAction === "cancel" ? "cancel" : null} />
      <AnimatePresence>
        {between(t, AT.handOpen, AT.handed) ? (
          <HandOverDialog
            key="hand"
            meeting={REVIEW.title}
            people={CANDIDATES}
            selected={t >= AT.select ? NEW_HOST : null}
            makeHot={between(t, AT.make, AT.saving)}
            saving={t >= AT.saving}
          />
        ) : null}
        {between(t, AT.cancelOpen, AT.cancelled) ? (
          <CancelDialog key="cancel" meeting={SYNC.title} confirmHot={between(t, AT.confirm, AT.cancelling)} cancelling={t >= AT.cancelling} />
        ) : null}
        {toast ? <Toast key={toast} text={toast} /> : null}
      </AnimatePresence>
    </div>
  );
}
