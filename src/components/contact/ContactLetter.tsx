"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Mail } from "lucide-react";
import { FormHelper, type HelperHandle } from "@/components/contact/FormHelper";
import { ContactForm } from "@/components/forms/ContactForm";
import { between, clamp } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** How much of the letter looks out of the envelope, and how tall the envelope is. */
const PEEK = 150;
const ENVELOPE = 400;
/** Scroll distance in which the envelope drops away. */
const DROP = 460;

/** The contact form is a letter: an envelope lands and opens, and drops off the letter as the page scrolls. */
export function ContactLetter() {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const helper = useRef<HelperHandle>(null);
  const intro = useMotionValue(0);
  // Goes to 1 when someone starts filling in the form before scrolling, so the envelope never hides a field in use.
  const inUse = useMotionValue(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    if (reduce) return;
    const controls = animate(intro, 1, { duration: 2, delay: 0.2, ease: "linear" });
    return () => controls.stop();
  }, [intro, reduce]);

  /** 0 = the letter is in the envelope, 1 = the envelope has gone. */
  const gone = useTransform(() => Math.max(clamp(scrollY.get() / DROP), inUse.get()));
  const top = useTransform(() => PEEK + (1 - between(intro.get(), 0, 0.3)) * 420 + gone.get() * 1150);
  const y = useTransform(top, (v) => `translateY(${v.toFixed(1)}px)`);
  const visibility = useTransform(gone, (v) => (v === 1 ? "hidden" : "visible"));

  const letter = useTransform(() => {
    const inside = 1 - between(gone.get(), 0, 0.75);
    const hidden = (1 - between(intro.get(), 0.55, 1)) * (PEEK + 20) + (1 - between(intro.get(), 0, 0.3)) * 420;
    if (inside === 0) return "none";
    return `perspective(1400px) translateY(${(hidden * (1 - gone.get())).toFixed(1)}px) rotateX(${(inside * 14).toFixed(2)}deg) scale(${(1 - inside * 0.1).toFixed(4)})`;
  });
  // The rest of the letter is inside the envelope, so nothing of it may show below.
  const clipPath = useTransform(() => (gone.get() === 1 ? "none" : `inset(-130px -80px calc(100% - ${(top.get() + ENVELOPE - 30).toFixed(0)}px) -80px)`));

  /** Tells the small person which field is in use, and on which side of the card it is. */
  const watch = (event: React.SyntheticEvent) => {
    if (!cardRef.current || !(event.target instanceof Element)) return;
    const [field, area] = [event.target.getBoundingClientRect(), cardRef.current.getBoundingClientRect()];
    helper.current?.cue({ kind: "read", at: clamp((field.left + field.width / 2 - area.left) / area.width) * 2 - 1, typed: event.type === "input" });
  };
  const onStage = (stage: "error" | "sent") => {
    helper.current?.cue({ kind: stage });
    // The thank-you is much shorter than the form, so it can end up above the screen.
    if (stage === "sent") requestAnimationFrame(() => cardRef.current && smoothScrollTo(cardRef.current));
  };

  const card = (
    <div ref={cardRef} className="relative scroll-mt-48 rounded-[2rem] border border-border bg-[#fffefc] shadow-[0_50px_100px_-50px_rgba(31,29,26,0.55)]">
      <FormHelper ref={helper} />
      <AirmailEdge />
      <div className="p-6 pt-8 sm:p-10" onFocusCapture={watch} onInputCapture={watch}>
        <h2 className="heading-display text-2xl font-bold text-navy sm:text-3xl">Book a demo or ask us anything</h2>
        <p className="mt-1.5 mb-7 text-sm text-muted">Fields marked * are required.</p>
        <ContactForm onStage={onStage} />
      </div>
    </div>
  );
  if (reduce) return <div className="mx-auto mt-24 max-w-4xl">{card}</div>;

  const layer = { transform: y, visibility };
  return (
    <div className="relative mx-auto mt-24 max-w-4xl" onFocusCapture={() => animate(inUse, 1, { duration: 0.7 })}>
      <motion.div aria-hidden className="absolute -inset-x-3 top-0 rounded-b-[1.5rem] bg-[#144f69] sm:-inset-x-12" style={{ ...layer, height: ENVELOPE }} />
      <Flap intro={intro} layer={layer} />
      <motion.div className="relative z-10 origin-top" style={{ transform: letter, clipPath }}>
        {card}
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute -inset-x-3 top-0 z-20 cursor-pointer drop-shadow-[0_40px_50px_rgba(10,45,65,0.35)] sm:-inset-x-12"
        style={{ ...layer, height: ENVELOPE }}
        onClick={() => cardRef.current && smoothScrollTo(cardRef.current)}
      >
        <Pocket />
      </motion.div>
    </div>
  );
}

