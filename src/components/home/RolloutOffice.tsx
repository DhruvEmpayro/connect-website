"use client";

import { Globe, MessageCircle, Monitor, Phone, ShieldCheck, Smartphone, UserCheck, Users, Video } from "lucide-react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { arriveAt, cheerAt, clamp, hourAt, lightAt, nightAt, rocketAt, ruleAt, smokeAt, sweepAt } from "@/components/home/rolloutTimeline";

/** Shirt, skin and hair of the people at the fifteen desks. */
const TEAM = Array.from({ length: 15 }, (_, i) => ({
  shirt: ["#d9485f", "#2f6fd6", "#2c9a63", "#e08a2c", "#7a55c7", "#17809f", "#c44b8b"][i % 7],
  skin: ["#e8b48c", "#c98a5e", "#f0c6a0", "#a86a43"][(i * 3) % 4],
  hair: ["#2a1d16", "#4a2f1e", "#17130f", "#6b4426"][(i * 5) % 4],
  long: i % 3 === 0,
}));
const RULES = ["Who can create groups", "Web, desktop, and mobile", "Device limits"];
/** What each rule puts on the windows of its floor. */
const RULE_ICONS = [
  [Users, UserCheck],
  [Globe, Monitor, Smartphone],
  [ShieldCheck, Smartphone],
];
const DESKS = 5;
const TALK = [MessageCircle, Video, Phone];

type Part = { progress: MotionValue<number> };

/** An office with fifteen windows, `--h` tall. People fly in, the rules go on floor by floor, then it all lights up. */
export function RolloutOffice({ progress }: Part) {
  const night = useTransform(progress, (p) => nightAt(p) * 0.86);
  const live = useTransform(progress, (p) => clamp((p - 0.8) / 0.04));

  // The building trembles while the rocket takes off.
  const shake = useTransform(progress, (p) => {
    const k = smokeAt(p);
    return k > 0 && k < 0.6 ? `translateX(${(Math.sin(k * 70) * (0.6 - k) * 6).toFixed(2)}px)` : "none";
  });

  return (
    <motion.div aria-hidden className="relative h-[var(--h)] w-[min(100%,calc(var(--h)*1.45))]" style={{ transform: shake }}>
      <Smoke progress={progress} />
      <Launch progress={progress} />
      <Clock progress={progress} />
      {/* Roof */}
      <div className="absolute inset-x-[-1.5%] top-0 h-3 rounded-t-lg bg-[#0f445a]" />
      <div className="absolute inset-x-0 top-3 bottom-0 bg-[linear-gradient(90deg,#e4ddcf,#fbf9f3_18%,#fbf9f3_82%,#ddd5c5)] shadow-[0_30px_60px_-20px_rgba(20,30,50,0.55)]" />
      <motion.div className="absolute inset-x-0 top-3 bottom-0 bg-[#16264a]" style={{ opacity: night }} />

      <div className="absolute inset-x-0 top-3 bottom-0 flex flex-col">
        {RULES.map((rule, floor) => (
          <div key={rule} className="flex min-h-0 flex-1 flex-col">
            <div className="relative grid min-h-0 flex-1 grid-cols-5 gap-[3%] px-[3.5%] py-[2%]">
              {TEAM.slice(floor * DESKS, (floor + 1) * DESKS).map((look, desk) => (
                <Window key={desk} look={look} index={floor * DESKS + desk} progress={progress} />
              ))}
              <Sweep index={floor} progress={progress} />
            </div>
            <Rule label={rule} index={floor} progress={progress} />
          </div>
        ))}
      </div>

      <motion.div
        className="absolute -top-9 right-[calc(50%+3rem)] rounded-lg whitespace-nowrap border-2 border-emerald-400 bg-[#07140f] px-3 py-1 text-xs font-bold tracking-wide text-emerald-300 shadow-[0_0_26px_rgba(52,211,153,0.75)] sm:text-sm"
        style={{ opacity: live }}
      >
        Everyone is live
      </motion.div>
    </motion.div>
  );
}

