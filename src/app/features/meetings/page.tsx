import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Meetings",
  description:
    "Schedule meetings in EMPAYRO Connect with in-app calendar tools, meeting links, RSVP management, and guest email invitations.",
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
