"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { AlertTriangle, ArrowRight, CheckCircle2, Lock, Sparkles, XCircle } from "lucide-react";
import { CTASection } from "@/components/home/CTASection";
import { Aurora } from "@/components/motion/Aurora";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Demo } from "@/components/features/demos";
import { CapabilityShowcase } from "@/components/features/CapabilityShowcase";
import { SecureFlowVisual } from "@/components/features/SecureFlowVisual";
import { StableSwap } from "@/components/motion/StableSwap";
import { EverythingIncluded } from "@/components/features/EverythingIncluded";
import { HowItWorks } from "@/components/features/HowItWorks";
import { featureById, featureDetailPages, type FeatureDetailSlug } from "@/config/features";
import { featureFaqs } from "@/config/featureFaqs";
import { featureStories, type Story } from "@/config/featureStories";
import { FaqChat } from "@/components/ui/FaqChat";
import { cn } from "@/lib/utils";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
      <Sparkles className="h-3.5 w-3.5" /> {children}
    </span>
  );
}

function Hero({ story, title }: { story: Story; title: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -4]);

  return (
    <section ref={ref} className="relative overflow-hidden section-shell !pb-16">
      <Aurora />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <Reveal>
          {/* The eyebrow (the feature's name) is part of the h1, so the main heading names the topic. */}
          <h1>
            <Eyebrow>{title}</Eyebrow>
            <span className="heading-display mt-5 block text-4xl font-extrabold text-navy sm:text-6xl">
              {story.headline[0]} <span className="text-shimmer">{story.headline[1]}</span>
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{story.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="/contact">Book a live demo</MagneticButton>
            <MagneticButton href="/pricing" variant="light">
              See pricing
            </MagneticButton>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-2 gap-3">
            {story.facts.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="rounded-2xl border border-border bg-white/80 px-4 py-3 backdrop-blur"
              >
                <p className="heading-display text-xl font-extrabold text-orange-600">{f.value}</p>
                <p className="text-xs leading-snug text-muted">{f.label}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <motion.div style={reduce ? undefined : { y, rotate }} className="relative mx-auto w-full max-w-[600px] lg:ml-auto">
          <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-orange-500/30 via-amber-300/20 to-transparent blur-3xl" />
          <Reveal direction="none" delay={0.1} className="relative min-w-0">
            <Demo id={story.heroDemo} />
          </Reveal>
        </motion.div>
      </Container>
    </section>
  );
}

function Problems({ story }: { story: Story }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35, once: true });
  const [solved, setSolved] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched) return;
    const t = setTimeout(() => setSolved(true), 2600);
    return () => clearTimeout(t);
  }, [inView, touched]);

  return (
    <section className="section-shell relative bg-zinc-950 text-white">
      <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-300 uppercase">
            <AlertTriangle className="h-3.5 w-3.5" /> Real problems, solved in real time
          </span>
          <h2 className="heading-display mt-5 text-3xl font-bold sm:text-5xl">
            The everyday mess — <span className="text-shimmer">and how Connect fixes it.</span>
          </h2>
        </Reveal>

        <div className="mt-8 flex justify-center">
          <div role="group" aria-label="Compare" className="inline-flex rounded-full border border-white/10 bg-white/5 p-1">
            {[
              { v: false, label: "Without Connect" },
              { v: true, label: "With Connect" },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={solved === o.v}
                onClick={() => {
                  setTouched(true);
                  setSolved(o.v);
                }}
                className={cn(
                  "relative cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                  solved === o.v ? "text-white" : "text-zinc-400 hover:text-white",
                )}
              >
                {solved === o.v ? (
                  <motion.span
                    layoutId="problem-pill"
                    className={cn("absolute inset-0 -z-10 rounded-full", o.v ? "bg-gradient-to-r from-orange-500 to-amber-500" : "bg-red-500/80")}
                  />
                ) : null}
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="mt-10 grid gap-4 md:grid-cols-2">
          {story.problems.map((p, i) => (
            <motion.div
              key={p.issue}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={cn(
                "relative min-h-44 overflow-hidden rounded-3xl border p-6 transition-colors duration-500",
                solved ? "border-orange-500/40 bg-orange-500/[0.07]" : "border-red-500/25 bg-red-500/[0.05]",
              )}
            >
              {/* Both sides share one cell, so the card is always as tall as the longer side */}
              <StableSwap
                activeKey={solved ? "fix" : "issue"}
                on={{ opacity: 1, rotateX: 0, y: 0 }}
                off={{ opacity: 0, rotateX: solved ? 60 : -60, y: solved ? -12 : 12 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                items={[
                  {
                    key: "issue",
                    node: (
                      <>
                        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-red-300 uppercase">
                          <XCircle className="h-4 w-4" /> The problem
                        </p>
                        <p className="heading-display mt-3 text-xl font-bold">{p.issue}</p>
                        <p className="mt-2 text-sm text-zinc-400">{p.impact}</p>
                      </>
                    ),
                  },
                  {
                    key: "fix",
                    node: (
                      <>
                        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-orange-300 uppercase">
                          <CheckCircle2 className="h-4 w-4" /> With Connect
                        </p>
                        <p className="heading-display mt-3 text-xl font-bold">{p.fix}</p>
                        <p className="mt-2 text-sm text-zinc-500 line-through decoration-red-400/60">{p.issue}</p>
                      </>
                    ),
                  },
                ]}
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}


export function FeatureDetailView({ slug }: { slug: FeatureDetailSlug }) {
  const page = featureDetailPages[slug];
  const story = featureStories[slug];
  const pageFeatures = page.featureIds.map((id) => featureById[id]);
  // Exactly five curated questions per page
  const faqs = featureFaqs[slug].map((faq, index) => ({ id: `${slug}-faq-${index}`, ...faq }));

  return (
    <>
      <Hero story={story} title={page.title} />
      <Problems story={story} />
      <CapabilityShowcase story={story} />
      <HowItWorks story={story} />

      <EverythingIncluded features={pageFeatures} />

      {/* Security strip */}
      <section className="section-shell !pt-0">
        <Container>
          <div className="grid items-center gap-10 rounded-[2rem] border border-border bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-3.5 py-1 text-xs font-semibold tracking-[0.12em] text-white uppercase">
                <Lock className="h-3.5 w-3.5 text-orange-400" /> Encrypted &amp; isolated
              </span>
              <h2 className="heading-display mt-5 text-3xl font-bold text-navy">Secure by default, on every device.</h2>
              <p className="mt-3 text-muted">
                Messages travel over encrypted connections and their content is stored encrypted with AES-256-GCM.
                Each organization is isolated, and admins control 2FA, sign-in PINs, device limits, and which
                platforms members can use.
              </p>
              <Link href="/security" className="focus-ring mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:gap-2.5">
                Explore security <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <Reveal delay={0.1} direction="scale">
              <SecureFlowVisual />
            </Reveal>
          </div>
        </Container>
      </section>

      {faqs.length ? (
        <section className="section-shell relative overflow-hidden border-t border-line">
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse 40% 35% at 85% 45%, rgba(31,29,26,0.1), transparent 65%), radial-gradient(ellipse 35% 30% at 10% 60%, rgba(0,120,212,0.06), transparent 65%)" }} />
          <Container className="relative max-w-6xl">
            <FaqChat items={faqs} />
          </Container>
        </section>
      ) : null}

      <CTASection
        title={`See ${page.title} live in Empayro Connect`}
        description="Book a demo and we'll walk your team through it on a real workspace."
      />
    </>
  );
}
