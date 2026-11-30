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
import { InteractiveConnectMockup } from "@/components/mockups/InteractiveConnectMockup";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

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
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const mockupScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24"
    >
      <Aurora />
      <Container className="relative">
        <motion.div style={{ opacity: contentOpacity }} className="mx-auto max-w-4xl text-center">
          <motion.div
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/85 px-3 py-1.5 text-xs font-semibold text-navy shadow-sm backdrop-blur"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Sparkles className="h-3.5 w-3.5 text-purple" />
            Connect · Workplace communication
          </motion.div>

          <TextReveal
            text="Bring Your Entire Team Together."
            className="heading-display text-4xl font-bold leading-[1.05] text-navy sm:text-5xl lg:text-6xl"
            delay={0.08}
          />
          <motion.div
            className="mt-2"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
          >
            <span className="heading-display brand-gradient-text block text-4xl font-bold sm:text-5xl lg:text-6xl">
              One Connected Workspace.
            </span>
          </motion.div>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            Connect conversations, meetings, files, and teamwork in one powerful
            workspace. Help your organization communicate faster, collaborate
            smarter, and get more done.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.68, ease: EASE }}
          >
            <MagneticButton href={siteConfig.signupUrl || "/request-demo"}>
              Get Started
            </MagneticButton>
            <MagneticButton href="/request-demo" variant="light">
              Book a Demo
            </MagneticButton>
          </motion.div>

          <motion.ul
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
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
                  hidden: { opacity: 0, y: 14, scale: 0.92 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.55, ease: EASE },
                  },
                }}
                whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/85 px-3 py-1.5 text-xs font-semibold text-navy shadow-sm backdrop-blur"
              >
                <item.icon className="h-3.5 w-3.5 text-primary" aria-hidden />
                {item.label}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="mt-12 sm:mt-16"
          style={{ y: mockupY, scale: mockupScale }}
          initial={reduce ? false : { opacity: 0, y: 64, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          <InteractiveConnectMockup />
        </motion.div>
      </Container>
    </section>
  );
}
