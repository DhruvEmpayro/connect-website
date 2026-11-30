import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact the EMPAYRO Connect team about product questions, sales conversations, or demo follow-ups.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="section-shell">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h1 className="heading-display text-4xl font-bold text-navy sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Tell us about your team and how you want to communicate. We will
              follow up once contact routing is connected to your preferred
              channel.
            </p>
            <Card className="mt-8 space-y-4 p-6">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">
                  Contact information
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Phone numbers, email addresses, and office locations are
                  published here only when officially available. Use the form to
                  reach the team in the meantime.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-navy">What to expect</h3>
                <p className="mt-2 text-sm text-muted">
                  Share your company context and goals. For demos, you can also
                  use the dedicated Request a Demo page.
                </p>
              </div>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="p-6 sm:p-8">
              <ContactForm />
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
