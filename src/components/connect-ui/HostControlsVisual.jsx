import { AnimatePresence, motion, useInView } from "framer-motion";
import { Av, useShown } from "./ConnectBento";
import { useLoopClock } from "./CallPreJoinVisual";
import { PeopleDrawer } from "./CallPeopleDrawer";
import {
  InviteApprovalBanner,
  LeaveDialog,
  RemoveDialog,
} from "./HostControlParts";
import {
  CALL_FRAME,
  CallTopBar,
  CameraFeed,
  FloatingDock,
  HostTag,
  MicBadge,
  TileBadge,
  TileName,
  callDockItems,
} from "./callDrawerParts";

const SELF = { name: "Aarav Sharma", self: true, host: true };
const SNEHA = { name: "Sneha Pillai" };
const PRIYA = { name: "Priya Shah", muted: true };
const RAHUL = { name: "Rahul Mehta" };

/* Milliseconds into the loop: approve an invite, remove someone, then hand over host while leaving. */
const AT = {
  banner: 800,
  accept: 2400,
  joined: 3000,
  drawer: 3600,
  removeHover: 5000,
  removeAsk: 5600,
  removeConfirm: 6800,
  removed: 7500,
  drawerOff: 8200,
  leave: 9000,
  handHover: 10000,
  pick: 10600,
  select: 11400,
  askHover: 12000,
  waiting: 12600,
  end: 14400,
};
const CYCLE = 15000;
const STILL = AT.removeAsk + 200;

const between = (t, a, b) => t >= a && t < b;

function HostTile({ p, speaking }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.86 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.86 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={`relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded-2xl bg-[#3c4043] shadow-lg ring-2 transition-shadow duration-300 ${
        speaking
          ? "shadow-[0_0_24px_rgba(138,180,248,0.35)] ring-[#8ab4f8] ring-offset-2 ring-offset-[#202124]"
          : "ring-white/10"
      }`}
    >
      {p.self ? (
        <CameraFeed />
      ) : (
        <Av name={p.name} size="h-16 w-16 text-[24px]" />
      )}
      <div className="absolute right-2 top-2 flex gap-1.5">
        {p.self ? null : (
          <TileBadge
            className="bg-[#ea4335] text-white"
            icon="material-symbols:videocam-off-rounded"
            title="Camera off"
          />
        )}
        <MicBadge muted={p.muted} />
      </div>
      <TileName name={p.name} self={p.self}>
        {p.host ? <HostTag /> : null}
      </TileName>
    </motion.div>
  );
}

/** Host controls: approve an invite, remove a participant, then hand host over (or end for everyone) when leaving. */
export function HostControlsVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;

  const joined = t >= AT.joined;
  const removed = t >= AT.removed;
  const people = [
    SELF,
    SNEHA,
    ...(removed ? [] : [PRIYA]),
    ...(joined ? [RAHUL] : []),
  ];
  const removing = between(t, AT.removeAsk, AT.removed);
  const step = t >= AT.waiting ? "waiting" : t >= AT.pick ? "pick" : "choose";
  const candidates = people.filter((p) => !p.self);

  return (
    <div ref={ref} className={`${CALL_FRAME} relative`}>
      <CallTopBar title="Release planning" count={people.length} />
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="grid h-full grid-cols-2 grid-rows-2 gap-3 p-3 pb-[68px]">
          <AnimatePresence mode="popLayout">
            {people.map((p) => (
              <HostTile key={p.name} p={p} speaking={p.name === SNEHA.name} />
            ))}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {between(t, AT.banner, AT.joined) ? (
            <InviteApprovalBanner
              key="banner"
              name={RAHUL.name}
              by="Priya Shah"
              acceptHot={t >= AT.accept}
            />
          ) : null}
        </AnimatePresence>
        <AnimatePresence>
          {between(t, AT.drawer, AT.drawerOff) ? (
            <PeopleDrawer
              key="people"
              people={people}
              canRemove
              compact
              removeHot={
                between(t, AT.removeHover, AT.removed) ? PRIYA.name : null
              }
            />
          ) : null}
        </AnimatePresence>
        <FloatingDock items={callDockItems()} />
      </div>
      <AnimatePresence>
        {removing ? (
          <RemoveDialog
            key="remove"
            name={PRIYA.name}
            confirmHot={t >= AT.removeConfirm}
          />
        ) : null}
      </AnimatePresence>
      <AnimatePresence>
        {between(t, AT.leave, AT.end) ? (
          <LeaveDialog
            key="leave"
            step={step}
            candidates={candidates}
            selected={t >= AT.select ? RAHUL.name : null}
            handHot={between(t, AT.handHover, AT.pick)}
            askHot={between(t, AT.askHover, AT.waiting)}
            waitingFor={RAHUL.name}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
