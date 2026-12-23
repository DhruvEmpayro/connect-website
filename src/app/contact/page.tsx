import { Headphones } from "lucide-react";
import { ContactJourney } from "@/components/contact/ContactJourney";
import { ContactLetter } from "@/components/contact/ContactLetter";
import { Aurora } from "@/components/motion/Aurora";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata = buildMetadata({
  title: "Contact Sales & Book a Free Demo",
  description:
    "Talk to the Empayro Connect team: book a free personalized demo, ask about pricing, or plan a secure team chat and video meeting rollout for your company.",
  path: "/contact",
  keywords: ["Empayro Connect demo", "business chat demo", "contact EMPAYRO"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }])} />
      <section className="section-shell relative overflow-hidden">
        <Aurora />
        <Container className="relative">
          <Reveal className="relative z-40 mx-auto max-w-4xl text-center">
            <Eyebrow icon={Headphones}>We&apos;re here to help</Eyebrow>
            <h1 className="heading-display mt-4 text-4xl font-bold text-navy sm:text-6xl">
              Let&apos;s get your team connected.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-balance text-muted">
              Share a few details and pick a slot. Our team will show you how Connect brings chat, calls, meetings, and files into one secure workspace.
            </p>
            <p className="mt-3 text-muted">
              Prefer email?{" "}
              <a href="mailto:sales@empayro.com" className="focus-ring font-semibold text-orange-600 underline-offset-4 hover:underline">
                sales@empayro.com
              </a>
            </p>
          </Reveal>
          <ContactLetter />
        </Container>
      </section>
      <ContactJourney />
    </>
  );
}
