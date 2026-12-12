/*
 * Privacy Policy body — legal text carried over VERBATIM from
 * src/features/legal/PrivacyPolicy.jsx (only class names / heading levels
 * were restyled for the redesign). Do not reword the text here.
 */
import { Database, Globe, Lock, Mail, MapPin, Shield, UserCheck } from "lucide-react";

/**
 * Privacy Policy text — carried over VERBATIM from the EMPAYRO website
 * (Empayro-Home-Page/frontend/src/redesign/pages/privacy/PolicyBody.jsx).
 * Only class names and icons were restyled. Do not reword the text here.
 */
export function PrivacyPolicyBody() {
  return (
    <>
        <p className="text-lg font-semibold text-navy">
          Prioritizing Your Privacy!
        </p>
    
        {/* Section 01 */}
        <section id="intro" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Introduction & Scope
          </h2>
          <div className="space-y-3.5 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              Welcome to{" "}
              <strong className="text-navy">EMPAYRO</strong>, a modern
              Software-as-a-Service (SaaS) employee management system
              (EMS), and automated payroll platform operated by{" "}
              <strong className="text-navy">Exalron LLP</strong> (“we”,
              “us”, “our”).
            </p>
            <p>
              This Privacy Policy describes how we collect, store, process,
              share, and safeguard personal information gathered exclusively
              through our website and prospective business inquiry
              interactions:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-[1.75] text-mutedd">
              <li>
                Our official website located at{" "}
                <a
                  href="https://www.empayro.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-orange-600 hover:underline"
                >
                  www.empayro.com
                </a>
                , including all subpages, product overviews, pricing
                information, and documentation.
              </li>
              <li>
                Interactive website forms including{" "}
                <strong>“Book a Demo”</strong>,{" "}
                <strong>“Start Free Trial”</strong>,{" "}
                <strong>“Contact Us”</strong>,{" "}
                <strong>“Schedule Appointment”</strong>, and{" "}
                <strong>“Partner Program”</strong> subscriptions.
              </li>
              <li>
                Direct pre-sales inquiries, support requests, and
                correspondence initiated via website links and communication
                channels.
              </li>
            </ul>
            <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4 text-[15px] leading-relaxed text-navy">
              <strong>Notice of Terms:</strong> By browsing our website or
              submitting an inquiry, demo, or trial request form, you
              acknowledge and agree to the practices outlined in this Privacy
              Policy. If you do not agree with this policy, please refrain from
              submitting information through our website.
            </div>
          </div>
        </section>
    
        {/* Section 02 */}
        <section id="roles" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Data Roles: Website & Inquiries
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              Because EMPAYRO is a B2B enterprise software provider, data
              protection regulations (including India’s{" "}
              <strong className="text-navy">
                Digital Personal Data Protection Act, 2023
              </strong>{" "}
              and the{" "}
              <strong className="text-navy">
                General Data Protection Regulation
              </strong>{" "}
              where applicable) recognize distinct operational scopes:
            </p>
    
            <div className="rounded-2xl border border-border bg-orange-50/40 p-4 sm:p-5">
              <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-600">
                <UserCheck size={14} /> EMPAYRO as Data Controller
              </div>
              <p className="text-[15px] leading-relaxed text-zinc-700">
                We act as a <strong>Data Controller</strong> (Data Fiduciary)
                for personal data collected directly from website visitors,
                individuals submitting demo or trial request forms, newsletter
                subscribers, and prospective commercial partners. We determine
                the purposes and means of processing this business inquiry
                information.
              </p>
            </div>
          </div>
        </section>
    
        {/* Section 03 */}
        <section id="forms-collection" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Website Forms & Data We Collect
          </h2>
          <p className="text-[15px] leading-[1.75] text-mutedd sm:text-base">
            We collect personal information that you voluntarily provide when
            interacting with forms across the EMPAYRO website. The exact
            categories depend on the specific form submitted:
          </p>
    
          <div className="space-y-5">
            <div>
              <h3 className="mb-2 text-[17px] text-navy">
                3.1 “Book a Demo” & “Start Free Trial” Forms
              </h3>
              <p className="mb-3 text-[15px] leading-[1.75] text-mutedd">
                When you request a customized platform demonstration or trial
                environment via our interactive request popup or landing pages,
                we collect:
              </p>
              <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.75] text-mutedd">
                <li>
                  <strong className="text-navy">Contact details:</strong>{" "}
                  Full Name, corporate Work Email address, and Phone Number.
                </li>
                <li>
                  <strong className="text-navy">
                    Company information:
                  </strong>{" "}
                  Organization Name, Company Size / Headcount bracket (e.g.
                  1–10, 11–50, 51–100, 101–200, 201–500, 501–1,000, 1,000+).
                </li>
                <li>
                  <strong className="text-navy">
                    Professional designation:
                  </strong>{" "}
                  Role (e.g., Founder, CEO, HR/People Leader, Finance,
                  Operations, IT, Administrator).
                </li>
                <li>
                  <strong className="text-navy">Industry sector:</strong>{" "}
                  Business domain (e.g., IT & Software, Professional Services,
                  Healthcare, Manufacturing, Retail, Hospitality).
                </li>
                <li>
                  <strong className="text-navy">
                    Functional requirements:
                  </strong>{" "}
                  Modules of interest (HRMS, Payroll, Projects/PMS, Operations,
                  Connect Chat, Asset Management, Expenses, Documents).
                </li>
                <li>
                  <strong className="text-navy">Procurement role:</strong>{" "}
                  Involvement in decision-making (Decision-maker, Evaluation
                  team, Researcher) and customized message details.
                </li>
              </ul>
            </div>
    
            <div>
              <h3 className="mb-2 text-[17px] text-navy">
                3.2 “Contact Us” & General Inquiry Submissions
              </h3>
              <p className="text-[15px] leading-[1.75] text-mutedd">
                Collected via our dedicated contact page (
                <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs text-navy">
                  /contact
                </code>
                ) to answer pre-sales questions, technical support inquiries,
                or custom enterprise requirements. Includes Full Name, Work
                Email, Phone, Company Name, Industry, and freeform text
                messages.
              </p>
            </div>
    
            <div>
              <h3 className="mb-2 text-[17px] text-navy">
                3.3 Appointment Scheduling & Product Walkthroughs
              </h3>
              <p className="text-[15px] leading-[1.75] text-mutedd">
                Collected when scheduling a 1-on-1 walkthrough with an EMPAYRO
                solutions specialist (
                <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs text-navy">
                  /appointment
                </code>
                ). Includes Full Name, Email, Phone, requested appointment
                Date, preferred Time slot, and specific operational agenda
                items.
              </p>
            </div>
    
            <div>
              <h3 className="mb-2 text-[17px] text-navy">
                3.4 Partner Applications
              </h3>
              <p className="text-[15px] leading-[1.75] text-mutedd">
                When applying for the EMPAYRO Channel Partner &amp; Referral
                Network (Company Name, Contact Person, Partner Category, and
                Business Credentials).
              </p>
            </div>
    
            <div>
              <h3 className="mb-2 text-[17px] text-navy">
                3.5 Automatically Collected Technical & Telemetry Data
              </h3>
              <p className="text-[15px] leading-[1.75] text-mutedd">
                When accessing our website or submitting forms, our systems
                record standard HTTP request telemetry necessary for
                cybersecurity and rate limiting: IP address, device operating
                system, browser user-agent string, date/time timestamps, and
                submission referrers.
              </p>
            </div>
          </div>
        </section>
    
        {/* Section 04 */}
        <section id="forms-purposes" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Purposes & Legal Bases of Form Processing
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              We process personal information submitted through website forms
              exclusively for legitimate, defined business purposes:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-border bg-orange-50/40 font-semibold text-zinc-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 sm:px-6">
                      Form / Touchpoint
                    </th>
                    <th scope="col" className="px-4 py-3 sm:px-6">
                      Operational Purpose
                    </th>
                    <th scope="col" className="px-4 py-3 sm:px-6">
                      Legal Basis
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Book a Free Demo / Start Free Trial
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Tailor product walkthroughs, configure sandbox
                      workspaces, and contact you via email or phone within
                      2–3 business working days.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Consent & Pre-contractual steps
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Transactional Email Receipts
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Dispatch immediate automated confirmation receipts
                      confirming your inquiry was logged safely in our
                      database.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Performance of user request
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Contact Us & Appointments
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Coordinate meeting schedules, address technical queries,
                      and provide customer support.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Legitimate Business Interests
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Newsletter Subscription
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Deliver product release updates, regulatory compliance
                      alerts, and HR articles.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Explicit Consent (with opt-out link)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Abuse & Security Prevention
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Rate limiting form submissions, filtering automated spam
                      bots, and detecting duplicate inquiries.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Legitimate Interests & Legal Compliance
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
    
            <p className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-[15px] leading-relaxed text-emerald-900">
              <strong>Zero-Spam Guarantee:</strong> We do NOT sell, rent,
              lease, or distribute form submission records to third-party data
              brokers, advertising networks, or unauthorized telemarketers.
            </p>
          </div>
        </section>
    
        {/* Section 05 */}
        <section id="cookies-tracking" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Cookies & Local Storage
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              We utilize cookies, local storage, and similar web technologies
              to ensure our website functions reliably, performs well, and
              provides a smooth browsing experience:
            </p>
    
            <div className="space-y-4">
              <div>
                <h3 className="mb-1 text-base text-navy">
                  1. Strictly Essential Session Technologies
                </h3>
                <p className="text-[15px] leading-[1.75] text-mutedd">
                  Used to maintain security, manage connection states, prevent
                  Cross-Site Request Forgery (CSRF), and ensure proper routing
                  across website pages.
                </p>
              </div>
    
              <div>
                <h3 className="mb-1 text-base text-navy">
                  2. Local Storage & Functional Preferences
                </h3>
                <p className="text-[15px] leading-[1.75] text-mutedd">
                  We store benign UI preferences in browser{" "}
                  <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs text-navy">
                    localStorage
                  </code>
                  , such as remembering when you dismissed the interactive demo
                  request modal (
                  <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs text-navy">
                    empayro_contact_popup_at
                  </code>
                  ) so you are not repeatedly interrupted while browsing.
                </p>
              </div>
    
              <div>
                <h3 className="mb-1 text-base text-navy">
                  3. No Third-Party Behavioral Ad Trackers
                </h3>
                <p className="text-[15px] leading-[1.75] text-mutedd">
                  Our marketing website does not run invasive third-party
                  cross-site advertising trackers or surveillance pixels (such
                  as third-party ad retargeting networks) that monitor your
                  browsing activity across unrelated internet services.
                </p>
              </div>
            </div>
    
            <p className="text-sm text-muted">
              You can configure your web browser to refuse all or some browser
              cookies, or to alert you when websites set or access cookies.
            </p>
          </div>
        </section>
    
        {/* Section 06 */}
        <section id="subprocessors" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Third-Party Services & Infrastructure
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              We utilize trusted third-party technical providers to host our
              website, process inquiries, and deliver communications:
            </p>
    
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-border bg-orange-50/40 font-semibold text-zinc-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 sm:px-6">
                      Service / Provider
                    </th>
                    <th scope="col" className="px-4 py-3 sm:px-6">
                      Function on Website
                    </th>
                    <th scope="col" className="px-4 py-3 sm:px-6">
                      Data Involved
                    </th>
                    <th scope="col" className="px-4 py-3 sm:px-6">
                      Location
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Cloud Web Hosting
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Website application hosting, high availability, and
                      SSL/TLS termination.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Encrypted HTTP requests, IP address, and browser
                      user-agent.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Secure Cloud Network
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Amazon Web Services (AWS)
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Cloud object storage (S3) for website graphics and email
                      assets.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Static website content and email header branding.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      India (ap-south-1)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Transactional SMTP Delivery
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Immediate automated confirmation receipts for demo and
                      contact requests.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Full Name, Work Email, and confirmation message text.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Secure SMTP Relays
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-navy sm:px-6">
                      Database Storage (MongoDB)
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Secure persistence of submitted demo requests, contact
                      forms, and newsletter signups.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Submitted contact fields, timestamps, and delivery status
                      logs.
                    </td>
                    <td className="px-4 py-3 text-mutedd sm:px-6">
                      Secure Cloud Database
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
    
            <p className="text-sm text-muted">
              All service providers operate under strict confidentiality
              commitments and data processing terms ensuring that your business
              contact information is not used for unauthorized purposes.
            </p>
          </div>
        </section>
    
        {/* Section 07 */}
        <section id="security-encryption" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Data Security & Protection Controls
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              Exalron LLP implements industry-standard administrative,
              physical, and technical safeguards to protect information
              collected through our website:
            </p>
            <ul className="list-disc space-y-3 pl-5 text-[15px] leading-[1.75] text-mutedd">
              <li>
                <strong className="inline-flex items-center gap-1.5 text-navy">
                  <Lock
                    className="text-orange-600"
                    size={14}
                  />{" "}
                  Encryption in Transit (TLS 1.3):
                </strong>{" "}
                All website interactions and form transmissions are strictly
                encrypted using Transport Layer Security (TLS 1.3) with forced
                HTTPS connections.
              </li>
              <li>
                <strong className="inline-flex items-center gap-1.5 text-navy">
                  <Shield
                    className="text-orange-600"
                    size={14}
                  />{" "}
                  Anti-Spam & Rate Limiting:
                </strong>{" "}
                Backend rate limiting, input validation, and conflict checks
                prevent automated bot flooding and unauthorized probing of form
                endpoints.
              </li>
              <li>
                <strong className="inline-flex items-center gap-1.5 text-navy">
                  <UserCheck
                    className="text-orange-600"
                    size={14}
                  />{" "}
                  Restricted Access Control:
                </strong>{" "}
                Access to submitted demo inquiries and contact requests is
                strictly restricted to authenticated, authorized solutions
                specialists and administrators.
              </li>
              <li>
                <strong className="inline-flex items-center gap-1.5 text-navy">
                  <Database
                    className="text-orange-600"
                    size={14}
                  />{" "}
                  Secure Database Hosting:
                </strong>{" "}
                Inquiry records are stored in managed, hardened database
                instances with network isolation, continuous monitoring, and
                automated backup mechanisms.
              </li>
            </ul>
    
            <p className="text-sm italic text-muted">
              While we maintain rigorous security protocols, no internet-based
              data transmission can be guaranteed to be completely
              impenetrable. We recommend exercising caution when sharing
              sensitive information online.
            </p>
          </div>
        </section>
    
        {/* Section 08 */}
        <section id="retention" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Data Retention & Lifecycle
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              We retain personal information collected through our website only
              for as long as reasonably necessary to fulfill the purposes for
              which it was gathered:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.75] text-mutedd">
              <li>
                <strong className="text-navy">
                  Demo Requests & Contact Inquiries:
                </strong>{" "}
                Retained for the duration of active commercial conversations,
                product evaluations, and trial discussions, or until you
                request that we delete your contact details from our prospect
                directory.
              </li>
              <li>
                <strong className="text-navy">
                  Appointment Bookings:
                </strong>{" "}
                Retained until the meeting is completed and relevant follow-up
                actions are concluded.
              </li>
              <li>
                <strong className="text-navy">Technical Logs:</strong>{" "}
                Server access and cybersecurity telemetry logs are routinely
                rotated and overwritten in the normal course of infrastructure
                maintenance.
              </li>
            </ul>
          </div>
        </section>
    
        {/* Section 09 */}
        <section id="privacy-rights" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Your Privacy Rights & Choices
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              In accordance with applicable privacy legislation (including
              India’s{" "}
              <strong className="text-navy">
                Digital Personal Data Protection Act, 2023
              </strong>{" "}
              and international data protection standards where applicable),
              you have rights regarding the personal data you provide to us
              through our website:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.75] text-mutedd">
              <li>
                <strong className="text-navy">Right to Access:</strong>{" "}
                Request confirmation of whether we process your inquiry data
                and receive a summary of the records held.
              </li>
              <li>
                <strong className="text-navy">
                  Right to Correction:
                </strong>{" "}
                Request the correction or updating of inaccurate, outdated, or
                incomplete contact information.
              </li>
              <li>
                <strong className="text-navy">Right to Erasure:</strong>{" "}
                Request the deletion of your inquiry or demo records when no
                longer needed for commercial follow-up.
              </li>
              <li>
                <strong className="text-navy">
                  Right to Withdraw Consent:
                </strong>{" "}
                Revoke consent for marketing communications, or future outreach
                at any time.
              </li>
              <li>
                <strong className="text-navy">
                  Right to Grievance Redressal:
                </strong>{" "}
                Submit questions or complaints regarding our data handling
                practices directly to our privacy team.
              </li>
            </ul>
    
            <div className="rounded-2xl border border-border bg-orange-50/40 p-4 text-[15px] text-zinc-700">
              <p className="mb-1 font-semibold text-navy">
                How to Exercise Your Rights:
              </p>
              <p className="leading-relaxed text-mutedd">
                To exercise any of these rights regarding your website form
                submissions, email our team directly at{" "}
                <a
                  href="mailto:sales@empayro.com"
                  className="font-semibold text-orange-600 hover:underline"
                >
                  sales@empayro.com
                </a>
                . We will process your request promptly without undue delay.
              </p>
            </div>
          </div>
        </section>
    
        {/* Section 10 */}
        <section id="transfers" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            International Data Transfers
          </h2>
          <div className="space-y-3.5 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              Our primary cloud databases and servers are hosted in India (AWS
              Asia Pacific, Mumbai region{" "}
              <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs text-navy">
                ap-south-1
              </code>
              ).
            </p>
            <p>
              If you visit our website from outside India, your form
              submissions will be transmitted to and stored on our servers in
              India. By submitting any form on our website, you consent to the
              transfer, storage, and processing of your information in India
              under appropriate data security safeguards.
            </p>
          </div>
        </section>
    
        {/* Section 11 */}
        <section id="children-business" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Children’s Privacy & Business Transfers
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <div>
              <h3 className="mb-1.5 text-[17px] text-navy">
                Children’s Privacy
              </h3>
              <p className="text-[15px] leading-[1.75] text-mutedd">
                The EMPAYRO website is a business-to-business (B2B) commercial
                platform designed exclusively for working professionals and
                enterprise organizations. We do not knowingly collect personal
                information from individuals under the age of 18. If a minor
                has provided data through our forms, please notify us and we
                will promptly delete it.
              </p>
            </div>
    
            <div>
              <h3 className="mb-1.5 text-[17px] text-navy">
                Corporate & Business Transfers
              </h3>
              <p className="text-[15px] leading-[1.75] text-mutedd">
                If Exalron LLP undergoes a corporate transaction such as a
                merger, acquisition, financing, or sale of assets, prospective
                customer inquiries may be transferred as part of that business
                transaction. Any successor entity will remain bound by the
                provisions of this Privacy Policy.
              </p>
            </div>
          </div>
        </section>
    
        {/* Section 12 */}
        <section id="contact-grievance" className="scroll-mt-28 break-inside-avoid-page space-y-4">
          <h2 className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em] text-navy">
            Contact Us & Grievance Redressal
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.75] text-mutedd sm:text-base">
            <p>
              If you have questions, feedback, or grievance redressal requests
              regarding this Privacy Policy or how your form submission data is
              handled, please contact our designated privacy team:
            </p>
    
            <div className="space-y-3 rounded-2xl border border-border bg-orange-50/40 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 text-base font-extrabold text-navy">
                <span className="text-orange-600">
                  EXALRON LLP
                </span>
                <span className="text-xs font-normal text-zinc-400">
                  | Provider of EMPAYRO
                </span>
              </div>
    
              <div className="flex items-start gap-2.5 text-[15px] leading-[1.75] text-mutedd">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0 text-orange-600"
                />
                <span>
                  1/405, S.F., Bhaya Street, Opp. Kedia Computer House,
                  Nanpura, Surat — 395001, Gujarat, India
                </span>
              </div>
    
              <div className="flex items-center gap-2.5 text-[15px] leading-[1.75] text-mutedd">
                <Mail
                  size={16}
                  className="shrink-0 text-orange-600"
                />
                <span>
                  Privacy & Support Email:{" "}
                  <a
                    href="mailto:sales@empayro.com"
                    className="font-semibold text-orange-600 hover:underline"
                  >
                    sales@empayro.com
                  </a>
                </span>
              </div>
    
              <div className="flex items-center gap-2.5 text-[15px] leading-[1.75] text-mutedd">
                <Globe
                  size={16}
                  className="shrink-0 text-orange-600"
                />
                <span>
                  Official Website:{" "}
                  <a
                    href="https://www.exalron.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-orange-600 hover:underline"
                  >
                   www.exalron.com
                  </a>
                </span>
              </div>
            </div>
    
            <p className="pt-2 text-sm text-muted">
              All verified privacy and data rights requests are addressed
              within 30 days.
            </p>
          </div>
        </section>
    </>
  );
}
