"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChevronDown, MessageSquare } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { useOfferOpen } from "@/hooks/useOffer";
import type { BillingCycle } from "@/config/pricing";
import { priceLabel, rupees, yearlySavingPct, type PlanView } from "@/lib/planData";
import { PLAN_ICONS } from "@/lib/planIcons";
import { cn } from "@/lib/utils";
import { RollingPrice } from "./RollingPrice";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PREVIEW_COUNT = 6;

type Props = { plan: PlanView; index: number; cycle: BillingCycle; showPricing: boolean; offerOpen: boolean; showAll: boolean; onToggleShowAll: () => void };

/** One plan. It swings up from lying flat. */
export function PlanCard({ plan, index, cycle, showPricing, offerOpen, showAll, onToggleShowAll }: Props) {
  const reduce = useReducedMotion();
  const canClaim = useOfferOpen(offerOpen);
  const Icon = PLAN_ICONS[plan.icons[0]?.icon] ?? MessageSquare;
  const features = plan.featureGroups.flatMap((g) => g.items);
  const saving = showPricing ? yearlySavingPct([plan]) : 0;
  const visible = showAll ? features : features.slice(0, PREVIEW_COUNT);

  return (
    <motion.li
      data-plan
      data-popular={plan.popular || undefined}
      initial={reduce ? false : { opacity: 0, transform: "perspective(1400px) rotateX(-70deg)" }}
      animate={{ opacity: 1, transform: "perspective(1400px) rotateX(0deg)", transitionEnd: { transform: "none" } }}
      transition={{ duration: 0.9, delay: 0.15 + index * 0.13, ease: EASE }}
      className={cn("relative flex origin-bottom flex-col rounded-[2rem] border bg-[#fffdf8] p-6 sm:p-8", plan.popular ? "border-2 border-[#17607f] shadow-[0_40px_80px_-40px_rgba(23,96,127,0.6)]" : "border-border shadow-[0_30px_60px_-40px_rgba(31,29,26,0.45)]")}
    >
      {plan.popular ? <span className="absolute top-6 right-6 rounded-full bg-[#17607f] px-3 py-1 text-xs font-bold text-[#fff]">Most popular</span> : null}
      <div className="flex items-center gap-4">
        <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-[#17607f] text-[#fff]">
          <Icon className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="heading-display text-2xl font-bold text-navy sm:text-3xl">{plan.name}</h2>
      </div>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
        <RollingPrice price={priceLabel(plan, showPricing, cycle)} className="heading-display text-5xl font-extrabold text-navy sm:text-6xl" />
        {showPricing ? <span className="font-medium text-muted">per user / month</span> : null}
      </p>
      {saving > 0 ? (
        <p className="mt-3 flex h-8 items-center gap-2.5 text-base font-semibold">
          {cycle === "yearly" ? (
            <>
              <s className="text-lg text-muted decoration-[#e0785a] decoration-2">
                <span className="sr-only">Monthly price </span>
                {rupees(plan.monthly)}
              </s>
              <span className="rounded-full bg-emerald-700/12 px-3 py-1 text-emerald-800">You save {saving}%</span>
            </>
          ) : (
            <span className="text-emerald-800">Only {rupees(plan.yearly)} with yearly billing</span>
          )}
        </p>
      ) : null}
      {plan.empdes ? <p className="mt-2 text-sm font-medium text-muted">{plan.empdes}</p> : null}
      {plan.description ? <p className="mt-3 leading-relaxed text-muted">{plan.description}</p> : null}
      <div className="mt-6 mb-8 flex-1 border-t border-line pt-6">
        {plan.titlesec ? <h3 className="mb-3 font-bold text-orange-600">{plan.titlesec}</h3> : null}
        <ul className="space-y-3">
          {visible.map((item) => (
            <li key={item} className="flex items-start gap-3 font-medium text-navy">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange-500/12 text-orange-600">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              {item}
            </li>
          ))}
        </ul>
        {features.length > PREVIEW_COUNT ? (
          <button type="button" onClick={onToggleShowAll} aria-expanded={showAll} className="focus-ring mt-4 inline-flex cursor-pointer items-center gap-1 rounded-full text-sm font-semibold text-orange-600">
            {showAll ? "Show less" : `Show all ${features.length}`}
            <ChevronDown className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")} aria-hidden />
          </button>
        ) : null}
      </div>
      <Link href="/contact" className={cn("focus-ring flex justify-center rounded-full py-4 font-semibold transition", plan.popular ? "bg-[#17607f] text-[#fff] hover:brightness-110" : "border border-border bg-[#fff] text-navy hover:border-[#17607f] hover:bg-[#17607f] hover:text-[#fff]")}>
        {canClaim ? "Claim a free spot" : "Book a demo"}
        <span className="sr-only"> for {plan.name}</span>
      </Link>
    </motion.li>
  );
}
