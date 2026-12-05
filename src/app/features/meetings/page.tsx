import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Meetings",
  description:
    "Schedule meetings in EMPAYRO Connect with calendar tools, RSVPs, guest email invites, and OTP lobby join.",
  path: "/features/meetings",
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
      <FeatureDetailView slug="meetings" />
    </>
  );
}
