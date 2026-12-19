import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { featureFaqs } from "@/config/featureFaqs";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Voice & Video Calls with Screen Sharing",
  description:
    "Make one-to-one voice and video calls from any chat with screen sharing, annotation, noise suppression, auto-reconnect, and call history in Empayro Connect.",
  path: "/features/voice-video",
  keywords: ["business video calls", "voice calls for teams", "screen sharing app"],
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
      <JsonLd data={faqPageJsonLd(featureFaqs["voice-video"])} />
      <FeatureDetailView slug="voice-video" />
    </>
  );
}
