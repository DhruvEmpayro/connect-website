import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { featureFaqs } from "@/config/featureFaqs";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Productivity Tools – Drafts, Scheduled Messages & To-Dos",
  description:
    "Stay on top of work with auto-saved drafts, scheduled messages, message reminders, to-dos, saved items, pins, and a smart inbox inside Empayro Connect.",
  path: "/features/productivity",
  keywords: ["schedule messages", "team to-do list", "message reminders"],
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
      <JsonLd data={faqPageJsonLd(featureFaqs["productivity"])} />
      <FeatureDetailView slug="productivity" />
    </>
  );
}
