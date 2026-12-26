"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Info, MapPin } from "lucide-react";
import { Aurora } from "@/components/motion/Aurora";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/config/site";
import { WorkdayFan } from "./WorkdayFan";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const TITLE = ["Building", "better", "ways", "to", "work", "together."];
const BADGES = ["DPIIT recognized", "ISO 9001:2015", "ISO 27001"];

/** The title, with a piece of work below it: asked, talked over, shared, and done. */
export function AboutHero() {
  const reduce = !!useReducedMotion();
  const enter = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  const { legalName, address } = siteConfig.company;

  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-12">
      <Aurora />
      <Container className="relative text-center">
        <motion.div {...enter(0)}>
          <Eyebrow icon={Info}>About Empayro Connect</Eyebrow>
        </motion.div>
        <h1 className="heading-display mx-auto mt-4 max-w-5xl text-4xl leading-[1.08] font-extrabold text-balance text-navy sm:text-6xl xl:text-7xl lg:[@media(max-height:900px)]:text-6xl">
          {TITLE.map((word, i) => (
            // Bottom padding keeps the tails of g and y inside the mask.
            <span key={word} className="-mb-[0.16em] inline-block overflow-hidden align-bottom">
              <motion.span
                className="mr-[0.22em] inline-block pb-[0.16em]"
                initial={reduce ? false : { y: "110%", rotate: 6 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p {...enter(0.55)} className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-balance text-muted">
          We are {legalName}, a team from {address.addressLocality}, India. We make Empayro Connect so work can go from a first question to done in one secure place your company owns.
        </motion.p>
        <motion.ul {...enter(0.75)} className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-navy">
          <li className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-orange-500" aria-hidden /> Made in India
          </li>
          {BADGES.map((badge) => (
            <li key={badge} className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4 text-orange-500" aria-hidden /> {badge}
            </li>
          ))}
        </motion.ul>
      </Container>
      <WorkdayFan className="mt-10 sm:mt-12" />
    </section>
  );
}
