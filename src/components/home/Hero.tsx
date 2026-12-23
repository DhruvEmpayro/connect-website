"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MessageSquare, ShieldCheck, Sparkles, Users, Video } from "lucide-react";
import { Aurora } from "@/components/motion/Aurora";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TextReveal } from "@/components/motion/TextReveal";
import { EASE } from "@/components/motion/tokens";
import { MessageJourney } from "@/components/home/MessageJourney";
import { Container } from "@/components/ui/Container";

const trustItems = [
  { label: "Direct & Group Messaging", icon: MessageSquare },
  { label: "Voice & Video Meetings", icon: Video },
  { label: "Smart Collaboration", icon: Users },
  { label: "Secure File Sharing", icon: ShieldCheck },
];

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-6 pb-16 sm:pt-8 sm:pb-20"
    >
      <Aurora />

      {/* Vertical side labels, as on Norm's pages (wide screens only) */}
      <motion.span
        aria-hidden
        className="side-label absolute top-40 left-5 hidden rotate-180 2xl:block"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1, ease: EASE }}
      >
        Messaging · Meetings · Files
      </motion.span>
      <motion.span
        aria-hidden
        className="side-label absolute top-40 right-5 hidden 2xl:block"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1, ease: EASE }}
      >
        Chat · Collaborate · Meet
      </motion.span>

      <Container className="relative">
        <motion.div style={{ opacity: contentOpacity }} className="mx-auto max-w-5xl text-center">
          <motion.div
            className="eyebrow mb-5 justify-center whitespace-nowrap text-ink/70 after:h-px after:w-7 after:bg-current after:opacity-60 after:content-['']"
            initial={reduce ? false : { opacity: 0, y: 12, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.26em" }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <Sparkles className="h-3.5 w-3.5 text-orange-500" aria-hidden />
            Workplace communication
          </motion.div>

          {/* One h1 holds both lines, so the page's main heading is the full message. */}
          <h1>
            <TextReveal
              as="span"
              text="Unite your team."
              className="heading-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl lg:text-6xl xl:text-7xl"
              delay={0.08}
            />
            <motion.span
              className="mt-1 block"
              initial={reduce ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.45, ease: EASE }}
            >
              <span className="heading-display block text-4xl font-bold leading-[1.08] text-ink/45 sm:text-5xl lg:text-6xl xl:text-7xl">
                One{" "}
                <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                  connected
                </span>{" "}
                workspace.
              </span>
            </motion.span>
          </h1>

          <motion.p
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            Messaging, meetings, and files — in one secure workplace platform.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.68, ease: EASE }}
          >
            <MagneticButton href="/pricing">
              View Pricing
            </MagneticButton>
            <MagneticButton href="/contact" variant="light">
              Book a Demo
            </MagneticButton>
          </motion.div>

        </motion.div>

        {/* Index of what's inside: spaced capitals between hairlines */}
        <motion.ul
          className="mx-auto mt-9 flex w-fit max-w-full flex-wrap items-center justify-center border-y border-line py-3"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.8 } },
          }}
        >
          {trustItems.map((item) => (
            <motion.li
              key={item.label}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: EASE },
                },
              }}
              className="group inline-flex items-center gap-2 px-3 py-1 text-[10.5px] font-semibold tracking-[0.2em] text-ink/65 uppercase transition-colors duration-300 hover:text-ink sm:px-4 sm:not-last:border-r sm:not-last:border-line"
            >
              <item.icon className="h-3.5 w-3.5 text-orange-500 transition-transform duration-500 group-hover:-rotate-12" aria-hidden />
              {item.label}
            </motion.li>
          ))}
        </motion.ul>

        {/* The story: a message packet travels laptop → Connect server → phone */}
        <motion.div
          className="mt-12 sm:mt-14"
          initial={reduce ? false : { opacity: 0, y: 56 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
        >
          <MessageJourney />
        </motion.div>
      </Container>
    </section>
  );
}