/** A band of light runs over the floor when its rule goes on. */
function Sweep({ progress, index }: Part & { index: number }) {
  const transform = useTransform(progress, (p) => `translateX(${(sweepAt(p, index) * 560 - 110).toFixed(1)}%)`);
  const opacity = useTransform(progress, (p) => (sweepAt(p, index) % 1 === 0 ? 0 : 1));
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <motion.div className="h-full w-1/5 bg-[linear-gradient(90deg,transparent,rgba(61,190,230,0.35)_55%,rgba(255,255,255,0.95)_92%,transparent)]" style={{ transform, opacity }} />
    </div>
  );
}

/** The rocket's cloud rolls out over the roof. */
const PUFFS = [
  { x: -120, y: -8, size: 74 },
  { x: -72, y: -26, size: 92 },
  { x: -26, y: -12, size: 110 },
  { x: 22, y: -30, size: 88 },
  { x: 66, y: -10, size: 100 },
  { x: 112, y: -20, size: 66 },
];
function Smoke({ progress }: Part) {
  return (
    <div className="absolute right-[calc(3%+1.1rem)] bottom-full sm:right-[calc(3%+2rem)]">
      {PUFFS.map((puff) => (
        <Puff key={puff.x} puff={puff} progress={progress} />
      ))}
    </div>
  );
}

function Puff({ puff, progress }: Part & { puff: (typeof PUFFS)[number] }) {
  const transform = useTransform(progress, (p) => {
    const k = 1 - (1 - smokeAt(p)) ** 3;
    return `translate(-50%, -50%) translate(${(puff.x * k).toFixed(1)}px, ${(puff.y * k).toFixed(1)}px) scale(${(0.2 + k * 0.8).toFixed(3)})`;
  });
  const opacity = useTransform(progress, (p) => clamp(smokeAt(p) * 10) * (1 - smokeAt(p)) * 0.9);
  return <motion.span className="absolute top-0 left-0 rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff,#d5dcea_60%,#aab6cf)]" style={{ width: puff.size, height: puff.size, transform, opacity }} />;
}

