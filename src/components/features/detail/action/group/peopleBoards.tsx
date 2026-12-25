"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Crown, Mic, UsersRound, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Buddy } from "../Buddy";
import { Room, SHEET, type RoomKind } from "../calling/callKit";
import { Face, PEOPLE, Pop, type BoardProps, type Person } from "../messaging/boardKit";

const { arjun, priya, neha, kabir, rahul, meera } = PEOPLE;
export const zoya: Person = { name: "Zoya", tint: "#cdeef2", look: { skin: "#f0c8a4", hair: "#7a3b20", top: "#17607f", style: "bun" } };
export const dev: Person = { name: "Dev", tint: "#ffe0c2", look: { skin: "#8f5836", hair: "#17110e", top: "#1c9a62", style: "short" } };
export const vikram: Person = { name: "Vikram", tint: "#dfe3ea", look: { skin: "#c98f64", hair: "#4a3a30", top: "#64748b", style: "curly" } };

/** Boards are drawn on a stage of this width, in the middle of the screen. */
export const STAGE = "absolute top-0 left-1/2 h-[700px] w-[1080px] -translate-x-1/2";
const GLIDE = { type: "spring", stiffness: 150, damping: 21 } as const;

const TEAM: { who: Person; room?: RoomKind; voice?: boolean; says: string }[] = [
  { who: arjun, room: "home", says: "Good morning! ☀️" },
  { who: priya, says: "Hello, everyone!" },
  { who: kabir, room: "office", says: "The design is ready 🎨" },
  { who: neha, room: "study", says: "Morning!" },
  { who: rahul, says: "We launch on Friday 🚀" },
  { who: meera, voice: true, says: "I'm on voice only" },
  { who: zoya, says: "Great work, team! 👏" },
  { who: dev, room: "beach", says: "Hi from the beach" },
  { who: vikram, says: "Hi!" },
];
const HERE = [3, 6, 9, 9, 9, 9, 9];
const SPEAKS = [0, 0, null, 4, 2, 5, 6];
export const GRID_TIMES = [1300, 1100, 900, 2100, 2100, 2100, 2300] as const;
const [GRID_W, GRID_H, GAP] = [1032, 568, 14];

/** Where a track starts and how long it is, when the one with the speaker takes more room than the others. */
function track(at: number, tracks: number, wide: number | null, length: number) {
  const share = (i: number) => (i === wide ? 1.9 : 1);
  const all = [...Array(tracks).keys()];
  const unit = (length - GAP * (tracks - 1)) / all.reduce((sum, i) => sum + share(i), 0);
  return { start: all.slice(0, at).reduce((sum, i) => sum + share(i) * unit + GAP, 0), size: share(at) * unit };
}

