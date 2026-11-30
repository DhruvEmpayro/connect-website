import { CTASection } from "@/components/home/CTASection";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Security",
  description:
    "Learn how EMPAYRO Connect approaches secure communication, access control, authentication, file security, and privacy-minded practices.",
  path: "/security",
});

const topics = [
  {
    title: "Secure communication",
    description:
      "Connect is designed to keep workplace conversations inside a controlled business environment rather than scattered across consumer chat tools.",
  },
  {
    title: "Access control",
    description:
      "Role-aware collaboration patterns help teams manage who can participate in groups and conversations as permissions are configured.",
  },
  {
    title: "Data protection practices",
    description:
      "We prioritize careful handling of communication and file data. Specific certifications are listed only when independently verified.",
  },
  {
    title: "Authentication",
    description:
      "Account access is intended to protect workplace conversations and shared assets through authenticated product experiences.",
  },
  {
    title: "File security",
    description:
      "Shared files stay connected to conversation context with archive and search capabilities that help teams retrieve work responsibly.",
  },
  {
    title: "Privacy principles",
    description:
      "This page avoids unverified claims such as ISO 27001, SOC 2, or end-to-end encryption unless those statements are confirmed.",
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
              EMPAYRO Connect is built for professional collaboration. This page
              describes our security principles without overstating unverified
              certifications or technical guarantees.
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
            <Card className="border-amber-200 bg-amber-50 p-5">
              <h2 className="text-base font-semibold text-amber-950">
                Responsible security practices
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-amber-900">
                Claims about encryption standards, compliance frameworks, and
                audit certifications require verification before publication.
                Contact the team if you need a current security questionnaire or
                commercial security discussion.
              </p>
            </Card>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Have security questions for your rollout?"
        description="Contact sales or request a demo to discuss how Connect fits your organization’s communication requirements."
      />
    </>
  );
}
