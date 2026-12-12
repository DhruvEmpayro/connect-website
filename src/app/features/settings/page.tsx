import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Settings & Admin Controls",
  description:
    "Connect settings for every member — status presets, Do Not Disturb, chat wallpapers, 2FA and PIN — plus admin controls for permissions, message policies, platform access, and device limits.",
  path: "/features/settings",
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
      <FeatureDetailView slug="settings" />
    </>
  );
}
