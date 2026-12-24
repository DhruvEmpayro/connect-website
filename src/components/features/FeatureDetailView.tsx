"use client";

import { CTABox } from "@/components/ui/CTABox";
import { Container } from "@/components/ui/Container";
import { FeatureHero } from "@/components/features/detail/FeatureHero";
// Hidden for now with its section below: import { ProblemSolver } from "@/components/features/detail/ProblemSolver";
import { CapabilityShowcase } from "@/components/features/CapabilityShowcase";
import { SecurityStrip } from "@/components/features/SecurityStrip";
import { EverythingIncluded } from "@/components/features/EverythingIncluded";
import { HowItWorks } from "@/components/features/HowItWorks";
import { tourPages } from "@/components/features/overview/tourPages";
import { featureById, featureDetailPages, type FeatureDetailSlug } from "@/config/features";
import { featureFaqs } from "@/config/featureFaqs";
import { featureStories } from "@/config/featureStories";
import { FaqChat } from "@/components/ui/FaqChat";

export function FeatureDetailView({ slug }: { slug: FeatureDetailSlug }) {
  const page = featureDetailPages[slug];
  const story = featureStories[slug];
  const pageFeatures = page.featureIds.map((id) => featureById[id]);
  const faqs = featureFaqs[slug].map((faq, index) => ({ id: `${slug}-faq-${index}`, ...faq }));

  return (
    <>
      <FeatureHero slug={slug} />
      {/* "Real problems, solved in real time" is hidden for now: <ProblemSolver slug={slug} problems={story.problems} /> */}
      <CapabilityShowcase story={story} slug={slug} />
      <HowItWorks story={story} slug={slug} />

      <EverythingIncluded features={pageFeatures} accent={tourPages.find((item) => item.slug === slug)!.accent} />

      {slug === "messaging" ? <SecurityStrip /> : null}

      {faqs.length ? (
        <section className="section-shell relative overflow-hidden border-t border-line">
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse 40% 35% at 85% 45%, rgba(31,29,26,0.1), transparent 65%), radial-gradient(ellipse 35% 30% at 10% 60%, rgba(0,120,212,0.06), transparent 65%)" }} />
          <Container className="relative max-w-6xl">
            <FaqChat items={faqs} />
          </Container>
        </section>
      ) : null}

      <CTABox
        title={`See ${page.title} live in Empayro Connect`}
        description="Book a demo and we'll walk your team through it on a real workspace."
      />
    </>
  );
}
