import { LegalPage } from "@/components/legal/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "Learn how Empayro Connect uses essential session storage and cookies for authentication, security, and workspace preferences.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Cookie Policy", path: "/cookie-policy" }])} />
      <LegalPage
      title="Cookie Policy"
      intro="This Cookie Policy explains how Empayro Connect uses cookies and browser storage across our website and Connect web/desktop applications."
      sections={[
        {
          title: "What cookies and browser storage are",
          paragraphs: [
            "Cookies and browser storage (such as localStorage and sessionStorage) are small pieces of data stored on your device to maintain authenticated sessions, preserve interface preferences, and keep the application secure.",
          ],
        },
        {
          title: "Essential authentication & security",
          paragraphs: [
            "When signing in to the Empayro Connect application, essential tokens and tenant identifiers are stored to authenticate your session, bind requests to your organization’s tenant workspace, and protect against unauthorized access.",
          ],
        },
        {
          title: "Workspace & UI preferences",
          paragraphs: [
            "Connect may store local interface preferences—such as selected chat themes, draft message state, sidebar state, and notification settings—so your workspace feels consistent across reloads.",
          ],
        },
        {
          title: "No third-party advertising trackers",
          paragraphs: [
            "The Empayro Connect marketing website does not load third-party advertising or cross-site tracking cookies.",
          ],
        },
        {
          title: "Managing cookies in your browser",
          paragraphs: [
            "You can clear or block cookies and site storage anytime through your browser settings. Please note that disabling essential storage will prevent authenticated Connect sessions and local workspace preferences from functioning.",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            "If you have questions about how Connect handles cookies or session storage, contact us at sales@empayro.com or via our Contact Us page.",
          ],
        },
      ]}
    />
    </>
  );
}
