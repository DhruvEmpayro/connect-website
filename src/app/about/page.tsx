import {
  Award,
  BadgeCheck,
  ClipboardList,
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
  TrendingUp,
  UserSearch,
  MessagesSquare,
} from "lucide-react";
import { CTASection } from "@/components/home/CTASection";
import { Demo } from "@/components/features/demos";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us – Secure Workplace Communication by EMPAYRO",
  description:
    "Why we built EMPAYRO Connect: one secure, company-owned workspace for team chat, calls, meetings, and files — made in India by Exalron LLP, provider of EMPAYRO.",
  path: "/about",
  keywords: ["about EMPAYRO Connect", "Exalron LLP", "made in India business chat"],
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

const FAMILY = [
  { icon: Users, name: "HRMS", text: "Employees, attendance, leave, onboarding" },
  { icon: Wallet, name: "Payroll", text: "Compliant, automated salary processing" },
  { icon: ClipboardList, name: "Projects", text: "Plan projects, assign and track tasks" },
  { icon: TrendingUp, name: "Performance", text: "Goals, reviews, team performance" },
  { icon: Package, name: "Assets", text: "Ownership, maintenance, lifecycle" },
  { icon: UserSearch, name: "Hiring", text: "Tracking, scheduling, workflows" },
];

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
      <section className="relative overflow-hidden section-shell">
        <Aurora />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
              About EMPAYRO Connect
            </span>
            <h1 className="heading-display mt-5 text-4xl font-extrabold text-navy sm:text-6xl">
              Building better ways to <span className="text-shimmer">work together.</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              EMPAYRO Connect is a professional communication and collaboration platform that keeps messaging,
              calls, meetings, files, and everyday follow-ups in one secure, company-owned workspace.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["DPIIT recognised", "ISO 9001:2015", "ISO 27001"].map((b) => (
                <span key={b} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-navy">
                  <BadgeCheck className="h-3.5 w-3.5 text-orange-500" /> {b}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal direction="scale" delay={0.1}>
            <Demo id="chat" />
          </Reveal>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="section-shell !pt-0">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-zinc-950 p-8 text-white sm:p-10">
                <div aria-hidden className="absolute -top-16 -right-10 h-52 w-52 rounded-full bg-orange-500/30 blur-3xl" />
                <Target className="relative h-8 w-8 text-orange-400" />
                <h2 className="heading-display relative mt-5 text-2xl font-bold">Our mission</h2>
                <p className="relative mt-3 leading-relaxed text-zinc-300">
                  Help organizations communicate with clarity by unifying conversations, collaboration, and shared work
                  in one professional, secure platform.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-500 to-amber-400 p-8 text-white sm:p-10">
                <div aria-hidden className="absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-white/25 blur-3xl" />
                <Eye className="relative h-8 w-8" />
                <h2 className="heading-display relative mt-5 text-2xl font-bold">Our vision</h2>
                <p className="relative mt-3 leading-relaxed text-white/90">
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
                  <MessagesSquare className="h-6 w-6" />
                  <p className="mt-3 font-bold">Connect</p>
                  <p className="text-xs text-white/85">Chat, calls, meetings</p>
                </div>
              </StaggerItem>
              {FAMILY.map(({ icon: Icon, name, text }) => (
                <StaggerItem key={name} direction="scale">
                  <div className="h-full rounded-3xl border border-border bg-white p-5 transition-all hover:border-orange-300">
                    <Icon className="h-6 w-6 text-zinc-600" />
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
        description="Book a demo to see how EMPAYRO Connect supports your team's messaging, meetings, and collaboration."
      />
    </>
  );
}
