import { CTABox } from "@/components/ui/CTABox";
import { AppTour } from "@/components/features/overview/AppTour";
import { EveryScreen } from "@/components/features/overview/EveryScreen";
import { FeaturesHero } from "@/components/features/overview/FeaturesHero";
import { FeatureWall } from "@/components/features/overview/FeatureWall";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Features – Team Chat, Video Calls & Meetings",
  description:
    "Every Empayro Connect feature: team messaging, threads, polls, HD video and group calls, meetings with guest OTP, file sharing, reminders, to-dos and admin controls.",
  path: "/features",
  keywords: ["team chat features", "video calling features", "collaboration software features"],
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Features", path: "/features" }])} />
      <FeaturesHero />
      <AppTour />
      <FeatureWall />
      <EveryScreen />
      <CTABox
        title="Ready to unify your team communication?"
        description="Messaging, threads, voice and video, meetings, drafts, files, and smart search in one secure workspace."
      />
    </>
  );
}
