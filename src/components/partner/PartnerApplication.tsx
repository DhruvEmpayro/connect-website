"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { BadgeIndianRupee, Clock3, Headphones, Ticket, User } from "lucide-react";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { between } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { EMPTY_PARTNER, PARTNER_BENEFITS, validatePartner, type PartnerFields } from "@/config/partner";
import { cn } from "@/lib/utils";
import { Hole, initial, PartnerBadge } from "./PartnerBadge";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Same order as PARTNER_BENEFITS. */
const ICONS = [BadgeIndianRupee, Ticket, Headphones, Clock3];
/** Where the badge stops under the menu, in px. */
const STOP = 84;

/** The application is the back of a partner badge: it hangs from a clip and turns over once, to the form. */
export function PartnerApplication() {
  const reduce = useReducedMotion();
  const [fields, setFields] = useState(EMPTY_PARTNER);
  const back = <Back fields={fields} onChange={setFields} />;

  return (
    <>
      <ul className={cn("mx-auto mt-8 grid max-w-2xl gap-x-6 gap-y-5 sm:grid-cols-2", !reduce && "xl:hidden")}>
        {PARTNER_BENEFITS.map((_, i) => (
          <li key={i}>
            <Benefit index={i} />
          </li>
        ))}
      </ul>
      {reduce ? <div className="mx-auto mt-10 max-w-2xl">{back}</div> : <Hanging fields={fields}>{back}</Hanging>}
    </>
  );
}

function Hanging({ fields, children }: { fields: PartnerFields; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: [`start ${STOP}px`, `end ${STOP}px`] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  // Goes to 1 when a field is reached with the keyboard, so nobody types on a hidden side.
  const inUse = useMotionValue(0);
  const turn = useTransform(() => Math.max(between(p.get(), 0.15, 0.85), inUse.get()));
  const seen = useInView(card, { once: true, amount: 0.25 });

  /** Once it is turned over there is no 3D left, so the form is sharp and works as usual. */
  const spin = useTransform(turn, (t) => (t === 1 ? "none" : `perspective(1800px) rotateY(${(t * 180).toFixed(2)}deg) scale(${(1 - Math.sin(Math.PI * t) * 0.06).toFixed(4)})`));
  const behind = useTransform(turn, (t) => (t === 1 ? "none" : "rotateY(180deg)"));
  const front = useTransform(turn, (t) => (t === 1 ? "hidden" : "visible"));

  const turnOver = () => {
    const el = track.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - STOP + el.offsetHeight * 0.95);
  };

  return (
    <div className="relative mt-10">
      <div ref={track} aria-hidden className="absolute top-0 h-[70svh] w-px" />
      <div className="sticky" style={{ top: STOP }}>
        <div className="relative mx-auto max-w-2xl">
          {PARTNER_BENEFITS.map((_, i) => (
            <SideBenefit key={i} index={i} turn={turn} />
          ))}
          {/* One small swing when it comes into view. */}
          <motion.div style={{ transformOrigin: "50% 0" }} animate={seen ? { rotate: [0, 2.5, -1.5, 0.6, 0] } : undefined} transition={{ duration: 1.8, ease: "easeInOut" }}>
            <Clip />
            <motion.div ref={card} className="relative transform-3d" style={{ transform: spin, transformOrigin: "50% 1.6rem" }} onFocusCapture={() => animate(inUse, 1, { duration: 0.7 })}>
              <motion.div className="backface-hidden" style={{ transform: behind }}>
                {children}
              </motion.div>
              <motion.div aria-hidden onClick={turnOver} className="absolute inset-x-0 top-0 h-[min(100%,28rem)] cursor-pointer backface-hidden" style={{ visibility: front }}>
                <PartnerBadge name={fields.fullName} company={fields.companyName} />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      {/* The distance the badge stays in place while it turns. */}
      <div aria-hidden className="h-[70svh]" />
    </div>
  );
}

/** The strap and the clip that goes through the card. */
const Clip = () => (
  <div aria-hidden className="relative z-20 mx-auto -mb-8 flex w-16 flex-col items-center">
    <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-[#fff] shadow-[0_10px_20px_-12px_rgba(31,29,26,0.6)]">
      <Image src="/images/connect-mark.webp" alt="" width={56} height={29} className="h-auto w-7" />
    </span>
    <span className="h-8 w-4 bg-[#17607f]" />
    <span className="h-5 w-8 rounded bg-[linear-gradient(180deg,#f3f1ea,#b9b2a3)] shadow-[0_2px_5px_rgba(0,0,0,0.25)]" />
  </div>
);

/** The back of the badge: the applicant on top, who fills in while they type, and the form. */
function Back({ fields, onChange }: { fields: PartnerFields; onChange: (fields: PartnerFields) => void }) {
  const errors = validatePartner(fields);
  const done = (["fullName", "companyName", "workEmail", "phone"] as const).filter((key) => !errors[key]).length;
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-[#fff] shadow-[0_40px_80px_-50px_rgba(31,29,26,0.55)]">
      <Hole />
      <div className="flex items-center gap-3 px-5 pt-14 pb-5 sm:gap-4 sm:px-10">
        <span aria-hidden className="heading-display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e6f0f4] text-lg font-bold text-[#17607f]">
          {initial(fields.fullName) || <User className="h-5 w-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="heading-display truncate text-lg font-bold text-navy">{fields.fullName.trim() || "Your application"}</h3>
          <p className="truncate text-sm text-muted">{fields.companyName.trim() || "* Required fields"}</p>
        </div>
        <span aria-hidden className="shrink-0 text-sm font-semibold text-muted">{done === 4 ? "Ready" : `${done} of 4`}</span>
      </div>
      <div aria-hidden className="h-0.5 bg-line">
        <span className="block h-full origin-left bg-[#17607f] transition-transform duration-500 ease-out" style={{ transform: `scaleX(${done / 4})` }} />
      </div>
      <div className="px-5 py-7 sm:px-10 sm:py-8">
        <PartnerForm onChange={onChange} />
      </div>
    </div>
  );
}

function Benefit({ index }: { index: number }) {
  const Icon = ICONS[index];
  const { title, text } = PARTNER_BENEFITS[index];
  return (
    <div className="flex gap-3 xl:block">
      <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#17607f]" aria-hidden />
      <div className="xl:mt-3">
        <h3 className="leading-snug font-bold text-navy">{title}</h3>
        <p className="mt-1 text-sm leading-snug text-muted">{text}</p>
      </div>
    </div>
  );
}

/** On wide screens the benefits fade in beside the badge while it turns, two to each side. */
function SideBenefit({ index, turn }: { index: number; turn: MotionValue<number> }) {
  const side = index % 2 ? 1 : -1;
  const opacity = useTransform(turn, (v) => between(v, 0.4, 0.95));
  const x = useTransform(opacity, (v) => (1 - v) * side * -40);
  return (
    <motion.div className={cn("absolute hidden w-52 xl:block", side < 0 ? "right-[calc(100%+3rem)]" : "left-[calc(100%+3rem)]", index < 2 ? "top-36" : "top-80")} style={{ x, opacity }}>
      <Benefit index={index} />
    </motion.div>
  );
}
