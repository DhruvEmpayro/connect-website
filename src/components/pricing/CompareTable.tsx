"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { Check, Minus, Scale } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ComparisonRow, PlanView } from "@/lib/planData";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Every feature against every plan. The ticks are stamped on as the rows come into view. */
export function CompareTable({ plans, rows }: { plans: PlanView[]; rows: ComparisonRow[] }) {
  if (!rows.length) return null;
  return (
    <section aria-labelledby="compare-title" className="section-shell border-t border-line">
      <Container>
        <Reveal className="text-center">
          <Eyebrow icon={Scale}>Compare</Eyebrow>
          <h2 id="compare-title" className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">
            Compare the plans side by side.
          </h2>
        </Reveal>
        <div className="mx-auto mt-10 max-w-6xl overflow-x-auto overflow-y-hidden rounded-[2rem] border border-border bg-[#fffdf8] shadow-[var(--shadow-soft)]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#17607f] text-[#fff]">
                <th scope="col" className="sticky left-0 bg-[#17607f] px-4 py-5 text-left text-sm font-semibold max-[374px]:px-3 max-[374px]:text-xs sm:px-8 sm:text-lg">
                  Feature
                </th>
                {plans.map((p) => (
                  <th key={p.key} scope="col" className="px-2 py-5 text-center text-sm font-bold max-[374px]:px-1 max-[374px]:text-xs sm:min-w-32 sm:px-4 sm:text-lg">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <Fragment key={row.feature}>
                  {r === 0 || rows[r - 1].group !== row.group ? (
                    <tr>
                      <th scope="colgroup" colSpan={plans.length + 1} className="bg-[#e3f0f7] px-4 py-3 text-left text-sm font-bold text-[#17607f] sm:px-8 sm:text-base">
                        {row.group}
                      </th>
                    </tr>
                  ) : null}
                  <tr className="border-t border-line transition-colors hover:bg-[#e3f0f7]/50">
                    <th scope="row" className="sticky left-0 bg-[#fffdf8] px-4 py-4 text-left text-sm font-medium max-[374px]:px-3 max-[374px]:text-xs text-navy sm:px-8 sm:text-lg">
                      {row.feature}
                    </th>
                    {row.included.map((included, i) => (
                      <td key={plans[i].key} className="px-2 py-4 text-center max-[374px]:px-1">
                        <Stamp included={included} delay={i * 0.12} />
                      </td>
                    ))}
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}

function Stamp({ included, delay }: { included: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const Icon = included ? Check : Minus;
  return (
    <motion.span
      className={cn("inline-grid h-9 w-9 place-items-center rounded-full", included ? "bg-emerald-600 text-[#fff]" : "bg-ink/8 text-ink/45")}
      initial={reduce ? false : { scale: 1.9, rotate: -35, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: "spring", stiffness: 420, damping: 22, delay }}
    >
      <Icon className="h-5 w-5" strokeWidth={3} aria-hidden />
      <span className="sr-only">{included ? "Included" : "Not included"}</span>
    </motion.span>
  );
}
