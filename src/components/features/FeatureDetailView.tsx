"use client";

import { CTASection } from "@/components/home/CTASection";
import { Container } from "@/components/ui/Container";
import { FeatureHero } from "@/components/features/detail/FeatureHero";
import { ProblemFlip } from "@/components/features/detail/ProblemFlip";
import { CapabilityShowcase } from "@/components/features/CapabilityShowcase";
import { SecurityStrip } from "@/components/features/SecurityStrip";
import { EverythingIncluded } from "@/components/features/EverythingIncluded";
import { HowItWorks } from "@/components/features/HowItWorks";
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
      <ProblemFlip problems={story.problems} />
      <CapabilityShowcase story={story} slug={slug} />
      <HowItWorks story={story} slug={slug} />

      <EverythingIncluded features={pageFeatures} />

      {slug === "messaging" ? <SecurityStrip /> : null}

      {faqs.length ? (
        <section className="section-shell relative overflow-hidden border-t border-line">
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse 40% 35% at 85% 45%, rgba(31,29,26,0.1), transparent 65%), radial-gradient(ellipse 35% 30% at 10% 60%, rgba(0,120,212,0.06), transparent 65%)" }} />
          <Container className="relative max-w-6xl">
            <FaqChat items={faqs} />
          </Container>
        </section>
      ) : null}

      <CTASection
        title={`See ${page.title} live in Empayro Connect`}
        description="Book a demo and we'll walk your team through it on a real workspace."
      />
    </>
  );
}
