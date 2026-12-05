import { CTASection } from "@/components/home/CTASection";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Security",
  description:
    "Learn how EMPAYRO Connect protects workplace communication with multi-tenant database isolation, tenant-bound authentication, platform access controls, and AWS S3 / LiveKit infrastructure.",
  path: "/security",
});

const topics = [
  {
    title: "Multi-tenant database isolation",
    description:
      "Every organization’s Connect messages, channels, call logs, meetings, and tasks are stored in its own isolated tenant database—preventing cross-company data access.",
  },
  {
    title: "Tenant-bound authentication",
    description:
      "Access requires an authenticated Empayro Connect session bound to your organization tenant. External meeting guests verify their identity via email OTP before joining.",
  },
  {
    title: "Platform & employee access control",
    description:
      "Administrators can allow or restrict employee Connect access across web, desktop, and mobile platforms, as well as manage group membership and broadcast permissions.",
  },
  {
    title: "Org governance & retention controls",
    description:
      "Organizations can configure message edit/delete time windows (0.5 to 24 hours), read-receipt policies, view-once media expiration, and automated chat history retention.",
  },
  {
    title: "Encrypted media & file infrastructure",
    description:
      "Shared files and media attachments are stored using AWS S3, while live voice and video calls run over encrypted WebRTC media rooms powered by LiveKit.",
  },
  {
    title: "Mobile Chat Lock (Connect Pro & AI)",
    description:
      "On iOS and Android apps, users on Connect Pro and Connect AI can lock sensitive conversations behind their device PIN or biometric authentication.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className="section-shell">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <h1 className="heading-display text-4xl font-bold text-navy sm:text-5xl">
              Security-minded workplace communication
            </h1>
            <p className="mt-5 text-lg text-muted">
              EMPAYRO Connect is built to keep company conversations, calls, and
              files inside a tenant-isolated, admin-governed workspace—not
              scattered across personal messaging apps.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-shell !pt-0">
        <Container>
          <Stagger className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {topics.map((topic) => (
              <StaggerItem key={topic.title}>
                <Card className="h-full p-5">
                  <h2 className="text-lg font-semibold text-navy">{topic.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {topic.description}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-10">
            <Card className="border-orange-200 bg-orange-50/70 p-5">
              <h2 className="text-base font-semibold text-navy">
                Enterprise security &amp; compliance inquiries
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                EMPAYRO operates under DPIIT recognition and ISO 9001:2015 / ISO
                27001 standards. For security questionnaires or enterprise rollout
                reviews, contact{" "}
                <a
                  href="mailto:sales@empayro.com"
                  className="font-semibold text-orange-600 underline-offset-2 hover:underline"
                >
                  sales@empayro.com
                </a>
                .
              </p>
            </Card>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Have security questions for your rollout?"
        description="Contact our team to discuss how EMPAYRO Connect fits your organization’s communication and governance requirements."
      />
    </>
  );
}
