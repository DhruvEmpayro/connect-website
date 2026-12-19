import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { featureFaqs } from "@/config/featureFaqs";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Group Video Calls for Teams",
  description:
    "Host group video calls with screen sharing, live reactions, raise hand, in-call chat, and host controls — started straight from a group chat in Empayro Connect.",
  path: "/features/group-calls",
  keywords: ["group video calls", "team video conferencing", "multi-user video call"],
});

export default function GroupCallsFeaturePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: "Group Calls", path: "/features/group-calls" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(featureFaqs["group-calls"])} />
      <FeatureDetailView slug="group-calls" />
    </>
  );
}
