"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/home/CTASection";
import { Aurora } from "@/components/motion/Aurora";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { ConnectDashboardMockup } from "@/components/mockups/ConnectDashboardMockup";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import {
  featureById,
  featureDetailPages,
  type FeatureDetailSlug,
} from "@/config/features";

export function FeatureDetailView({ slug }: { slug: FeatureDetailSlug }) {
  const page = featureDetailPages[slug];
  const pageFeatures = page.featureIds.map((id) => featureById[id]);
  const primary = pageFeatures[0];
  const related = Array.from(
    new Set(pageFeatures.flatMap((feature) => feature.related)),
  )
    .filter((id) => !page.featureIds.includes(id))
    .slice(0, 3)
    .map((id) => featureById[id]);

  const faqs = pageFeatures.flatMap((feature) =>
    feature.faqs.map((faq, index) => ({
      id: `${feature.id}-${index}`,
      question: faq.question,
      answer: faq.answer,
    })),
  );

  return (
    <>
      <section className="relative overflow-hidden section-shell !pb-10">
        <Aurora />
        <Container className="relative">
          <Reveal>
            <Badge>{page.title}</Badge>
            <h1 className="heading-display mt-4 max-w-3xl text-4xl font-bold text-navy sm:text-5xl">
              {page.headline}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {page.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href="/request-demo">Request a Demo</MagneticButton>
              <MagneticButton href="/features" variant="light">
                All features
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal className="mt-12" delay={0.12} direction="scale">
            <ConnectDashboardMockup variant={page.mockupVariant} />
          </Reveal>
        </Container>
      </section>

      <SectionReveal>
        <section className="section-shell bg-white/70">
          <Container>
            <Reveal>
              <h2 className="heading-display text-3xl font-bold text-navy">
                Feature overview
              </h2>
            </Reveal>
            <Stagger className="mt-8 grid gap-4 lg:grid-cols-2">
              {pageFeatures.map((feature) => (
                <StaggerItem key={feature.id} direction="scale">
                  <TiltCard className="h-full p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {feature.number}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-navy">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {feature.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {feature.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-navy"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>
      </SectionReveal>

      <SectionReveal>
        <section className="section-shell">
          <Container className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h2 className="heading-display text-3xl font-bold text-navy">
                Benefits
              </h2>
              <ul className="mt-6 space-y-3">
                {primary.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2 text-sm text-navy"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="heading-display text-3xl font-bold text-navy">
                Why teams need this
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {primary.whyTeams}
              </p>
              <TiltCard className="mt-6 p-5">
                <p className="text-sm font-semibold text-navy">
                  Detailed functionality
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {primary.description}
                </p>
              </TiltCard>
            </Reveal>
          </Container>
        </section>
      </SectionReveal>

      <SectionReveal>
        <section className="section-shell bg-white/70">
          <Container>
            <Reveal>
              <h2 className="heading-display text-3xl font-bold text-navy">
                Real-world use cases
              </h2>
            </Reveal>
            <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
              {pageFeatures
                .flatMap((feature) => feature.useCases)
                .slice(0, 3)
                .map((useCase) => (
                  <StaggerItem key={useCase.title}>
                    <TiltCard className="h-full p-5">
                      <h3 className="text-base font-semibold text-navy">
                        {useCase.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {useCase.description}
                      </p>
                    </TiltCard>
                  </StaggerItem>
                ))}
            </Stagger>
          </Container>
        </section>
      </SectionReveal>

      <SectionReveal>
        <section className="section-shell">
          <Container>
            <Reveal>
              <h2 className="heading-display text-3xl font-bold text-navy">
                Related features
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((feature) => (
                <TiltCard key={feature.id} className="p-5">
                  <h3 className="text-base font-semibold text-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{feature.summary}</p>
                  <Link
                    href={feature.href}
                    className="focus-ring mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </TiltCard>
              ))}
            </div>
          </Container>
        </section>
      </SectionReveal>

      <SectionReveal>
        <section className="section-shell bg-white/70">
          <Container className="max-w-3xl">
            <Reveal>
              <h2 className="heading-display text-3xl font-bold text-navy">
                Frequently asked questions
              </h2>
            </Reveal>
            <div className="mt-8">
              <Accordion items={faqs} />
            </div>
          </Container>
        </section>
      </SectionReveal>

      <CTASection
        title={`See ${page.title} in EMPAYRO Connect`}
        description="Request a demo to explore how this capability fits your team’s communication workflow."
      />
    </>
  );
}
