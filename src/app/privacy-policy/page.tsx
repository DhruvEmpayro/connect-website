import { LegalPage } from "@/components/legal/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Read the EMPAYRO Connect privacy policy structure covering information collection, use, storage, protection, retention, and user rights.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This page outlines the intended privacy structure for EMPAYRO Connect. It is provided for website completeness and must be reviewed by legal counsel before publication as binding policy."
      notice="Legal review required before publication. Do not treat this page as final legal advice or certified compliance documentation."
      sections={[
        {
          title: "Information collected",
          paragraphs: [
            "Depending on how you interact with the website or product, information may include contact details submitted through forms, account-related identifiers, and technical information needed to operate the service.",
          ],
          bullets: [
            "Contact and demo request form fields",
            "Business communication account details when using the product",
            "Technical logs required for reliability and support",
          ],
        },
        {
          title: "How information is used",
          paragraphs: [
            "Information is used to respond to inquiries, provide and improve Connect services, support customer communication, and maintain the security and reliability of the platform.",
          ],
        },
        {
          title: "Data storage",
          paragraphs: [
            "Information is stored using systems appropriate for business operations. Exact hosting regions and subprocessors should be documented after legal and security review.",
          ],
        },
        {
          title: "Data protection",
          paragraphs: [
            "EMPAYRO Connect is designed with privacy-minded product practices. Specific technical controls and certifications should only be listed once verified.",
          ],
        },
        {
          title: "Communication information",
          paragraphs: [
            "Workplace messages, files, and meeting-related content exist to support collaboration inside Connect and are subject to organizational administration and applicable policies.",
          ],
        },
        {
          title: "Third-party services",
          paragraphs: [
            "The website or product may rely on third-party infrastructure or tooling. Any third-party processors should be disclosed after confirmation of actual usage.",
          ],
        },
        {
          title: "Data retention",
          paragraphs: [
            "Retention periods should align with business needs, legal obligations, and customer agreements. Final retention schedules require legal review.",
          ],
        },
        {
          title: "User rights",
          paragraphs: [
            "Depending on applicable law, individuals may have rights to access, correct, delete, or otherwise manage personal information. Request handling processes should be finalized with counsel.",
          ],
        },
        {
          title: "Contact information",
          paragraphs: [
            "For privacy questions, use the Contact Us form until an official privacy contact channel is published.",
          ],
        },
        {
          title: "Policy updates",
          paragraphs: [
            "This policy may be updated as Connect evolves. Material changes should be communicated through appropriate channels once the official policy is approved.",
          ],
        },
      ]}
    />
  );
}
