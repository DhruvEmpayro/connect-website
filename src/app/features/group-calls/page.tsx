import { FeatureDetailView } from "@/components/features/FeatureDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Group Calls",
  description:
    "Host multi-user Group Connect Calls with simultaneous screen sharing, live reactions, and participant controls.",
  path: "/features/group-calls",
});

export default function GroupCallsFeaturePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: "Group Calls", path: "/features/group-calls" },
        ])}
      />
      <FeatureDetailView slug="group-calls" />
    </>
  );
}