/** One desk by the window: a paper plane brings its person, and later the light comes on. */
function Window({ look, index, progress }: Part & { look: (typeof TEAM)[number]; index: number }) {
  const side = index % 2 ? 1 : -1;
  const plane = useTransform(progress, (p) => {
    const k = arriveAt(p, index);
    const away = 1 - k;
    return `translate(-50%, -50%) translate(${(side * away * (55 + (index % 4) * 6)).toFixed(2)}vw, ${(Math.sin(k * Math.PI) * -10 + away * (((index * 5) % 9) * 4 - 16)).toFixed(2)}svh) scaleX(${-side}) rotate(${(away * -22 + 10).toFixed(2)}deg) scale(${(0.55 + away * 0.45).toFixed(3)})`;
  });
  const planeOpacity = useTransform(progress, (p) => (arriveAt(p, index) < 0.97 ? 1 : 0));
  const person = useTransform(progress, (p) => {
    const k = clamp((arriveAt(p, index) - 0.9) / 0.1);
    return `scale(${k * (1 + Math.sin(k * Math.PI) * 0.35)})`;
  });
  // Up on their feet for a moment as the arms go up.
  const hop = useTransform(progress, (p) => `translateY(${(Math.sin(cheerAt(p, index) * Math.PI) * -12).toFixed(2)}%)`);
  const cheer = useTransform(progress, (p) => cheerAt(p, index));
  // The rule's mark lands as the light passes, and makes room for the chat later.
  const mark = useTransform(progress, (p) => {
    const k = clamp((sweepAt(p, Math.floor(index / DESKS)) - 0.12 - (index % DESKS) * 0.16) / 0.2);
    return `scale(${(k * (1 + Math.sin(k * Math.PI) * 0.5) * (1 - lightAt(p, index))).toFixed(3)})`;
  });
  const marks = RULE_ICONS[Math.floor(index / DESKS)];
  const Mark = marks[index % marks.length];
  const light = useTransform(progress, (p) => lightAt(p, index));
  const talk = useTransform(progress, (p) => {
    const k = clamp((lightAt(p, index) - 0.4) / 0.6);
    return `scale(${k * (1 + Math.sin(k * Math.PI) * 0.4)})`;
  });
  const Talk = TALK[index % 3];

  return (
    <div className="relative">
      <div className="absolute inset-0 overflow-hidden rounded-md border-2 border-[#8fb3c0] bg-[linear-gradient(150deg,#cfe6ef,#8fbccd)]">
        <motion.div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,#fff3c4,#ffcf6b_60%,#f0a63f)]" style={{ opacity: light }} />
        {/* Ceiling lamp */}
        <div className="absolute top-0 left-1/2 h-[14%] w-px bg-[#33454f]" />
        <div className="absolute top-[13%] left-1/2 h-[7%] w-[22%] -translate-x-1/2 rounded-t-full bg-[#33454f]" />
        <motion.div className="absolute inset-x-0 bottom-[10%] flex h-[66%] origin-bottom justify-center" style={{ transform: person }}>
          <motion.div className="flex h-full justify-center" style={{ transform: hop }}>
            <Person look={look} cheer={cheer} />
          </motion.div>
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-[13%] bg-[#6b4d35]" />
        <div className="absolute inset-x-0 bottom-[11%] h-[3%] bg-[#93704f]" />
      </div>
      <motion.div className="absolute inset-0 rounded-md shadow-[0_0_26px_4px_rgba(255,200,95,0.6)]" style={{ opacity: light }} />
      <motion.span
        className="absolute -top-1.5 -left-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-600 text-[#fff] shadow-lg sm:h-7 sm:w-7 lg:[@media(max-height:800px)]:h-5 lg:[@media(max-height:800px)]:w-5"
        style={{ transform: mark }}
      >
        <Mark className="h-3 w-3 sm:h-4 sm:w-4" />
      </motion.span>
      {index % 2 === 0 ? (
        <motion.span
          className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full rounded-bl-sm bg-[#0078d4] text-[#fff] shadow-lg sm:h-8 sm:w-8 lg:[@media(max-height:740px)]:h-5 lg:[@media(max-height:740px)]:w-5"
          style={{ transform: talk }}
        >
          <Talk className="h-3 w-3 sm:h-4 sm:w-4" />
        </motion.span>
      ) : null}
      <motion.div className="absolute top-1/2 left-1/2 z-10" style={{ transform: plane, opacity: planeOpacity }}>
        <svg viewBox="0 0 60 40" className="h-10 w-14 drop-shadow-[0_10px_8px_rgba(15,40,60,0.35)] sm:h-14 sm:w-20">
          <path d="M2 16 58 3 26 24z" fill="#fff" />
          <path d="M58 3 26 24l4 14z" fill="#cfdfe6" />
          <path d="M58 3 36 28l12 7z" fill="#eef5f8" />
          <path d="m26 24 4 14 6-10z" fill="#9db9c5" />
        </svg>
      </motion.div>
    </div>
  );
}

/** Someone at their laptop, who throws both arms up when the team is live. */
function Person({ look, cheer }: { look: (typeof TEAM)[number]; cheer: MotionValue<number> }) {
  const arms = useTransform(cheer, (v) => `translateY(${((1 - v) * 34).toFixed(2)}px)`);
  const armsOpacity = useTransform(cheer, (v) => clamp(v * 4));
  const { shirt, skin, hair, long } = look;
  return (
    <svg viewBox="0 0 64 56" className="h-full overflow-visible">
      <motion.g style={{ transform: arms, opacity: armsOpacity }}>
        <path d="M15 46 7 17M49 46l8-29" stroke={shirt} strokeWidth={7} strokeLinecap="round" />
        <circle cx={6.4} cy={13} r={4} fill={skin} />
        <circle cx={57.6} cy={13} r={4} fill={skin} />
      </motion.g>
      {long ? <path d="M20 18a12 12 0 0 1 24 0v16H20z" fill={hair} /> : null}
      <path d="M10 56c0-15 9-21 22-21s22 6 22 21z" fill={shirt} />
      <path d="M27 26h10v9a5 5 0 0 1-10 0z" fill={skin} />
      <ellipse cx={32} cy={19} rx={9.5} ry={11} fill={skin} />
      <path d="M21.5 19C21 9 26 5 32 5s11 4 10.5 14c-2-5-5-7-9-7-5 0-9 1-12 7z" fill={hair} />
      <path d="M17 38h30l3 18H14z" fill="#33424b" />
      <circle cx={32} cy={47} r={2.5} fill="#7cc8f5" />
    </svg>
  );
}

/** The band under each floor carries one admin rule and its switch. */
function Rule({ label, index, progress }: Part & { label: string; index: number }) {
  const on = useTransform(progress, (p) => ruleAt(p, index));
  const knob = useTransform(progress, (p) => `translateX(${ruleAt(p, index) * 100}%)`);
  return (
    <div className="relative flex h-6 shrink-0 items-center justify-center gap-2.5 bg-[#48606b] text-[11px] font-semibold text-[#fff] sm:h-8 sm:text-sm lg:[@media(max-height:740px)]:h-6 lg:[@media(max-height:740px)]:text-xs">
      <motion.div className="absolute inset-0 bg-[#17607f] shadow-[0_0_24px_rgba(61,147,194,0.8)]" style={{ opacity: on }} />
      <span className="relative">{label}</span>
      <span className="relative h-4 w-8 rounded-full bg-[#1c2c34] p-0.5 sm:h-5 sm:w-10">
        <motion.span className="absolute inset-0 rounded-full bg-emerald-500" style={{ opacity: on }} />
        <motion.span className="relative block h-full w-1/2 rounded-full bg-[#fff]" style={{ transform: knob }} />
      </span>
    </div>
  );
}

/** Roof clock: its hands race from nine to six. */
function Clock({ progress }: Part) {
  const hour = useTransform(progress, (p) => hourAt(p) * 30);
  const minute = useTransform(progress, (p) => hourAt(p) * 360);
  return (
    <div className="absolute -top-14 left-1/2 h-16 w-16 -translate-x-1/2 sm:-top-[4.6rem] sm:h-20 sm:w-20 lg:[@media(max-height:740px)]:origin-bottom lg:[@media(max-height:740px)]:scale-[0.65]">
      <div className="absolute inset-x-[30%] -bottom-1 h-4 bg-[#0f445a]" />
      <div className="absolute inset-0 rounded-full border-4 border-[#0f445a] bg-[#fffdf6] shadow-lg">
        {[0, 90, 180, 270].map((turn) => (
          <span key={turn} className="absolute inset-0" style={{ transform: `rotate(${turn}deg)` }}>
            <span className="absolute top-1 left-1/2 h-1.5 w-0.5 -translate-x-1/2 bg-[#0f445a]" />
          </span>
        ))}
        <motion.span className="absolute inset-0" style={{ rotate: hour }}>
          <span className="absolute bottom-1/2 left-1/2 h-[26%] w-1 -translate-x-1/2 rounded-full bg-[#1f1d1a]" />
        </motion.span>
        <motion.span className="absolute inset-0" style={{ rotate: minute }}>
          <span className="absolute bottom-1/2 left-1/2 h-[36%] w-0.5 -translate-x-1/2 rounded-full bg-[#e2552b]" />
        </motion.span>
        <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-1/2 rounded-full bg-[#1f1d1a]" />
      </div>
    </div>
  );
}

/** A rocket leaves the roof as the team goes live. */
function Launch({ progress }: Part) {
  const transform = useTransform(progress, (p) => `translateY(${rocketAt(p) * -110}svh)`);
  const flame = useTransform(progress, (p) => `scaleY(${clamp(rocketAt(p) * 12)})`);
  return (
    <motion.div className="absolute right-[3%] bottom-full w-9 sm:w-16 lg:[@media(max-height:740px)]:w-9" style={{ transform }}>
      <svg viewBox="0 0 60 100" className="relative block w-full">
        <path d="M14 58 2 82l14-6zM46 58l12 24-14-6z" fill="#c23f1c" />
        <path d="M30 2c14 14 18 32 16 54l-5 26H19l-5-26C12 34 16 16 30 2z" fill="#f7f9fa" />
        <path d="M30 2c14 14 18 32 16 54l-5 26H30z" fill="#cfdbe1" />
        <path d="M30 2c7 7 11.5 15 14 24H16C18.5 17 23 9 30 2z" fill="#e2552b" />
        <circle cx={30} cy={42} r={9} fill="#0f445a" />
        <circle cx={30} cy={42} r={6} fill="#7cc8f5" />
        <path d="M20 82h20l3 8H17z" fill="#48606b" />
      </svg>
      <motion.div className="absolute top-[88%] left-1/2 h-48 w-8 -translate-x-1/2 origin-top rounded-b-full bg-[linear-gradient(#fff,#ffd766_15%,#ff8a3d_45%,rgba(226,85,43,0.35)_70%,transparent)] blur-[2px]" style={{ transform: flame }} />
    </motion.div>
  );
}
