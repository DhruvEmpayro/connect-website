import { CalendarDays } from "lucide-react";
import { Aurora } from "@/components/motion/Aurora";
import { PolicyToc, type TocSection } from "@/components/legal/PolicyToc";
import { PrivacyPolicyBody } from "@/components/legal/PrivacyPolicyBody";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Exalron LLP collects and protects information submitted through EMPAYRO's public website, online forms and business inquiry channels.",
  path: "/privacy-policy",
});

/** Same sections as the EMPAYRO website privacy policy. */
const PRIVACY_SECTIONS: TocSection[] = [
  { id: "intro", num: "01", title: "Introduction & Scope" },
  { id: "roles", num: "02", title: "Data Roles: Website & Inquiries" },
  { id: "forms-collection", num: "03", title: "Website Forms & Data We Collect" },
  { id: "forms-purposes", num: "04", title: "Purposes & Legal Bases of Form Processing" },
  { id: "cookies-tracking", num: "05", title: "Cookies & Local Storage" },
  { id: "subprocessors", num: "06", title: "Third-Party Services & Infrastructure" },
  { id: "security-encryption", num: "07", title: "Data Security & Protection Controls" },
  { id: "retention", num: "08", title: "Data Retention & Lifecycle" },
  { id: "privacy-rights", num: "09", title: "Your Privacy Rights & Choices" },
  { id: "transfers", num: "10", title: "International Data Transfers" },
  { id: "children-business", num: "11", title: "Children’s Privacy & Business Transfers" },
  { id: "contact-grievance", num: "12", title: "Contact Us & Grievance Redressal" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative overflow-hidden section-shell !pb-10">
        <Aurora />
        <Container className="relative max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            Legal
          </span>
          <h1 className="heading-display mt-5 text-4xl font-extrabold text-navy sm:text-5xl">
            Privacy <span className="text-orange-500">Policy</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Website Visitors, Online Forms &amp; Commercial Inquiries — how Exalron LLP collects and protects
            information submitted through EMPAYRO&apos;s public website and business inquiry channels.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-[13px] text-muted">
            <CalendarDays className="h-4 w-4 text-orange-500" aria-hidden />
            <span>
              Effective Date: <strong className="font-semibold text-navy">4 September 2026</strong>
            </span>
          </p>
        </Container>
      </section>

      <section aria-label="Privacy policy" className="section-shell !pt-0">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-14">
            <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <PolicyToc sections={PRIVACY_SECTIONS} label="Privacy policy sections" />
            </aside>
            <article className="min-w-0 rounded-[28px] border border-border bg-white px-5 py-10 shadow-sm sm:px-10 sm:py-14 lg:px-14 print:border-0 print:shadow-none">
              <div className="max-w-[74ch] space-y-14 text-zinc-700 [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:marker:text-orange-400">
                <PrivacyPolicyBody />
              </div>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
