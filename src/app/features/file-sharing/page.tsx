import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "File Sharing",
  description:
    "Secure file sharing with drag-and-drop transfers, in-app previews, archives, and smart search filters in EMPAYRO Connect.",
  path: "/features/file-sharing",
});

export default function FileSharingFeaturePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: "File Sharing", path: "/features/file-sharing" },
        ])}
      />
      <FeatureDetailView slug="file-sharing" />
    </>
  );
}
