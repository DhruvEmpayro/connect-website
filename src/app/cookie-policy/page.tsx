import { LegalPage } from "@/components/legal/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "Learn how EMPAYRO Connect may use essential, analytics, and preference cookies. Specific tracking technologies are disclosed only when implemented.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="This cookie policy explains the categories of cookies a website like EMPAYRO Connect may use. It does not claim that specific analytics or advertising trackers are currently active unless they are actually implemented."
      notice="Legal review required before publication. Do not claim specific cookies or tracking services unless they are implemented."
      sections={[
        {
          title: "What cookies are",
          paragraphs: [
            "Cookies are small text files stored on a device to remember preferences, keep sessions secure, or understand how a website is used.",
          ],
        },
        {
          title: "Essential cookies",
          paragraphs: [
            "Essential cookies support core site functionality such as navigation, security, and form workflows. These are typically required for the site to operate as expected.",
          ],
        },
        {
          title: "Analytics cookies",
          paragraphs: [
            "Analytics cookies, if enabled, help measure traffic and improve the website experience. No specific analytics vendor is claimed here unless configured.",
          ],
        },
        {
          title: "Preference cookies",
          paragraphs: [
            "Preference cookies can remember choices such as language or interface settings when those features are available.",
          ],
        },
        {
          title: "Cookie management",
          paragraphs: [
            "You can control cookies through browser settings. Blocking some cookies may affect site functionality.",
          ],
        },
        {
          title: "Third-party cookies",
          paragraphs: [
            "Third-party cookies should only be listed if third-party services are actually embedded or loaded on the site.",
          ],
        },
        {
          title: "Cookie retention",
          paragraphs: [
            "Retention periods depend on cookie type and implementation. Exact durations should be documented after the final cookie inventory is confirmed.",
          ],
        },
      ]}
    />
  );
}
