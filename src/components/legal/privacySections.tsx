import Link from "next/link";
import { CHAT_RETENTION_RELEASED } from "@/config/release";
import { H3, type LegalSection, Mailto, Note, Table } from "./LegalParts";
import { legalText } from "./legalText";

/** The Privacy Policy. Facts about the apps come from the Connect frontend, backend, and mobile code. */
export const privacySections: LegalSection[] = [
  {
    id: "intro",
    title: "What this policy covers",
    short: "This policy covers the Connect website, the Connect apps, and meetings you join as a guest.",
    content: (
      <>
        <p>
          Welcome to <strong className={legalText.strong}>Empayro Connect</strong>, the workplace communication and
          collaboration platform of EMPAYRO, operated by <strong className={legalText.strong}>Exalron LLP</strong> (“we”, “us”,
          “our”). Connect brings messaging, voice and video calls, meetings, file sharing, and productivity tools
          together in one company-controlled workspace.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, store, share, and protect personal information when you:
        </p>
        <ul className={legalText.list}>
          <li>
            Visit the Connect website at{" "}
            <a href="https://connect.empayro.com" target="_blank" rel="noopener noreferrer" className={legalText.link}>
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
      </>
    ),
  },
  {
    id: "roles",
    title: "Who is responsible for your data",
    short: "Your company decides what happens to its workspace. We decide only for this website and for enquiries sent to us.",
    content: (
      <>
        <p>
          Connect is a business-to-business (B2B) service, so data protection laws (including India’s{" "}
          <strong className={legalText.strong}>Digital Personal Data Protection Act, 2023</strong> and the{" "}
          <strong className={legalText.strong}>General Data Protection Regulation</strong> where applicable) give us two
          different roles:
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Note>
            <p className="mb-1 font-semibold text-navy">We decide (data fiduciary, or controller)</p>
            <p>For website visits, contact and demo requests, partner applications, and sales or support emails.</p>
          </Note>
          <Note>
            <p className="mb-1 font-semibold text-navy">Your company decides (we are the processor)</p>
            <p>
              For everything inside a Connect workspace: messages, files, calls, and meetings. We process it only on your
              company’s instructions and under our agreement with it.
            </p>
          </Note>
        </div>
        <p>
          If you use Connect through your employer and have questions about how your organization uses your data,
          please contact your HR or IT administrator first.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "What we collect",
    short: "We collect what you type into our forms, what you and your colleagues put into Connect, and the technical details needed to run it.",
    content: (
      <>
        <p>The information we handle depends on how you interact with Connect:</p>

        <H3>Website forms</H3>
        <ul className={legalText.list}>
          <li>
            <strong className={legalText.strong}>Contact Us &amp; demo requests:</strong> full name, work email, phone number,
            company name, company size, industry, your role, your part in the decision, and the products you want (all three
            optional), an optional preferred meeting date and time, and an optional message.
          </li>
          <li>
            <strong className={legalText.strong}>Partner Program applications:</strong> full name, company name, email, phone
            number, and your message.
          </li>
        </ul>

        <H3>Account &amp; profile information</H3>
        <p>
          Connect accounts are created and managed by your organization through EMPAYRO. We process your name, work
          email, organization and tenant identifier, employee details shown in the directory (such as department and
          designation), profile photo, custom status, and sign-in credentials. The desktop sign-in PIN is stored only as a one-way hash, and two-factor secrets are stored encrypted.
        </p>

        <H3>Workspace content</H3>
        <p>
          Content you and your colleagues create in Connect, including direct and group messages, threads, reactions,
          @mentions, polls, broadcasts, drafts, scheduled messages, reminders, to-dos, pinned and saved messages,
          shared links, and files such as documents, images, audio, and video.
        </p>

        <H3>Calls &amp; meetings</H3>
        <ul className={legalText.list}>
          <li>
            <strong className={legalText.strong}>Call information:</strong> who took part, start and end times, duration,
            missed calls, and in-call chat. Live audio, video, and screen-share streams are carried in real time over
            encrypted connections to deliver the call.
          </li>
          <li>
            <strong className={legalText.strong}>Meeting information:</strong> title, agenda, date, time, duration, invitees,
            RSVP responses, and host actions.
          </li>
          <li>
            <strong className={legalText.strong}>External guests:</strong> the guest’s name and email address, used to send
            the invitation and the one-time passcode (OTP) that verifies their identity before they join.
          </li>
        </ul>

        <H3>Device &amp; technical information</H3>
        <p>
          Device name and type, operating system, browser, app version, IP address, sign-in and last-seen times, presence (active, away, or in a call), push notification tokens, a random ID that recognizes your browser or device, and security and error logs needed to
          keep the service reliable and to prevent abuse.
        </p>

        <H3>Device permissions</H3>
        <p>The apps ask for these permissions only when you use the matching feature, and you can refuse them:</p>
        <ul className={legalText.list}>
          <li>
            <strong className={legalText.strong}>Camera &amp; microphone:</strong> calls, meetings, voice messages, and photos or videos you take for a chat.
          </li>
          <li>
            <strong className={legalText.strong}>Screen recording / sharing:</strong> sharing your screen in a call.
          </li>
          <li>
            <strong className={legalText.strong}>Photos, media &amp; files:</strong> choosing, sending, and saving attachments.
          </li>
          <li>
            <strong className={legalText.strong}>Notifications and full-screen alerts:</strong> messages, incoming calls, meetings, and reminders.
          </li>
          <li>
            <strong className={legalText.strong}>Bluetooth:</strong> using a wireless headset in a call.
          </li>
          <li>
            <strong className={legalText.strong}>Display over other apps (Android):</strong> drawing on a shared screen.
          </li>
          <li>
            <strong className={legalText.strong}>Biometrics / device credential:</strong> Chat Lock and secure sign-in. This is
            handled by your device’s operating system; we never receive or store your fingerprint or face data.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "purposes",
    title: "Why we use it",
    short: "We use data to run Connect, keep accounts safe, and answer you. We never sell it or use it for ads.",
    content: (
      <>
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
        <p>
          <strong className={legalText.strong}>We do not sell, rent, or trade</strong> personal information or workspace content, and we do
          not use your messages, calls, or files for advertising.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    short: "This website sets no tracking cookies. The Connect app stores what it needs to keep you signed in and remember your settings.",
    content: (
      <>
        <p>We use cookies and browser storage only where they are needed:</p>
        <ul className={legalText.list}>
          <li>
            <strong className={legalText.strong}>This website</strong> sets no cookies of its own and loads no advertising or analytics
            trackers.
          </li>
          <li>
            <strong className={legalText.strong}>The Connect app</strong> uses cookies to keep you signed in and to recognize your
            device, and browser storage for settings such as sidebar state and notification sound.
          </li>
        </ul>
        <p>
          Our{" "}
          <Link href="/cookie-policy" className={legalText.link}>
            Cookie Policy
          </Link>{" "}
          lists each cookie, what it does, and how long it stays.
        </p>
      </>
    ),
  },
  {
    id: "subprocessors",
    title: "Services we rely on",
    short: "A few providers help us run Connect. Each gets only the data it needs for its job.",
    content: (
      <>
        <p>We rely on trusted technology providers to run Connect:</p>
        <Table
          head={["Service", "What it does", "Data involved", "Location"]}
          rows={[
            [
              "Cloud hosting and databases",
              "Runs the Connect apps, APIs, and the isolated database for each organization.",
              "Account data, workspace content, and logs",
              "India",
            ],
            [
              "Amazon Web Services (AWS S3)",
              "Stores shared files, media attachments, and website assets.",
              "Files and media you share",
              "Mumbai, India",
            ],
            [
              "LiveKit real-time media",
              "Carries live audio, video, and screen sharing for calls and meetings.",
              "Encrypted media streams and participant identifiers",
              "Media servers used by Connect",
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
              "Google Fonts and jsDelivr",
              "Deliver the app’s font, emoji images, and the video background tool to your browser.",
              "Your IP address and browser type",
              "Global provider networks",
            ],
            [
              "Iconify",
              "Delivers some of the icons on this website.",
              "Your IP address and browser type",
              "Global provider networks",
            ],
            [
              "Transactional email (SMTP)",
              "Sends form confirmations, meeting invitations, and guest OTP codes.",
              "Name, email address, and message content",
              "Email delivery servers",
            ],
          ]}
        />
        <p className="text-sm text-muted">
          We may also disclose information when required by law, a court order, or to protect the
          rights, safety, and security of users and the service.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect data",
    short: "Data is encrypted on the way and in storage, and every company has its own database.",
    content: (
      <>
        <ul className={legalText.list}>
          <li>Connections between the apps and Connect use TLS, and calls use encrypted WebRTC media.</li>
          <li>Message text and shared links are stored encrypted with AES-256-GCM.</li>
          <li>Every company’s data is in its own database, and every session is tied to one company.</li>
          <li>Companies can turn on two-factor authentication and device limits. People can use a desktop sign-in PIN and remote sign-out.</li>
          <li>On iOS and Android, private chats can be locked behind your device PIN or biometrics.</li>
        </ul>
        <p>
          Read more on our{" "}
          <Link href="/security" className={legalText.link}>
            Security page
          </Link>
          . If a data breach affects you, we will inform your company or you, and the authorities, as the law requires.
        </p>
        <p>
          No method of transmission or storage is 100% secure. Please keep your sign-in details private and protect
          your devices.
        </p>
      </>
    ),
  },
  {
    id: "admin-controls",
    title: "What your company controls",
    short: "Your administrators decide who can use Connect, on which devices, and how long messages can be changed.",
    content: (
      <>
        <p>
          Your organization’s administrators control much of how Connect handles data in your workspace. Depending on
          their settings, they can:
        </p>
        <ul className={legalText.list}>
          <li>Add, suspend, or remove members, and choose which platforms (web, desktop, mobile) each member may use.</li>
          <li>Set how many devices a member may be signed in on for each platform.</li>
          <li>Set message edit and delete windows (from 30 minutes to 24 hours, or no limit) for direct and group chats.</li>
          <li>Set the read-receipt policy for direct and group chats.</li>
          <li>Allow or restrict group creation, group deletion, and inviting external meeting guests.</li>
          <li>Open the company’s group chats and their files without joining them. Only a Super Admin can do this.</li>
        </ul>
        <p>
          Because your company controls these settings, requests about workspace content (for example, deleting a
          conversation) should usually go to your administrator.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    short: "We keep data while it is needed for your company’s workspace, and delete it when it is not.",
    content: (
      <>
        <p>We keep personal information only as long as it is needed:</p>
        <ul className={legalText.list}>
          <li>
            <strong className={legalText.strong}>Messages, files, and call history:</strong>{" "}
            {CHAT_RETENTION_RELEASED
              ? "for 90 days. After that they are deleted for good, together with their thread replies, reactions, and files."
              : "while your company’s Connect subscription is active, or until you or an administrator delete them."}
          </li>
          <li>
            <strong className={legalText.strong}>View-once media:</strong> deleted when everyone has opened it, or after 14 days.
          </li>
          <li>
            <strong className={legalText.strong}>Guest codes:</strong> one-time meeting codes stop working after 10 minutes.
          </li>
          <li>
            <strong className={legalText.strong}>Account data:</strong> until your organization removes your account, after
            which it is deleted or anonymized within a reasonable period, unless the law requires us to keep it.
          </li>
          <li>
            <strong className={legalText.strong}>Guest details:</strong> kept with the meeting record for the inviting
            organization.
          </li>
          <li>
            <strong className={legalText.strong}>Website enquiries:</strong> for the duration of the commercial conversation,
            or until you ask us to delete them.
          </li>
          <li>
            <strong className={legalText.strong}>Technical logs:</strong> rotated and overwritten in the normal course of
            operations.
          </li>
        </ul>
        <p>
          When a Customer’s subscription ends, its workspace data is deleted according to our agreement with that
          Customer and applicable law.
        </p>
      </>
    ),
  },
  {
    id: "privacy-rights",
    title: "Your rights",
    short: "You can ask to see, correct, or erase your data, and take back your consent at any time.",
    content: (
      <>
        <p>
          Under applicable law, including India’s{" "}
          <strong className={legalText.strong}>Digital Personal Data Protection Act, 2023</strong>, you may have the right to:
        </p>
        <ul className={legalText.list}>
          <li>
            <strong className={legalText.strong}>Access</strong> a summary of the personal information we hold about you.
          </li>
          <li>
            <strong className={legalText.strong}>Correct</strong> inaccurate, outdated, or incomplete information.
          </li>
          <li>
            <strong className={legalText.strong}>Erase</strong> information that is no longer needed.
          </li>
          <li>
            <strong className={legalText.strong}>Withdraw consent</strong> for marketing emails or other consent-based
            processing at any time.
          </li>
          <li>
            <strong className={legalText.strong}>Nominate</strong> another person to exercise your rights in case of death or
            incapacity.
          </li>
          <li>
            <strong className={legalText.strong}>Raise a grievance</strong> about how we handle your data.
          </li>
        </ul>
        <Note>
          <p className="mb-1 font-semibold text-navy">How to use your rights</p>
          <p>
            Email <Mailto /> from the address linked to your account or enquiry. For workspace content, we may pass your
            request to your company, because it controls that data.
          </p>
        </Note>
        <p>
          You can also manage device permissions, notifications, and Do Not Disturb at any time in your device or
          Connect settings.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Where data is stored",
    short: "Files and company data are stored in India. A few services handle limited data in other countries.",
    content: (
      <>
        <p>
          Our primary servers and file storage are hosted in India (AWS Asia Pacific, Mumbai region{" "}
          <code>ap-south-1</code>).
        </p>
        <p>
          If you use Connect from outside India, your information is transferred to and stored in India. Some
          providers, such as OpenAI and push notification services, may process limited data in other countries. Where this
          happens, we rely on appropriate safeguards required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "children-business",
    title: "Children and business changes",
    short: "Connect is for working adults. If our company changes hands, this policy still protects your data.",
    content: (
      <>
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
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    short: "If we change something important, we will tell you before it applies.",
    content: (
      <>
        <p>
          We may update this policy as Connect or the law changes. We will change the effective date at the top. For
          important changes, we will also notify company administrators or show a notice in Connect before the change
          applies, and ask for consent again where the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "contact-grievance",
    title: "Contact and complaints",
    short: "Write to us with any question or complaint. We reply within 30 days.",
    content: (
      <>
        <p>
          For questions, feedback, or grievances about this Privacy Policy or how Connect handles your data, contact
          our privacy team:
        </p>

        <Note>
          <address className="space-y-1 not-italic">
            <p className="font-semibold text-navy">Exalron LLP, provider of EMPAYRO</p>
            <p>1/405, S.F., Bhaya Street, Opp. Kedia Computer House, Nanpura, Surat 395001, Gujarat, India</p>
            <p>
              Email: <Mailto />
            </p>
            <p>
              Website:{" "}
              <a href="https://www.exalron.com/" target="_blank" rel="noopener noreferrer" className={legalText.link}>
                www.exalron.com
              </a>
            </p>
          </address>
        </Note>
        <p>
          We answer verified requests within 30 days. If you are not satisfied with our answer, Indian law also lets you
          complain to the Data Protection Board of India.
        </p>
      </>
    ),
  },
];
