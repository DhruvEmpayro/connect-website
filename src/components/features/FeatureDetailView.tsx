"use client";

import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { CTASection } from "@/components/home/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { FeatureHero } from "@/components/features/detail/FeatureHero";
import { ProblemFlip } from "@/components/features/detail/ProblemFlip";
import { CapabilityShowcase } from "@/components/features/CapabilityShowcase";
import { SecureFlowVisual } from "@/components/features/SecureFlowVisual";
import { EverythingIncluded } from "@/components/features/EverythingIncluded";
import { HowItWorks } from "@/components/features/HowItWorks";
import { featureById, featureDetailPages, type FeatureDetailSlug } from "@/config/features";
import { featureFaqs } from "@/config/featureFaqs";
import { featureStories } from "@/config/featureStories";
import { FaqChat } from "@/components/ui/FaqChat";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function FeatureDetailView({ slug }: { slug: FeatureDetailSlug }) {
  const page = featureDetailPages[slug];
  const story = featureStories[slug];
  const pageFeatures = page.featureIds.map((id) => featureById[id]);
  // Exactly five curated questions per page
  const faqs = featureFaqs[slug].map((faq, index) => ({ id: `${slug}-faq-${index}`, ...faq }));

  return (
    <>
      <FeatureHero slug={slug} />
      <ProblemFlip problems={story.problems} />
      <CapabilityShowcase story={story} />
      <HowItWorks story={story} slug={slug} />

      <EverythingIncluded features={pageFeatures} />

      {/* Security strip */}
      <section className="section-shell !pt-0">
        <Container>
          <div className="grid items-center gap-10 rounded-[2rem] border border-border bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
            <Reveal>
              <Eyebrow icon={Lock}>Encrypted &amp; isolated</Eyebrow>
              <h2 className="heading-display mt-5 text-3xl font-bold text-navy">Secure by default, on every device.</h2>
              <p className="mt-3 text-muted">
                Messages travel over encrypted connections and their content is stored encrypted with AES-256-GCM.
                Each organization is isolated, and admins control 2FA, sign-in PINs, device limits, and which
                platforms members can use.
              </p>
              <Link href="/security" className="focus-ring mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:gap-2.5">
                Explore security <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <Reveal delay={0.1} direction="scale">
              <SecureFlowVisual />
            </Reveal>
          </div>
        </Container>
      </section>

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
