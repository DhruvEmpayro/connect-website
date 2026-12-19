"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

function Word({ word, p, from, to }: { word: string; p: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(p, [from, to], [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** Words "ink in" one after another as `p` moves through `range`, and un-ink when it moves back. */
export function InkWords({
  text,
  p,
  range = [0, 1],
  className,
}: {
  text: string;
  p: MotionValue<number>;
  range?: [number, number];
  className?: string;
}) {
  const words = text.split(" ");
  const [start, end] = range;
  const step = (end - start) / words.length;
  return (
    <p className={className} aria-label={text}>
      {words.map((word, i) => (
        <Word key={`${word}-${i}`} word={word} p={p} from={start + i * step} to={start + (i + 1) * step * 1.8} />
      ))}
    </p>
  );
}
