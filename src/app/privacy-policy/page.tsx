import { LegalPage } from "@/components/legal/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Read the EMPAYRO Connect privacy policy covering information collection, multi-tenant data isolation, AWS S3 & LiveKit infrastructure, retention, and user rights.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This Privacy Policy explains how EMPAYRO Connect (by Exalron) collects, uses, stores, and protects information across our marketing website and the Connect workplace communication platform."
      sections={[
        {
          title: "Information we collect",
          paragraphs: [
            "Depending on how you interact with EMPAYRO Connect, we collect only the information needed to respond to your requests and operate your organization’s workspace:",
          ],
          bullets: [
            "Website inquiry details submitted via our Contact Us form (name, work email, company name, phone number, subject, and message)",
            "Organization and employee account identifiers, role permissions, and platform access settings within Connect",
            "Workplace communication content created in Connect (messages, threads, drafts, polls, scheduled messages, tasks, reminders, and shared files)",
            "Call and meeting metadata (call participants, timestamps, meeting schedules, RSVPs, and external guest email OTP verification records)",
            "Push notification device tokens (Firebase Cloud Messaging) and technical logs required for real-time delivery and reliability",
          ],
        },
        {
          title: "How information is used",
          paragraphs: [
            "We use collected information to deliver real-time messaging, voice/video calls, meetings, and file sharing; respond to sales and support inquiries; enforce organization-level access controls; and maintain platform security and uptime.",
          ],
        },
        {
          title: "Data isolation & storage infrastructure",
          paragraphs: [
            "Each customer organization’s Connect data is stored in an isolated MongoDB tenant database—preventing cross-organization data mixing. Shared files and media attachments are stored using AWS S3, while real-time voice/video calls and screen sharing run over LiveKit media rooms.",
          ],
        },
        {
          title: "Data protection & workspace controls",
          paragraphs: [
            "Connect enforces tenant-bound authenticated sessions, organization-level platform access rules (web, desktop, and mobile), configurable message edit/delete time windows (0.5 to 24 hours), read-receipt controls, and mobile Chat Lock (Connect Pro and Connect AI).",
          ],
        },
        {
          title: "Workplace communication ownership",
          paragraphs: [
            "Messages, files, and meeting records inside Connect belong to the customer organization’s workspace and are governed by your organization’s administrators and internal workplace policies.",
          ],
        },
        {
          title: "Infrastructure & subprocessors",
          paragraphs: [
            "Connect relies on established cloud and real-time infrastructure providers to operate the service, including AWS S3 for file storage, LiveKit for WebRTC audio/video media, Firebase Cloud Messaging (FCM) for push notifications, and Redis for real-time coordination.",
          ],
        },
        {
          title: "Data retention & expiry",
          paragraphs: [
            "Workspace data is retained according to your organization’s active subscription and configured retention policies. View-once media automatically expires after viewing, and organizations with automated retention enabled maintain rolling 90-day chat history cleanup.",
          ],
        },
        {
          title: "Your rights",
          paragraphs: [
            "Depending on applicable law and your organization’s administration, you may request access, correction, or deletion of personal information. Employees should contact their organization administrator for workspace-managed data, or reach our team directly.",
          ],
        },
        {
          title: "Contact us",
          paragraphs: [
            "For privacy or data protection questions, contact us at sales@empayro.com or through our Contact Us page.",
          ],
        },
      ]}
    />
  );
}
