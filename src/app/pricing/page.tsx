import { Tag } from "lucide-react";
import Link from "next/link";
import { CTASection } from "@/components/home/CTASection";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal } from "@/components/motion/Reveal";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { Container } from "@/components/ui/Container";
import { getConnectPricing } from "@/lib/plans";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata = buildMetadata({
  title: "Pricing – Team Chat & Video Meeting Plans",
  description:
    "Compare Empayro Connect plans for team chat, video calls, and meetings. See monthly and yearly pricing, Enterprise options, and start a free trial.",
  path: "/pricing",
  keywords: ["business chat pricing", "team chat app price", "video meeting software pricing"],
});

export default async function PricingPage() {
  const pricing = await getConnectPricing();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <section className="relative overflow-hidden section-shell !pb-6">
        <Aurora />
        <Container className="relative max-w-3xl text-center">
          <Reveal>
            <Eyebrow icon={Tag}>Pricing</Eyebrow>
            <h1 className="heading-display mt-5 text-4xl font-bold text-navy sm:text-6xl">
              Plans for every team.
            </h1>
            <p className="mt-5 text-lg text-muted">
              Choose the plan that fits your business today — and scales with you tomorrow.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-shell !pt-8">
        <Container>
          {pricing.ok ? (
            <PricingPlans pricing={pricing} />
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border border-border bg-white p-10 text-center shadow-[var(--shadow-soft)]">
              <h2 className="heading-display text-2xl font-bold text-navy">Pricing is loading slowly right now</h2>
              <p className="mt-3 text-muted">
                We couldn&apos;t load the latest plans. Please refresh in a moment, or talk to our team for a quote.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex h-11 items-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 text-sm font-semibold text-white"
              >
                Contact Sales
              </Link>
            </div>
          )}
        </Container>
      </section>

      <CTASection
        title="Need a tailored plan for a larger rollout?"
        description="Tell us about your team and our sales team will put together the right Connect package, with a live demo on your schedule."
      />
    </>
  );
}
