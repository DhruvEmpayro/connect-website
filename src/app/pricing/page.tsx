import { Tag } from "lucide-react";
import Link from "next/link";
import { CTABox } from "@/components/ui/CTABox";
import { Reveal } from "@/components/motion/Reveal";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { Container } from "@/components/ui/Container";
import { getOfferOpen } from "@/lib/offer";
import { getConnectPricing } from "@/lib/plans";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata = buildMetadata({
  title: "Pricing – Team Chat & Video Meeting Plans",
  description:
    "Compare Empayro Connect plans for team chat, video calls, and meetings. See monthly and yearly pricing, and Enterprise options, and book a free demo.",
  path: "/pricing",
  keywords: ["business chat pricing", "team chat app price", "video meeting software pricing"],
});

const Heading = () => (
  <Reveal className="mx-auto max-w-4xl text-center">
    <Eyebrow icon={Tag}>Pricing</Eyebrow>
    <h1 className="heading-display mt-4 text-4xl font-bold text-balance text-navy sm:text-6xl">Pick a plan. Pay per person.</h1>
    <p className="mt-4 text-lg text-balance text-muted">Start with the plan your team needs today, and move up when you need more.</p>
  </Reveal>
);

export default async function PricingPage() {
  const [pricing, offerOpen] = await Promise.all([getConnectPricing(), getOfferOpen()]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      {pricing.ok ? (
        <PricingPlans pricing={pricing} offerOpen={offerOpen}>
          <Heading />
        </PricingPlans>
      ) : (
        <section className="section-shell">
          <Container>
            <Heading />
            <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-border bg-white p-10 text-center shadow-[var(--shadow-soft)]">
              <h2 className="heading-display text-2xl font-bold text-navy">We couldn&apos;t load the plans</h2>
              <p className="mt-3 text-muted">Please refresh the page in a moment, or ask our team for a quote.</p>
              <Link href="/contact" className="focus-ring mt-6 inline-flex h-11 items-center rounded-xl bg-[#17607f] px-6 text-sm font-semibold text-[#fff]">
                Contact Sales
              </Link>
            </div>
          </Container>
        </section>
      )}

      <CTABox
        title="Need a tailored plan for a larger rollout?"
        description="Tell us about your team and our sales team will put together the right Connect package, with a live demo on your schedule."
      />
    </>
  );
}
