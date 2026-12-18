import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { featureFaqs } from "@/config/featureFaqs";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Settings & Admin Controls for Business Chat",
  description:
    "Personal settings like status, Do Not Disturb, wallpapers, 2FA and PIN, plus admin controls for permissions, message policies, platform access, and device limits.",
  path: "/features/settings",
  keywords: ["chat admin controls", "device limits", "message retention policy"],
});

export default function SettingsFeaturePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: "Settings & Admin", path: "/features/settings" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(featureFaqs["settings"])} />
      <FeatureDetailView slug="settings" />
    </>
  );
}
