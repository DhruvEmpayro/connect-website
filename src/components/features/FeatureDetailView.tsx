"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { AlertTriangle, ArrowRight, CheckCircle2, Lock, Sparkles, XCircle } from "lucide-react";
import { CTASection } from "@/components/home/CTASection";
import { Aurora } from "@/components/motion/Aurora";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Demo } from "@/components/features/demos";
import { CapabilityShowcase } from "@/components/features/CapabilityShowcase";
import { StableSwap } from "@/components/motion/StableSwap";
import { EverythingIncluded } from "@/components/features/EverythingIncluded";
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
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <Eyebrow>{title}</Eyebrow>
          <h1 className="heading-display mt-5 text-4xl font-extrabold text-navy sm:text-6xl">
            {story.headline[0]} <span className="text-shimmer">{story.headline[1]}</span>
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

        <motion.div style={reduce ? undefined : { y, rotate }} className="relative">
          <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-orange-500/30 via-amber-300/20 to-transparent blur-3xl" />
          <Reveal direction="scale" delay={0.1} className="relative">
            <Demo id={story.heroDemo} />
          </Reveal>
          <motion.div
            aria-hidden
            className="absolute -top-5 -left-5 hidden animate-float-y items-center gap-2 rounded-2xl border border-border bg-white px-3.5 py-2 text-xs font-semibold text-navy shadow-[var(--shadow-lift)] sm:flex"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Live product preview
          </motion.div>
          <motion.div
            aria-hidden
            className="absolute -right-4 -bottom-5 hidden items-center gap-2 rounded-2xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-[var(--shadow-lift)] [animation-delay:1.5s] sm:flex animate-float-y"
          >
            <Lock className="h-3.5 w-3.5 text-orange-400" /> AES-256 encrypted
          </motion.div>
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


function Flow({ story }: { story: Story }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section className="section-shell bg-white/70">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="heading-display mt-5 text-3xl font-bold text-navy sm:text-4xl">From first message to done.</h2>
        </Reveal>
        <div ref={ref} className="relative mt-14">
          <div aria-hidden className="absolute top-6 right-[12%] left-[12%] hidden h-0.5 bg-zinc-200 md:block">
            <motion.div style={{ scaleX }} className="h-full origin-left bg-gradient-to-r from-orange-500 to-amber-400" />
          </div>
          <Stagger className="grid gap-8 md:grid-cols-4">
            {story.flow.map((f, i) => (
              <StaggerItem key={f.title}>
                <div className="relative text-center">
                  <span className="relative z-10 mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-orange-500 to-amber-400 font-bold text-white shadow-[0_10px_25px_-10px_rgba(249,115,22,0.8)]">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-semibold text-navy">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{f.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

export function FeatureDetailView({ slug }: { slug: FeatureDetailSlug }) {
  const page = featureDetailPages[slug];
  const story = featureStories[slug];
  const pageFeatures = page.featureIds.map((id) => featureById[id]);
  const related = Array.from(new Set(pageFeatures.flatMap((f) => f.related)))
    .filter((id) => !page.featureIds.includes(id))
    .map((id) => featureById[id])
    .filter((f) => f.href !== `/features/${slug}`)
    .slice(0, 3);
  const useCases = pageFeatures.flatMap((f) => f.useCases).slice(0, 3);
  // Exactly five curated questions per page
  const faqs = featureFaqs[slug].map((faq, index) => ({ id: `${slug}-faq-${index}`, ...faq }));

  return (
    <>
      <Hero story={story} title={page.title} />
      <Problems story={story} />
      <CapabilityShowcase story={story} />
      <Flow story={story} />

      <EverythingIncluded features={pageFeatures} />

      {/* Security strip */}
      <section className="section-shell !pt-0">
        <Container>
          <div className="grid items-center gap-10 rounded-[2rem] border border-border bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6 sm:p-10 lg:grid-cols-2">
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
              <Demo id="encryption" />
            </Reveal>
          </div>
        </Container>
      </section>

      {useCases.length ? (
        <section className="section-shell bg-white/70">
          <Container>
            <Reveal>
              <h2 className="heading-display text-3xl font-bold text-navy sm:text-4xl">Real-world use cases</h2>
            </Reveal>
            <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
              {useCases.map((u, i) => (
                <StaggerItem key={u.title}>
                  <div className="relative h-full overflow-hidden rounded-3xl bg-zinc-950 p-6 text-white">
                    <span aria-hidden className="heading-display absolute -top-4 -right-2 text-8xl font-extrabold text-white/5">{i + 1}</span>
                    <h3 className="relative text-lg font-semibold">{u.title}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-zinc-400">{u.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>
      ) : null}

      {related.length ? (
        <section className="section-shell">
          <Container>
            <Reveal>
              <h2 className="heading-display text-3xl font-bold text-navy">Explore related features</h2>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((feature) => (
                <Link
                  key={feature.id}
                  href={feature.href}
                  className="group focus-ring rounded-3xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300"
                >
                  <h3 className="font-semibold text-navy">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted">{feature.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange-600">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {faqs.length ? (
        <section className="section-shell relative overflow-hidden bg-white/70">
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse 40% 35% at 85% 45%, rgba(249,115,22,0.1), transparent 65%), radial-gradient(ellipse 35% 30% at 10% 60%, rgba(0,120,212,0.06), transparent 65%)" }} />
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
