"use client";

import { createElement, useRef } from "react";
import { motion, useInView, useTransform, type MotionValue } from "framer-motion";
import { Layers2, MessageSquare } from "lucide-react";
import { between } from "@/components/features/overview/tourTimeline";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import type { PlanView } from "@/lib/planData";
import { PLAN_ICONS } from "@/lib/planIcons";
import { cn } from "@/lib/utils";
import { FeatureTile } from "./FeatureTile";
import { featureIcon } from "./featureKinds";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** White for the smallest plan, and a deeper blue for each bigger one, however many there are. */
const colourOf = (index: number, count: number) => `color-mix(in srgb, #74bbdf ${Math.round(index * Math.min(33, 100 / Math.max(1, count - 1)))}%, #ffffff)`;
/** The most features a box has room for; the table below the section lists all of them. */
const ROOM = { first: 12, other: 7 };
/** A plan fits into the next one at half its size, this far below the middle (part of the height). */
const INNER = 0.5;
const DROP = 0.21;

const Heading = () => (
  <div className="relative z-20 text-center">
    <Eyebrow icon={Layers2}>How the plans grow</Eyebrow>
    <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl lg:[@media(max-height:800px)]:text-4xl">Every plan includes the one before it.</h2>
  </div>
);

/** The camera pulls back from the smallest plan, and shows that it sits inside the next one, and that one in the next. */
export function PlanNest({ plans }: { plans: PlanView[] }) {
  const wide = useIsDesktop(1100);
  const reduce = useReducedMotion();
  return wide && !reduce ? <Zoom plans={plans} /> : <Still plans={plans} />;
}

function Zoom({ plans }: { plans: PlanView[] }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref);
  const p = usePinnedProgress(ref);
  // Rests on every plan, then pulls back to the next.
  const level = useTransform(p, (v) => {
    const at = Math.min(v * plans.length, plans.length - 0.001);
    const i = Math.floor(at);
    return i === plans.length - 1 ? i : i + between(at - i, 0.35, 1);
  });
  return (
    <section ref={ref} className="relative border-t border-line" style={{ height: `${plans.length * 85 + 40}svh` }}>
      <div className={cn("sticky top-0 flex h-svh flex-col items-center gap-6 overflow-hidden px-6 pt-[6.25rem] pb-8", !seen && "is-away")}>
        <Heading />
        <div className="relative w-full max-w-6xl flex-1">
          {/* The biggest box is painted first, the smaller ones lie on top. */}
          {plans.map((plan, i) => <Box key={plan.key} plan={plan} index={i} level={level} count={plans.length} />).reverse()}
        </div>
      </div>
    </section>
  );
}

function Box({ plan, index, level, count }: { plan: PlanView; index: number; level: MotionValue<number>; count: number }) {
  const transform = useTransform(level, (l) => {
    const scale = INNER ** (l - index);
    // Every box moves towards the one point they all share.
    return l === index ? "none" : `translateY(${((DROP / (1 - INNER)) * (1 - scale) * 100).toFixed(3)}%) scale(${scale.toFixed(5)})`;
  });
  const opacity = useTransform(level, (l) => between(l, index - 0.95, index - 0.45));
  const content = useTransform(level, (l) => between(l, index - 0.4, index - 0.05));
  const features = plan.featureGroups.flatMap((g) => g.items);
  // More than one row of pictures does not fit above the smaller plan.
  const many = features.length > (index ? 3 : 4);
  const room = index ? ROOM.other : ROOM.first;
  const hidden = Math.max(0, features.length - room);
  const Icon = PLAN_ICONS[plan.icons[0]?.icon] ?? MessageSquare;
  return (
    <motion.div className="absolute inset-0 rounded-[2.25rem] border-2 border-[#17607f]/25 shadow-[0_40px_80px_-45px_rgba(18,34,44,0.7)]" style={{ transform, opacity, zIndex: count - index, background: colourOf(index, count) }}>
      <motion.div className={cn("flex flex-col items-center justify-center px-6 text-center", index ? "h-[47%] gap-[7%]" : "h-full gap-[6%]")} style={{ opacity: content }}>
        <h3 className={cn("heading-display flex items-center gap-4 font-bold text-[#12222c]", index ? "text-3xl xl:text-4xl" : "text-5xl xl:text-6xl")}>
          <span className={cn("grid place-items-center rounded-2xl bg-[#17607f] text-[#fff]", index ? "h-11 w-11" : "h-16 w-16")}>
            <Icon className={index ? "h-5 w-5" : "h-8 w-8"} />
          </span>
          {plan.name}
          {index ? <span className="text-lg font-semibold text-[#17607f]">adds</span> : null}
        </h3>
        <ul className={cn("flex justify-center", index ? "gap-3" : "gap-5", many && "flex-wrap")}>
          {features.slice(0, room).map((feature) => (
            <FeatureTile key={feature} feature={feature} icons={plan.icons} shape={many ? "line" : index ? "wide" : "tall"} />
          ))}
          {hidden ? <li className="self-center px-3 text-lg font-bold text-[#17607f]">+{hidden} more</li> : null}
        </ul>
      </motion.div>
    </motion.div>
  );
}

const Still = ({ plans }: { plans: PlanView[] }) => (
  <section className="section-shell border-t border-line">
    <Container>
      <Heading />
      <div className="mt-10">
        <Nested plans={plans} index={plans.length - 1} />
      </div>
    </Container>
  </section>
);

function Nested({ plans, index }: { plans: PlanView[]; index: number }) {
  const plan = plans[index];
  return (
    <div className="rounded-[1.75rem] border border-[#17607f]/25 p-3 sm:p-6" style={{ background: colourOf(index, plans.length) }}>
      <h3 className="heading-display text-lg font-bold text-[#12222c]">{plan.name}</h3>
      <ul className="mt-3 space-y-2">
        {plan.featureGroups.flatMap((g) => g.items).map((feature) => (
          <li key={feature} className="flex items-center gap-3 rounded-2xl bg-[#fffdf8] p-2.5 font-semibold text-[#12222c]">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#17607f] text-[#fff]">{createElement(featureIcon(feature, plan.icons), { className: "h-5 w-5", "aria-hidden": true })}</span>
            {feature}
          </li>
        ))}
      </ul>
      {index ? (
        <div className="mt-4">
          <Nested plans={plans} index={index - 1} />
        </div>
      ) : null}
    </div>
  );
}
