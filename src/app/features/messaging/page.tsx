import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { featureFaqs } from "@/config/featureFaqs";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Team Messaging App – Direct, Group Chat & Threads",
  description:
    "Business messaging for teams: one-to-one and group chat, threads, @mentions, broadcasts, polls, presence, and an activity feed — all encrypted in Empayro Connect.",
  path: "/features/messaging",
  keywords: ["team messaging app", "group chat for business", "workplace chat threads", "broadcast messages"],
});

export default function MessagingFeaturePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: "Messaging", path: "/features/messaging" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(featureFaqs["messaging"])} />
      <FeatureDetailView slug="messaging" />
    </>
  );
}
