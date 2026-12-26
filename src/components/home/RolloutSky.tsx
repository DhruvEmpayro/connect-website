"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { RolloutCity } from "@/components/home/RolloutCity";
import { burstAt, clamp, duskAt, hourAt, nightAt } from "@/components/home/rolloutTimeline";

const CLOUDS = [
  { left: 6, top: 24, width: 190, drift: 16 },
  { left: 68, top: 17, width: 240, drift: 9 },
  { left: 84, top: 42, width: 150, drift: 22 },
];
/** The heading is white at sunset, so the white clouds stay below it. */
const UNDER_HEADING = "13.5rem";
const STARS = Array.from({ length: 70 }, (_, i) => ({ x: (i * 61.8) % 100, y: (i * 37.3) % 62, r: 0.6 + ((i * 13) % 7) * 0.13 }));
const BURSTS = [
  { x: 14, y: 38, colour: "#ff6a3d", size: 210 },
  { x: 85, y: 34, colour: "#ffc93c", size: 240 },
  { x: 27, y: 27, colour: "#38bdf8", size: 150 },
  { x: 72, y: 24, colour: "#3ddc84", size: 160 },
];
/** Lines of a firework, rounded so the server and the browser agree on every digit. */
const SPARKS = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 14) * Math.PI + (i % 2) * 0.1;
  const point = (r: number) => [Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r)];
  return i % 2 ? [...point(22), ...point(52)] : [...point(48), ...point(90)];
});

/** The sky over the office: sun, clouds and city by day, then dusk, stars and fireworks. */
export function RolloutSky({ progress }: { progress: MotionValue<number> }) {
  const dusk = useTransform(progress, duskAt);
  const night = useTransform(progress, nightAt);
  const day = useTransform(progress, (p) => 1 - nightAt(p));
  const sun = useTransform(progress, (p) => {
    const t = (hourAt(p) - 9) / 9;
    return `translate(${(8 + t * 78).toFixed(2)}vw, ${(66 - Math.sin((0.12 + t * 0.9) * Math.PI) * 36).toFixed(2)}svh)`;
  });
  const moon = useTransform(progress, (p) => `translateY(${(1 - nightAt(p)) * 45}svh)`);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(#f3efe3_0%,#d5e9f3_45%,#eaf4f6_100%)]" />
      <motion.div className="absolute inset-0 bg-[linear-gradient(#5b5f95_0%,#e58a6b_52%,#ffd08a_100%)]" style={{ opacity: dusk }} />
      <motion.div className="absolute inset-0 bg-[linear-gradient(#070d20_0%,#13234a_60%,#2b4373_100%)]" style={{ opacity: night }}>
        <svg className="h-full w-full">
          {STARS.map(({ x, y, r }) => (
            <circle key={x} cx={`${x}%`} cy={`${y}%`} r={r} fill="#fff" opacity={0.35 + r * 0.4} />
          ))}
        </svg>
      </motion.div>

      <motion.div className="absolute -top-14 -left-14 h-28 w-28 rounded-full bg-[radial-gradient(circle,#fff6d6_0%,#ffd766_45%,#ffb545_100%)] shadow-[0_0_90px_30px_rgba(255,200,90,0.5)]" style={{ transform: sun, opacity: day }} />
      <motion.div className="absolute top-[13svh] right-[6vw] h-12 w-12 rounded-full sm:top-[22svh] sm:right-[9vw] sm:h-16 sm:w-16 bg-[radial-gradient(circle_at_35%_35%,#fffdf2,#d9deea)] shadow-[0_0_60px_12px_rgba(220,230,255,0.35)]" style={{ transform: moon, opacity: night }} />
      {CLOUDS.map((cloud) => (
        <Cloud key={cloud.left} cloud={cloud} progress={progress} />
      ))}
      {BURSTS.map((burst, i) => (
        <Burst key={burst.x} burst={burst} index={i} progress={progress} />
      ))}

      <RolloutCity night={night} />
    </div>
  );
}

function Cloud({ cloud, progress }: { cloud: (typeof CLOUDS)[number]; progress: MotionValue<number> }) {
  const transform = useTransform(progress, (p) => `translateX(${((p - 0.3) * cloud.drift * -1.6).toFixed(2)}vw)`);
  const opacity = useTransform(progress, (p) => 0.9 - nightAt(p) * 0.82);
  return (
    <motion.svg viewBox="0 0 200 90" className="absolute" style={{ left: `${cloud.left}%`, top: `max(${cloud.top}%, ${UNDER_HEADING})`, width: cloud.width, transform, opacity }}>
      <path d="M36 82a26 26 0 0 1 0-52 40 40 0 0 1 74-8 30 30 0 0 1 46 18 21 21 0 0 1 8 42z" fill="#fff" />
    </motion.svg>
  );
}

/** A firework: sparks fly out, then fall and fade. */
function Burst({ burst, index, progress }: { burst: (typeof BURSTS)[number]; index: number; progress: MotionValue<number> }) {
  const { x, y, colour, size } = burst;
  const transform = useTransform(progress, (p) => {
    const k = burstAt(p, index);
    return `translate(-50%, calc(-50% + ${k * k * 26}px)) scale(${0.1 + (1 - (1 - k) ** 3) * 0.9})`;
  });
  const opacity = useTransform(progress, (p) => {
    const k = burstAt(p, index);
    // The last frame of the section keeps its fireworks.
    return clamp(k * 8) * (1 - k * 0.35);
  });
  return (
    <motion.svg viewBox="-100 -100 200 200" className={index > 1 ? "absolute hidden sm:block" : "absolute"} style={{ left: `${x}%`, top: `${y}%`, width: `min(${size}px, 30vw)`, transform, opacity }}>
      {SPARKS.map(([x1, y1, x2, y2], i) => (
        <g key={i} fill="#fff" stroke={colour}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={2.4} strokeLinecap="round" />
          <circle cx={x2} cy={y2} r={2.4} strokeWidth={1} />
        </g>
      ))}
    </motion.svg>
  );
}
