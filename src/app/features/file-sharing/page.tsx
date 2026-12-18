import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { featureFaqs } from "@/config/featureFaqs";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Secure File Sharing for Teams",
  description:
    "Share documents, images, audio, and video securely: drag-and-drop uploads, in-app previews, image editing, ZIP downloads, and smart search filters in EMPAYRO Connect.",
  path: "/features/file-sharing",
  keywords: ["secure file sharing", "file sharing for teams", "share documents in chat"],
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
      <JsonLd data={faqPageJsonLd(featureFaqs["file-sharing"])} />
      <FeatureDetailView slug="file-sharing" />
    </>
  );
}
