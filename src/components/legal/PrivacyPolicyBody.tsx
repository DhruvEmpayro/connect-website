/*
 * Empayro Connect Privacy Policy. Layout follows the EMPAYRO website policy
 * (empayro.com/privacy-policy); the text covers Connect: its website, its web,
 * desktop and mobile apps, workspace content, calls, meetings and guests.
 */
import Link from "next/link";
import {
  BellRing,
  Database,
  Fingerprint,
  Globe,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  MonitorSmartphone,
  Shield,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export const PRIVACY_SECTIONS = [
  { id: "intro", num: "01", title: "Introduction & Scope" },
  { id: "roles", num: "02", title: "Who Is Responsible for Your Data" },
  { id: "data-we-collect", num: "03", title: "Information We Collect" },
  { id: "purposes", num: "04", title: "How We Use Information & Legal Bases" },
  { id: "cookies", num: "05", title: "Cookies & Local Storage" },
  { id: "subprocessors", num: "06", title: "Third-Party Services & Infrastructure" },
  { id: "security", num: "07", title: "Data Security & Protection Controls" },
  { id: "admin-controls", num: "08", title: "Controls Your Organization Manages" },
  { id: "retention", num: "09", title: "Data Retention & Deletion" },
  { id: "privacy-rights", num: "10", title: "Your Privacy Rights & Choices" },
  { id: "transfers", num: "11", title: "International Data Transfers" },
  { id: "children-business", num: "12", title: "Children’s Privacy & Business Transfers" },
  { id: "changes", num: "13", title: "Changes to This Policy" },
  { id: "contact-grievance", num: "14", title: "Contact Us & Grievance Redressal" },
] as const;

type SectionId = (typeof PRIVACY_SECTIONS)[number]["id"];

const body = "space-y-4 text-[15px] leading-[1.8] text-zinc-600";
const list = "list-disc space-y-2 pl-5 marker:text-orange-400";
const strong = "font-semibold text-navy";
const link = "font-semibold text-orange-600 underline-offset-4 hover:underline";
const code = "rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[13px] text-navy";

function Section({ id, children }: { id: SectionId; children: React.ReactNode }) {
  const sec = PRIVACY_SECTIONS.find((s) => s.id === id)!;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 break-inside-avoid-page space-y-4">
      <h2
        id={`${id}-title`}
        className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-navy sm:text-2xl"
      >
        <span className="font-mono text-sm font-medium tracking-[0.08em] text-orange-500">{sec.num}</span>
        {sec.title}
      </h2>
      <div className={body}>{children}</div>
    </section>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="pt-2 text-base font-semibold text-navy">{children}</h3>;
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="theme-scroll overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-border bg-orange-50/50 font-semibold text-navy">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 sm:px-6">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 bg-white">
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <td className="px-4 py-3 align-top font-semibold text-navy sm:px-6">{first}</td>
              {rest.map((cell, i) => (
                <td key={i} className="px-4 py-3 align-top text-zinc-600 sm:px-6">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const SECURITY_POINTS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Lock, title: "Encryption in transit:", text: "all connections to Connect use TLS, and calls use encrypted WebRTC media." },
  { icon: KeyRound, title: "Encryption at rest:", text: "message content and shared links are stored encrypted with AES-256-GCM." },
  {
    icon: Database,
    title: "Tenant isolation:",
    text: "each organization’s data lives in its own isolated tenant database, and every session is bound to that tenant.",
  },
  {
    icon: Shield,
    title: "Account protection:",
    text: "two-factor authentication, a 6-digit desktop sign-in PIN, device limits per platform, and remote sign-out of devices.",
  },
  {
    icon: Fingerprint,
    title: "Chat Lock:",
    text: "on iOS and Android, sensitive chats can be locked behind your device PIN or biometrics.",
  },
  {
    icon: UserCheck,
    title: "Restricted access:",
    text: "only authorized personnel can access systems, on a need-to-know basis, with monitoring and backups.",
  },
];

function Mailto() {
  return (
    <a href="mailto:sales@empayro.com" className={link}>
      sales@empayro.com
    </a>
  );
}

export function PrivacyPolicyBody() {
  return (
    <>
      <p className="text-lg font-semibold text-navy">Your privacy matters to us.</p>

      <Section id="intro">
        <p>
          Welcome to <strong className={strong}>Empayro Connect</strong>, the workplace communication and
          collaboration platform of EMPAYRO, operated by <strong className={strong}>Exalron LLP</strong> (“we”, “us”,
          “our”). Connect brings messaging, voice and video calls, meetings, file sharing, and productivity tools
          together in one company-controlled workspace.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, store, share, and protect personal information when you:
        </p>
        <ul className={list}>
          <li>
            Visit the Connect website at{" "}
            <a href="https://connect.empayro.com" target="_blank" rel="noopener noreferrer" className={link}>
              connect.empayro.com
            </a>
            , including its feature, pricing, security, partner, and help pages.
          </li>
          <li>
            Submit a website form, such as <strong>“Contact Us”</strong> (including demo and meeting requests) or the{" "}
            <strong>“Partner Program”</strong> application.
          </li>
          <li>
            Use the Connect applications on the web, on Windows desktop, or on Android and iOS mobile devices.
          </li>
          <li>Join a Connect meeting as an invited external guest.</li>
        </ul>
        <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4 text-navy">
          <strong>Notice of Terms:</strong> By browsing our website, submitting a form, or using Connect, you
          acknowledge the practices described in this Privacy Policy. If you do not agree, please do not submit
          information through our website or use the Connect applications.
        </div>
      </Section>

      <Section id="roles">
        <p>
          Connect is a business-to-business (B2B) service, so data protection laws (including India’s{" "}
          <strong className={strong}>Digital Personal Data Protection Act, 2023</strong> and the{" "}
          <strong className={strong}>General Data Protection Regulation</strong> where applicable) give us two
          different roles:
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-zinc-50/60 p-5">
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-orange-600 uppercase">
              <UserCheck size={14} aria-hidden /> Exalron LLP as Data Controller
            </p>
            <p className="text-sm leading-relaxed text-zinc-700">
              For website visits, Contact Us and demo requests, Partner Program applications, and direct sales or
              support correspondence. We decide why and how this information is processed.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-zinc-50/60 p-5">
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-orange-600 uppercase">
              <Users size={14} aria-hidden /> Exalron LLP as Data Processor
            </p>
            <p className="text-sm leading-relaxed text-zinc-700">
              For workspace content inside Connect — messages, files, calls, and meetings. Your employer or
              organization (“Customer”) is the controller and decides who has access and how long data is kept. We
              process it only on the Customer’s instructions and our agreement with them.
            </p>
          </div>
        </div>
        <p>
          If you use Connect through your employer and have questions about how your organization uses your data,
          please contact your HR or IT administrator first.
        </p>
      </Section>

      <Section id="data-we-collect">
        <p>The information we handle depends on how you interact with Connect:</p>

        <H3>3.1 Website forms</H3>
        <ul className={list}>
          <li>
            <strong className={strong}>Contact Us &amp; demo requests:</strong> full name, work email, phone number,
            company name, company size, designation or role, the modules you want to manage, industry, your role in
            the buying decision, an optional preferred meeting date and time, and your message.
          </li>
          <li>
            <strong className={strong}>Partner Program applications:</strong> full name, company name, email, phone
            number, and your message.
          </li>
        </ul>

        <H3>3.2 Account &amp; profile information</H3>
        <p>
          Connect accounts are created and managed by your organization through EMPAYRO. We process your name, work
          email, organization and tenant identifier, employee details shown in the directory (such as department and
          designation), profile photo, custom status, and sign-in credentials. Security settings such as two-factor
          authentication and the desktop sign-in PIN are stored in protected form.
        </p>

        <H3>3.3 Workspace content</H3>
        <p>
          Content you and your colleagues create in Connect, including direct and group messages, threads, reactions,
          @mentions, polls, broadcasts, drafts, scheduled messages, reminders, to-dos, pinned and saved messages,
          shared links, and files such as documents, images, audio, and video.
        </p>

        <H3>3.4 Calls &amp; meetings</H3>
        <ul className={list}>
          <li>
            <strong className={strong}>Call information:</strong> who took part, start and end times, duration,
            missed calls, and in-call chat. Live audio, video, and screen-share streams are carried in real time over
            encrypted connections to deliver the call.
          </li>
          <li>
            <strong className={strong}>Meeting information:</strong> title, agenda, date, time, duration, invitees,
            RSVP responses, and host actions.
          </li>
          <li>
            <strong className={strong}>External guests:</strong> the guest’s name and email address, used to send
            the invitation and the one-time passcode (OTP) that verifies their identity before they join.
          </li>
        </ul>

        <H3>3.5 Device &amp; technical information</H3>
        <p>
          Device type, operating system, app version, browser user agent, IP address, signed-in sessions and
          devices, presence (active, away, or in a call), push notification tokens, and security and error logs needed to
          keep the service reliable and to prevent abuse.
        </p>

        <H3>3.6 Device permissions</H3>
        <p>The apps ask for these permissions only when you use the matching feature, and you can refuse them:</p>
        <ul className={list}>
          <li>
            <strong className={strong}>Camera &amp; microphone:</strong> voice and video calls and meetings.
          </li>
          <li>
            <strong className={strong}>Screen recording / sharing:</strong> sharing your screen in a call.
          </li>
          <li>
            <strong className={strong}>Photos, media &amp; files:</strong> choosing, sending, and saving attachments.
          </li>
          <li>
            <strong className={strong}>Notifications:</strong> messages, calls, meetings, and reminders.
          </li>
          <li>
            <strong className={strong}>Biometrics / device credential:</strong> Chat Lock and secure sign-in. This is
            handled by your device’s operating system; we never receive or store your fingerprint or face data.
          </li>
        </ul>
      </Section>

      <Section id="purposes">
        <p>We use personal information only for defined, legitimate purposes:</p>
        <Table
          head={["Purpose", "What it involves", "Legal basis"]}
          rows={[
            [
              "Providing Connect",
              "Delivering messages, calls, meetings, files, notifications, and sync across your devices.",
              "Performance of the contract with your organization",
            ],
            [
              "Account security",
              "Sign-in, two-factor authentication, device limits, session management, and fraud and abuse prevention.",
              "Legitimate interests & legal compliance",
            ],
            [
              "Guest verification",
              "Sending meeting invitations and one-time passcodes to external guests.",
              "Legitimate interests of the inviting organization",
            ],
            [
              "Demo & sales enquiries",
              "Responding to Contact Us and Partner forms, scheduling walkthroughs, and follow-ups.",
              "Consent & pre-contractual steps",
            ],
            [
              "Service emails",
              "Confirmation receipts, meeting invites, and important service or security notices.",
              "Performance of a request or contract",
            ],
            [
              "Reliability & improvement",
              "Monitoring performance, fixing errors, and improving features using technical logs.",
              "Legitimate interests",
            ],
          ]}
        />
        <p className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-900">
          <strong>No selling, no ads:</strong> We do NOT sell, rent, or trade personal information or workspace
          content, and we do not use your messages, calls, or files for advertising.
        </p>
      </Section>

      <Section id="cookies">
        <p>We use cookies and browser storage only where they are needed:</p>
        <ul className={list}>
          <li>
            <strong className={strong}>Essential session storage:</strong> authentication tokens and tenant
            identifiers that keep you signed in to the right organization and protect against unauthorized access.
          </li>
          <li>
            <strong className={strong}>Preferences:</strong> interface settings such as chat wallpaper, sidebar
            state, draft messages, and notification choices.
          </li>
          <li>
            <strong className={strong}>No advertising trackers:</strong> the Connect website does not load
            third-party advertising or cross-site tracking cookies.
          </li>
        </ul>
        <p>
          Read our{" "}
          <Link href="/cookie-policy" className={link}>
            Cookie Policy
          </Link>{" "}
          for details. You can clear or block cookies in your browser, but signing in to Connect needs essential
          storage.
        </p>
      </Section>

      <Section id="subprocessors">
        <p>We rely on trusted technology providers to run Connect:</p>
        <Table
          head={["Service", "What it does", "Data involved", "Location"]}
          rows={[
            [
              "Cloud hosting & databases",
              "Runs the Connect apps, APIs, and the isolated database for each organization.",
              "Account data, workspace content, and logs",
              "India",
            ],
            [
              "Amazon Web Services (AWS S3)",
              "Stores shared files, media attachments, and website assets.",
              "Files and media you share",
              "India (ap-south-1)",
            ],
            [
              "LiveKit real-time media",
              "Carries live audio, video, and screen sharing for calls and meetings.",
              "Encrypted media streams and participant identifiers",
              "Secure media servers",
            ],
            [
              "OpenAI",
              "Rewrites a message when you choose Improve with AI. It is not used unless you select it.",
              "The text you ask it to improve",
              "OpenAI’s servers, which may be outside India",
            ],
            [
              "Push notification services",
              "Delivers message, call, and meeting alerts to mobile and desktop devices (e.g. Google Firebase Cloud Messaging, Apple Push Notification service).",
              "Device token and notification content",
              "Global provider networks",
            ],
            [
              "Transactional email (SMTP)",
              "Sends form confirmations, meeting invitations, and guest OTP codes.",
              "Name, email address, and message content",
              "Secure SMTP relays",
            ],
          ]}
        />
        <p className="text-sm text-muted">
          Each provider processes data only to deliver its service, under confidentiality and data-processing
          commitments. We may also disclose information when required by law, a court order, or to protect the
          rights, safety, and security of users and the service.
        </p>
      </Section>

      <Section id="security">
        <p>Exalron LLP uses administrative, technical, and organizational safeguards to protect Connect:</p>
        <ul className="space-y-3">
          {SECURITY_POINTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                <Icon size={15} aria-hidden />
              </span>
              <span>
                <strong className={strong}>{title}</strong> {text}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted italic">
          No method of transmission or storage is 100% secure. Please keep your sign-in details private and protect
          your devices.
        </p>
      </Section>

      <Section id="admin-controls">
        <p>
          Your organization’s administrators control much of how Connect handles data in your workspace. Depending on
          their settings, they can:
        </p>
        <ul className={list}>
          <li>Add, suspend, or remove members, and choose which platforms (web, desktop, mobile) each member may use.</li>
          <li>Set how many devices a member may be signed in on for each platform.</li>
          <li>Set message edit and delete windows (from 0.5 to 24 hours) for direct and group chats.</li>
          <li>Set the read-receipt policy for direct and group chats.</li>
          <li>Allow or restrict group creation, group deletion, and inviting external meeting guests.</li>
        </ul>
        <div className="flex gap-3 rounded-xl border border-border bg-zinc-50 p-4 text-sm text-zinc-700">
          <MonitorSmartphone className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" aria-hidden />
          <p>
            Because your organization controls these settings, requests about workspace content (for example,
            deleting a conversation’s history) should usually go to your administrator.
          </p>
        </div>
      </Section>

      <Section id="retention">
        <p>We keep personal information only as long as it is needed:</p>
        <ul className={list}>
          <li>
            <strong className={strong}>Workspace content:</strong> for as long as your organization’s Connect
            subscription is active, or until it is deleted by you, by an administrator, or under Connect’s
            retention rules. View-once media expires after 14 days.
          </li>
          <li>
            <strong className={strong}>Account data:</strong> until your organization removes your account, after
            which it is deleted or anonymized within a reasonable period, unless the law requires us to keep it.
          </li>
          <li>
            <strong className={strong}>Guest details:</strong> kept with the meeting record for the inviting
            organization.
          </li>
          <li>
            <strong className={strong}>Website enquiries:</strong> for the duration of the commercial conversation,
            or until you ask us to delete them.
          </li>
          <li>
            <strong className={strong}>Technical logs:</strong> rotated and overwritten in the normal course of
            operations.
          </li>
        </ul>
        <p>
          When a Customer’s subscription ends, its workspace data is deleted according to our agreement with that
          Customer and applicable law.
        </p>
      </Section>

      <Section id="privacy-rights">
        <p>
          Under applicable law, including India’s{" "}
          <strong className={strong}>Digital Personal Data Protection Act, 2023</strong>, you may have the right to:
        </p>
        <ul className={list}>
          <li>
            <strong className={strong}>Access</strong> a summary of the personal information we hold about you.
          </li>
          <li>
            <strong className={strong}>Correct</strong> inaccurate, outdated, or incomplete information.
          </li>
          <li>
            <strong className={strong}>Erase</strong> information that is no longer needed.
          </li>
          <li>
            <strong className={strong}>Withdraw consent</strong> for marketing emails or other consent-based
            processing at any time.
          </li>
          <li>
            <strong className={strong}>Nominate</strong> another person to exercise your rights in case of death or
            incapacity.
          </li>
          <li>
            <strong className={strong}>Raise a grievance</strong> about how we handle your data.
          </li>
        </ul>
        <div className="rounded-xl border border-border bg-zinc-50 p-4 text-sm">
          <p className="mb-1 font-semibold text-navy">How to exercise your rights</p>
          <p className="leading-relaxed text-zinc-600">
            Email <Mailto /> from the address linked to your account or enquiry. For workspace content, we may refer
            your request to your organization, as it controls that data. We respond without undue delay.
          </p>
        </div>
        <p>
          You can also manage device permissions, notifications, and Do Not Disturb at any time in your device or
          Connect settings.
        </p>
      </Section>

      <Section id="transfers">
        <p>
          Our primary servers and file storage are hosted in India (AWS Asia Pacific, Mumbai region{" "}
          <code className={code}>ap-south-1</code>).
        </p>
        <p>
          If you use Connect from outside India, your information is transferred to and stored in India. Some
          providers, such as OpenAI and push notification services, may process limited data in other countries. Where this
          happens, we rely on appropriate safeguards required by applicable law.
        </p>
      </Section>

      <Section id="children-business">
        <H3>Children’s privacy</H3>
        <p>
          Connect is a business service for working professionals. We do not knowingly collect personal information
          from anyone under 18. If you believe a minor has provided us data, contact us and we will delete it.
        </p>
        <H3>Business transfers</H3>
        <p>
          If Exalron LLP is involved in a merger, acquisition, financing, or sale of assets, information may be
          transferred as part of that transaction. Any successor will remain bound by this Privacy Policy.
        </p>
      </Section>

      <Section id="changes">
        <p>
          We may update this Privacy Policy as Connect evolves or the law changes. We will change the effective date
          at the top of this page and, for significant changes, notify organization administrators or show a notice
          in Connect.
        </p>
        <div className="flex gap-3 rounded-xl border border-orange-200 bg-orange-50/60 p-4 text-sm text-navy">
          <BellRing className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" aria-hidden />
          <p>Continuing to use Connect after an update means you accept the revised policy.</p>
        </div>
      </Section>

      <Section id="contact-grievance">
        <p>
          For questions, feedback, or grievances about this Privacy Policy or how Connect handles your data, contact
          our privacy team:
        </p>

        <div className="space-y-3 rounded-2xl border border-border bg-orange-50/40 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-base font-extrabold text-navy">
            <span className="text-orange-600">EXALRON LLP</span>
            <span className="text-xs font-normal text-zinc-400">| Provider of EMPAYRO</span>
          </div>
          <div className="flex items-start gap-2.5 text-[15px]">
            <MapPin size={16} className="mt-1.5 shrink-0 text-orange-600" aria-hidden />
            <span>
              1/405, S.F., Bhaya Street, Opp. Kedia Computer House, Nanpura, Surat — 395001, Gujarat, India
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-[15px]">
            <Mail size={16} className="shrink-0 text-orange-600" aria-hidden />
            <span>
              Privacy &amp; Support Email: <Mailto />
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-[15px]">
            <Globe size={16} className="shrink-0 text-orange-600" aria-hidden />
            <span>
              Official Website:{" "}
              <a href="https://www.exalron.com/" target="_blank" rel="noopener noreferrer" className={link}>
                www.exalron.com
              </a>
            </span>
          </div>
        </div>

        <p className="pt-2 text-sm text-muted">All verified privacy and data rights requests are addressed within 30 days.</p>
      </Section>
    </>
  );
}
