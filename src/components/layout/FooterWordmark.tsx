"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { LETTER_C, LETTER_E, LETTER_N, LETTER_N2_DX, LETTER_T, WORDMARK_MAP } from "@/components/layout/footerWordmarkLetters";

/** The Connect logo in its own units: the mark is 1200 × 614, and the letters are as high as the mark. */
const MARK = "M 507 186 A 229 229 0 1 0 486 450 L 714 164 A 229 229 0 1 1 693 428";
const DOTS = [831, 897, 963];
const EASE = [0.16, 1, 0.3, 1] as const;
/** Seconds: the mark is drawn first, then the letters come up one by one. */
const DRAW = 1.5;
const LETTERS_AT = 0.75;
/** The light that runs through the finished logo now and then. */
const LIGHT = { duration: 1.6, repeat: Infinity, repeatDelay: 4.4 };
const LIGHT_AT = 2.6;
const RISE = [0, 0.09, 0.18, 0.27, 0.36];

function LetterEMask() {
  return (
    <g transform={WORDMARK_MAP}>
      <circle cx={LETTER_E.cx} cy={LETTER_E.cy} r={LETTER_E.outer} fill="#fff" />
      <circle cx={LETTER_E.cx} cy={LETTER_E.cy} r={LETTER_E.inner} fill="#000" />
      <rect x={LETTER_E.cx - LETTER_E.outer} y={LETTER_E.barY} width={LETTER_E.outer * 2} height={LETTER_E.barH} fill="#fff" clipPath="url(#footer-e-ring)" />
      <rect x={LETTER_E.cx} y={LETTER_E.gapY} width={LETTER_E.outer + 8} height={LETTER_E.gapH} fill="#000" />
    </g>
  );
}

function WordLetters({ fill }: { fill: string }) {
  return (
    <g transform={WORDMARK_MAP}>
      <path d={LETTER_N} fill={fill} />
      <path d={LETTER_N} fill={fill} transform={`translate(${LETTER_N2_DX} 0)`} />
      <path d={LETTER_C} fill={fill} />
      <path d={LETTER_T} fill={fill} />
    </g>
  );
}

/** The Connect logo across the footer. It is drawn once when it comes into view; after that only a soft light passes through it. */
export function FooterWordmark() {
  const box = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const come = useInView(box, { once: true, amount: 0.35 }) || still;
  const live = useInView(box) && come && !still;
  const time = (seconds: number, delay: number) => (still ? { duration: 0 } : { duration: seconds, delay, ease: EASE });

  return (
    <div aria-hidden className="px-5 pt-2 pb-10 select-none sm:px-8 sm:pb-14">
      <div ref={box} className="mx-auto w-full max-w-[72rem]">
        <svg viewBox="0 -172 4440 788" className="block h-auto w-full" fill="none">
          <defs>
            <linearGradient id="footer-letters" gradientUnits="userSpaceOnUse" x1="0" y1="-170" x2="0" y2="614">
              <stop stopColor="#f5f1e5" />
              <stop offset="0.45" stopColor="#f5f1e5" />
              <stop offset="1" stopColor="#8f897c" />
            </linearGradient>
            <linearGradient id="footer-light">
              <stop stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <filter id="footer-soft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="26" />
            </filter>
            <clipPath id="footer-e-ring">
              <circle cx={LETTER_E.cx} cy={LETTER_E.cy} r={LETTER_E.outer} />
            </clipPath>
            <mask id="footer-mark" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="614">
              <motion.path d={MARK} stroke="#fff" strokeWidth="184" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: come ? 1 : 0 }} transition={still ? { duration: 0 } : { duration: DRAW, ease: [0.65, 0, 0.25, 1] }} />
              {/* The whole mark at the end, for its clean slanted tips, but without the dots in the picture: ours move. */}
              <motion.rect width="1200" height="614" fill="#fff" initial={{ opacity: 0 }} animate={{ opacity: come ? 1 : 0 }} transition={time(0.25, DRAW - 0.15)} />
              <circle cx="893" cy="307" r="125" fill="#000" />
            </mask>
            <clipPath id="footer-line">
              <rect x="1250" y="-172" width="3190" height="786" />
            </clipPath>
            <mask id="footer-letter-e" maskUnits="userSpaceOnUse" x="2600" y="-20" width="720" height="680">
              <LetterEMask />
            </mask>
            <mask id="footer-word" maskUnits="userSpaceOnUse" x="1250" y="-172" width="3190" height="786">
              <WordLetters fill="#fff" />
              <LetterEMask />
            </mask>
          </defs>

          <g mask="url(#footer-mark)">
            <image href="/images/connect-mark.webp" width="1200" height="614" />
            {live ? (
              <motion.path d={MARK} stroke="#fff" strokeWidth="110" filter="url(#footer-soft)" initial={{ pathLength: 0.07, pathOffset: 0, opacity: 0 }} animate={{ pathOffset: [0, 0.93], opacity: [0, 0.55, 0.55, 0] }} transition={{ ...LIGHT, delay: LIGHT_AT, ease: "easeInOut" }} />
            ) : null}
          </g>
          {DOTS.map((x, i) => (
            <motion.g key={x} initial={{ opacity: 0 }} animate={{ opacity: come ? 1 : 0 }} transition={time(0.5, DRAW - 0.2 + i * 0.12)}>
              <motion.circle cx={x} cy={307} r={21} fill="#329fd9" animate={live ? { y: [0, -26, 0] } : { y: 0 }} transition={live ? { duration: 0.6, delay: LIGHT_AT + 0.9 + i * 0.13, repeat: Infinity, repeatDelay: LIGHT.duration + LIGHT.repeatDelay - 0.6, ease: "easeInOut" } : { duration: 0.2 }} />
            </motion.g>
          ))}

          <g clipPath="url(#footer-line)">
            {RISE.map((delay, i) => (
              <motion.g key={delay} initial={{ y: 840 }} animate={{ y: come ? 0 : 840 }} transition={time(1.1, LETTERS_AT + delay)}>
                {i === 2 ? <rect x="2600" y="-20" width="720" height="680" fill="url(#footer-letters)" mask="url(#footer-letter-e)" /> : (
                  <g transform={WORDMARK_MAP}>
                    {i === 0 ? <path d={LETTER_N} fill="url(#footer-letters)" /> : null}
                    {i === 1 ? <path d={LETTER_N} fill="url(#footer-letters)" transform={`translate(${LETTER_N2_DX} 0)`} /> : null}
                    {i === 3 ? <path d={LETTER_C} fill="url(#footer-letters)" /> : null}
                    {i === 4 ? <path d={LETTER_T} fill="url(#footer-letters)" /> : null}
                  </g>
                )}
              </motion.g>
            ))}
          </g>
          {live ? (
            <g mask="url(#footer-word)">
              <motion.rect y="-172" width="620" height="786" fill="url(#footer-light)" initial={{ x: 600 }} animate={{ x: 4500 }} transition={{ ...LIGHT, delay: LIGHT_AT + 0.9, ease: "easeInOut" }} />
            </g>
          ) : null}
        </svg>
      </div>
    </div>
  );
}
