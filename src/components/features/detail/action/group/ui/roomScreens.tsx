"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CallScreen, CallTile, Face, full, Ic, Mouse, PEOPLE, Pop, Pressed } from "../../connect/appKit";
import { Drawer, PersonRow } from "../../connect/groupScreens";
import type { BoardProps, Person } from "../../messaging/boardKit";
import { dev, vikram, zoya } from "../peopleBoards";

/* A running group call as it looks in Connect (Connect-Frontend: HuddleParticipantGrid, HuddlePeopleDrawer, HostInviteApprovalBanner, HostLeaveModal, HuddleScreenShareRail). */

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;
const TITLE = "Group call · Sales Team";
const SPRING = { type: "spring", stiffness: 190, damping: 23 } as const;

/** The app's grid: two columns for up to four people, then three. */
function Grid({ people, children }: { people: Person[]; children: (who: Person) => ReactNode }) {
  const columns = people.length > 4 ? 3 : 2;
  return (
    <div className="grid h-full gap-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${Math.ceil(people.length / columns)}, minmax(0, 1fr))` }}>
      <AnimatePresence initial={false} mode="popLayout">
        {people.map((who) => (
          <motion.div key={who.name} layout initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.2 } }} transition={SPRING} className="relative min-h-0 min-w-0">
            {children(who)}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

const ALL = [arjun, priya, neha, kabir, rahul, meera, zoya, dev, vikram];
const HERE = [4, 6, 9, 9, 9, 9, 9, 9];
const SPEAKS = [null, null, null, priya, rahul, neha, neha, neha];
export const GRID_TIMES = [1300, 1300, 1500, 2100, 2100, 1100, 450, 3400] as const;
/** Everyone in one grid, a blue ring on whoever speaks, and one person made large. */
export function GridScreen({ step }: BoardProps) {
  const large = step >= 7;
  return (
    <CallScreen
      title={TITLE}
      time={["00:04", "00:09", "00:15", "02:40", "02:52", "03:05", "03:05", "03:07"][step]}
      count={HERE[step]}
      float={
        <motion.div initial={false} animate={{ opacity: large ? 1 : 0 }} transition={{ duration: 0.25 }} className="absolute inset-0 z-40 grid place-items-center bg-[#000]/80">
          <motion.div initial={false} animate={{ scale: large ? 1 : 0.6 }} transition={SPRING} className="relative aspect-video w-[68%]">
            <span className="absolute -top-14 right-0 grid h-11 w-11 place-items-center rounded-full bg-[#3c4043]">
              <Ic i="mdi:close" size={24} />
            </span>
            <CallTile who={neha} talking={large} className="h-full" />
          </motion.div>
        </motion.div>
      }
    >
      <Grid people={ALL.slice(0, HERE[step])}>
        {(who) => (
          <>
            <CallTile who={who} you={who === arjun} host={who === arjun} talking={who === SPEAKS[step]} muted={who === dev || who === meera} className="h-full" />
            {who === neha ? <Mouse on={step === 5 || step === 6} down={step === 6} /> : null}
          </>
        )}
      </Grid>
    </CallScreen>
  );
}

const EMOJIS = ["👍", "❤️", "😂", "😮", "🎉", "👏"];
const FLOATS = [
  { emoji: "👏", name: "You", left: 4, delay: 0 },
  { emoji: "❤️", name: "Priya Shah", left: 12, delay: 0.5 },
  { emoji: "👏", name: "Rahul Mehta", left: 7, delay: 1 },
];
export const TURNS_TIMES = [1300, 450, 2300, 1300, 450, 2600, 900, 450, 3600] as const;
/** A raised hand, an emoji that floats up, and the People panel that shows both hands. */
export function TurnsScreen({ step }: BoardProps) {
  const hand = step >= 2;
  const menu = step === 3 || step === 4;
  const panel = step >= 8;
  const team = [arjun, priya, neha, kabir, rahul, meera];
  const raised = (who: Person) => (who === arjun && hand) || (who === kabir && step >= 5);
  return (
    <CallScreen
      title={TITLE}
      time="12:26"
      count={6}
      hand={hand}
      open={panel ? "people" : menu ? "react" : undefined}
      spot={step < 2 ? "hand" : step === 6 || step === 7 ? "people" : undefined}
      down={step === 1 || step === 7}
      float={
        <>
          <Pop on={menu} from="below" className="absolute inset-x-0 bottom-[86px] z-30 mx-auto flex w-max translate-x-[70px] items-center gap-1.5 rounded-full border border-slate-200 bg-[#fff] px-3 py-1.5 shadow-2xl">
            {EMOJIS.map((emoji) => (
              <Pressed key={emoji} on={emoji === "👏" && menu} down={step === 4} className="grid h-11 w-11 place-items-center text-[28px]">
                {emoji}
              </Pressed>
            ))}
            <Ic i="mdi:close" size={23} className="mx-1.5 text-slate-500" />
          </Pop>
          {step === 5
            ? FLOATS.map(({ emoji, name, left, delay }) => (
                <motion.span key={name} initial={{ y: 0, opacity: 0, scale: 0.4 }} animate={{ y: -400, opacity: [0, 1, 1, 0], scale: 1, x: [0, 16, -12, 10] }} transition={{ duration: 2.4, delay, ease: "easeOut" }} className="absolute bottom-20 z-40 flex flex-col items-center gap-1" style={{ left: `${left}%` }}>
                  <span className="text-[58px] leading-none">{emoji}</span>
                  <span className="rounded-full bg-[#000]/70 px-3 py-0.5 text-[15px] font-semibold">{name}</span>
                </motion.span>
              ))
            : null}
        </>
      }
      side={
        <Side on={panel}>
          <Drawer title="People">
            <PeopleList count={6}>
              {team.map((who) => (
                <PersonRow key={who.name} who={who} sub={raised(who) ? "In Connect · Hand raised" : who === priya ? "Meeting host" : "In Connect"} you={who === arjun} host={who === priya}>
                  {raised(who) ? <Hand /> : null}
                  <Mic />
                </PersonRow>
              ))}
            </PeopleList>
          </Drawer>
        </Side>
      }
    >
      <Grid people={team}>{(who) => <CallTile who={who} you={who === arjun} host={who === priya} talking={who === priya} hand={raised(who)} muted={who === rahul} className="h-full" />}</Grid>
    </CallScreen>
  );
}

/** Slides a panel in beside the call. */
const Side = ({ on, children }: { on: boolean; children: ReactNode }) => (
  <motion.div initial={false} animate={{ width: on ? 366 : 0 }} transition={{ type: "spring", stiffness: 190, damping: 26 }} className="flex shrink-0 justify-end overflow-hidden">
    <div className="flex h-full w-[366px] shrink-0">{children}</div>
  </motion.div>
);
const PeopleList = ({ count, children }: { count: number; children: ReactNode }) => (
  <div className="p-4">
    <div className="rounded-2xl bg-[#1f242c] pb-1">
      <span className="flex justify-between px-4 pt-3 pb-1.5 text-[15px] font-medium">
        Contributors <span className="text-[#fff]/65">{count}</span>
      </span>
      {children}
    </div>
  </div>
);
const Hand = () => (
  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f9ab00] text-zinc-800">
    <Ic i="mdi:hand-back-left" size={17} />
  </span>
);
const Mic = ({ off = false }: { off?: boolean }) => (
  <span className={cn("grid h-7 w-7 place-items-center rounded-full transition-colors duration-200", off ? "bg-[#ea4335]" : "text-[#fff]/80")}>
    <Ic i={off ? "material-symbols:mic-off-outline-rounded" : "material-symbols:mic-outline-rounded"} size={19} />
  </span>
);

const lit = (on: boolean) => (on ? "bg-sky-500/30" : "bg-sky-500/10");
/** The app's dark window for the host's choices. */
function Ask({ on, title, sub, children }: { on: boolean; title: string; sub: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {on ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} className="absolute inset-0 z-40 grid place-items-center bg-[#000]/75 text-[#fff]">
          <motion.div initial={{ scale: 0.93, y: 16 }} animate={{ scale: 1, y: 0 }} transition={SPRING} className="w-[500px] rounded-3xl border border-[#fff]/10 bg-[#252830] shadow-2xl">
            <span className="flex items-start justify-between gap-4 border-b border-[#fff]/10 px-6 py-4">
              <span>
                <span className="block text-[19px] font-semibold">{title}</span>
                <span className="mt-1 block text-[14.5px] text-[#fff]/65">{sub}</span>
              </span>
              <Ic i="mdi:close" size={24} className="text-[#fff]/65" />
            </span>
            <div className="flex flex-col gap-2.5 px-6 py-5">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
function Choice({ icon, title, sub, red = false, mouse = false, down = false }: { icon: string; title: string; sub: string; red?: boolean; mouse?: boolean; down?: boolean }) {
  return (
    <span className={cn("relative flex items-center gap-4 rounded-xl border px-4 py-3 transition-colors", red ? cn("border-red-500/25", mouse ? "bg-red-500/25" : "bg-red-500/10") : cn("border-sky-500/25", lit(mouse)))}>
      <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full", red ? "bg-[#ea4335]" : "bg-sky-600")}>
        <Ic i={icon} size={23} />
      </span>
      <span className="leading-snug">
        <span className="block text-[16.5px] font-semibold">{title}</span>
        <span className="block text-[14px] text-[#fff]/65">{sub}</span>
      </span>
      <Mouse on={mouse} down={down} className="left-[82%]" />
    </span>
  );
}

export const HOST_TIMES = [1800, 450, 1900, 1400, 450, 1500, 1600, 1500, 1000, 1700, 2000, 3400] as const;
/** What only the host can do: let someone in, mute, remove, and hand the role over. */
export function HostScreen({ step }: BoardProps) {
  const panel = step >= 3 && step <= 7;
  const muted = step >= 4;
  const team = [...(step >= 11 ? [] : [arjun]), priya, kabir, ...(step >= 7 ? [] : [vikram]), ...(step >= 2 ? [meera] : [])];
  return (
    <CallScreen
      title={TITLE}
      time={step >= 11 ? "24:10" : "18:32"}
      count={team.length}
      open={panel ? "people" : undefined}
      spot={step === 8 ? "leave" : undefined}
      float={
        <>
          <Pop on={step < 2} from="below" className="absolute inset-x-0 top-4 z-30 mx-auto w-[540px] rounded-2xl border border-[#3c4043] bg-[#303134] shadow-2xl">
            <span className="flex items-center gap-2.5 border-b border-[#3c4043] px-4 py-2.5 text-[15.5px] font-semibold">
              <Ic i="mdi:account-plus" size={21} className="text-[#8ab4f8]" /> Approve invites <span className="font-normal text-[#fff]/65">· 1 waiting</span>
              <span className="ml-auto grid h-6 w-6 place-items-center rounded-full bg-[#8ab4f8] text-[13px] font-bold text-zinc-800">1</span>
              <Ic i="mdi:close" size={20} className="text-[#fff]/60" />
            </span>
            <span className="flex items-center gap-3 px-4 py-2.5">
              <Face who={meera} size={42} />
              <span className="flex-1 leading-tight">
                <span className="block text-[16.5px] font-medium">{full(meera)}</span>
                <span className="block text-[14px] text-[#fff]/65">by {full(priya)}</span>
              </span>
              <span className="px-3 text-[15px] font-medium text-[#fff]/75">Decline</span>
              <Pressed on={step < 2} down={step === 1} className="flex items-center gap-1.5 rounded-full bg-[#8ab4f8] px-4 py-1.5 text-[15px] font-semibold text-zinc-800">
                <Ic i="mdi:check" size={19} /> Accept
              </Pressed>
            </span>
          </Pop>
          <Pop on={step === 11} delay={0.4} from="below" className="absolute inset-x-0 top-5 z-30 mx-auto flex w-max items-center gap-2.5 rounded-full bg-[#fff] px-5 py-2.5 text-[17px] font-semibold text-slate-800 shadow-2xl">
            <Ic i="mdi:check-circle" size={24} className="text-emerald-600" /> You left. Priya is the host now
          </Pop>
        </>
      }
      side={
        <>
          <Side on={panel}>
            <Drawer title="People">
              <PeopleList count={team.length}>
                {team.map((who) => (
                  <PersonRow key={who.name} who={who} sub={who === arjun ? "Meeting host" : "In Connect"} you={who === arjun} host={who === arjun}>
                    <span className="relative">
                      <Mic off={who === kabir && muted} />
                      <Mouse on={who === kabir && (step === 3 || step === 4)} down={step === 4} />
                    </span>
                    {who === arjun ? null : (
                      <span className={cn("relative grid h-8 w-8 place-items-center rounded-full", who === vikram && step === 5 && "bg-[#fff]/15")}>
                        <Ic i="material-symbols:person-cancel-outline-rounded" size={21} className="text-[#fff]/80" />
                        <Mouse on={who === vikram && step === 5} />
                      </span>
                    )}
                  </PersonRow>
                ))}
              </PeopleList>
            </Drawer>
          </Side>
          <Ask on={step === 6} title="Remove from Connect?" sub="They will be disconnected from this Connect immediately.">
            <Choice red mouse icon="mdi:phone-hangup" title={`Remove ${full(vikram)}`} sub="Disconnect them from this Connect immediately" />
            <span className="py-1.5 text-center text-[15.5px] font-semibold text-[#fff]/65">Stay in Connect</span>
          </Ask>
          <Ask on={step === 9} title="You’re the host" sub="Others are still in this Connect. End for everyone or hand host to someone else.">
            <Choice red icon="mdi:phone-hangup" title="End meeting for everyone" sub="All participants leave and the Connect closes" />
            <Choice mouse icon="mdi:account-arrow-right" title="Hand over host" sub="Choose a person, then leave after they accept" />
            <span className="py-1.5 text-center text-[15.5px] font-semibold text-[#fff]/65">Stay in Connect</span>
          </Ask>
          <Ask on={step === 10} title="Hand over host" sub="Pick someone currently in this Connect. You’ll leave once they accept.">
            {[priya, kabir, meera].map((who) => (
              <span key={who.name} className={cn("flex items-center gap-3 rounded-xl border px-3 py-2 text-[16.5px] font-semibold", who === priya ? "border-sky-500/40 bg-sky-500/15" : "border-transparent")}>
                <Face who={who} size={40} /> {full(who)}
                {who === priya ? <Ic i="mdi:check-circle" size={25} className="ml-auto text-sky-400" /> : <span className="ml-auto h-6 w-6 rounded-full border border-[#fff]/30" />}
              </span>
            ))}
            <span className="mt-1 grid grid-cols-2 gap-3 border-t border-[#fff]/10 pt-4 text-center text-[16px] font-semibold">
              <span className="rounded-xl border border-[#fff]/15 py-2.5">Back</span>
              <span className="relative rounded-xl bg-sky-600 py-2.5">
                Ask to take host <Mouse on={step === 10} />
              </span>
            </span>
          </Ask>
        </>
      }
    >
      <Grid people={team}>{(who) => <CallTile who={who} you={who === arjun} host={who === (step >= 11 ? priya : arjun)} talking={who === priya} muted={who === kabir && muted} className="h-full" />}</Grid>
    </CallScreen>
  );
}

const PLANS = [
  { name: "Starter", price: "₹499", perks: ["5 members", "Chat and calls"] },
  { name: "Pro", price: "₹999", perks: ["Group calls", "Shared files"], main: true },
  { name: "Business", price: "₹1,999", perks: ["Admin controls", "Fast support"] },
];
/** A line drawn on the shared screen, with the drawer's name at its end. */
function Ink({ on, d, colour, name, at, delay = 0 }: { on: boolean; d: string; colour: string; name: string; at: [number, number]; delay?: number }) {
  return (
    <>
      <svg viewBox="0 0 800 450" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <motion.path d={d} fill="none" stroke={colour} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={on ? { pathLength: { duration: 1.1, delay, ease: "easeInOut" }, opacity: { duration: 0.05, delay } } : { duration: 0.2 }} />
      </svg>
      <motion.span initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ delay: on ? delay + 0.7 : 0, duration: 0.2 }} className="absolute flex items-start" style={{ left: `${at[0] / 8}%`, top: `${at[1] / 4.5}%`, color: colour }}>
        <Ic i="ph:cursor-fill" size={27} />
        <span className="mt-4 rounded-full px-2.5 py-0.5 text-[14px] font-semibold text-[#fff]" style={{ background: colour }}>
          {name}
        </span>
      </motion.span>
    </>
  );
}

export const PRESENT_TIMES = [2300, 1000, 450, 2400, 3800] as const;
/** Someone shares a screen; you press the pencil and draw on it, and so does the team. */
export function PresentScreen({ step }: BoardProps) {
  const pen = step >= 2;
  const rail = [neha, arjun, rahul, meera];
  return (
    <CallScreen
      title={TITLE}
      time="09:48"
      count={4}
      draws
      spot={step === 1 || step === 2 ? "draw" : undefined}
      down={step === 2}
      open={pen ? "draw" : undefined}
      side={
        <div className="flex w-[232px] shrink-0 flex-col border-l border-[#3c4043] bg-[#1a1b1e]">
          <span className="flex h-[66px] shrink-0 items-center justify-between border-b border-[#3c4043] px-4 text-[14px] font-semibold tracking-wide text-[#bdc1c6] uppercase">
            People
            <span className="flex items-center gap-1.5">
              <span className="rounded-full bg-[#fff]/10 px-2 py-0.5 text-[#fff]">4</span>
              <Ic i="mdi:chevron-right" size={22} />
            </span>
          </span>
          <span className="grid min-h-0 flex-1 grid-rows-4 gap-3 p-3">
            {rail.map((who) => (
              <CallTile key={who.name} small who={who} you={who === arjun} host={who === arjun} talking={who === (step >= 4 ? rahul : step === 3 ? arjun : neha)} muted={who === meera} />
            ))}
          </span>
        </div>
      }
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-[#fff] text-slate-800">
        <span className="flex h-[40px] shrink-0 items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 text-[14.5px] text-slate-600">
          {["#ff5f57", "#febc2e", "#28c840"].map((dot) => (
            <span key={dot} className="h-3 w-3 rounded-full" style={{ background: dot }} />
          ))}
          <span className="ml-3 flex h-7 flex-1 items-center gap-2 rounded-lg bg-[#fff] px-3">
            <Ic i="mdi:lock" size={15} /> acme.com/prices
          </span>
        </span>
        <div className="relative flex min-h-0 flex-1 flex-col px-8 py-5">
          <span className="text-[27px] font-bold text-slate-900">Choose your plan</span>
          <span className="text-[16px] text-slate-600">Change it any time</span>
          <span className="mt-4 grid min-h-0 flex-1 grid-cols-3 gap-5">
            {PLANS.map(({ name, price, perks, main }) => (
              <span key={name} className={cn("flex flex-col rounded-2xl border-2 p-5", main ? "border-[#0078d4] bg-sky-50" : "border-slate-200")}>
                <span className="text-[18px] font-semibold">{name}</span>
                <span className="mt-1 text-[30px] font-bold text-slate-900">{price}</span>
                {perks.map((perk) => (
                  <span key={perk} className="mt-2 flex items-center gap-2 text-[15.5px] text-slate-600">
                    <Ic i="mdi:check" size={19} className="text-emerald-600" /> {perk}
                  </span>
                ))}
                <span className={cn("mt-auto rounded-xl py-2 text-center text-[16px] font-semibold", main ? "bg-[#0078d4] text-[#fff]" : "bg-slate-100")}>Choose</span>
              </span>
            ))}
          </span>
          <Ink on={step >= 3} colour="#b45309" name="You" d="M376 152C334 134 284 144 284 172C284 200 330 210 360 202C398 194 402 158 350 144" at={[400, 156]} />
          <Ink on={step >= 4} delay={0.3} colour="#7e22ce" name="Rahul" d="M516 60C560 58 600 72 636 104M636 104L632 78M636 104L608 102" at={[642, 104]} />
          <Ink on={step >= 4} delay={1.1} colour="#9d174d" name="Meera" d="M50 408C100 418 160 416 226 404" at={[232, 398]} />
        </div>
      </div>
    </CallScreen>
  );
}

export const LINK_TIMES = [1700, 2000, 2500, 3600] as const;
/** One person's connection gets weak and drops; their tile waits, and they come back into the same call. */
export function LinkScreen({ step }: BoardProps) {
  const team = [arjun, priya, neha, kabir, rahul, meera];
  const weak = step === 1;
  const hold = step === 2;
  return (
    <CallScreen title={TITLE} time={["15:02", "15:09", "15:14", "15:21"][step]} count={6}>
      <Grid people={team}>
        {(who) => (
          <CallTile who={who} you={who === arjun} host={who === arjun} talking={who === (step === 3 ? kabir : priya)} muted={who === meera} className="h-full">
            {who === kabir ? (
              <>
                <Pop on={weak} className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#b45309] px-2.5 py-1 text-[14px] font-semibold">
                  <Ic i="mdi:wifi-strength-1-alert" size={18} /> Poor connection
                </Pop>
                <motion.span initial={false} animate={{ opacity: hold ? 1 : 0 }} className="absolute inset-0 grid place-items-center bg-[#000]/70">
                  <span className="flex flex-col items-center gap-2.5 text-[17px] font-semibold">
                    <span className="h-11 w-11 animate-spin rounded-full border-4 border-[#fff]/20 border-t-[#fff]" /> Reconnecting…
                  </span>
                </motion.span>
                <Pop on={step === 3} className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#047857] px-2.5 py-1 text-[14px] font-semibold">
                  <Ic i="lucide:wifi" size={17} /> Back in the call
                </Pop>
              </>
            ) : null}
          </CallTile>
        )}
      </Grid>
    </CallScreen>
  );
}
