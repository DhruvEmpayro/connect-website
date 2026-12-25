import { HeroUi } from "@/components/features/detail/hero/HeroUi";
import { tourPages } from "@/components/features/overview/tourPages";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { FeatureDetailSlug } from "@/config/features";

const LIGHTS = "radial-gradient(circle 24rem at 12% 12rem, rgba(120,186,222,0.2), transparent), radial-gradient(circle 34rem at 78% 20rem, rgba(143,203,232,0.28), transparent)";

/** Behind the live screen: the page's own sky blue and peach, fading out on every side, so there is no box and no edge. */
const GLOW = "radial-gradient(ellipse 38% 40% at 38% 40%, rgba(143,203,232,0.6), transparent), radial-gradient(ellipse 33% 34% at 67% 66%, rgba(250,205,178,0.55), transparent)";
const DOTS = "radial-gradient(rgba(23,96,127,0.28) 1.2px, transparent 1.7px)";

/** Opening of a feature page: what it does in words, next to a short story of it in the app. Every capability comes further down the page. */
export function FeatureHero({ slug }: { slug: FeatureDetailSlug }) {
  const { title, story, icon } = tourPages.find((page) => page.slug === slug)!;
  return (
    <section className="relative overflow-x-clip pt-8 pb-14 sm:pb-20 lg:flex lg:min-h-[calc(100svh-6.5rem)] lg:flex-col lg:pt-2 lg:pb-7">
      {/* Reaches up behind the floating navbar. */}
      <div aria-hidden className="absolute inset-x-0 -top-[6.5rem] bottom-0 -z-10" style={{ backgroundImage: LIGHTS }} />
      <Container className="grid items-center gap-8 lg:flex-1 lg:grid-cols-2 lg:gap-10">
        <Reveal className="text-center lg:text-left">
          {/* The eyebrow (the feature's name) is part of the h1, so the main heading names the topic. */}
          <h1>
            <Eyebrow icon={icon}>{title}</Eyebrow>
            <span className="heading-display mt-5 block text-4xl leading-[1.1] font-extrabold text-balance text-navy sm:text-5xl lg:text-[2.6rem] xl:text-5xl 2xl:text-[3.4rem] lg:[@media(max-height:760px)]:text-[2.6rem]">
              {/* "face-to-face" stays on one line. */}
              {story.headline
                .join(" ")
                .split(/(\S+-\S+)/)
                .map((part, i) => (i % 2 ? <span key={part} className="whitespace-nowrap">{part}</span> : part))}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted lg:mx-0">{story.lead}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <MagneticButton href="/contact">Book a live demo</MagneticButton>
            <MagneticButton href="/pricing" variant="light">
              See pricing
            </MagneticButton>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <div className="relative mx-auto max-w-[min(100%,41rem,max(20rem,calc((100svh-19rem)*1.25)))]">
            <div aria-hidden className="absolute -inset-[15%]" style={{ backgroundImage: GLOW }} />
            <div aria-hidden className="absolute -inset-[5%] [mask-image:radial-gradient(closest-side,#000_35%,transparent)]" style={{ backgroundImage: DOTS, backgroundSize: "22px 22px" }} />
            <HeroUi slug={slug} />
          </div>
        </Reveal>
      </Container>

      <Container className="mt-10 lg:mt-4">
        <Reveal delay={0.15}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line-2 pt-7 lg:grid-cols-4 lg:gap-x-10">
            {story.facts.map(({ value, label }) => (
              <li key={label}>
                <p className="heading-display text-xl font-extrabold text-[#17607f] sm:text-2xl">{value}</p>
                <p className="mt-1 text-[13px] leading-snug text-muted sm:text-sm">{label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
