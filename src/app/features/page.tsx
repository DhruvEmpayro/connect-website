import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/home/CTASection";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { features, featureDetailPages } from "@/config/features";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Features",
  description:
    "Explore EMPAYRO Connect features for business messaging, voice and video meetings, file sharing, drafts, reminders, and workplace productivity.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <section className="section-shell">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <h1 className="heading-display text-4xl font-bold text-navy sm:text-5xl">
              Features built for professional team communication
            </h1>
            <p className="mt-5 text-lg text-muted">
              From direct messaging to meetings and smart search, EMPAYRO Connect
              brings the core collaboration capabilities teams rely on into one
              workspace.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-shell !pt-0">
        <Container>
          <Reveal>
            <h2 className="heading-display text-2xl font-bold text-navy">
              Feature hubs
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Object.entries(featureDetailPages).map(([slug, page]) => (
              <Card key={slug} className="p-5">
                <h3 className="text-lg font-semibold text-navy">{page.title}</h3>
                <p className="mt-2 text-sm text-muted">{page.description}</p>
                <Link
                  href={`/features/${slug}`}
                  className="focus-ring mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
                >
                  View details <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-shell bg-white/70">
        <Container>
          <Reveal>
            <h2 className="heading-display text-3xl font-bold text-navy">
              All 14 Connect capabilities
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 md:grid-cols-2">
            {features.map((feature) => (
              <StaggerItem key={feature.id}>
                <Card className="h-full p-5">
                  <p className="text-xs font-bold tracking-[0.12em] text-primary">
                    {feature.number}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{feature.description}</p>
                  <Link
                    href={feature.href}
                    className="focus-ring mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
                  >
                    Explore <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
