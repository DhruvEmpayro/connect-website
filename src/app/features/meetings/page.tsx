import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { featureFaqs } from "@/config/featureFaqs";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Online Meeting Scheduler with Guest Access",
  description:
    "Schedule online meetings with agendas, RSVPs, calendar and list views, external guest email invites, OTP verification, and a host-controlled lobby in Empayro Connect.",
  path: "/features/meetings",
  keywords: ["online meeting scheduler", "video meeting software", "meeting with external guests"],
});

export default function MeetingsFeaturePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: "Meetings", path: "/features/meetings" },
        ])}
      />
      <JsonLd data={faqPageJsonLd(featureFaqs["meetings"])} />
      <FeatureDetailView slug="meetings" />
    </>
  );
}
