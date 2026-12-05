import { Container } from "@/components/ui/Container";

export type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export function LegalPage({
  title,
  intro,
  notice,
  sections,
}: {
  title: string;
  intro: string;
  notice?: string;
  sections: LegalSection[];
}) {
  return (
    <section className="section-shell">
      <Container className="max-w-3xl">
        {notice ? (
          <p className="mb-6 rounded-xl border border-orange-200 bg-orange-50/70 px-4 py-3 text-sm text-navy">
            {notice}
          </p>
        ) : null}
        <h1 className="heading-display text-4xl font-bold text-navy">{title}</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-navy">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {section.bullets?.length ? (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