/** The whole group: the wall fills up, and the tile of whoever speaks pushes the others aside. */
export function GridBoard({ step }: BoardProps) {
  const here = HERE[step];
  const speaker = SPEAKS[step];
  return (
    <div className={STAGE}>
      <div className="absolute inset-x-6 top-0 flex h-[108px] items-center text-[25px] font-bold">
        <span className="mr-3.5 h-4 w-4 animate-pulse rounded-full bg-[#e0382b]" /> Monday team call
        <span className="ml-auto flex items-center gap-2.5 rounded-full bg-(--tone) px-5 py-2.5 text-[19px] text-[#fff] tabular-nums">
          <UsersRound className="h-6 w-6" /> {here} together
        </span>
      </div>
      <div className="absolute top-[108px] left-6" style={{ width: GRID_W, height: GRID_H }}>
        {TEAM.map(({ who, room, voice, says }, i) => {
          const speaks = speaker === i;
          const column = track(i % 3, 3, speaker === null ? null : speaker % 3, GRID_W);
          const row = track(Math.min(Math.floor(i / 3), here / 3 - 1), here / 3, speaker === null ? null : Math.floor(speaker / 3), GRID_H);
          const joined = i < here;
          return (
            <motion.div
              key={who.name}
              initial={false}
              animate={{ left: column.start, width: column.size, top: joined ? row.start : GRID_H + 40, height: row.size, opacity: joined ? 1 : 0, scale: joined ? 1 : 0.6 }}
              transition={{ ...GLIDE, delay: joined && step < 3 ? (i % 3) * 0.09 : 0 }}
              className="absolute overflow-hidden rounded-[1.75rem] shadow-[0_16px_34px_-20px_rgba(31,29,60,0.8)]"
              style={{ background: who.tint }}
            >
              {room ? <Room kind={room} /> : null}
              {voice ? (
                <span className="absolute inset-0 grid place-items-center">
                  <span className="relative block aspect-square h-[62%]">
                    {speaks ? <span className="absolute inset-0 animate-ping rounded-full bg-(--tone) opacity-30 [animation-duration:1.6s]" /> : null}
                    <span className="absolute inset-0 overflow-hidden rounded-full border-4 border-[#fff] bg-[#f3b9cf]">
                      <Buddy look={who.look} talking={speaks} className="h-full w-full" />
                    </span>
                  </span>
                </span>
              ) : (
                <Buddy look={who.look} talking={speaks} className="absolute bottom-0 left-1/2 h-[90%] -translate-x-1/2" />
              )}
              <span className={cn("absolute inset-0 rounded-[1.75rem] border-[6px] transition-colors duration-300", speaks ? "border-(--tone)" : "border-[#fff]")} />
              <span className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 rounded-full bg-[#fff] px-3.5 py-1 text-[17px] font-bold">
                {speaks ? <Mic className="h-4 w-4 text-(--tone)" strokeWidth={3} /> : null}
                {who.name}
              </span>
              <Pop on={speaks && step > 2} delay={0.25} className="absolute top-4 left-4 rounded-2xl rounded-bl-md bg-(--tone) px-4 py-2 text-[19px] font-bold whitespace-nowrap text-[#fff]">
                {says}
              </Pop>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

const TABLE = { x: 372, y: 350 };
const SEATS = [arjun, priya, neha, kabir, rahul, meera].map((who, i) => {
  const angle = ((i * 60 - 90) * Math.PI) / 180;
  return { who, x: TABLE.x + Math.cos(angle) * 285, y: TABLE.y + Math.sin(angle) * 235 };
});
/** Who has the microphone, and who waits for it with a hand up. */
const TURNS: { mic: number; hands: number[] }[] = [
  { mic: 0, hands: [] },
  { mic: 0, hands: [2] },
  { mic: 0, hands: [2, 4] },
  { mic: 0, hands: [2, 4] },
  { mic: 2, hands: [4] },
  { mic: 4, hands: [] },
];
const CHEERS = ["👏", "❤️", "👍"];
export const TABLE_TIMES = [1300, 1300, 1400, 2200, 2400, 2700] as const;
/** One at a time: a round table with one microphone, and hands that wait their turn. */
export function TableBoard({ step }: BoardProps) {
  const { mic, hands } = TURNS[step];
  const list = [mic, ...hands, ...SEATS.keys()].filter((seat, i, all) => all.indexOf(seat) === i);
  const speaker = SEATS[mic];
  return (
    <div className={STAGE}>
      <span className="absolute rounded-full border-[10px] border-[#fff] shadow-[0_34px_60px_-26px_rgba(60,20,40,0.6)]" style={{ left: TABLE.x - 215, top: TABLE.y - 165, width: 430, height: 330, background: "color-mix(in srgb, var(--tone) 24%, #fff)" }} />
      {SEATS.map(({ who, x, y }, i) => {
        const speaks = i === mic;
        const turn = hands.indexOf(i);
        return (
          <motion.div key={who.name} initial={false} animate={{ scale: speaks ? 1.22 : turn >= 0 ? 1.06 : 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="absolute h-[140px] w-[140px]" style={{ left: x - 70, top: y - 70, zIndex: speaks ? 2 : 1 }}>
            {speaks ? <span className="absolute inset-0 animate-ping rounded-full bg-(--tone) opacity-30 [animation-duration:1.8s]" /> : null}
            <span className={cn("absolute inset-0 overflow-hidden rounded-full border-[6px] shadow-lg transition-colors duration-300", speaks ? "border-(--tone)" : "border-[#fff]")} style={{ background: who.tint }}>
              <Buddy look={who.look} talking={speaks} className="h-full w-full" />
            </span>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#fff] px-3.5 py-0.5 text-[17px] font-bold shadow-md">{who.name}</span>
            <Pop on={turn >= 0} from="below" className="absolute -top-5 -right-5 text-[52px] leading-none">
              <motion.span className="block origin-bottom" initial={false} animate={turn >= 0 ? { rotate: [0, 16, -10, 16, 0] } : { rotate: 0 }} transition={{ duration: 0.9, delay: 0.2 }}>
                ✋
              </motion.span>
            </Pop>
            {step === 3 && i % 2 ? (
              <motion.span className="absolute top-0 left-12 text-[46px] leading-none" initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }} animate={{ x: (TABLE.x - x) * 0.6, y: (SEATS[0].y - y) * 0.7, opacity: [0, 1, 1, 0], scale: [0.4, 1.2, 1.1, 0.9] }} transition={{ duration: 1.7, delay: i * 0.1, ease: "easeOut" }}>
                {CHEERS[(i - 1) / 2]}
              </motion.span>
            ) : null}
          </motion.div>
        );
      })}
      {/* The only microphone: it goes to whoever's turn it is. */}
      <motion.span initial={false} animate={{ x: (speaker.x - TABLE.x) * 0.36, y: (speaker.y - TABLE.y) * 0.3, rotate: mic * 90 }} transition={{ type: "spring", stiffness: 95, damping: 14 }} className="absolute grid h-[104px] w-[104px] place-items-center rounded-full border-[7px] border-[#fff] bg-(--tone) text-[#fff] shadow-[0_18px_34px_-12px_rgba(60,20,40,0.8)]" style={{ left: TABLE.x - 52, top: TABLE.y - 52 }}>
        <motion.span initial={false} animate={{ rotate: -mic * 90 }} transition={{ type: "spring", stiffness: 95, damping: 14 }}>
          <Mic className="h-12 w-12" strokeWidth={2.4} />
        </motion.span>
      </motion.span>

      <div className={cn(SHEET, "absolute top-[52px] right-0 h-[596px] w-[312px] px-4 pt-6")}>
        <span className="px-2 text-[23px] font-bold">People in the call</span>
        {SEATS.map(({ who }, i) => {
          const turn = hands.indexOf(i);
          return (
            <motion.div key={who.name} initial={false} animate={{ y: list.indexOf(i) * 84 }} transition={GLIDE} className={cn("absolute inset-x-4 top-[78px] flex h-[76px] items-center gap-3.5 rounded-2xl px-3 transition-colors duration-300", i === mic ? "bg-(--tone) text-[#fff]" : turn >= 0 ? "bg-[#fff1c9]" : "bg-[#f6f5f3]")} style={{ zIndex: i === mic || turn >= 0 ? 2 : 1 }}>
              <Face who={who} size={54} />
              <span className="leading-snug">
                <span className="block text-[19px] font-bold">{who.name}</span>
                <span className={cn("block text-[16px] font-medium", i === mic ? "text-[#fff]" : "text-zinc-600")}>{i === mic ? "Speaking" : turn === 0 ? "Next to speak" : turn > 0 ? "After that" : "Listening"}</span>
              </span>
              {turn >= 0 ? <span className="ml-auto text-[28px]">✋</span> : i === mic ? <Mic className="mr-1 ml-auto h-6 w-6" /> : null}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

const DOOR = 868;
const PLACES = [36, 240, 444, 648];
const HOST_NOTES = [
  { text: "You are the host", sub: "You decide who is in the call", who: arjun },
  { text: "Priya invited Meera", sub: "Let Meera in?", who: meera },
  { text: "Priya invited Meera", sub: "Let Meera in?", who: meera },
  { text: "Meera is in", sub: "Say hello 👋", who: meera },
  { text: "Vikram is in the wrong call", sub: "Remove Vikram?", who: vikram },
  { text: "Vikram is out", sub: "Only the right people stay", who: vikram },
  { text: "Priya is the host now", sub: "You can leave, the call goes on", who: priya },
];
export const HOST_TIMES = [1300, 1500, 600, 2000, 1500, 1900, 3000] as const;
/** Host controls: a door that only the host opens, and a crown that can be passed on. */
export function HostBoard({ step }: BoardProps) {
  const open = step === 3 || step === 5;
  const note = HOST_NOTES[step];
  const asks = step === 1 || step === 2 || step === 4;
  const people = [
    { who: arjun, x: PLACES[0], away: false },
    { who: priya, x: PLACES[1], away: false },
    { who: vikram, x: step >= 5 ? DOOR : PLACES[2], away: step >= 5 },
    { who: meera, x: step >= 5 ? PLACES[2] : step >= 3 ? PLACES[3] : DOOR, away: step < 3 },
  ];
  return (
    <>
      <span className="absolute inset-x-0 bottom-0 h-[104px]" style={{ background: "color-mix(in srgb, var(--tone) 26%, #fff)" }} />
      <div className={STAGE}>
        <div className="absolute inset-x-0 top-9 flex justify-center">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div key={note.text} initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0, transition: { duration: 0.15 } }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className={cn(SHEET, "flex h-[116px] items-center gap-5 pr-7 pl-5")}>
              <Face who={note.who} size={80} />
              <span className="leading-snug">
                <span className="block text-[23px] font-bold">{note.text}</span>
                <span className="block text-[18px] font-medium text-zinc-600">{note.sub}</span>
              </span>
              {asks ? (
                <span className="ml-4 flex gap-3 text-[19px] font-bold">
                  <span className="rounded-full bg-[#eeedea] px-5 py-3">{step === 4 ? "Keep" : "Not now"}</span>
                  <motion.span initial={{ scale: 1 }} animate={step === 2 ? { scale: 0.86 } : step === 4 ? { scale: [1, 1, 0.86, 1] } : { scale: [1, 1.07, 1] }} transition={step === 4 ? { duration: 1.4, times: [0, 0.75, 0.88, 1] } : { duration: 0.4 }} className={cn("flex items-center gap-2 rounded-full px-6 py-3 text-[#fff]", step === 4 ? "bg-[#d6382c]" : "bg-(--tone)")}>
                    {step === 4 ? <X className="h-6 w-6" strokeWidth={3} /> : <Check className="h-6 w-6" strokeWidth={3} />}
                    {step === 4 ? "Remove" : "Let in"}
                  </motion.span>
                </span>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* The way in and out. */}
        <span className="absolute top-[236px] rounded-t-[1.75rem] border-[10px] border-b-0 border-[#fff] bg-[#ffe9a8] shadow-lg" style={{ left: DOOR - 10, width: 210, height: 370 }} />
        {people.map(({ who, x, away }) => (
          <motion.div key={who.name} initial={false} animate={{ x, scale: away ? 0.86 : 1 }} transition={{ type: "spring", stiffness: 62, damping: 14, delay: step === 3 || step === 5 ? 0.35 : 0 }} className="absolute top-[336px] left-0 h-[270px] w-[190px] origin-bottom overflow-hidden rounded-[1.75rem] border-[6px] border-[#fff] shadow-[0_18px_34px_-18px_rgba(8,50,56,0.8)]" style={{ background: who.tint, zIndex: away ? 1 : 3 }}>
            <Buddy look={who.look} talking={note.who === who} className="absolute bottom-0 left-1/2 h-[82%] -translate-x-1/2" />
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#fff] px-4 py-1 text-[17px] font-bold">{who === arjun ? "You" : who.name}</span>
          </motion.div>
        ))}
        <div className="absolute top-[246px] z-[2]" style={{ left: DOOR, width: 190, height: 360, perspective: 900 }}>
          <motion.div initial={false} animate={{ rotateY: open ? -108 : 0 }} transition={{ type: "spring", stiffness: 70, damping: 15, delay: !open && step === 6 ? 0.1 : 0 }} className="absolute inset-0 origin-right rounded-t-[1.1rem] bg-(--tone)">
            <span className="absolute inset-x-6 top-6 h-[120px] rounded-2xl bg-[#fff]/20" />
            <span className="absolute inset-x-6 top-[166px] bottom-6 rounded-2xl bg-[#fff]/20" />
            <span className="absolute top-[176px] left-2.5 h-6 w-6 rounded-full bg-[#f3b63f]" />
          </motion.div>
        </div>
        <Pop on={step === 1 || step === 2} className="absolute top-[196px] z-[4] rounded-2xl rounded-bl-md bg-[#fff] px-4 py-2 text-[19px] font-bold shadow-lg [left:905px]">
          Knock, knock!
        </Pop>

        {/* The crown says who the host is. */}
        <motion.span initial={false} animate={step === 6 ? { x: PLACES[1] + 53, y: [0, -110, 0], rotate: [0, 200, 360] } : { x: PLACES[0] + 53, y: 0, rotate: 0 }} transition={{ duration: step === 6 ? 1 : 0.4, ease: "easeInOut" }} className="absolute top-[292px] left-0 z-[5] grid h-[84px] w-[84px] place-items-center rounded-full border-[5px] border-[#fff] bg-[#f3b63f] shadow-lg">
          <Crown className="h-11 w-11" fill="#fff" stroke="#fff" />
        </motion.span>
      </div>
    </>
  );
}
