import { LegalPage } from "@/components/legal/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Review the EMPAYRO Connect terms and conditions structure covering account responsibilities, acceptable use, intellectual property, and service terms.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="These terms describe the intended structure for using EMPAYRO Connect websites and services. They are a professional draft outline and require legal review before publication."
      notice="Legal review required before publication. This document is not final contractual language."
      sections={[
        {
          title: "Acceptance of terms",
          paragraphs: [
            "By accessing the EMPAYRO Connect website or using Connect services, you agree to comply with applicable terms once they are formally published and accepted.",
          ],
        },
        {
          title: "Account responsibilities",
          paragraphs: [
            "Users are responsible for maintaining accurate account information, safeguarding credentials, and using Connect in accordance with their organization’s policies.",
          ],
        },
        {
          title: "User conduct",
          paragraphs: [
            "Users must not misuse the platform, attempt unauthorized access, disrupt services, or share unlawful or harmful content through Connect.",
          ],
        },
        {
          title: "Platform usage",
          paragraphs: [
            "Connect is provided for professional business communication and collaboration. Feature availability may vary by packaging and deployment.",
          ],
        },
        {
          title: "Intellectual property",
          paragraphs: [
            "EMPAYRO branding, product design, and site content remain the property of EMPAYRO or its licensors. Users retain rights to their own content subject to service agreements.",
          ],
        },
        {
          title: "Subscription terms",
          paragraphs: [
            "Commercial packaging, billing, renewals, and cancellations are governed by executed sales agreements or published subscription terms when available.",
          ],
        },
        {
          title: "Service availability",
          paragraphs: [
            "We aim to keep Connect reliable, but uninterrupted availability is not guaranteed. Maintenance windows and incident handling should be described in formal service terms.",
          ],
        },
        {
          title: "Termination",
          paragraphs: [
            "Access may be suspended or terminated for violations of terms, non-payment under commercial agreements, or other lawful reasons defined in the final contract.",
          ],
        },
        {
          title: "Limitation of liability",
          paragraphs: [
            "Liability limitations and disclaimers must be drafted by counsel. This outline does not create enforceable liability caps.",
          ],
        },
        {
          title: "Changes to terms",
          paragraphs: [
            "Updated terms may be published as Connect and related services evolve. Continued use after notice may constitute acceptance under the final published terms.",
          ],
        },
        {
          title: "Contact information",
          paragraphs: [
            "For questions about these terms, use the Contact Us form until an official legal contact channel is published.",
          ],
        },
      ]}
    />
  );
}
