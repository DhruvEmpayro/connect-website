"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Aurora } from "@/components/motion/Aurora";
import { OfferChip } from "@/components/offer/OfferChip";
import { Container } from "@/components/ui/Container";
import type { BillingCycle } from "@/config/pricing";
import { buildsOnPrevious, priceLabel, yearlySavingPct, type ConnectPricing } from "@/lib/planData";
import { cn } from "@/lib/utils";
import { CompareTable } from "./CompareTable";
import { EnterpriseFold } from "./EnterpriseFold";
import { PlanCard } from "./PlanCard";
import { PlanGuide } from "./PlanGuide";
import { PlanNest } from "./PlanNest";
import { PricingTerms } from "./PricingTerms";
import { SavingTag } from "./SavingTag";

type Pricing = Extract<ConnectPricing, { ok: true }>;

const CYCLES: BillingCycle[] = ["monthly", "yearly"];

/** Everything on the Pricing page that is built from the live plans. `children` is the page heading. */
export function PricingPlans({ pricing, offerOpen = false, children }: { pricing: Pricing; offerOpen?: boolean; children?: ReactNode }) {
  const { plans, showPricing, enterprise, comparison } = pricing;
  const [cycle, setCycle] = useState<BillingCycle>("yearly");
  const [showAll, setShowAll] = useState(false);
  const saving = yearlySavingPct(plans);

  return (
    <>
      <section className="relative overflow-hidden pt-10 pb-20 sm:pt-12 sm:pb-28">
        <Aurora />
        <Container className="relative">
          {children}
          <div className="mt-6 flex justify-center">
            <OfferChip href="/#launch-offer" initialOpen={offerOpen} />
          </div>
          {/* Prices, and the way to pay for them, only show when they are switched on in Business. */}
          {showPricing ? (
            <div className="relative mx-auto mt-8 flex w-fit flex-col items-center">
              <div role="group" aria-label="Billing cycle" className="relative z-10 inline-flex rounded-2xl border border-border bg-[#fff] p-1.5 shadow-[var(--shadow-soft)]">
                {CYCLES.map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={cycle === value}
                    onClick={() => setCycle(value)}
                    className={cn("focus-ring relative z-10 min-w-28 cursor-pointer rounded-xl px-6 py-2.5 text-base font-semibold capitalize transition-colors", cycle === value ? "text-[#fff]" : "text-navy hover:text-orange-600")}
                  >
                    {cycle === value ? <motion.span layoutId="cycle-pill" className="absolute inset-0 -z-10 rounded-xl bg-[#17607f]" transition={{ type: "spring", stiffness: 380, damping: 30 }} /> : null}
                    {value}
                  </button>
                ))}
              </div>
              {saving > 0 ? <SavingTag percent={saving} on={cycle === "yearly"} /> : null}
            </div>
          ) : null}
          <PricingTerms className="mt-5" />
          <div className="relative mt-26 sm:mt-28">
            <PlanGuide cycle={cycle} popular={plans.findIndex((plan) => plan.popular)} />
            <ul
              className={cn(
                "mx-auto grid gap-6",
                plans.length === 1 && "max-w-xl",
                plans.length === 2 && "max-w-5xl md:grid-cols-2",
                plans.length === 3 && "lg:grid-cols-3",
                plans.length === 4 && "md:grid-cols-2 xl:grid-cols-4",
                plans.length > 4 && "md:grid-cols-2 xl:grid-cols-3",
              )}
            >
              {plans.map((plan, i) => (
                <PlanCard key={plan.key} plan={plan} index={i} cycle={cycle} showPricing={showPricing} offerOpen={offerOpen} showAll={showAll} onToggleShowAll={() => setShowAll((v) => !v)} />
              ))}
            </ul>
          </div>
        </Container>
      </section>
      {/* Only true, and only shown, when every plan says "Everything in …". */}
      {plans.length > 1 && plans.slice(1).every(buildsOnPrevious) ? <PlanNest plans={plans} /> : null}
      <CompareTable plans={plans} rows={comparison} />
      {enterprise ? <EnterpriseFold plan={enterprise} price={priceLabel(enterprise, showPricing, cycle)} showPricing={showPricing} /> : null}
    </>
  );
}
