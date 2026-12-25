import type { ReactNode } from "react";
import { Building2, Clock3, Database, Eye, FileLock2, Fingerprint, KeyRound, Laptop, Lock, type LucideIcon, MessageSquareLock, MonitorSmartphone, Phone, ShieldCheck, Smartphone, TimerReset, UserCheck, UsersRound } from "lucide-react";
import { CTABox } from "@/components/ui/CTABox";
import { Reveal } from "@/components/motion/Reveal";
import { MessageJourney } from "@/components/security/MessageJourney";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CHAT_RETENTION_RELEASED, E2E_ANSWER, E2E_RELEASED } from "@/config/release";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Security – Encrypted Business Chat & Calls",
  description:
    "How Empayro Connect protects your conversations: AES-256-GCM encryption, encrypted calls, a separate database per company, 2FA, device limits, and admin controls.",
  path: "/security",
  keywords: ["secure business chat", "encrypted team messaging", "enterprise chat security"],
});

type Point = { icon: LucideIcon; title: string; text: string };

/** Every point is checked against the Connect backend and apps. Keep it that way when you add one. */
const GROUPS: { title: string; text: string; points: Point[] }[] = [
  {
    title: "Your data",
    text: "How messages, files, and calls are kept.",
    points: [
      { icon: Database, title: "One company, one database", text: "Your messages, groups, meetings, and call history are stored apart from every other company’s." },
      { icon: MessageSquareLock, title: "Messages and links", text: "Message text and shared links are encrypted with AES-256-GCM before they are saved." },
      { icon: FileLock2, title: "Files", text: "Files are stored on AWS S3 in Mumbai, India. Connect checks that you belong to the chat before it opens one." },
      { icon: Phone, title: "Calls", text: "Voice, video, and screen sharing run over encrypted WebRTC. Connect does not record your calls." },
      { icon: Eye, title: "View once", text: "Each person can open the photo, video, or audio one time. It is deleted after everyone has seen it, or after 14 days." },
      ...(CHAT_RETENTION_RELEASED ? [{ icon: TimerReset, title: "90-day history", text: "Messages, their files, and call history are deleted for good after 90 days." }] : []),
      ...(E2E_RELEASED ? [{ icon: Lock, title: "End-to-end encryption", text: E2E_ANSWER.replace(/^Yes\. /, "") }] : []),
    ],
  },
  {
    title: "Your account",
    text: "How we make sure it is really you.",
    points: [
      { icon: ShieldCheck, title: "Two-factor sign-in", text: "Add a code from an authenticator app to your password. You also get backup codes in case you lose your phone." },
      { icon: KeyRound, title: "Desktop PIN", text: "Open the desktop app with a 6-digit PIN. After five wrong tries, that device needs your password again." },
      { icon: Laptop, title: "Signed-in devices", text: "See every device that uses your account, and sign out any of them from Settings." },
      { icon: Fingerprint, title: "Chat Lock", text: "On iOS and Android, keep private chats behind your device PIN, fingerprint, or face." },
      { icon: Clock3, title: "Limits on guessing", text: "Sign-in and code attempts are limited, so nobody can keep trying passwords." },
    ],
  },
  {
    title: "Your company’s rules",
    text: "What your administrators decide.",
    points: [
      { icon: MonitorSmartphone, title: "Where people can sign in", text: "Allow or block web, desktop, and mobile for each person." },
      { icon: Smartphone, title: "How many devices", text: "Set a device limit for each platform, so accounts are not shared." },
      { icon: UsersRound, title: "Groups and guests", text: "Choose who can create or delete groups, and who can invite people from outside." },
      { icon: UserCheck, title: "Verified meeting guests", text: "Guests confirm their email with a code that works for 10 minutes. Then they wait until the host starts the meeting." },
      { icon: TimerReset, title: "Editing and deleting", text: "Set how long a sent message can be changed, from 30 minutes to 24 hours, and turn read receipts on or off." },
      { icon: Building2, title: "Two-factor for everyone", text: "Require it for the whole company, and choose how long a trusted device can skip the code." },
    ],
  },
];

const link = "font-semibold text-[#17607f] underline-offset-4 hover:underline";

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Security", path: "/security" }])} />
      <section className="section-shell !pb-0">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <Eyebrow icon={Lock}>Security</Eyebrow>
            <h1 className="heading-display mt-4 text-4xl font-bold text-balance text-navy sm:text-6xl">Your conversations, encrypted and under your control.</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-balance text-muted">Follow one message from Riya to Arjun, and see what protects it on the way.</p>
          </Reveal>
        </Container>
      </section>

      <MessageJourney />

      <section className="section-shell border-t border-line">
        <Container className="max-w-6xl divide-y divide-border">
          {GROUPS.map(({ title, text, points }) => (
            <div key={title} className="grid gap-8 py-14 first:pt-0 last:pb-0 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 className="heading-display text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
                <p className="mt-2 text-muted">{text}</p>
              </div>
              <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
                {points.map(({ icon: Icon, title: name, text: detail }) => (
                  <li key={name}>
                    <Reveal>
                      <Icon className="h-6 w-6 text-[#17607f]" strokeWidth={1.8} aria-hidden />
                      <h3 className="mt-3 text-lg font-bold text-navy">{name}</h3>
                      <p className="mt-1 leading-relaxed text-muted">{detail}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      <section className="section-shell border-t border-line">
        <Container className="max-w-6xl">
          <Reveal className="grid gap-10 lg:grid-cols-3 lg:gap-16">
            <Answer title="Can Connect read our messages?">
              {E2E_RELEASED
                ? E2E_ANSWER.replace(/^Yes\. /, "")
                : "Connect’s servers hold the keys, because they open messages to deliver them, show notifications, and improve text when you ask. We do not use your messages for advertising or sell them."}
            </Answer>
            <Answer title="Are you certified?">
              EMPAYRO is recognized by DPIIT and holds ISO 9001:2015 and ISO 27001 certification. For certificates or a security questionnaire, email{" "}
              <a href={`mailto:${siteConfig.email}`} className={link}>
                {siteConfig.email}
              </a>
              .
            </Answer>
            <Answer title="Found a security problem?">
              Tell us at{" "}
              <a href={`mailto:${siteConfig.email}?subject=Security%20report`} className={link}>
                {siteConfig.email}
              </a>{" "}
              with the steps to repeat it. Please do not open other people’s data or share the problem before we fix it.
            </Answer>
          </Reveal>
        </Container>
      </section>

      <CTABox
        title="Have security questions for your rollout?"
        description="Contact our team to discuss how Empayro Connect fits your organization’s communication and governance requirements."
        action={{ label: "Talk to our team", href: "/contact" }}
      />
    </>
  );
}

const Answer = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h2 className="text-xl font-bold text-navy">{title}</h2>
    <p className="mt-2 leading-relaxed text-muted">{children}</p>
  </div>
);
