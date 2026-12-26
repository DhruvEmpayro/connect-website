"use client";

import { createElement } from "react";
import { MotionConfig } from "framer-motion";
import { PackageCheck } from "lucide-react";
import { insides } from "@/components/features/detail/included/insides";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { FeatureDetailSlug, FeatureId } from "@/config/features";

export type IncludedFeature = {
  id: FeatureId;
  title: string;
  shortTitle: string;
  summary: string;
  points: string[];
};

/** Everything a feature page's modules can do, in the page's own layout. */
export function EverythingIncluded({ features, slug }: { features: IncludedFeature[]; slug: FeatureDetailSlug }) {
  const amount = features.reduce((sum, f) => sum + f.points.length, 0);
  const { Inside, title } = insides[slug];
  return (
    <MotionConfig reducedMotion="user">
      <section className="section-shell relative overflow-x-clip border-t border-line">
        <Container className="calm max-w-[calc(80rem/var(--calm))]">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow icon={PackageCheck}>What&apos;s inside</Eyebrow>
            <h2 className="heading-display mt-4 text-3xl font-bold text-balance text-navy sm:text-5xl">{title}</h2>
            <p className="mt-3 text-base text-muted sm:text-lg">{features.length === 1 ? `${amount} things you can do, all in one place.` : `${amount} things you can do, in ${features.length} parts of Connect.`}</p>
          </Reveal>
          {createElement(Inside, { modules: features })}
        </Container>
      </section>
    </MotionConfig>
  );
}
