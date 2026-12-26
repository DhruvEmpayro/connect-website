import { ConnectPlatformVideo } from "@/components/home/ConnectPlatformVideo";
import { CTASection } from "@/components/home/CTASection";
import { Hero } from "@/components/home/Hero";
import { LiveWorkspace } from "@/components/home/LiveWorkspace";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { RolloutSection } from "@/components/home/RolloutSection";
import { SecurityTrust } from "@/components/home/SecurityTrust";
import { WhyConnectProblem } from "@/components/home/WhyConnectProblem";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { LaunchOffer } from "@/components/offer/LaunchOffer";
import { siteConfig } from "@/config/site";
import { getOfferOpen } from "@/lib/offer";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: siteConfig.homeTitle,
  description: siteConfig.description,
  path: "/",
  keywords: ["business chat app", "team communication app", "secure workplace chat", "video meeting app for business", "team chat software", "business messaging app"],
  absoluteTitle: true,
});

/**
 * Landing order follows buyer mindset:
 * 1. Hook (with the launch offer, while it is open) → 2. Problem → 3. Solution pillars → 4. Feature proof
 * → 5. Live product tour → 6. Apps + platforms → 7. Security trust
 * → 8. Rollout → 9. Convert
 */
export default async function HomePage() {
  const offerOpen = await getOfferOpen();
  return (
    <>
      <Hero offerOpen={offerOpen} />
      {offerOpen ? <LaunchOffer /> : null}
      <WhyConnectProblem />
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
        <SecurityTrust />
      </SectionReveal>
      <SectionReveal>
        <RolloutSection />
      </SectionReveal>
      <SectionReveal>
        <CTASection />
      </SectionReveal>
    </>
  );
}
