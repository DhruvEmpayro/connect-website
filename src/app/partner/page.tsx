import { ArrowRight, ClipboardPen, Handshake, UserCheck } from "lucide-react";
import { CTABox } from "@/components/ui/CTABox";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal } from "@/components/motion/Reveal";
import { PartnerApplication } from "@/components/partner/PartnerApplication";
import { ReferralLoop } from "@/components/partner/ReferralLoop";
import { ReferralTown } from "@/components/partner/ReferralTown";
import { VisitingCards } from "@/components/partner/VisitingCards";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqChat } from "@/components/ui/FaqChat";
import { PARTNER_FAQS } from "@/config/partner";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Partner Program – Refer & Resell EMPAYRO",
  description:
    "Join the EMPAYRO Partner Program: refer businesses, earn commission on collected revenue, and let our team handle demos, onboarding, and support.",
  path: "/partner",
  keywords: ["EMPAYRO partner program", "SaaS reseller program India", "HR software referral"],
});

const faqs = PARTNER_FAQS.map((f, i) => ({ id: `partner-faq-${i}`, ...f }));

export default function PartnerPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Partner Program", path: "/partner" }])} />
      <section className="section-shell relative overflow-hidden">
        <Aurora />
        <Container className="relative">
          <Reveal className="text-center">
            <Eyebrow icon={Handshake}>Partner Program</Eyebrow>
            <h1 className="heading-display mt-4 text-4xl font-bold text-balance text-navy sm:text-5xl">Refer a business. Earn a commission.</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-balance text-muted">
              Know a business that needs better HR, payroll, projects, or team chat? Introduce them to EMPAYRO, and earn when they become a client.
            </p>
            <a href="#partner-form" className="group focus-ring mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#17607f] px-8 font-semibold text-[#fff] shadow-[0_18px_40px_-18px_rgba(23,96,127,0.9)] transition hover:brightness-110">
              Become a partner
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
          </Reveal>
          <div className="mx-auto mt-10 max-w-6xl">
            <ReferralTown />
          </div>
        </Container>
      </section>

      <ReferralLoop />

      <section className="section-shell border-t border-line">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow icon={UserCheck}>Who it&apos;s for</Eyebrow>
            <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-4xl">Do you work with businesses?</h2>
            <p className="mt-3 text-base text-balance text-muted">Then you probably know one that needs EMPAYRO. These partners often do.</p>
          </Reveal>
          <VisitingCards />
        </Container>
      </section>

      <section id="partner-form" className="section-shell scroll-mt-16 overflow-x-clip border-t border-line">
        <Container>
          <Reveal className="text-center">
            <Eyebrow icon={ClipboardPen}>Apply now</Eyebrow>
            <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">Become an EMPAYRO partner.</h2>
          </Reveal>
          <PartnerApplication />
        </Container>
      </section>

      <section className="section-shell border-t border-line">
        <Container className="max-w-6xl">
          <FaqChat items={faqs} />
        </Container>
      </section>

      <CTABox
        title="Ready to refer your first business?"
        description="Apply in under five minutes. Our partner team replies within two working days and sends your referral link."
        action={{ label: "Become a partner", href: "#partner-form" }}
        emailSales={false}
        scene="partner"
      />
    </>
  );
}
