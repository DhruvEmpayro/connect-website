import { LayoutGrid } from "lucide-react";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { featureDetailPages } from "@/config/features";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Opening text of the All Features page, with a link to each feature below. */
export function FeaturesHero() {
  return (
    // As tall as the screen below the floating navbar, like the landing page's hero.
    <section className="relative flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden py-10 sm:min-h-[calc(100svh-5.75rem)] md:min-h-[calc(100svh-6.5rem)]">
      <Aurora />
      <Container className="relative max-w-5xl text-center">
        <Reveal>
          <Eyebrow icon={LayoutGrid}>All features</Eyebrow>
          <h1 className="heading-display mt-5 text-4xl leading-[1.12] font-extrabold text-navy sm:text-6xl lg:text-7xl">
            Everything your team needs. <span className="sm:block">Nothing it doesn&apos;t.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-balance text-muted">
            Chat, calls, meetings, files, and follow-ups in one secure workspace on web, desktop, and mobile.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-2">
          {Object.entries(featureDetailPages).map(([slug, { title }]) => (
            <a key={slug} href={`#${slug}`} className="focus-ring rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-orange-300 hover:text-orange-600 active:scale-95">
              {title}
            </a>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
