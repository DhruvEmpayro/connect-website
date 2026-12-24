import { motion, useTransform, type MotionValue } from "framer-motion";
import { between } from "@/components/features/overview/tourTimeline";

/** Rows of windows between two corners. */
const windows = (x: number, y: number, columns: number, rows: number, dx = 24, dy = 26) =>
  Array.from({ length: columns * rows }, (_, i) => `M${x + (i % columns) * dx} ${y + Math.floor(i / columns) * dy}h12v14h-12z`).join("");

/** In drawing order: the ground, the outlines from the ground up, the details, and the measures. */
const LINES = [
  { d: "M0 290H1280", w: 2.5 },
  { d: "M60 290V150H160V290", w: 2 },
  { d: "M160 290V60H280V290M160 60L220 30L280 60M220 30V6", w: 2 },
  { d: "M280 290V120H380V290M280 120L380 96V120", w: 2 },
  { d: "M890 290V110H1000V290", w: 2 },
  { d: "M1000 290V170H1090V290M1000 170H1090", w: 2 },
  { d: "M1150 290V20M1164 290V20M1150 290L1164 262L1150 234L1164 206L1150 178L1164 150L1150 122L1164 94L1150 66L1164 38M1060 34H1250M1060 34L1157 4L1250 34M1085 34V108M1070 108H1100V126H1070Z", w: 1.8 },
  { d: windows(78, 168, 3, 4), w: 1.3 },
  { d: windows(180, 80, 4, 7), w: 1.3 },
  { d: windows(298, 140, 3, 5), w: 1.3 },
  { d: windows(908, 130, 4, 5), w: 1.3 },
  { d: windows(1014, 190, 3, 3), w: 1.3 },
  { d: "M28 60V290M20 60H36M20 290H36M890 84H1000M890 76V92M1000 76V92", w: 1.3 },
];

/** An office and the crane that builds it, drawn line by line along the bottom of the blueprint. */
export function BlueprintDrawing({ p, from, to }: { p: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(p, (v) => between(v, from - 0.01, from + 0.01));
  const step = (to - from) / (LINES.length + 2);
  return (
    <motion.svg aria-hidden viewBox="0 0 1280 300" preserveAspectRatio="xMidYMax meet" className="pointer-events-none absolute inset-x-0 bottom-0 max-h-[48%] w-full" fill="none" stroke="#bfe4f6" strokeLinejoin="round" style={{ opacity }}>
      {LINES.map((line, i) => (
        <Line key={i} {...line} p={p} from={from + i * step} to={from + (i + 3) * step} />
      ))}
    </motion.svg>
  );
}

function Line({ d, w, p, from, to }: { d: string; w: number; p: MotionValue<number>; from: number; to: number }) {
  const pathLength = useTransform(p, (v) => between(v, from, to));
  return <motion.path d={d} strokeWidth={w} style={{ pathLength }} />;
}
