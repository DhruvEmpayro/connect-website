import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Voice & Video Features",
  description:
    "One-to-one voice and video Connect calls with screen sharing, in-call chat, call history, and host controls.",
  path: "/features/voice-video",
});

export default function VoiceVideoFeaturePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: "Voice & Video", path: "/features/voice-video" },
        ])}
      />
      <FeatureDetailView slug="voice-video" />
    </>
  );
}
