import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Productivity Features",
  description:
    "Drafts, scheduled messages, reminders, smart inbox tools, and a Connect workspace beyond chat for workplace productivity.",
  path: "/features/productivity",
});

export default function ProductivityFeaturePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: "Productivity", path: "/features/productivity" },
        ])}
      />
      <FeatureDetailView slug="productivity" />
    </>
  );
}
