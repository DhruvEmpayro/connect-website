import { AboutHero } from "@/components/about/AboutHero";
import { AboutJourney } from "@/components/about/AboutJourney";
import { FlapBoard } from "@/components/about/FlapBoard";
import { MissionVision } from "@/components/about/MissionVision";
import { ProductPuzzle } from "@/components/about/ProductPuzzle";
import { ValueGrid } from "@/components/about/ValueGrid";
import { CTABox } from "@/components/ui/CTABox";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us – Secure Workplace Communication",
  description:
    "Why we built Empayro Connect: one secure, company-owned workspace for team chat, calls, meetings, and files — made in India by Exalron LLP, provider of EMPAYRO.",
  path: "/about",
  keywords: ["about Empayro Connect", "Exalron LLP", "made in India business chat"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      <AboutHero />
      <MissionVision />
      <FlapBoard />
      <AboutJourney />
      <ValueGrid />
      <ProductPuzzle />
      <CTABox
        title="Build clearer communication with Connect"
        description="Book a demo to see how Empayro Connect supports your team's messaging, meetings, and collaboration."
        scene="team"
      />
    </>
  );
}
