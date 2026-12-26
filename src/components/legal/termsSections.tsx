import Link from "next/link";
import { type LegalSection, Mailto, Note } from "./LegalParts";
import { legalText } from "./legalText";

/** The Terms & Conditions. The fee terms repeat the pricing terms on /pricing: change both together. */
export const termsSections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreeing to these terms",
    short: "By using Connect or this website, you agree to these terms.",
    content: (
      <>
        <p>
          These terms are between you and <strong className={legalText.strong}>Exalron LLP</strong> (“we”, “us”), provider of EMPAYRO.
          They cover the Connect website and the Connect apps for web, Windows, Android, and iOS.
        </p>
        <p>
          If you accept them for a company, you confirm that you are allowed to do so. If your company has signed a separate
          agreement with us and the two differ, the signed agreement applies.
        </p>
        <p>Connect is a service for businesses. You must be at least 18 years old to use it.</p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Accounts and administrators",
    short: "Your company creates your account and controls your access. You keep your sign-in details safe.",
    content: (
      <>
        <p>
          Your company’s administrators add and remove people, choose which platforms and how many devices each person can use,
          and set rules for groups, messages, and guests.
        </p>
        <ul className={legalText.list}>
          <li>Use your own account and do not share your password, PIN, or security codes.</li>
          <li>Keep your account details correct.</li>
          <li>Tell your administrator, or us, straight away if you think someone else has used your account.</li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Using Connect fairly",
    short: "Use Connect for lawful work, and do not harm other people or the service.",
    content: (
      <>
        <p>You must not:</p>
        <ul className={legalText.list}>
          <li>Break the law, or send content that is abusive, threatening, obscene, or infringes someone’s rights.</li>
          <li>Send spam, malware, or messages that pretend to be from someone else.</li>
          <li>Try to reach another company’s workspace, or any data you are not allowed to see.</li>
          <li>Test, get around, or overload our security, messaging, or calling systems without our written permission.</li>
          <li>Copy, resell, or reverse engineer Connect, except where the law allows it.</li>
        </ul>
      </>
    ),
  },
  {
    id: "content",
    title: "Your content",
    short: "Your company owns its messages and files. We use them only to run Connect.",
    content: (
      <>
        <p>
          Your company keeps all rights in the messages, files, and other content its people create in Connect. It gives us
          permission to store, copy, and send that content only as needed to provide, protect, and support the service.
        </p>
        <p>
          Your company is responsible for its content and for having the right to share it. Our{" "}
          <Link href="/privacy-policy" className={legalText.link}>
            Privacy Policy
          </Link>{" "}
          explains how we handle personal information.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "Improve with AI",
    short: "AI rewrites a message only when you ask. Check the result before you send it.",
    content: (
      <p>
        When you choose Improve with AI, the text you selected is sent to OpenAI to be rewritten. AI can make mistakes, so you
        are responsible for what you send. Do not use it for text you are not allowed to share with an outside service.
      </p>
    ),
  },
  {
    id: "fees",
    title: "Plans, fees, and taxes",
    short: "Fees are paid in advance, do not include GST, and are not refundable.",
    content: (
      <>
        <p>The features you get depend on your company’s plan.</p>
        <ul className={legalText.list}>
          <li>Subscription fees are payable in advance and are non-refundable.</li>
          <li>Prices do not include GST or other taxes, duties, and government charges.</li>
          <li>Prices can change at any time without prior notice.</li>
          <li>Subscriptions may renew automatically unless cancelled before the renewal date, subject to the agreed terms.</li>
          <li>We can suspend access if a payment is overdue.</li>
        </ul>
        <p>
          Current plans are on the{" "}
          <Link href="/pricing" className={legalText.link}>
            Pricing page
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    id: "guests",
    title: "Meeting guests",
    short: "Guests confirm their email with a one-time code and follow the host’s rules.",
    content: (
      <p>
        A company can invite people from outside to a scheduled meeting. Guests enter a code sent to their email, and join
        once the host has started the meeting. The host can remove a guest at any time. These terms also apply to guests during the meeting.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Availability and changes to Connect",
    short: "We work to keep Connect running, but we cannot promise it will never stop.",
    content: (
      <>
        <p>
          Maintenance, internet problems, or a failure at one of our providers can interrupt Connect. We may add, change, or
          remove features as the product develops.
        </p>
        <p>Connect is not made for emergency calls. Use your phone to reach emergency services.</p>
      </>
    ),
  },
  {
    id: "ownership",
    title: "Our software and brand",
    short: "We own Connect. Your plan lets you use it, not own it.",
    content: (
      <p>
        Exalron LLP owns or licenses the Connect software, design, name, logos, and website content. Your company gets a
        limited right to use Connect while its plan is active. If you send us ideas or feedback, we may use them without
        payment.
      </p>
    ),
  },
  {
    id: "ending",
    title: "Suspension and ending",
    short: "Your company can end its plan. We can suspend accounts that break these terms or are not paid for.",
    content: (
      <>
        <p>
          An administrator can remove a person’s access at any time. We may suspend or close an account or workspace that
          breaks these terms, puts others at risk, or has no active, paid plan. Where we reasonably can, we will tell you first.
        </p>
        <p>
          When a plan ends, access stops and workspace data is deleted according to our agreement with your company and the
          law. Save anything you need before the end date.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Warranties and liability",
    short: "We provide Connect as it is, and our responsibility for losses is limited.",
    content: (
      <>
        <p>
          As far as the law allows, Connect is provided “as is” and “as available”, without warranties that are not written in
          these terms.
        </p>
        <p>
          As far as the law allows, we are not responsible for indirect losses, or for lost profits, business, or data. Our
          total responsibility for all claims is limited to the fees your company paid us for Connect in the 12 months before
          the claim. Nothing in these terms limits a responsibility that the law does not allow us to limit.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Law and disputes",
    short: "Indian law applies, and courts in Surat, Gujarat handle disputes.",
    content: (
      <p>
        Please write to us first, so we can try to solve the problem together. If that does not work, these terms follow the
        laws of India, and the courts in Surat, Gujarat have exclusive jurisdiction.
      </p>
    ),
  },
  {
    id: "updates",
    title: "Changes to these terms",
    short: "If we change something important, we will tell company administrators before it applies.",
    content: (
      <p>
        We may update these terms as Connect or the law changes. The date at the top shows the latest version. If you keep
        using Connect after the new terms apply, you accept them.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    short: "Questions about these terms? Write to us.",
    content: (
      <Note>
        <address className="space-y-1 not-italic">
          <p className="font-semibold text-navy">Exalron LLP, provider of EMPAYRO</p>
          <p>1/405, S.F., Bhaya Street, Opp. Kedia Computer House, Nanpura, Surat 395001, Gujarat, India</p>
          <p>
            Email: <Mailto />
          </p>
        </address>
      </Note>
    ),
  },
];
