"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, X } from "lucide-react";
import type { BillingCycle } from "@/config/pricing";
import { PLAN_ICONS } from "@/lib/planIcons";
import { priceLabel, yearlySavingPct, type ConnectPricing, type PlanView } from "@/lib/planData";
import { cn } from "@/lib/utils";
import { PricingTerms } from "@/components/pricing/PricingTerms";

type Pricing = Extract<ConnectPricing, { ok: true }>;

/** Icon tile tones — same order as the main site's PlanCard ICON_TONES. */
const ICON_TONES = [
  "from-[#E84311]/12 to-[#E84311]/5 text-[#E84311] ring-[#E84311]/15",
  "from-[#F18F10]/14 to-[#F18F10]/5 text-[#D97706] ring-[#F18F10]/20",
  "from-[#3AB54A]/12 to-[#3AB54A]/5 text-[#2F9E3F] ring-[#3AB54A]/18",
  "from-[#00BCD4]/12 to-[#00BCD4]/5 text-[#0097A7] ring-[#00BCD4]/18",
  "from-[#F97316]/12 to-[#FBBF24]/10 text-[#EA580C] ring-[#F97316]/18",
];

const PREVIEW_COUNT = 6;

/** Main site subtitle text: monthly "Per User", yearly "/User /Month". */
const subtitleFor = (cycle: BillingCycle) => (cycle === "monthly" ? "Per User" : "/User /Month");

