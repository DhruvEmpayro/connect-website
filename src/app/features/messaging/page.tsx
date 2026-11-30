import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Messaging Features",
  description:
    "Direct and group messaging, threads, mentions, and rich message tools in EMPAYRO Connect for workplace collaboration.",
  path: "/features/messaging",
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
      <FeatureDetailView slug="messaging" />
    </>
  );
}
