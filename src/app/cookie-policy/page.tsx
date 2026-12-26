import { LegalPage } from "@/components/legal/LegalPage";
import { cookieSections } from "@/components/legal/cookieSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "Every cookie Empayro Connect uses, what it does and how long it stays. The website sets no cookies of its own and has no advertising trackers.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Cookie Policy", path: "/cookie-policy" }])} />
      <LegalPage
        title="Cookie Policy"
        path="/cookie-policy"
        effectiveDate="26 December 2026"
        intro="Which cookies we use, what each one does, and how long it stays. The marked line in each section is the short version."
        sections={cookieSections}
      />
    </>
  );
}
