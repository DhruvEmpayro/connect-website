import { CTASection } from "@/components/home/CTASection";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about EMPAYRO Connect and our approach to building better ways for teams to communicate and collaborate at work.",
  path: "/about",
});

const values = [
  {
    title: "Clarity",
    description:
      "Workplace communication should reduce friction, not add another disconnected tool.",
  },
  {
    title: "Connection",
    description:
      "Teams collaborate best when conversations, meetings, and files stay in one shared context.",
  },
  {
    title: "Responsibility",
    description:
      "We design with privacy-minded practices and avoid unverified security or growth claims.",
  },
  {
    title: "Usefulness",
    description:
      "Every feature should help people communicate faster, collaborate smarter, and follow through.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-shell">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
              About EMPAYRO Connect
            </p>
            <h1 className="heading-display mt-4 text-4xl font-bold text-navy sm:text-5xl">
              Building Better Ways to Work Together
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              EMPAYRO Connect is a professional business communication and team
              collaboration platform created to help organizations keep messaging,
              meetings, files, and everyday teamwork in one connected workspace.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-shell bg-white/70">
        <Container className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="heading-display text-3xl font-bold text-navy">
              Company introduction
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              EMPAYRO Connect focuses on workplace conversations that stay useful:
              direct and group messaging, voice and video Connect calls, scheduled
              meetings, secure file sharing, drafts and reminders, and productivity
              tools that extend beyond chat. We do not invent customer counts,
              founding myths, or unverified achievements on this page.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-navy">Our mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Help organizations communicate with clarity by unifying conversations,
                collaboration, and shared work in one professional platform.
              </p>
              <h3 className="mt-6 text-lg font-semibold text-navy">Our vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                A workplace where teams can move from message to meeting to decision
                without losing context or switching between fragmented tools.
              </p>
            </Card>
          </Reveal>
        </Container>
      </section>

      <section className="section-shell">
        <Container>
          <Reveal>
            <h2 className="heading-display text-center text-3xl font-bold text-navy">
              Our values
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <Card className="h-full p-5">
                  <h3 className="text-lg font-semibold text-navy">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="section-shell bg-white/70">
        <Container className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="heading-display text-3xl font-bold text-navy">
              Why EMPAYRO Connect
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Teams need more than chat. They need threads that stay organized,
              calls that start from conversation context, meetings with clear RSVPs,
              files that remain searchable, and reminders that keep follow-ups alive.
              Connect is designed around those everyday workplace realities.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-display text-3xl font-bold text-navy">
              Our approach to workplace communication
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We prioritize practical collaboration over buzzwords. Capabilities are
              documented based on what Connect supports: messaging, voice and video,
              group calls, meetings, file sharing, productivity tools, and a workspace
              experience across desktop and mobile.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-shell">
        <Container>
          <Reveal>
            <h2 className="heading-display text-3xl font-bold text-navy">
              Product ecosystem
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
              EMPAYRO Connect sits within the broader EMPAYRO product family as the
              communication and collaboration layer for workplace messaging, meetings,
              and shared work. This marketing site focuses specifically on Connect.
            </p>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Build clearer communication with Connect"
        description="Request a demo to see how EMPAYRO Connect can support your team’s messaging, meetings, and collaboration workflows."
      />
    </>
  );
}
