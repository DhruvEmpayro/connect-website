import { KeyRound, Lock, ShieldCheck, Smartphone } from "lucide-react";
import { Demo } from "@/components/features/demos";
import { CTASection } from "@/components/home/CTASection";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Security – Encrypted, Tenant-Isolated Business Chat",
  description:
    "How Empayro Connect protects your conversations: AES-256-GCM encryption, encrypted calls, tenant-isolated databases, 2FA, device limits, and admin controls.",
  path: "/security",
  keywords: ["secure business chat", "encrypted team messaging", "enterprise chat security"],
});

const pillars = [
  { icon: Lock, title: "Encrypted in transit", text: "Chat runs over encrypted connections; calls use encrypted WebRTC media." },
  { icon: KeyRound, title: "Encrypted at rest", text: "Message text and links are stored encrypted with AES-256-GCM." },
  { icon: ShieldCheck, title: "Isolated per company", text: "Each organization's data lives in its own tenant database." },
  { icon: Smartphone, title: "Locked-down sign-in", text: "2FA, desktop PIN, device limits, and signed-in device control." },
];

const topics = [
  {
    title: "AES-256-GCM message encryption",
    description:
      "Message content and shared URLs are encrypted at rest with AES-256-GCM before they are stored, and every connection between your apps and Connect is encrypted in transit.",
  },
  {
    title: "Two-factor authentication & sign-in PIN",
    description:
      "Protect accounts with two-factor authentication, lock the desktop app with a 6-digit sign-in PIN, and review or sign out of active devices at any time.",
  },
  {
    title: "Device limits per platform",
    description:
      "Administrators can cap how many devices each member may be signed in on, per platform, to stop uncontrolled account sharing.",
  },
  {
    title: "Multi-tenant database isolation",
    description:
      "Every organization’s Connect messages, channels, call logs, meetings, and tasks are stored in its own isolated tenant database—preventing cross-company data access.",
  },
  {
    title: "Tenant-bound authentication",
    description:
      "Access requires an authenticated Empayro Connect session bound to your organization tenant. External meeting guests verify their identity via email OTP before joining.",
  },
  {
    title: "Platform & employee access control",
    description:
      "Administrators can allow or restrict employee Connect access across web, desktop, and mobile platforms, as well as manage group membership and broadcast permissions.",
  },
  {
    title: "Org governance & retention controls",
    description:
      "Organizations can configure message edit/delete time windows (0.5 to 24 hours), read-receipt policies, view-once media expiration, and automated chat history retention.",
  },
  {
    title: "Encrypted media & file infrastructure",
    description:
      "Shared files and media attachments are stored using AWS S3, while live voice and video calls run over encrypted WebRTC media rooms powered by LiveKit.",
  },
  {
    title: "Mobile Chat Lock",
    description:
      "On iOS and Android apps, users can lock sensitive conversations behind their device PIN or biometric authentication.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Security", path: "/security" }])} />
      <section className="relative overflow-hidden section-shell">
        <Aurora />
        <Container className="relative grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
              <Lock className="h-3.5 w-3.5" /> Encrypted &amp; isolated
            </span>
            <h1 className="heading-display mt-5 text-4xl font-extrabold text-navy sm:text-6xl">
              Your conversations, <span className="text-shimmer">encrypted and under your control.</span>
            </h1>
            <p className="mt-5 text-lg text-muted">
              Empayro Connect keeps company conversations, calls, and files encrypted in transit and at rest, inside a
              tenant-isolated, admin-governed workspace — not scattered across personal messaging apps.
            </p>
          </Reveal>
          <Reveal direction="scale" delay={0.1}>
            <Demo id="encryption" />
          </Reveal>
        </Container>
      </section>

      <section className="section-shell !pt-0">
        <Container>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-3xl bg-zinc-950 p-6 text-white">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-semibold">{title}</h2>
                  <p className="mt-1.5 text-sm text-zinc-400">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="section-shell !pt-0">
        <Container>
          <Stagger className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {topics.map((topic) => (
              <StaggerItem key={topic.title}>
                <Card className="h-full p-5">
                  <h2 className="text-lg font-semibold text-navy">{topic.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {topic.description}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-10">
            <Card className="border-orange-200 bg-orange-50/70 p-5">
              <h2 className="text-base font-semibold text-navy">
                Enterprise security &amp; compliance inquiries
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                EMPAYRO operates under DPIIT recognition and ISO 9001:2015 / ISO
                27001 standards. For security questionnaires or enterprise rollout
                reviews, contact{" "}
                <a
                  href="mailto:sales@empayro.com"
                  className="font-semibold text-orange-600 underline-offset-2 hover:underline"
                >
                  sales@empayro.com
                </a>
                .
              </p>
            </Card>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Have security questions for your rollout?"
        description="Contact our team to discuss how Empayro Connect fits your organization’s communication and governance requirements."
      />
    </>
  );
}
