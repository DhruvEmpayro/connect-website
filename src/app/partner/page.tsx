import { ArrowRight, BadgeIndianRupee, CheckCircle2, Clock3, Handshake, Headphones, Megaphone } from "lucide-react";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { PartnerSuiteVisual } from "@/components/partner/PartnerSuiteVisual";
import { PartnerTypes } from "@/components/partner/PartnerTypes";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { PARTNER_FAQS, PARTNER_HIGHLIGHTS } from "@/config/partner";
import { FaqChat } from "@/components/ui/FaqChat";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Partner Program – Refer & Resell EMPAYRO",
  description:
    "Join the EMPAYRO Partner Program: refer businesses, earn commission on collected revenue, and let our team handle demos, onboarding, and support.",
  path: "/partner",
  keywords: ["EMPAYRO partner program", "SaaS reseller program India", "HR software referral"],
});

const BENEFITS = [
  { icon: BadgeIndianRupee, title: PARTNER_HIGHLIGHTS[0], text: "Earn commission on the collected revenue of every business you refer." },
  { icon: Headphones, title: PARTNER_HIGHLIGHTS[1], text: "Portal access, training material, and a partner team behind you." },
  { icon: Megaphone, title: PARTNER_HIGHLIGHTS[2], text: "Grow together with co-marketing as you move up partner tiers." },
  { icon: Clock3, title: PARTNER_HIGHLIGHTS[3], text: "Every application is reviewed within two working days." },
];

const faqs = PARTNER_FAQS.map((f, i) => ({ id: `partner-faq-${i}`, ...f }));

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
      {children}
    </span>
  );
}

export default function PartnerPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Partner Program", path: "/partner" }])} />
      {/* Hero */}
      <section className="relative overflow-hidden section-shell">
        <Aurora />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <Eyebrow>
                <Handshake className="h-3.5 w-3.5" /> Partner Program
              </Eyebrow>
              <h1 className="heading-display mt-5 text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">
                Join as an <span className="text-shimmer">EMPAYRO Partner</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                Welcome to the EMPAYRO Partner Program—unlock new opportunities, grow your business, and create
                lasting success with our integrated suite of innovative solutions.
              </p>
              <ul className="mt-7 grid max-w-xl gap-2.5 sm:grid-cols-2">
                {PARTNER_HIGHLIGHTS.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm font-medium text-navy">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-500" /> {h}
                  </li>
                ))}
              </ul>
              <a
                href="#partner-form"
                className="group focus-ring mt-9 inline-flex h-12 items-center gap-2 rounded-xl bg-zinc-900 px-6 text-sm font-semibold tracking-wide text-white shadow-[0_18px_40px_-18px_rgba(9,9,11,0.7)] transition hover:bg-zinc-800"
              >
                Become a partner today
                <ArrowRight className="h-4 w-4 text-orange-400 transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
            <Reveal delay={0.1} direction="scale">
              <PartnerSuiteVisual />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Who can partner */}
      <section className="section-shell bg-gradient-to-b from-white via-secondary/30 to-white">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Who it&apos;s for</Eyebrow>
            <h2 className="heading-display mt-4 text-3xl font-bold text-navy sm:text-4xl">
              Who can become <span className="text-shimmer">our partners?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Explore the diverse businesses and industries that can partner, grow, and succeed with EMPAYRO.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <PartnerTypes />
          </Reveal>
        </Container>
      </section>

      {/* Application */}
      <section id="partner-form" className="section-shell scroll-mt-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
            <div>
              <Reveal>
                <Eyebrow>Apply now</Eyebrow>
                <h2 className="heading-display mt-4 text-3xl font-bold text-navy sm:text-4xl">
                  Be an <span className="text-shimmer">EMPAYRO</span> referral partner!
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-muted">
                  Refer more. Earn more. Join us and start earning attractive commissions with zero investment.
                </p>
              </Reveal>
              <Stagger className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {BENEFITS.map(({ icon: Icon, title, text }) => (
                  <StaggerItem key={title}>
                    <div className="flex h-full gap-4 rounded-2xl border border-border bg-white/90 p-4 shadow-xs">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-semibold text-navy">{title}</h3>
                        <p className="mt-0.5 text-sm text-muted">{text}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            <Reveal delay={0.08} direction="scale">
              <div className="relative">
                <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-orange-400/25 via-amber-300/15 to-transparent blur-2xl" />
                <div className="glass-panel relative overflow-hidden rounded-[2rem] bg-white/95 p-6 sm:p-9">
                  <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />
                  <h2 className="heading-display text-2xl font-bold text-navy">Partner application</h2>
                  <p className="mt-1.5 mb-7 text-sm text-muted">Fields marked * are required. Joining is free.</p>
                  <PartnerForm />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="section-shell relative overflow-hidden bg-white/70">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(ellipse 40% 35% at 85% 45%, rgba(249,115,22,0.1), transparent 65%), radial-gradient(ellipse 35% 30% at 10% 60%, rgba(0,120,212,0.06), transparent 65%)" }} />
        <Container className="relative max-w-6xl">
          <FaqChat items={faqs} />
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="section-shell !pt-0">
        <Container>
          <Reveal direction="scale">
            <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-b from-zinc-900 to-[#09090b] px-6 py-14 text-center text-white sm:px-10 sm:py-16">
              <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-500/25 blur-3xl" />
              <h2 className="heading-display relative text-3xl font-bold sm:text-4xl">Ready to start referring?</h2>
              <p className="relative mx-auto mt-3 max-w-xl text-zinc-400">
                Apply in under five minutes. Our partner team reviews every application within two working days and
                sends your referral link.
              </p>
              <ul className="relative mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-2">
                {PARTNER_HIGHLIGHTS.map((h) => (
                  <li key={h} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200">
                    <CheckCircle2 className="h-3.5 w-3.5 text-orange-400" /> {h}
                  </li>
                ))}
              </ul>
              <a
                href="#partner-form"
                className="group relative mt-9 inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-7 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgba(249,115,22,0.9)] transition hover:brightness-105"
              >
                Become a partner today
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
