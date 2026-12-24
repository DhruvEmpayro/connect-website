import { MessageCircleQuestion } from "lucide-react";
import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { CTABox } from "@/components/ui/CTABox";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { faqItems } from "@/config/faq";
import { breadcrumbJsonLd, buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FAQs – Team Chat, Video Calls & Meetings",
  description:
    "Answers about Empayro Connect: messaging, calls, meetings, files, admin controls, security, plans and GST, supported devices, and how to get help.",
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
              <Eyebrow icon={MessageCircleQuestion}>FAQ</Eyebrow>
              <h1 className="heading-display mt-4 text-4xl font-bold text-navy sm:text-6xl">
                Frequently asked questions
              </h1>
              <p className="mt-4 text-lg text-balance text-muted">
                Pick a question and Connect replies. Or search for a word.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <FaqExplorer />
          </div>
        </Container>
      </section>
      <CTABox
        title="Still have a question?"
        description="Ask our team anything about Connect, or see it live in a demo made for your company."
        action={{ label: "Ask our team", href: "/contact" }}
      />
    </>
  );
}
