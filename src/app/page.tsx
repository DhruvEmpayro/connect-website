import { ConnectPlatformVideo } from "@/components/home/ConnectPlatformVideo";
import { CTASection } from "@/components/home/CTASection";
import { Hero } from "@/components/home/Hero";
import { PlatformsSection, PricingTeaser, RolloutSection } from "@/components/home/HomeExtras";
import { LiveWorkspace } from "@/components/home/LiveWorkspace";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { SecurityTrust } from "@/components/home/SecurityTrust";
import { TrustSection } from "@/components/home/TrustSection";
import { WhyConnectProblem } from "@/components/home/WhyConnectProblem";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StickyCover } from "@/components/motion/StickyCover";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: siteConfig.homeTitle,
  description: siteConfig.description,
  path: "/",
  keywords: ["business chat app", "team communication app", "secure workplace chat", "video meeting app for business", "Slack alternative", "Microsoft Teams alternative"],
  absoluteTitle: true,
});

/**
 * Landing order follows buyer mindset:
 * 1. Hook → 2. Problem → 3. Solution pillars → 4. Feature proof
 * → 5. Live product tour → 6. Apps + platforms → 7. Security trust
 * → 8. Rollout → 9. Live pricing teaser → 10. Convert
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
        <LiveWorkspace />
      </SectionReveal>
      <SectionReveal>
        <ConnectPlatformVideo />
      </SectionReveal>
      <SectionReveal>
        <PlatformsSection />
      </SectionReveal>
      <SectionReveal>
        <SecurityTrust />
      </SectionReveal>
      <SectionReveal>
        <RolloutSection />
      </SectionReveal>
      <PricingTeaser />
      <SectionReveal>
        <CTASection />
      </SectionReveal>
    </>
  );
}
