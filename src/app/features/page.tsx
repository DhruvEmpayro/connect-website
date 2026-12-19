import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { CTASection } from "@/components/home/CTASection";
import { Demo } from "@/components/features/demos";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { featureById, featureDetailPages, type FeatureDetailSlug } from "@/config/features";
import { featureStories } from "@/config/featureStories";
import { moreFeatures } from "@/config/moreFeatures";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Features – Team Chat, Video Calls, Meetings & File Sharing",
  description:
    "Explore every Empayro Connect feature: team messaging, threads, polls, HD voice and video calls, group calls, meetings with guest OTP, file sharing, reminders, to-dos, and admin security.",
  path: "/features",
  keywords: ["team chat features", "video calling features", "collaboration software features"],
});

export default function FeaturesPage() {
  const hubs = Object.entries(featureDetailPages) as [FeatureDetailSlug, (typeof featureDetailPages)[FeatureDetailSlug]][];
  const total = moreFeatures.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Features", path: "/features" }])} />
      <section className="relative overflow-hidden section-shell">
        <Aurora />
        <Container className="relative max-w-4xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
              <Sparkles className="h-3.5 w-3.5" /> All features
            </span>
            <h1 className="heading-display mt-5 text-4xl leading-[1.2] font-extrabold text-navy sm:text-6xl sm:leading-[1.2]">
              Everything your team needs. <span className="text-shimmer">Nothing it doesn&apos;t.</span>
            </h1>
            <p className="mt-5 text-lg text-muted">
              Chat, calls, meetings, files, and follow-ups — in one secure workspace on web, desktop, and mobile.
              Every preview below is a live recreation of the real product.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-2">
            {hubs.map(([slug, page]) => (
              <a
                key={slug}
                href={`#${slug}`}
                className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-orange-300 hover:text-orange-600"
              >
                {page.title}
              </a>
            ))}
          </Reveal>
        </Container>
      </section>

      {hubs.map(([slug, page], i) => {
        const story = featureStories[slug];
        const flip = i % 2 === 1;
        return (
          <section key={slug} id={slug} className={cn("section-shell scroll-mt-24", i % 2 === 0 ? "bg-white/70" : "")}>
            <Container className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal direction={flip ? "right" : "left"} className={cn("relative z-10", flip && "lg:order-2")}>
                <span className="text-xs font-bold tracking-[0.14em] text-orange-500 uppercase">
                  {String(i + 1).padStart(2, "0")} · {page.title}
                </span>
                <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
                  {story.headline[0]} <span className="text-orange-500">{story.headline[1]}</span>
                </h2>
                <p className="mt-4 text-muted">{story.lead}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {page.featureIds
                    .flatMap((id) => featureById[id].points)
                    .slice(0, 8)
                    .map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-navy">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" /> {p}
                      </li>
                    ))}
                </ul>
                <Link
                  href={`/features/${slug}`}
                  className="group focus-ring mt-8 inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800"
                >
                  Explore {page.title}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
              <Reveal direction="none" delay={0.1} className={cn("relative min-w-0", flip && "lg:order-1")}>
                <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-orange-400/25 via-amber-300/15 to-transparent blur-3xl" />
                <div className="relative mx-auto w-full max-w-[680px]">
                  <Demo id={story.heroDemo} />
                </div>
              </Reveal>
            </Container>
          </section>
        );
      })}

      <section className="section-shell relative bg-zinc-950 text-white">
        <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="heading-display text-3xl font-bold sm:text-5xl">
              And <span className="text-shimmer">{total}+ more</span> inside Connect
            </h2>
            <p className="mt-4 text-zinc-400">The small things that make a big difference, every single day.</p>
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            {moreFeatures.map((g) => (
              <div key={g.group}>
                <p className="text-xs font-bold tracking-[0.14em] text-orange-300 uppercase">{g.group}</p>
                <Stagger className="mt-4 grid gap-3 sm:grid-cols-2">
                  {g.items.map((it) => (
                    <StaggerItem key={it.title}>
                      <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-orange-500/50 hover:bg-orange-500/[0.06]">
                        <p className="flex items-center gap-2 font-semibold">
                          <span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> {it.title}
                        </p>
                        <p className="mt-1 text-sm text-zinc-400">{it.text}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