/** One blue and one red stripe, with half a gap at both ends. */
const STRIPES = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='12'%3E%3Cpath d='M12 0h26l-6 12H6z' fill='%233f8cb5'/%3E%3Cpath d='M56 0h26l-6 12H50z' fill='%23e0785a'/%3E%3C/svg%3E\")";

/** Lies over the border and is cut by the letter's own corners. `round` fits whole stripes, so both ends match. */
const AirmailEdge = () => (
  <div aria-hidden className="pointer-events-none absolute -inset-px overflow-hidden rounded-[2rem]">
    <div className="h-3 bg-left-top" style={{ backgroundImage: STRIPES, backgroundRepeat: "round no-repeat", backgroundSize: "88px 12px" }} />
  </div>
);

type Layer = { transform: MotionValue<string>; visibility: MotionValue<"hidden" | "visible"> };

/** Closed, the flap lies over the pocket with the Connect seal on its tip. It swings up and ends behind the letter. */
function Flap({ intro, layer }: { intro: MotionValue<number>; layer: Layer }) {
  const open = useTransform(intro, (v) => between(v, 0.3, 0.62));
  const turn = useTransform(open, (v) => `perspective(1200px) rotateX(${(180 - v * 180).toFixed(2)}deg)`);
  const zIndex = useTransform(open, (v) => (v < 0.5 ? 30 : 5));
  const seal = useTransform(open, (v) => 1 - between(v, 0.05, 0.35));
  return (
    <motion.div aria-hidden className="pointer-events-none absolute -inset-x-3 top-0 sm:-inset-x-12" style={{ ...layer, zIndex }}>
      <motion.div className="absolute inset-x-0 bottom-full -mb-px h-[200px] origin-bottom" style={{ transform: turn }}>
        <svg viewBox="0 0 1000 230" preserveAspectRatio="none" className="h-full w-full">
          <path d="M0 230 L470 14 Q500 0 530 14 L1000 230 Z" fill="#2c7ca4" />
        </svg>
      </motion.div>
      <motion.span className="absolute top-[150px] left-1/2 -ml-10 grid h-20 w-20 place-items-center rounded-full bg-[#fffdf8] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)]" style={{ scale: seal, opacity: seal }}>
        <Image src="/images/connect-mark.webp" alt="" width={56} height={56} className="h-auto w-14" />
      </motion.span>
    </motion.div>
  );
}

function Pocket() {
  return (
    <>
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="pocket-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a9bc6" />
            <stop offset="1" stopColor="#2f7fa8" />
          </linearGradient>
        </defs>
        <path d="M0 0 L520 220 L0 392 Z" fill="#2a7599" />
        <path d="M1000 0 L480 220 L1000 392 Z" fill="#2a7599" />
        <path d="M0 380 L470 190 Q500 178 530 190 L1000 380 L1000 384 Q998 400 982 400 L18 400 Q2 400 0 384 Z" fill="url(#pocket-front)" stroke="#8fcbe8" strokeOpacity="0.45" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute inset-x-0 bottom-9 flex items-center justify-center gap-2.5 text-lg font-semibold text-[#fff]">
        <Mail className="h-5 w-5" /> Scroll to open your letter
      </span>
    </>
  );
}
