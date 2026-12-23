"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Demo } from "@/components/features/demos";
import { ConnectShell } from "@/components/features/demos/shell";
import { tourPages, type TourPage } from "@/components/features/overview/tourPages";
import { between } from "@/components/features/overview/tourTimeline";
import { Aurora } from "@/components/motion/Aurora";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { FeatureDetailSlug } from "@/config/features";
import type { Story } from "@/config/featureStories";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";

/** Opening of a feature page. Wide screens get the pinned scene; phones and reduced motion get the same content stacked. */
export function FeatureHero({ slug }: { slug: FeatureDetailSlug }) {
  const wide = useIsDesktop(1024);
  const reduce = useReducedMotion();
  const page = tourPages.find((p) => p.slug === slug)!;
  return wide && !reduce ? <PinnedHero page={page} /> : <StackedHero page={page} still={!!reduce} />;
}

function Intro({ page }: { page: TourPage }) {
  const { title, story } = page;
  return (
    <Reveal className="mx-auto max-w-5xl text-center">
      {/* The eyebrow (the feature's name) is part of the h1, so the main heading names the topic. */}
      <h1>
        <Eyebrow icon={page.icon}>{title}</Eyebrow>
        <span className="heading-display mt-5 block text-4xl leading-[1.08] font-extrabold text-balance text-navy sm:text-6xl xl:text-7xl lg:[@media(max-height:800px)]:text-5xl">
          {story.headline[0]} <span className="text-shimmer">{story.headline[1]}</span>
        </span>
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-balance text-muted sm:text-lg">{story.lead}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <MagneticButton href="/contact">Book a live demo</MagneticButton>
        <MagneticButton href="/pricing" variant="light">
          See pricing
        </MagneticButton>
      </div>
    </Reveal>
  );
}

/** The warm lights of <Aurora>, standing still: moving ones under the turning screen would cost too many frames. */
const LIGHTS = "radial-gradient(circle 22rem at 22% 8rem, rgba(196,170,128,0.2), transparent), radial-gradient(circle 20rem at 84% 16rem, rgba(214,170,96,0.24), transparent)";

