"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import {
  pricingConfig,
  type BillingCycle,
} from "@/config/pricing";
import { cn } from "@/lib/utils";

export function PricingPlans() {
  const [cycle, setCycle] = useState<BillingCycle>("yearly");

  return (
    <div>
      <div className="flex flex-col items-center gap-4">
        <div
          className="relative inline-flex rounded-xl border border-border bg-white p-1"
          role="group"
          aria-label="Billing cycle"
        >
          <motion.span
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-lg bg-primary"
            animate={{ left: cycle === "monthly" ? 4 : "calc(50% + 0px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
          />
          {(["monthly", "yearly"] as BillingCycle[]).map((value) => (
            <button
              key={value}
              type="button"
              className={cn(
                "relative z-10 min-w-28 rounded-lg px-4 py-2 text-sm font-semibold capitalize transition",
                cycle === value ? "text-white" : "text-navy",
              )}
              aria-pressed={cycle === value}
              onClick={() => setCycle(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <p className="max-w-2xl text-center text-sm text-muted">
          {pricingConfig.currencyNote}
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {pricingConfig.plans.map((plan) => (
          <Card
            key={plan.id}
            className={cn(
              "flex h-full flex-col p-6",
              plan.highlighted && "border-primary shadow-[var(--shadow-lift)] ring-1 ring-primary/20",
            )}
          >
            {plan.highlighted ? (
              <span className="mb-3 inline-flex w-fit rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
                Popular
              </span>
            ) : null}
            <h3 className="text-xl font-semibold text-navy">{plan.name}</h3>
            <p className="mt-2 text-sm text-muted">{plan.description}</p>
            <p className="mt-6 text-3xl font-bold text-navy">
              {cycle === "monthly"
                ? plan.monthlyPriceLabel
                : plan.yearlyPriceLabel}
            </p>
            <p className="mt-1 text-xs text-muted">
              Configurable placeholder · {cycle} packaging
            </p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-navy">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              href={plan.ctaHref}
              variant={plan.highlighted ? "primary" : "outline"}
              className="mt-8 w-full"
            >
              {plan.ctaLabel}
            </Button>
          </Card>
        ))}
      </div>

      <div className="mt-16 overflow-x-auto rounded-2xl border border-border bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-navy">
            <tr>
              <th className="px-4 py-3 font-semibold">Capability</th>
              <th className="px-4 py-3 font-semibold">Professional</th>
              <th className="px-4 py-3 font-semibold">Business</th>
              <th className="px-4 py-3 font-semibold">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {pricingConfig.comparisonRows.map((row) => (
              <tr key={row.feature} className="border-t border-border">
                <td className="px-4 py-3 text-navy">{row.feature}</td>
                <td className="px-4 py-3">{row.professional ? "Yes" : "—"}</td>
                <td className="px-4 py-3">{row.business ? "Yes" : "—"}</td>
                <td className="px-4 py-3">{row.enterprise ? "Yes" : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mx-auto mt-16 max-w-3xl">
        <h2 className="heading-display text-center text-3xl font-bold text-navy">
          Pricing FAQs
        </h2>
        <div className="mt-6">
          <Accordion
            items={pricingConfig.faqs.map((faq, index) => ({
              id: `pricing-faq-${index}`,
              question: faq.question,
              answer: faq.answer,
            }))}
          />
        </div>
      </div>
    </div>
  );
}
