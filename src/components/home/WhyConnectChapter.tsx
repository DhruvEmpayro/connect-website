"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import type { Chapter } from "@/components/home/whyConnectChapters";
import { siteConfig } from "@/config/site";

/*
 * One problem, driven entirely by scroll (p = this chapter's progress, 0 → 1):
 *   0.00–0.22  the loose pieces fly in from beyond the screen edges
 *   0.38–0.60  they spiral into the Connect logo
 *   0.58–0.72  the logo bursts open into a Connect window, which plays its scene
 *   0.92–1.02  the camera flies through the window, into the next chapter's pieces
 */
export const SOLVED_AT = 0.6;
const ENTER = -0.1;

/** Resting places around the centre, as [vw, svh, tilt]. */
const WIDE = [[-31, -15, -7], [31, -17, 6], [-35, 7, 5], [34, 5, -6], [-23, 25, -4], [24, 25, 7], [0, 27, -3]] as const;
const NARROW = [[-18, -25, -6], [20, -17, 6], [-15, 13, 5], [19, 17, -6], [-18, 27, -4], [20, 24, 7], [2, 33, -3]] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const between = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

function Piece({ p, index, wide, seen, children }: { p: MotionValue<number>; index: number; wide: boolean; seen: boolean; children: ReactNode }) {
  const [x, y, tilt] = (wide ? WIDE : NARROW)[index];
  const fly = (v: number) => 1 - (1 - between(v, ENTER + index * 0.02, 0.1 + index * 0.02)) ** 3;
  const pull = (v: number) => between(v, 0.38 + index * 0.015, 0.51 + index * 0.015) ** 2;

  const transform = useTransform(p, (v) => {
    const far = 1 - fly(v);
    const t = pull(v);
    const reach = (1 + far * 2.4) * (1 - t);
    const angle = t * Math.PI * 1.3;
    const px = (x * Math.cos(angle) - y * Math.sin(angle)) * reach;
    const py = (x * Math.sin(angle) + y * Math.cos(angle)) * reach;
    return `translate(-50%, -50%) translate(${px}vw, ${py}svh) rotate(${tilt + far * 80 * Math.sign(tilt) + t * 300}deg) scale(${(1 + far * 1.4) * (1 - t * 0.92)})`;
  });
  const opacity = useTransform(p, (v) => fly(v) * (1 - between(pull(v), 0.85, 1)));

  return (
    <motion.div className="absolute top-1/2 left-1/2 w-max max-w-[58vw] will-change-transform sm:max-w-none" style={{ transform, opacity }}>
      <motion.div animate={seen ? { y: [0, -9, 0] } : { y: 0 }} transition={seen ? { duration: 3 + index * 0.4, repeat: Infinity, ease: "easeInOut" } : undefined}>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Shockwave({ p, from }: { p: MotionValue<number>; from: number }) {
  const scale = useTransform(p, [from, from + 0.18], [0.1, 5]);
  const opacity = useTransform(p, [from, from + 0.03, from + 0.18], [0, 0.7, 0]);
  return (
    <motion.span
      className="absolute top-1/2 left-1/2 -mt-32 -ml-32 h-64 w-64 rounded-full border-2 border-emerald-500"
      style={{ scale, opacity }}
    />
  );
}

export function WhyConnectChapter({
  chapter,
  index,
  last,
  progress,
  wide,
  seen,
}: {
  chapter: Chapter;
  index: number;
  last: boolean;
  /** Whole story, counted in chapters: 0 → number of chapters. */
  progress: MotionValue<number>;
  wide: boolean;
  /** Whether the story is on the screen; the pieces only float while it is. */
  seen: boolean;
}) {
  const p = useTransform(progress, (v) => v - index);
  const [on, setOn] = useState(index === 0);
  const [solved, setSolved] = useState(false);
  useMotionValueEvent(p, "change", (v) => {
    setOn(v > ENTER && (last || v < 1.02));
    setSolved(v > SOLVED_AT);
  });

  const problemWash = useTransform(p, [ENTER, 0.12, 0.45, 0.6], [0, 1, 1, 0]);
  const solvedWash = useTransform(p, last ? [0.56, 0.7] : [0.56, 0.7, 0.92, 1], last ? [0, 1] : [0, 1, 1, 0]);

  const titleOpacity = useTransform(p, [0.02, 0.14, 0.38, 0.48], [0, 1, 1, 0]);
  const titleScale = useTransform(p, [0.02, 0.14, 0.38, 0.5], [1.5, 1, 1, 0.3]);

  const coreScale = useTransform(p, [0.38, 0.46, 0.56, 0.62], [0, 1, 1.35, 3]);
  const coreOpacity = useTransform(p, [0.38, 0.42, 0.57, 0.62], [0, 1, 1, 0]);
  const coreRotate = useTransform(p, [0.38, 0.6], [-240, 120]);

  const windowTransform = useTransform(p, (v) => {
    const open = 1 - (1 - between(v, 0.58, 0.72)) ** 3;
    const leave = last ? 0 : between(v, 0.92, 1.02);
    if (open === 1 && leave === 0) return "none"; // flat at rest, so the text stays sharp
    return `perspective(1200px) rotateX(${(1 - open) * 70}deg) rotateZ(${(1 - open) * -14}deg) scale(${(0.08 + open * 0.92) * (1 + leave * 1.8)})`;
  });
  const windowOpacity = useTransform(p, last ? [0.58, 0.63] : [0.58, 0.63, 0.92, 0.97], last ? [0, 1] : [0, 1, 1, 0]);

  if (!on) return null;
  const { After } = chapter;

  return (
    <div className="absolute inset-0">
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_52%,rgba(225,29,72,0.16),transparent_72%)]"
        style={{ opacity: problemWash }}
      />
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_52%,rgba(16,185,129,0.24),transparent_72%)]"
        style={{ opacity: solvedWash }}
      />

      <div className="absolute inset-x-0 top-[4svh] bottom-0">
        <motion.p
          className="heading-display absolute inset-x-0 top-1/2 mx-auto -mt-[1.1em] w-[min(80vw,40rem)] text-center text-3xl leading-[1.1] font-bold text-balance text-rose-700 sm:text-5xl lg:text-6xl"
          style={{ opacity: titleOpacity, scale: titleScale }}
        >
          {chapter.issue}
        </motion.p>

        {chapter.pieces.map((piece, i) => (
          <Piece key={i} p={p} index={i} wide={wide} seen={seen}>
            {piece}
          </Piece>
        ))}

        <Shockwave p={p} from={0.55} />
        <Shockwave p={p} from={0.6} />

        <motion.div
          className="absolute top-1/2 left-1/2 -mt-12 -ml-12 flex h-24 w-24 items-center justify-center rounded-[1.75rem] bg-zinc-950 shadow-[0_0_90px_10px_rgba(61,147,194,0.55)]"
          style={{ scale: coreScale, opacity: coreOpacity, rotate: coreRotate }}
        >
          <Image src={siteConfig.logo} alt="" width={64} height={64} className="h-auto w-[56%]" />
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center [@media(max-height:740px)]:scale-[0.86] lg:[@media(min-height:860px)]:scale-[1.2]">
          <motion.div className="h-[24rem] w-[min(34rem,90vw)]" style={{ transform: windowTransform, opacity: windowOpacity }}>
            {solved ? <After still={false} /> : null}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