function PlanCard({
  plan,
  price,
  subtitle,
  showAll,
  onToggleShowAll,
  index,
}: {
  plan: PlanView;
  price: string;
  subtitle?: string;
  showAll: boolean;
  onToggleShowAll: () => void;
  index: number;
}) {
  const all = plan.featureGroups.flatMap((g) => g.items.map((item) => ({ title: g.title, item })));
  const visible = showAll ? all : all.slice(0, PREVIEW_COUNT);
  const grouped = visible.reduce<Record<string, string[]>>((acc, f) => {
    (acc[f.title] ||= []).push(f.item);
    return acc;
  }, {});
  const icons = plan.icons.filter((i) => PLAN_ICONS[i.icon]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full w-full pt-7"
    >
      {plan.popular ? (
        <div className="absolute inset-x-0 top-1.5 z-20 flex justify-center">
          <span className="inline-flex h-8 items-center rounded-full bg-white px-4 text-[11px] font-bold tracking-[0.12em] text-orange-600 uppercase shadow-[0_8px_20px_-8px_rgba(249,115,22,0.55)] ring-1 ring-orange-500/25">
            Most Popular
          </span>
        </div>
      ) : null}

      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-2xl bg-white transition-all duration-300",
          plan.popular
            ? "border-2 border-orange-500/40 shadow-[0_28px_56px_-28px_rgba(249,115,22,0.45)]"
            : "border border-zinc-200/90 shadow-[0_18px_40px_-28px_rgba(9,9,11,0.28)] hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_28px_50px_-30px_rgba(249,115,22,0.32)]",
        )}
      >
        <div className="flex flex-1 flex-col p-5 pt-7 sm:p-6">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-[22px]">{plan.name}</h2>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={price}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent uppercase sm:text-[32px]"
              >
                {price}
              </motion.span>
            </AnimatePresence>
            {subtitle ? <span className="text-xs font-medium text-zinc-500 sm:text-sm">{subtitle}</span> : null}
          </div>

          {plan.empdes ? <p className="mt-1.5 text-xs font-medium text-zinc-500 sm:text-[13px]">{plan.empdes}</p> : null}
          {plan.description ? <p className="mt-2.5 text-xs leading-relaxed text-zinc-500 sm:text-[13px]">{plan.description}</p> : null}

          {icons.length ? (
            <div className={cn("mt-5 grid gap-2 sm:gap-2.5", icons.length <= 2 ? "grid-cols-2" : icons.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-3")}>
              {icons.map((it, i) => {
                const Icon = PLAN_ICONS[it.icon];
                return (
                  <div
                    key={`${it.icon}-${i}`}
                    className={cn("flex flex-col items-center justify-center rounded-xl bg-gradient-to-br p-2.5 text-center ring-1 transition-transform duration-300 hover:-translate-y-0.5 sm:p-3", ICON_TONES[i % ICON_TONES.length])}
                  >
                    <Icon className="h-5 w-5" />
                    <p className="mt-1 text-[10px] leading-tight font-semibold text-zinc-600 sm:text-[11px]">{it.label}</p>
                  </div>
                );
              })}
            </div>
          ) : null}

          <div className="mt-5 flex min-h-0 flex-1 flex-col sm:mt-6">
            {plan.titlesec ? <h3 className="mb-3 text-[13px] font-bold text-zinc-800 sm:text-sm">{plan.titlesec}</h3> : null}
            <div className="space-y-3.5 sm:space-y-4">
              {Object.entries(grouped).map(([section, items]) => (
                <div key={section}>
                  <h3 className="mb-2 text-[11px] font-bold tracking-wide text-zinc-400 uppercase sm:text-xs">{section}</h3>
                  <ul className="space-y-1.5 text-xs text-zinc-600 sm:space-y-2 sm:text-[13px]">
                    {items.map((item, i) => (
                      <li key={`${item}-${i}`} className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-orange-600">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {all.length > PREVIEW_COUNT ? (
              <button
                type="button"
                onClick={onToggleShowAll}
                aria-expanded={showAll}
                className="mt-4 -ml-2 inline-flex w-fit cursor-pointer items-center gap-1 rounded-full px-2 py-1.5 text-[13px] font-semibold text-orange-600 hover:bg-orange-50"
              >
                {showAll ? "View Less" : `View All (${all.length})`}
                <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", showAll && "rotate-180")} />
              </button>
            ) : null}
          </div>

          <Link
            href="/contact"
            className={cn(
              "relative mt-6 flex w-full items-center justify-center rounded-xl py-3.5 text-[15px] font-semibold tracking-wide transition-all duration-300 active:scale-[0.99]",
              plan.popular
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30 hover:brightness-105"
                : "border border-zinc-200/90 bg-white text-zinc-700 shadow-sm hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600",
            )}
          >
            Free Trial
            <span className="sr-only"> — {plan.name}</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function Status({ value }: { value: boolean }) {
  return value ? (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600">
      <Check className="h-4 w-4" strokeWidth={2.8} />
      <span className="sr-only">Included</span>
    </span>
  ) : (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/10 text-rose-600">
      <X className="h-4 w-4" strokeWidth={2.8} />
      <span className="sr-only">Not included</span>
    </span>
  );
}

export function PricingPlans({ pricing }: { pricing: Pricing }) {
  const { plans, showPricing, enterprise, comparison } = pricing;
  const [cycle, setCycle] = useState<BillingCycle>("yearly");
  const [showAll, setShowAll] = useState(false);
  const off = yearlySavingPct(plans);
  const subtitle = showPricing ? subtitleFor(cycle) : undefined;

  return (
    <div>
      {/* Monthly / Yearly — only when real pricing is switched on in Business */}
      {showPricing ? (
        <div className="mx-auto grid w-full max-w-xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-x-1.5 sm:gap-x-3">
          <div aria-hidden="true" />
          <div role="group" aria-label="Billing cycle" className="relative inline-flex rounded-xl border border-zinc-200 bg-white p-1 shadow-sm">
            {(["monthly", "yearly"] as BillingCycle[]).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={cycle === value}
                onClick={() => setCycle(value)}
                className={cn(
                  "relative z-10 min-w-28 cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold capitalize transition-colors",
                  cycle === value ? "text-white" : "text-zinc-700 hover:text-orange-600",
                )}
              >
                {cycle === value ? (
                  <motion.span layoutId="cycle-pill" className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                ) : null}
                {value}
              </button>
            ))}
          </div>
          {off > 0 ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex min-w-0 items-start justify-start gap-1 sm:gap-1.5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/offer-arrow.svg"
                alt=""
                aria-hidden="true"
                className="mt-3 h-2.5 w-auto shrink-0 sm:h-5"
              />
              <span className="inline-flex shrink-0 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-2 py-0.5 text-[9px] font-bold tracking-wide whitespace-nowrap text-white uppercase shadow-[0_8px_20px_-8px_rgba(249,115,22,0.7)] sm:px-2.5 sm:py-1 sm:text-[10px] md:text-sm">
                {off}% OFF
              </span>
            </motion.div>
          ) : null}
        </div>
      ) : null}

      {/* GST note + full pricing terms */}
      <PricingTerms className={showPricing ? "mt-6" : undefined} />

      {/* Connect tiers */}
      <div
        className={cn(
          "mx-auto mt-8 grid gap-6",
          plans.length === 1 && "max-w-[520px] grid-cols-1",
          plans.length === 2 && "max-w-[1080px] grid-cols-1 md:grid-cols-2",
          plans.length === 3 && "max-w-[1600px] grid-cols-1 lg:grid-cols-3",
          plans.length >= 4 && "max-w-[1600px] grid-cols-1 md:grid-cols-2 xl:grid-cols-4",
        )}
      >
        {plans.map((plan, i) => (
          <PlanCard
            key={plan.key}
            plan={plan}
            index={i}
            price={priceLabel(plan, showPricing, cycle)}
            subtitle={subtitle}
            showAll={showAll}
            onToggleShowAll={() => setShowAll((v) => !v)}
          />
        ))}
      </div>

      {/* Enterprise */}
      {enterprise ? (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          aria-labelledby="enterprise-title"
          className="relative isolate mt-20 overflow-hidden rounded-[2rem] bg-zinc-950 px-6 py-14 text-white sm:rounded-[2.5rem] sm:px-12 sm:py-20"
        >
          <div aria-hidden className="stage-grid pointer-events-none absolute inset-0 -z-10" />
          <div aria-hidden className="absolute top-1/4 right-[-10%] -z-10 h-[420px] w-[620px] rounded-full bg-orange-500/25 blur-[140px]" />
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="min-w-0">
              <span className="text-xs font-bold tracking-[0.14em] text-orange-300 uppercase">For large organizations</span>
              <h2 id="enterprise-title" className="heading-display mt-4 text-4xl font-extrabold sm:text-5xl">
                <span className="text-shimmer">{enterprise.name}</span>
              </h2>
              {enterprise.description ? <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-white/65">{enterprise.description}</p> : null}
              {enterprise.featureGroups.length ? (
                <ul className="mt-8 flex flex-wrap gap-2">
                  {enterprise.featureGroups.flatMap((g) => g.items).map((f) => (
                    <li key={f} className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3.5 py-2 text-[13.5px] text-white/80 ring-1 ring-white/10 ring-inset">
                      <Check className="h-3.5 w-3.5 text-orange-400" strokeWidth={2.4} /> {f}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <div className="rounded-[28px] bg-white/[0.04] p-7 ring-1 ring-white/10 ring-inset backdrop-blur sm:p-9">
              {showPricing ? <p className="text-[13px] font-medium text-white/55">Starting From</p> : null}
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-[clamp(2.4rem,2rem+1.5vw,3.25rem)] font-semibold tracking-[-0.03em]">
                  {priceLabel(enterprise, showPricing, cycle)}
                </span>
                {showPricing ? (
                  <span className="text-[15px] font-medium text-white/65">{cycle === "monthly" ? "/Per User" : "/User /Month"}</span>
                ) : null}
              </div>
              {enterprise.empdes ? <p className="mt-2 text-[14px] text-white/60">{enterprise.empdes}</p> : null}
              {enterprise.note ? <p className="mt-4 text-[13.5px] leading-relaxed text-white/55">{enterprise.note}</p> : null}
              <Link
                href="/contact"
                className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[15px] font-semibold text-zinc-900 transition hover:bg-orange-50"
              >
                Contact Sales <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.section>
      ) : null}

      {/* Compare plans */}
      {comparison.length ? (
        <section aria-labelledby="compare-title" className="mx-auto mt-24 max-w-[1400px]">
          <div className="text-center">
            <span className="text-xs font-bold tracking-[0.14em] text-orange-500 uppercase">Compare</span>
            <h2 id="compare-title" className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">
              Compare <span className="text-orange-500">plans.</span>
            </h2>
            <p className="mt-4 text-muted">See exactly what&apos;s included in every plan before you choose.</p>
          </div>
          <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[var(--shadow-soft)]">
            <div className="max-h-[75vh] overflow-auto overscroll-contain" data-lenis-prevent>
              <table className="w-full min-w-max border-separate border-spacing-0 text-[15px]">
                <thead>
                  <tr>
                    <th scope="col" className="sticky top-0 left-0 z-30 min-w-[200px] border-r border-b border-zinc-200 bg-zinc-50 px-4 py-5 text-left text-[13px] font-bold tracking-[0.12em] text-zinc-500 uppercase sm:min-w-[340px] lg:px-8">
                      Features
                    </th>
                    {plans.map((p) => (
                      <th key={p.key} scope="col" className={cn("sticky top-0 z-20 min-w-[130px] border-b border-zinc-200 bg-zinc-50 px-4 py-5 text-center text-base font-bold tracking-tight lg:min-w-[200px] lg:text-[17px]", p.popular ? "text-orange-600" : "text-navy")}>
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, r) => (
                    <Fragment key={row.feature}>
                      {r === 0 || comparison[r - 1].group !== row.group ? (
                        <tr>
                          <th scope="colgroup" colSpan={plans.length + 1} className="border-y border-orange-100 bg-gradient-to-r from-orange-100/80 via-orange-50/70 to-orange-50/30 px-4 py-3.5 text-left lg:px-8">
                            <span className="inline-flex items-center gap-2.5 text-[13px] font-extrabold tracking-[0.14em] text-orange-700 uppercase">
                              <span className="h-4 w-1 rounded-full bg-gradient-to-b from-orange-500 to-amber-500" aria-hidden="true" />
                              {row.group}
                            </span>
                          </th>
                        </tr>
                      ) : null}
                      <tr className="group">
                        <th scope="row" className="sticky left-0 z-10 border-r border-b border-zinc-100 bg-white px-4 py-3.5 text-left text-[15px] font-medium text-zinc-800 transition-colors group-hover:bg-orange-50/60 lg:px-8">
                          {row.feature}
                        </th>
                        {row.included.map((v, i) => (
                          <td key={plans[i].key} className="border-b border-zinc-100 px-4 py-3.5 text-center transition-colors group-hover:bg-orange-50/60">
                            <Status value={v} />
                          </td>
                        ))}
                      </tr>
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
