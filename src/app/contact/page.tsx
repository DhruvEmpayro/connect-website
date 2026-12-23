import { CalendarCheck2, Headphones, Mail, PhoneCall, Rocket, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Sales & Book a Free Demo",
  description:
    "Talk to the Empayro Connect team: book a free personalized demo, ask about pricing, or plan a secure team chat and video meeting rollout for your company.",
  path: "/contact",
  keywords: ["Empayro Connect demo", "business chat demo", "contact EMPAYRO"],
});

const STEPS = [
  { icon: Mail, title: "Instant confirmation", text: "You get a confirmation email the moment you submit." },
  { icon: PhoneCall, title: "A specialist reaches out", text: "Our team reviews your needs and contacts you within 1–2 business days." },
  { icon: CalendarCheck2, title: "A live demo, tailored to you", text: "We walk through Connect on your preferred date and time." },
  { icon: Rocket, title: "Go live with your team", text: "Bulk invites, admin setup, and guided onboarding." },
];

export default function ContactPage() {
  return (
    <>
    <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }])} />
    <section className="relative overflow-hidden section-shell">
      <Aurora />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
                <Headphones className="h-3.5 w-3.5" /> We&apos;re here to help
              </span>
              <h1 className="heading-display mt-5 text-4xl font-bold text-navy sm:text-5xl">
                Let&apos;s get your team <span className="text-shimmer">connected.</span>
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Share a few details and pick a slot. Our team will show you how Connect brings chat, calls,
                meetings, and files into one secure workspace.
              </p>
            </Reveal>

            <Stagger className="relative mt-10 space-y-6">
              <div aria-hidden className="absolute top-3 bottom-3 left-[21px] w-px bg-gradient-to-b from-orange-400 via-amber-300 to-transparent" />
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <StaggerItem key={title}>
                  <div className="relative flex gap-4">
                    <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-orange-200 bg-white text-orange-600 shadow-[var(--shadow-soft)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-orange-500 uppercase">Step {i + 1}</p>
                      <h2 className="font-semibold text-navy">{title}</h2>
                      <p className="mt-0.5 text-sm text-muted">{text}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1} className="mt-10 rounded-3xl bg-zinc-950 p-6 text-white">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck className="h-4 w-4 text-orange-400" /> Prefer email?
              </p>
              <a href="mailto:sales@empayro.com" className="heading-display mt-2 block text-2xl font-bold hover:text-orange-300">
                sales@empayro.com
              </a>
              <p className="mt-2 text-xs text-zinc-400">Product questions, pricing, partnerships, or rollout planning.</p>
            </Reveal>
          </div>

          <Reveal delay={0.08} direction="scale">
            <div className="relative">
              <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-orange-400/25 via-amber-300/15 to-transparent blur-2xl" />
              <div className="glass-panel relative overflow-hidden rounded-[2rem] bg-white/95 p-6 sm:p-9">
                <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />
                <h2 className="heading-display text-2xl font-bold text-navy">Book a demo or ask us anything</h2>
                <p className="mt-1.5 mb-7 text-sm text-muted">Fields marked * are required.</p>
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
    </>
  );
}
