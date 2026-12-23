import { KeyRound, Lock, ShieldCheck, Smartphone } from "lucide-react";
import { Demo } from "@/components/features/demos";
import { CTASection } from "@/components/home/CTASection";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { E2E_RELEASED } from "@/config/release";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Security – Encrypted Business Chat & Calls",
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
  ...(E2E_RELEASED
    ? [
        {
          title: "End-to-end encryption",
          description:
            "In direct and group chats, messages, files, and calls are encrypted on your device, and only the people in the chat can open them. Connect and your company's admins cannot. Chats switch to end-to-end encryption once everyone in them uses a supported app version. Reactions, polls, and scheduled meetings are protected in transit but are not end-to-end encrypted.",
        },
        {
          title: "Encrypted chat backup",
          description:
            "Your backup is locked with a password or a 64-digit key that only you know, so you can restore your messages on a new device without giving anyone else access to them.",
        },
      ]
    : []),
  {
    title: "AES-256-GCM message encryption",
    description:
      "Message content and shared URLs are encrypted at rest with AES-256-GCM before they are stored, and every connection between your apps and Connect is encrypted in transit.",
  },
  {
    title: "Two-factor authentication & sign-in PIN",
    description:
      "Protect accounts with two-factor authentication, lock the desktop app with a 6-digit PIN, and review signed-in devices or sign them out at any time.",
  },
  {
    title: "Device limits per platform",
    description:
      "Administrators can limit how many devices each member can be signed in on, per platform, to prevent account sharing.",
  },
  {
    title: "Multi-tenant database isolation",
    description:
      "Every organization’s messages, groups, call logs, meetings, and to-dos are stored in its own isolated database, which prevents one company from reaching another company’s data.",
  },
  {
    title: "Tenant-bound authentication",
    description:
      "Every session must be authenticated and is tied to your organization. Outside meeting guests confirm a one-time code sent to their email before joining.",
  },
  {
    title: "Platform & employee access control",
    description:
      "Administrators can allow or restrict each person's access on web, desktop, and mobile, and decide who can create or delete groups and invite outside guests.",
  },
  {
    title: "Message policies & view-once media",
    description:
      "Administrators set how long messages can be edited or deleted (from 30 minutes to 24 hours) and whether read receipts are shown. View-once media opens a single time and expires after 14 days.",
  },
  {
    title: "Encrypted media & file infrastructure",
    description:
      "Shared files are stored on AWS S3, while voice and video calls run over encrypted WebRTC connections powered by LiveKit.",
  },
  {
    title: "Mobile Chat Lock",
    description:
      "On iOS and Android, people can lock sensitive chats behind their device PIN or biometrics.",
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
                Enterprise security &amp; compliance enquiries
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
