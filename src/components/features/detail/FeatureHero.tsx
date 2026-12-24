import { HeroScene } from "@/components/features/detail/hero/HeroScene";
import { tourPages } from "@/components/features/overview/tourPages";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { FeatureDetailSlug } from "@/config/features";

const LIGHTS = "radial-gradient(circle 24rem at 12% 12rem, rgba(120,186,222,0.2), transparent), radial-gradient(circle 34rem at 78% 20rem, rgba(143,203,232,0.28), transparent)";

/** The box around the 3D scene: petrol, with a light behind the scene, so that its pale pieces stand out from the page. */
const STAGE = "radial-gradient(ellipse 62% 56% at 50% 46%, rgba(143,203,232,0.55), transparent), linear-gradient(155deg, #2a7c9c 0%, #17607f 48%, #12465d 100%)";
const DOTS = "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1.5px)";

/** Opening of a feature page: what it does in words, next to a 3D scene of it. The app itself comes further down the page. */
export function FeatureHero({ slug }: { slug: FeatureDetailSlug }) {
  const { title, story, icon } = tourPages.find((page) => page.slug === slug)!;
  return (
    <section className="relative overflow-x-clip pt-8 pb-14 sm:pb-20 lg:flex lg:min-h-[calc(100svh-6.5rem)] lg:flex-col lg:pt-2 lg:pb-7">
      {/* Reaches up behind the floating navbar. */}
      <div aria-hidden className="absolute inset-x-0 -top-[6.5rem] bottom-0 -z-10" style={{ backgroundImage: LIGHTS }} />
      <Container className="grid items-center gap-8 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-10">
        <Reveal className="text-center lg:text-left">
          {/* The eyebrow (the feature's name) is part of the h1, so the main heading names the topic. */}
          <h1>
            <Eyebrow icon={icon}>{title}</Eyebrow>
            <span className="heading-display mt-5 block text-4xl leading-[1.08] font-extrabold text-balance text-navy sm:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl lg:[@media(max-height:760px)]:text-5xl">
              {/* "face-to-face" stays on one line. */}
              {story.headline
                .join(" ")
                .split(/(\S+-\S+)/)
                .map((part, i) => (i % 2 ? <span key={part} className="whitespace-nowrap">{part}</span> : part))}
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">{story.lead}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <MagneticButton href="/contact">Book a live demo</MagneticButton>
            <MagneticButton href="/pricing" variant="light">
              See pricing
            </MagneticButton>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <div
            className="relative mx-auto max-w-[min(100%,max(20rem,calc((100svh-17rem)*1.25)))] overflow-hidden lg:mr-0 rounded-[1.75rem] p-3 shadow-[0_30px_60px_-28px_rgba(18,48,61,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] sm:rounded-[2.25rem] sm:p-5"
            style={{ backgroundImage: STAGE }}
          >
            <div aria-hidden className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" style={{ backgroundImage: DOTS, backgroundSize: "22px 22px" }} />
            <HeroScene slug={slug} className="relative" />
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
