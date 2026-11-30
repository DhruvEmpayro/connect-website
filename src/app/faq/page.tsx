import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { faqItems } from "@/config/faq";
import { buildMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "FAQ",
  description:
    "Find answers about EMPAYRO Connect messaging, voice and video, meetings, file sharing, security, pricing, and support.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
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
                Search by topic or keyword to learn how EMPAYRO Connect supports
                workplace communication and collaboration.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <FaqExplorer />
          </div>
        </Container>
      </section>
    </>
  );
}
