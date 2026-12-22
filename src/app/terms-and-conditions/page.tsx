import { LegalPage } from "@/components/legal/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Review the Empayro Connect Terms & Conditions covering workspace accounts, acceptable use, plan tiers, intellectual property, and service terms.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Terms & Conditions", path: "/terms-and-conditions" }])} />
      <LegalPage
      title="Terms & Conditions"
      intro="These Terms & Conditions govern access to the Empayro Connect website and workplace communication platform (operated by EMPAYRO - By Exalron)."
      sections={[
        {
          title: "Acceptance of terms",
          paragraphs: [
            "By accessing the Empayro Connect website or using Connect across web, desktop, or mobile applications, you agree to these Terms & Conditions and your organization’s applicable workspace agreement.",
          ],
        },
        {
          title: "Accounts & organization administration",
          paragraphs: [
            "Connect accounts are provisioned and governed by your organization. Users are responsible for safeguarding login credentials and complying with company-configured permissions, including platform access controls (web, desktop, mobile) and group participation rules.",
          ],
        },
        {
          title: "Acceptable use",
          paragraphs: [
            "You must not misuse Connect, attempt unauthorized access to other tenant workspaces, disrupt real-time messaging or calling infrastructure, or transmit unlawful, abusive, or infringing content.",
          ],
        },
        {
          title: "Plan tiers & feature availability",
          paragraphs: [
            "Connect features are provided according to your organization’s active EMPAYRO Business plan tier and any custom feature entitlements configured by your organization owner.",
          ],
        },
        {
          title: "Intellectual property",
          paragraphs: [
            "Empayro Connect branding, software, interfaces, and website content remain the intellectual property of EMPAYRO - By Exalron. Customer organizations retain ownership of all messages, files, and content created within their workspace.",
          ],
        },
        {
          title: "External guests & meetings",
          paragraphs: [
            "When an organization invites external guests to scheduled Connect meetings, guests must verify their identity via email OTP and comply with host controls and acceptable use requirements during the session.",
          ],
        },
        {
          title: "Service availability & updates",
          paragraphs: [
            "We work to keep Connect fast and reliable, though scheduled maintenance or upstream infrastructure events may occasionally affect availability. We may update platform features and these terms as Connect evolves.",
          ],
        },
        {
          title: "Suspension & termination",
          paragraphs: [
            "Organization administrators may restrict or revoke employee access at any time. EMPAYRO may suspend accounts that violate these terms or fail to maintain active commercial subscription standing.",
          ],
        },
        {
          title: "Contact information",
          paragraphs: [
            "For questions regarding these Terms & Conditions or commercial agreements, please email sales@empayro.com or reach out via our Contact Us page.",
          ],
        },
      ]}
    />
    </>
  );
}
