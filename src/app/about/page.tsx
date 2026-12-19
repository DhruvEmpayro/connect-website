import {
  Award,
  ChartLine,
  ClipboardCheck,
  Compass,
  Eye,
  HeartHandshake,
  Layers,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
  Wallet,
  Package,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { connectMarkUrl, hiringMarkUrl } from "@/config/brandLogos";
import { AboutHero } from "@/components/about/AboutHero";
import { CTASection } from "@/components/home/CTASection";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us – Secure Workplace Communication by EMPAYRO",
  description:
    "Why we built Empayro Connect: one secure, company-owned workspace for team chat, calls, meetings, and files — made in India by Exalron LLP, provider of EMPAYRO.",
  path: "/about",
  keywords: ["about Empayro Connect", "Exalron LLP", "made in India business chat"],
});

const PROBLEMS = [
  { before: "Work chat on personal apps", after: "A company-owned workspace" },
  { before: "Five tools for one conversation", after: "Chat, calls, meetings & files together" },
  { before: "Decisions lost in scroll", after: "Threads, pins, reminders & search" },
  { before: "No control when people leave", after: "Admin-governed access on every device" },
];

const VALUES = [
  { icon: Lightbulb, title: "Clarity", text: "Communication should reduce friction, not add another disconnected tool." },
  { icon: Users, title: "Connection", text: "Teams do their best work when conversations, meetings, and files share one context." },
  { icon: ShieldCheck, title: "Responsibility", text: "Company data belongs to the company — encrypted, isolated, and governed by admins." },
  { icon: Target, title: "Usefulness", text: "Every feature must help people communicate faster and follow through." },
  { icon: HeartHandshake, title: "Partnership", text: "We onboard alongside our customers and build from their feedback." },
  { icon: Compass, title: "Craft", text: "Fast, polished, delightful apps on every platform your team uses." },
];

/** Product colours match the empayro.com Products menu. */
const FAMILY = [
  { icon: Users, from: "#0078D4", to: "#4DA2E8", name: "HRMS", text: "Employees, attendance, leave, onboarding" },
  { icon: Wallet, from: "#059669", to: "#34D399", name: "Payroll", text: "Compliant, automated salary processing" },
  { icon: ClipboardCheck, from: "#EA580C", to: "#FB923C", name: "Projects", text: "Plan projects, assign and track tasks" },
  { icon: ChartLine, from: "#4F46E5", to: "#818CF8", name: "Performance", text: "Goals, reviews, team performance" },
  { icon: Package, from: "#7C3AED", to: "#A78BFA", name: "Assets", text: "Ownership, maintenance, lifecycle" },
  { logo: hiringMarkUrl, name: "Hiring", text: "Tracking, scheduling, workflows" },
];

function ProductMark({ logo, icon: Icon, from, to }: { logo?: string; icon?: LucideIcon; from?: string; to?: string }) {
  if (logo) {
    return (
      <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white p-1.5 shadow-xs">
        <Image src={logo} alt="" width={40} height={40} className="h-full w-full object-contain" />
      </span>
    );
  }
  return (
    <span
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
      style={{ background: `linear-gradient(145deg, ${from} 0%, ${to} 100%)` }}
    >
      {Icon ? <Icon className="h-5 w-5" /> : null}
    </span>
  );
}

