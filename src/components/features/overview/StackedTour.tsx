"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PhoneDemo } from "@/components/features/demos/PhoneDemo";
import { tourPages, type TourPage } from "@/components/features/overview/tourPages";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { featureById } from "@/config/features";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** The features one below another, for phones, tablets and reduced motion. */
export function StackedTour() {
  return (
    <>
      {tourPages.map((page, i) => (
        <StackedFeature key={page.slug} page={page} index={i} />
      ))}
    </>
  );
}

function StackedFeature({ page, index }: { page: TourPage; index: number }) {
  const { slug, title, story, deep, featureIds } = page;
  const screen = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: screen, offset: ["start end", "center 60%"] });
  // The screen slides in from the right as it scrolls in.
  const transform = useTransform(scrollYProgress, (v) => (v >= 1 ? "none" : `translateX(${((1 - v) ** 2 * 70).toFixed(2)}%) scale(${0.9 + v * 0.1})`));
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.3, 1]);

  return (
    <section id={slug} className="section-shell scroll-mt-24 overflow-hidden border-t border-line">
      <Container className="max-w-3xl">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.14em] uppercase" style={{ color: deep }}>
            {String(index + 1).padStart(2, "0")} · {title}
          </p>
          <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">
            {story.headline[0]} <span style={{ color: deep }}>{story.headline[1]}</span>
          </h2>
          <p className="mt-4 text-muted sm:text-lg">{story.lead}</p>
        </Reveal>
        <div ref={screen} className="relative mt-8 min-w-0">
          <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] opacity-25 blur-3xl" style={{ background: deep }} />
          <motion.div className="relative" style={reduce ? undefined : { transform, opacity }}>
            <PhoneDemo id={story.heroDemo} />
          </motion.div>
        </div>
        <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
          {featureIds
            .flatMap((id) => featureById[id].points)
            .slice(0, 8)
            .map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm text-navy">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: deep }} /> {point}
              </li>
            ))}
        </ul>
        <Link href={`/features/${slug}`} className="focus-ring mt-8 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[#fff]" style={{ background: deep }}>
          Explore {title} <ArrowRight className="h-4 w-4" />
        </Link>
      </Container>
    </section>
  );
}
