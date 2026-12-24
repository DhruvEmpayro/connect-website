"use client";

import { createElement, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { PackageCheck } from "lucide-react";
import { iconFor, MODULE_ICONS } from "@/components/features/capabilityIcons";
import { includedScenes } from "@/components/features/detail/includedScenes";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { FeatureId } from "@/config/features";
import { cn } from "@/lib/utils";

export type IncludedFeature = {
  id: FeatureId;
  title: string;
  shortTitle: string;
  summary: string;
  points: string[];
};

/** Everything a feature page's modules can do: one card per module, with a small moment from the app on top. */
export function EverythingIncluded({ features, accent }: { features: IncludedFeature[]; accent: string }) {
  const amount = features.reduce((sum, f) => sum + f.points.length, 0);
  const alone = features.length === 1;
  return (
    <section className="section-shell relative border-t border-line" style={{ "--accent": accent } as CSSProperties}>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow icon={PackageCheck}>What&apos;s inside</Eyebrow>
          <h2 className="heading-display mt-4 text-3xl font-bold text-navy sm:text-5xl">Everything included</h2>
          <p className="mt-3 text-base text-muted sm:text-lg">{alone ? `${amount} capabilities, all in one place.` : `${amount} capabilities in ${features.length} parts of Connect.`}</p>
        </div>
        <ul className={cn("mx-auto mt-10 grid gap-5 lg:gap-6", alone ? "max-w-6xl" : features.length === 2 ? "max-w-6xl md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3")}>
          {features.map((feature, i) => (
            <ModuleCard key={feature.id} feature={feature} order={i % 3} alone={alone} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

function ModuleCard({ feature, order, alone }: { feature: IncludedFeature; order: number; alone: boolean }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE, delay: order * 0.08 }}
      className={cn("overflow-hidden rounded-3xl border border-line-2 bg-[#fff] shadow-[0_24px_60px_-40px_rgba(31,29,26,0.5)]", alone && "lg:grid lg:grid-cols-[5fr_7fr]")}
    >
      <div aria-hidden className={cn("flex flex-col justify-center gap-2.5 bg-[color-mix(in_srgb,var(--accent)_10%,#fff)] px-5 text-sm text-ink sm:px-7", alone ? "min-h-[17rem] py-8" : "h-48")}>
        {createElement(includedScenes[feature.id])}
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="heading-display flex items-center gap-3 text-xl font-bold text-navy sm:text-[1.375rem]">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-(--accent) text-[#fff]">{createElement(MODULE_ICONS[feature.id], { className: "h-5 w-5", "aria-hidden": true })}</span>
          {feature.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{feature.summary}</p>
        <ul className={cn("mt-5 grid gap-x-8 border-t border-line pt-2", alone && "sm:grid-cols-2")}>
          {feature.points.map((point) => (
            <li key={point} className="flex items-center gap-3 py-2 text-[15px] font-medium text-navy">
              {createElement(iconFor(point), { className: "h-[18px] w-[18px] shrink-0 text-(--accent)", "aria-hidden": true })}
              {point}
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}
