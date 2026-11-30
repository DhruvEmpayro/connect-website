"use client";

import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { ConnectDashboardMockup } from "@/components/mockups/ConnectDashboardMockup";
import { Container } from "@/components/ui/Container";

const highlights = [
  "Message threads that keep channels readable",
  "Voice and video Connect calls with screen sharing",
  "Scheduled meetings with RSVP tracking",
  "Smart search across conversations and files",
];

export function ProductShowcase() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const mockupX = useTransform(scrollYProgress, [0, 1], [80, -40]);
  const mockupRotate = useTransform(scrollYProgress, [0, 1], [6, -2]);

  return (
    <section ref={ref} className="section-shell overflow-hidden">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
              One workspace
            </p>
            <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
              A connected product experience for everyday teamwork
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              EMPAYRO Connect brings chat, meetings, files, and productivity
              tools into a cohesive workspace so teams can move from
              conversation to action without losing context.
            </p>
            <ul className="mt-6 space-y-3">
              {highlights.map((item, index) => (
                <motion.li
                  key={item}
                  initial={reduce ? false : { opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * index, duration: 0.55 }}
                  className="flex items-start gap-2 text-sm text-navy"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {item}
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href="/features">Explore Features</MagneticButton>
              <MagneticButton href="/security" variant="light">
                View Security
              </MagneticButton>
            </div>
          </Reveal>
          <motion.div style={{ x: mockupX, rotateZ: mockupRotate }}>
            <ConnectDashboardMockup variant="messaging" />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
