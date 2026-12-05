import { ConnectPlatformVideo } from "@/components/home/ConnectPlatformVideo";
import { CTASection } from "@/components/home/CTASection";
import { Hero } from "@/components/home/Hero";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { SecurityTrust } from "@/components/home/SecurityTrust";
import { TrustSection } from "@/components/home/TrustSection";
import { WhyConnectProblem } from "@/components/home/WhyConnectProblem";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StickyCover } from "@/components/motion/StickyCover";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "EMPAYRO Connect",
  description:
    "Unite your team in one connected workspace — messaging, meetings, and files for modern workplaces.",
  path: "/",
});

/**
 * Landing order follows buyer mindset:
 * 1. Hook → 2. Problem → 3. Solution pillars → 4. Feature proof
 * → 5. Product experience + apps → 6. Security trust → 7. Convert
 */
export default function HomePage() {
  return (
    <>
      <StickyCover hero={<Hero />}>
        <WhyConnectProblem />
      </StickyCover>
      <SectionReveal>
        <TrustSection />
      </SectionReveal>
      <SectionReveal>
        <ProductShowcase />
      </SectionReveal>
      <SectionReveal>
        <ConnectPlatformVideo />
      </SectionReveal>
      <SectionReveal>
        <SecurityTrust />
      </SectionReveal>
      <SectionReveal>
        <CTASection />
      </SectionReveal>
    </>
  );
}
