import { CTASection } from "@/components/home/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing",
  description:
    "Explore EMPAYRO Connect plan structure for Professional, Business, and Enterprise packaging. Exact subscription prices are configurable placeholders until commercial terms are published.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <section className="section-shell !pb-8">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <h1 className="heading-display text-4xl font-bold text-navy sm:text-5xl">
              Simple packaging for growing teams
            </h1>
            <p className="mt-5 text-lg text-muted">
              Compare Connect plans and talk with sales when you are ready.
              Pricing amounts remain placeholders until official packaging is
              confirmed.
            </p>
          </Reveal>
        </Container>
      </section>
      <section className="section-shell !pt-0">
        <Container>
          <PricingPlans />
        </Container>
      </section>
      <CTASection
        title="Need a tailored commercial conversation?"
        description="Contact sales to discuss packaging that fits your organization once you have explored Connect."
      />
    </>
  );
}