const JOURNEY = [
  { title: "The problem", text: "Growing teams were running work on personal chat apps, email threads, and separate meeting tools — with no ownership of company conversations." },
  { title: "The idea", text: "Build communication into the EMPAYRO platform so the same workspace that manages people also connects them." },
  { title: "The product", text: "Connect launched with messaging, threads, polls, broadcasts, calls, meetings, files, reminders, and to-dos across web, desktop, and mobile." },
  { title: "What's next", text: "Deeper AI assistance, smarter workflows, and tighter integration with every EMPAYRO module." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      <AboutHero />

      {/* Mission & vision */}
      <section className="section-shell !pt-0">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="group relative h-full overflow-hidden rounded-[2rem] border border-orange-200 bg-white p-8 shadow-[0_10px_30px_-18px_rgba(249,115,22,0.45)] transition-all duration-300 hover:border-orange-400 hover:shadow-[0_18px_40px_-18px_rgba(249,115,22,0.5)] sm:p-10">
                <div aria-hidden className="absolute -top-16 -right-10 h-52 w-52 rounded-full bg-orange-100/70 blur-3xl" />
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 ring-1 ring-orange-100">
                  <Target className="h-6 w-6" />
                </span>
                <h2 className="heading-display relative mt-5 text-2xl font-bold text-navy">Our mission</h2>
                <p className="relative mt-3 leading-relaxed text-slate-600">
                  Help organizations communicate with clarity by unifying conversations, collaboration, and shared work
                  in one professional, secure platform.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="group relative h-full overflow-hidden rounded-[2rem] border border-orange-200 bg-white p-8 shadow-[0_10px_30px_-18px_rgba(249,115,22,0.45)] transition-all duration-300 hover:border-orange-400 hover:shadow-[0_18px_40px_-18px_rgba(249,115,22,0.5)] sm:p-10">
                <div aria-hidden className="absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-amber-100/70 blur-3xl" />
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 ring-1 ring-orange-100">
                  <Eye className="h-6 w-6" />
                </span>
                <h2 className="heading-display relative mt-5 text-2xl font-bold text-navy">Our vision</h2>
                <p className="relative mt-3 leading-relaxed text-slate-600">
                  A workplace where every team moves from message to meeting to decision without losing context — or
                  switching between fragmented tools.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Why we built it */}
      <section className="section-shell bg-white/70">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold tracking-[0.14em] text-orange-500 uppercase">Why Connect exists</span>
            <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">We built the workspace we wanted to use.</h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
            {PROBLEMS.map((p) => (
              <StaggerItem key={p.before}>
                <div className="group flex items-center gap-4 rounded-3xl border border-border bg-white p-5 transition-all duration-300 hover:border-orange-300 hover:shadow-[var(--shadow-soft)]">
                  <span className="flex-1 text-sm text-zinc-400 line-through decoration-red-400/60">{p.before}</span>
                  <span className="text-orange-500 transition-transform duration-300 group-hover:translate-x-1">→</span>
                  <span className="flex-1 font-semibold text-navy">{p.after}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Journey */}
      <section className="section-shell">
        <Container className="max-w-4xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold tracking-[0.14em] text-orange-500 uppercase">Our journey</span>
            <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-4xl">From a problem to a platform.</h2>
          </Reveal>
          <div className="relative mt-12">
            <div aria-hidden className="absolute top-2 bottom-2 left-[19px] w-0.5 bg-gradient-to-b from-orange-500 via-amber-400 to-transparent sm:left-1/2" />
            <Stagger className="space-y-10">
              {JOURNEY.map((j, i) => (
                <StaggerItem key={j.title}>
                  <div className={`relative flex gap-6 sm:w-1/2 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:flex-row-reverse sm:pr-10 sm:text-right"}`}>
                    <span
                      className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-sm font-bold text-white shadow-[0_10px_25px_-10px_rgba(249,115,22,0.8)] sm:absolute sm:top-0 ${i % 2 ? "sm:-left-5" : "sm:-right-5"}`}
                    >
                      {i + 1}
                    </span>
                    <div className="rounded-3xl border border-border bg-white p-6">
                      <h3 className="font-semibold text-navy">{j.title}</h3>
                      <p className="mt-2 text-sm text-muted">{j.text}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="section-shell relative bg-zinc-950 text-white">
        <div aria-hidden className="stage-grid pointer-events-none absolute inset-0" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.14em] text-orange-300 uppercase">What we believe</span>
            <h2 className="heading-display mt-3 text-3xl font-bold sm:text-5xl">Values we ship with.</h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-orange-300 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm text-zinc-400">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* EMPAYRO family */}
      <section className="section-shell">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-orange-500 uppercase">
                <Layers className="h-4 w-4" /> The EMPAYRO platform
              </span>
              <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
                Connect is the communication layer of EMPAYRO.
              </h2>
              <p className="mt-4 text-muted">
                EMPAYRO is a complete business platform. Connect plugs into it, so the workspace that manages your people,
                payroll, and projects also keeps them talking. Organization owners manage Connect plans, feature access,
                and platforms from Empayro Business.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                <Award className="h-4 w-4 text-orange-500" /> Use Connect on its own, or alongside any EMPAYRO module.
              </p>
            </Reveal>
            <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StaggerItem direction="scale">
                <div className="flex h-full flex-col justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-400 p-5 text-white">
                  <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                    <Image src={connectMarkUrl} alt="" width={40} height={40} className="h-full w-full object-contain" />
                  </span>
                  <p className="mt-3 font-bold">Connect</p>
                  <p className="text-xs text-white/85">Chat, calls, meetings</p>
                </div>
              </StaggerItem>
              {FAMILY.map(({ name, text, ...mark }) => (
                <StaggerItem key={name} direction="scale">
                  <div className="h-full rounded-3xl border border-border bg-white p-5 transition-all hover:border-orange-300">
                    <ProductMark {...mark} />
                    <p className="mt-3 font-semibold text-navy">{name}</p>
                    <p className="text-xs text-muted">{text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      <CTASection
        title="Build clearer communication with Connect"
        description="Book a demo to see how Empayro Connect supports your team's messaging, meetings, and collaboration."
      />
    </>
  );
}
