import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { CTASection } from "@/components/home/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { faqItems } from "@/config/faq";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FAQs – Team Chat, Video Calls & Meetings",
  description:
    "Answers about Empayro Connect: team messaging, voice and video calls, online meetings, file sharing, security, pricing, supported platforms and support.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQs", path: "/faq" }])} />
      <JsonLd
        data={faqPageJsonLd(
          faqItems.map((item) => ({
            question: item.question,
            answer: item.answer,
          })),
        )}
      />
      <section className="section-shell">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="heading-display text-4xl font-bold text-navy sm:text-5xl">
                Frequently asked questions
              </h1>
              <p className="mt-5 text-lg text-muted">
                Search by topic or keyword to learn how Empayro Connect supports
                workplace communication and collaboration.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <FaqExplorer />
          </div>
        </Container>
      </section>
      <CTASection
        title="Still have a question?"
        description="Ask our team anything about Connect, or see it live in a demo made for your company."
      />
    </>
  );
}
