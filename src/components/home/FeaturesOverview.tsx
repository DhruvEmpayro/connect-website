"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features } from "@/config/features";

export function FeaturesOverview() {
  return (
    <section className="section-shell relative bg-white/70">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 20%, rgba(232,90,28,0.08), transparent 28%), radial-gradient(circle at 88% 70%, rgba(59,155,232,0.1), transparent 26%)",
        }}
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Product capabilities"
            title="Powerful Communication. Simplified Collaboration."
            description="Explore the twelve core EMPAYRO Connect capabilities that help teams message, meet, share, and stay organized."
          />
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" stagger={0.08}>
          {features.map((feature) => (
            <StaggerItem key={feature.id}>
              <TiltCard className="group h-full p-5">
                <div className="flex items-start justify-between gap-3">
                  <motion.span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-lg"
                    style={{ backgroundColor: feature.accent }}
                    whileHover={{ rotate: -8, scale: 1.08 }}
                  >
                    {feature.number}
                  </motion.span>
                  <Link
                    href={feature.href}
                    className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary opacity-0 transition group-hover:opacity-100"
                    aria-label={`Explore ${feature.title}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.summary}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {feature.points.slice(0, 4).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-navy/80"
                    >
                      <span
                        className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: feature.accent }}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
