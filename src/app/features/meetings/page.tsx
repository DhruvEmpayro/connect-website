import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { featureFaqs } from "@/config/featureFaqs";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Online Meeting Scheduler with Guest Access",
  description:
    "Schedule online meetings with agendas, RSVPs and calendar views, invite outside guests by email with OTP verification, and add time while a meeting is live.",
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