/** The app lies flat under the headline. Scrolling stands it up until it fills the page, on the feature's own colour. */
function PinnedHero({ page }: { page: TourPage }) {
  const { spec, View, accent, story } = page;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });

  const textOpacity = useTransform(p, (v) => 1 - between(v, 0.06, 0.3));
  const textTransform = useTransform(p, (v) => `translateY(${between(v, 0, 0.4) * -22}svh) scale(${1 - between(v, 0, 0.4) * 0.12})`);
  const textVisibility = useTransform(p, (v) => (v > 0.3 ? "hidden" : "visible"));
  const flood = useTransform(p, (v) => between(v, 0.1, 0.58));
  const shade = useTransform(p, (v) => between(v, 0.35, 0.6));
  const screen = useTransform(p, (v) => {
    const down = 1 - between(v, 0, 0.6);
    // From its place in the middle to 70% down the screen.
    return down === 0 ? "none" : `translateY(calc(${down.toFixed(4)} * (20svh - 2.25rem + var(--h) / 2))) perspective(1500px) rotateX(${(down * 54).toFixed(2)}deg) scale(${(1 - down * 0.14).toFixed(4)})`;
  });

  // One ready-made picture while it moves; drawn afresh, and sharp, once it stands.
  const screenLayer = useTransform(p, (v) => (v < 0.6 ? "transform" : "auto"));

  return (
    // Pulled up behind the floating navbar, whose space is this same height.
    <section ref={ref} className="relative -mt-[6.5rem] h-[260svh]">
      <div className="sticky top-0 h-svh overflow-hidden [--h:min(calc(100svh-9.5rem),calc((100vw-28rem)/1.684))] [--w:calc(var(--h)*1.684)]">
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: LIGHTS }} />
        <motion.div aria-hidden className="absolute top-[70svh] left-1/2 -mt-[30vmax] -ml-[30vmax] h-[60vmax] w-[60vmax] rounded-full will-change-transform" style={{ backgroundColor: accent, scale: useTransform(flood, (s) => s * 3.6) }} />
        <motion.div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(255,255,255,0.26),transparent_70%),linear-gradient(180deg,transparent_60%,rgba(0,0,0,0.28))]" style={{ opacity: shade }} />

        <motion.div className="absolute inset-x-0 top-[6.5rem] flex h-[calc(68svh-6.5rem)] items-center px-6" style={{ opacity: textOpacity, transform: textTransform, visibility: textVisibility }}>
          <div className="w-full">
            <Intro page={page} />
          </div>
        </motion.div>

        {/* The window is 960 × 570 (1.684 : 1). */}
        <div className="absolute top-[calc(50%+2.25rem)] left-1/2 h-(--h) w-(--w) -translate-x-1/2 -translate-y-1/2">
          <motion.div className="absolute inset-0 origin-top" style={{ transform: screen, willChange: screenLayer }}>
            <ConnectShell spec={spec} w={960} max={2}>
              <View />
            </ConnectShell>
          </motion.div>
          <ul>
            {story.facts.map((fact, i) => (
              <Fact key={fact.label} fact={fact} index={i} accent={accent} p={p} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const SPOTS = ["right-full top-[14%] mr-5", "left-full top-[22%] ml-5", "right-full top-[56%] mr-5", "left-full top-[64%] ml-5"];

/** Swings out from behind the screen's edge, like a door on that edge. */
function Fact({ fact, index, accent, p }: { fact: Story["facts"][number]; index: number; accent: string; p: MotionValue<number> }) {
  const left = index % 2 === 0;
  const from = 0.52 + index * 0.05;
  const opacity = useTransform(p, (v) => between(v, from, from + 0.1));
  const transform = useTransform(p, (v) => {
    const away = 1 - between(v, from, from + 0.18);
    return away === 0 ? "none" : `perspective(900px) translateX(${(left ? 1 : -1) * away * 8}rem) rotateY(${(left ? -1 : 1) * away * 95}deg)`;
  });
  return (
    <motion.li className={cn("absolute w-[min(14rem,calc(50vw-var(--w)/2-2.5rem))] rounded-2xl bg-[#fff] px-5 py-4 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)]", left ? "origin-right" : "origin-left", SPOTS[index])} style={{ opacity, transform }}>
      <p className="heading-display text-2xl font-extrabold whitespace-nowrap 2xl:text-3xl" style={{ color: accent }}>
        {fact.value}
      </p>
      <p className="mt-1 text-[13px] leading-snug font-medium text-[#4b463f]">{fact.label}</p>
    </motion.li>
  );
}

function StackedHero({ page, still }: { page: TourPage; still: boolean }) {
  const { story, accent } = page;
  const screen = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: screen, offset: ["start end", "center 60%"] });
  const transform = useTransform(scrollYProgress, (v) => (v >= 1 ? "none" : `perspective(1000px) rotateX(${(1 - v) * 40}deg) scale(${0.86 + v * 0.14})`));
  return (
    <section className="section-shell relative overflow-hidden !pt-10">
      <Aurora />
      <Container className="relative max-w-3xl">
        <Intro page={page} />
        <div ref={screen} className="relative mt-10 min-w-0">
          <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] opacity-25 blur-3xl" style={{ background: accent }} />
          <motion.div className="relative origin-bottom" style={still ? undefined : { transform }}>
            <Demo id={story.heroDemo} />
          </motion.div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3">
          {story.facts.map((fact) => (
            <li key={fact.label} className="rounded-2xl border border-border bg-white px-4 py-3">
              <p className="heading-display text-xl font-extrabold" style={{ color: accent }}>
                {fact.value}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-muted">{fact.label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
