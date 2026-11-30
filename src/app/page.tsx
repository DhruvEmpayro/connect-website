import { CTASection } from "@/components/home/CTASection";
import { FeaturesOverview } from "@/components/home/FeaturesOverview";
import { Hero } from "@/components/home/Hero";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { TrustSection } from "@/components/home/TrustSection";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StickyCover } from "@/components/motion/StickyCover";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "EMPAYRO Connect",
  description:
    "Bring your entire team together in one connected workspace for messaging, voice and video meetings, file sharing, and workplace collaboration.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <StickyCover hero={<Hero />}>
        <TrustSection />
      </StickyCover>
      <SectionReveal>
        <FeaturesOverview />
      </SectionReveal>
      <SectionReveal>
        <ProductShowcase />
      </SectionReveal>
      <SectionReveal>
        <CTASection />
      </SectionReveal>
    </>
  );
}
