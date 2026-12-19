import { CalendarDays } from "lucide-react";
import { PrivacyPolicyBody } from "@/components/legal/PrivacyPolicyBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Exalron LLP, provider of EMPAYRO, collects, uses, and protects personal information on the Empayro Connect website and in the Connect web, desktop, and mobile apps.",
  path: "/privacy-policy",
  keywords: ["Empayro Connect privacy policy", "Exalron LLP privacy", "business chat data protection", "DPDP Act"],
});

const EFFECTIVE_DATE = "18 December 2026";

/** Same layout as the EMPAYRO website privacy policy (empayro.com/privacy-policy), in Connect colours. */
export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen text-zinc-700">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      {/* Centred hero */}
      <header className="relative overflow-hidden border-b border-zinc-100/80 pt-16 pb-12 sm:pt-20 sm:pb-16">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-6 -right-10 h-56 w-56 rounded-full bg-orange-400/15 blur-3xl" />
          <div className="absolute bottom-0 -left-16 h-48 w-48 rounded-full bg-amber-300/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="heading-display text-3xl font-bold tracking-tight text-navy sm:text-4xl md:text-[2.75rem]">
            Privacy Policy
          </h1>
          <p className="mt-4 inline-flex items-center justify-center gap-2 text-sm text-zinc-600 sm:text-[15px]">
            <CalendarDays className="h-4 w-4 shrink-0 text-orange-500" aria-hidden />
            <span>
              Effective Date: <strong className="font-semibold text-navy">{EFFECTIVE_DATE}</strong>
            </span>
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Website Visitors, Connect App Users &amp; Meeting Guests — how Exalron LLP collects and protects
            information on the Empayro Connect website and in the Connect web, desktop, and mobile apps.
          </p>
          <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-2 rounded-full border border-orange-200/80 bg-white/80 px-4 py-1.5 text-xs">
            <span className="font-extrabold tracking-wide text-orange-600">EXALRON LLP</span>
            <span className="text-zinc-400">| Provider of EMPAYRO</span>
          </p>
        </div>
      </header>

      {/* Body */}
      <section aria-label="Privacy policy" className="relative bg-white/80">
        <Container>
          <article className="mx-auto max-w-6xl space-y-14 py-12 sm:py-16">
            <PrivacyPolicyBody />
          </article>
        </Container>
      </section>
    </div>
  );
}
