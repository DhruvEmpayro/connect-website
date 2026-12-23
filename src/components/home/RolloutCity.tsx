"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

/** Whole-number pseudo-random values, so the server and the browser draw the same city. */
const pick = (i: number, span: number) => (i * 7919 + ((i * i) % 97) * 31) % span;

const FAR = Array.from({ length: 26 }, (_, i) => ({ x: i * 64 - 20, w: 58 + pick(i, 18), h: 130 + pick(i + 3, 130) }));
const NEAR = Array.from({ length: 17 }, (_, i) => ({ x: i * 98 - 30, w: 84 + pick(i + 5, 22), h: 70 + pick(i + 11, 110) }));
const LIGHTS = NEAR.flatMap(({ x, w, h }, b) =>
  Array.from({ length: Math.floor((w - 16) / 15) * Math.floor((h - 16) / 18) }, (_, i) => {
    const columns = Math.floor((w - 16) / 15);
    return { x: x + 10 + (i % columns) * 15, y: 320 - h + 12 + Math.floor(i / columns) * 18, lit: pick(b * 40 + i, 10) < 5 };
  }),
);
const TREES = [70, 150, 255, 1330, 1445, 1530];

function Skyline({ night }: { night: boolean }) {
  return (
    <>
      <g fill={night ? "#122046" : "#bdd8e2"}>
        {FAR.map(({ x, w, h }) => (
          <rect key={x} x={x} y={320 - h} width={w} height={h} rx={2} />
        ))}
      </g>
      <g fill={night ? "#0a1330" : "#98bfcd"}>
        {NEAR.map(({ x, w, h }, i) => (
          <g key={x}>
            <rect x={x} y={320 - h} width={w} height={h} rx={2} />
            {i % 3 === 0 ? <rect x={x + w / 2 - 1.5} y={320 - h - 26} width={3} height={26} /> : <rect x={x + 12} y={320 - h - 9} width={24} height={9} />}
          </g>
        ))}
      </g>
      {LIGHTS.map(({ x, y, lit }) =>
        night && !lit ? null : <rect key={`${x} ${y}`} x={x} y={y} width={7} height={9} rx={1} fill={night ? "#ffd27a" : "#c9e2eb"} opacity={night ? 0.85 : 0.7} />,
      )}
    </>
  );
}

function Trees({ night }: { night: boolean }) {
  return TREES.map((x, i) => (
    <g key={x} transform={`translate(${x} ${344 + (i % 2) * 10}) scale(${1 + (i % 3) * 0.18})`}>
      <rect x={-3} y={-30} width={6} height={34} fill={night ? "#1b1a26" : "#7b6148"} />
      <circle cy={-48} r={24} fill={night ? "#12303a" : "#6fa37c"} />
      <circle cx={-15} cy={-36} r={16} fill={night ? "#0f2932" : "#5f946e"} />
      <circle cx={14} cy={-38} r={17} fill={night ? "#163843" : "#7fb18a"} />
    </g>
  ));
}

/** The city behind the office. A night copy with lit windows fades in over the day one. */
export function RolloutCity({ night }: { night: MotionValue<number> }) {
  // Gone once night has covered it, or its edges would show as thin light lines.
  const day = useTransform(night, (n) => (n > 0.99 ? 0 : 1));
  const box = { viewBox: "0 0 1600 480", preserveAspectRatio: "xMidYMax slice", className: "absolute inset-x-0 bottom-0 h-[30rem] w-full" };
  return (
    <>
      <motion.svg {...box} style={{ opacity: day }}>
        <Skyline night={false} />
        <rect y={318} width={1600} height={162} fill="#a5c7a4" />
        <rect y={318} width={1600} height={8} fill="#c3dcbc" />
        <Trees night={false} />
      </motion.svg>
      <motion.svg {...box} style={{ opacity: night }}>
        <Skyline night />
        <rect y={318} width={1600} height={162} fill="#12233f" />
        <rect y={318} width={1600} height={8} fill="#1f3a5e" />
        <Trees night />
      </motion.svg>
    </>
  );
}
