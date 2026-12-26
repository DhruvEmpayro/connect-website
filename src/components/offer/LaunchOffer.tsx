"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { BadgeCheck, ClipboardPen, Gift, MessagesSquare, type LucideIcon } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { EDGE, Performer } from "@/components/ui/Performer";
import { showFree } from "@/components/ui/jumperTurns";
import { CALENDAR_PAGES, daysLeft, isOfferOpen, lastDays, LAUNCH_OFFER, offerDeadlineLine } from "@/config/offer";
import { useNow } from "@/hooks/useOffer";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClipboardPen, title: "Send your details", text: "Fill in the short contact form." },
  { icon: BadgeCheck, title: "We confirm your spot", text: "Our team gets in touch with you." },
  { icon: MessagesSquare, title: "Start using Connect", text: `Pay nothing until ${LAUNCH_OFFER.freeUntilLabel}.` },
];

/** Room for the board above the head. */
const BOARD = { ...EDGE, height: 158 };

/** The launch offer from empayro.com. It disappears by itself when registration closes. */
export function LaunchOffer() {
  const now = useNow();
  if (now !== null && !isOfferOpen(now)) return null;

  return (
    <section id="launch-offer" aria-labelledby="launch-offer-title" className="scroll-mt-28 pt-28 pb-16 sm:pb-24">
      <Container className="max-w-6xl">
        <Reveal className="relative">
          <Performer first={showFree} view={BOARD} delay={400} className="right-[6%] bottom-full -mb-0.5 h-28 w-32 sm:right-[9%] sm:h-32 sm:w-36" />
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#0f445a,#17607f_60%,#1f6f92)] p-5 text-[#fff] shadow-[0_50px_90px_-50px_rgba(15,68,90,0.9)] sm:p-10 lg:p-14">
            <div aria-hidden className="stage-grid absolute inset-0" />
            <div className="relative grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
              <div>
                <p className="inline-flex items-center gap-2.5 rounded-full border border-[#fff]/25 bg-[#fff]/10 py-1 pr-4 pl-1 text-xs font-bold tracking-[0.14em] uppercase">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#fff] text-[#17607f]">
                    <Gift className="h-4 w-4" aria-hidden />
                  </span>
                  Launch offer
                </p>
                <h2 id="launch-offer-title" className="heading-display mt-5 text-3xl leading-[1.12] font-bold text-balance sm:text-4xl xl:text-5xl">
                  Free for the first {LAUNCH_OFFER.totalSpots} clients. <span className="block text-[#b5def2]">{offerDeadlineLine(now)}</span>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#fff]/85 sm:text-lg">Run chat, calls, meetings, and files in one place, at no cost.</p>
                <div className="mt-7">
                  <MagneticButton href="/contact" variant="white">
                    Claim a free spot
                  </MagneticButton>
                </div>
                <p className="mt-4 text-sm text-[#fff]/85">{LAUNCH_OFFER.totalSpots} spots in total, shared between EMPAYRO and Connect.</p>
              </div>
              <Dates now={now} />
            </div>

            <div className="relative mt-9 rounded-3xl bg-[#092a37]/45 p-5 sm:p-6 lg:mt-12">
              <h3 className="text-xs font-bold tracking-[0.14em] text-[#d6eaf5] uppercase">How to claim</h3>
              <ol className="mt-4 grid gap-5 md:grid-cols-3">
                {STEPS.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#fff] text-[#17607f]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="leading-snug">
                      <span className="block font-semibold">{title}</span>
                      <span className="block text-sm text-[#fff]/85">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Dates({ now }: { now: number | null }) {
  const left = now === null ? null : daysLeft(now);
  return (
    <div className="rounded-3xl bg-[#fff] p-5 text-navy shadow-[0_30px_60px_-30px_rgba(3,25,35,0.8)] sm:p-6">
      {/* Keeps its place, but stays empty until the visitor's clock is known. */}
      <p className={cn("flex items-baseline gap-2.5", left === null && "invisible")}>
        <span className="heading-display text-5xl leading-none font-extrabold tabular-nums">{left === 0 ? "Today" : (left ?? 0)}</span>
        <span className="font-medium text-muted">{left === 0 ? "is the last day" : `${left === 1 ? "day" : "days"} left to register`}</span>
      </p>
      <ol aria-hidden className="mt-4 grid grid-cols-10 gap-1 sm:gap-1.5">
        {lastDays(now).map(({ date, state }) => (
          <li
            key={date}
            className={cn(
              "grid h-8 place-items-center rounded-lg text-xs font-bold tabular-nums sm:h-9 sm:text-sm",
              state === "ahead" ? "bg-[#e6f0f4] text-[#17607f]" : "bg-[#17607f] text-[#fff]",
              state === "today" && "ring-2 ring-[#17607f] ring-offset-2 ring-offset-[#fff]",
            )}
          >
            {date}
          </li>
        ))}
      </ol>
      <dl className="mt-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 rounded-2xl border border-[#17607f]/20 px-4 py-3">
          <dt className="text-sm font-semibold text-[#17607f]">Register by</dt>
          <dd className="font-semibold">{LAUNCH_OFFER.registerByLabel}</dd>
        </div>
        <div className="relative flex min-h-23 flex-col justify-center rounded-2xl bg-[#e6f0f4] py-3.5 pr-4 pl-23">
          <dt className="text-sm font-medium">
            <Calendar />
            Free until
          </dt>
          <dd className="heading-display text-2xl leading-tight font-bold">{LAUNCH_OFFER.freeUntilLabel}</dd>
        </div>
      </dl>
    </div>
  );
}

/** A desk calendar that turns its pages, once, from the deadline to the last free day. */
function Calendar() {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.9 });
  const reduce = useReducedMotion();
  const last = CALENDAR_PAGES.length - 1;
  const [turned, setTurned] = useState(0);
  const page = reduce ? last : turned;

  useEffect(() => {
    if (!seen || reduce || turned >= last) return;
    const timer = window.setTimeout(() => setTurned(turned + 1), turned ? 380 : 700);
    return () => window.clearTimeout(timer);
  }, [seen, reduce, turned, last]);

  const { month, day } = CALENDAR_PAGES[page];
  return (
    <span ref={ref} aria-hidden className="absolute top-1/2 left-4 h-16 w-15 -translate-y-1/2 [perspective:300px]">
      <AnimatePresence initial={false}>
        <motion.span
          key={month}
          className="absolute inset-0 flex origin-top flex-col items-center justify-center rounded-xl bg-[#fff] shadow-[0_6px_14px_-6px_rgba(15,68,90,0.5)]"
          style={{ zIndex: last - page }}
          exit={{ rotateX: 95, opacity: 0, transition: { duration: 0.32, ease: "easeIn" } }}
        >
          <span className="text-xs font-bold text-[#17607f]">{month}</span>
          <span className="heading-display text-2xl leading-none font-extrabold">{day}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
