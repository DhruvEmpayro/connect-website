import { DemoRequestForm } from "@/components/forms/DemoRequestForm";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Request a Demo",
  description:
    "Request an EMPAYRO Connect demo for your organization. Share your team size, preferred date, and collaboration goals.",
  path: "/request-demo",
});

export default function RequestDemoPage() {
  return (
    <section className="section-shell">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <h1 className="heading-display text-4xl font-bold text-navy sm:text-5xl">
              Request a Demo
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              See how EMPAYRO Connect supports messaging, meetings, file sharing,
              and everyday workplace collaboration for your team.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-navy">
              <li>Walk through core communication workflows</li>
              <li>Discuss packaging that fits your organization</li>
              <li>Ask questions about meetings, calls, and collaboration tools</li>
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="p-6 sm:p-8">
              <DemoRequestForm />
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
