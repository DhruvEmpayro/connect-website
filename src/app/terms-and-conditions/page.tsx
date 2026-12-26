import { LegalPage } from "@/components/legal/LegalPage";
import { termsSections } from "@/components/legal/termsSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "The rules for using Empayro Connect: accounts, fair use, who owns your content, plans, fees and GST, ending a plan, liability, and the law that applies.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Terms & Conditions", path: "/terms-and-conditions" }])} />
      <LegalPage
        title="Terms & Conditions"
        path="/terms-and-conditions"
        effectiveDate="26 December 2026"
        intro="The rules for using Connect, for companies, their teams, and meeting guests. The marked line in each section is the short version."
        sections={termsSections}
      />
    </>
  );
}
