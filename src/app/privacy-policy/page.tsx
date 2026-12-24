import { LegalPage } from "@/components/legal/LegalPage";
import { privacySections } from "@/components/legal/privacySections";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Exalron LLP, provider of EMPAYRO, collects, uses and protects personal information on the Empayro Connect website and in its web, desktop and mobile apps.",
  path: "/privacy-policy",
  keywords: ["Empayro Connect privacy policy", "Exalron LLP privacy", "business chat data protection", "DPDP Act"],
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }])} />
      <LegalPage
        title="Privacy Policy"
        path="/privacy-policy"
        effectiveDate="24 December 2026"
        intro="What we collect, why, who sees it, and how to make us stop. The marked line in each section is the short version."
        sections={privacySections}
      />
    </>
  );
}
