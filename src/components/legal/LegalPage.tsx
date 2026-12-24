import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { type LegalSection, Marked } from "./LegalParts";
import { PolicyToc } from "./PolicyToc";

const DOCUMENTS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Security", href: "/security" },
];

const numberOf = (index: number) => String(index + 1).padStart(2, "0");

/** The shared layout of the legal documents. Every section starts with its meaning in plain words. */
export function LegalPage({ title, path, intro, effectiveDate, sections }: { title: string; path: string; intro: string; effectiveDate: string; sections: LegalSection[] }) {
  return (
    <div className="section-shell !pt-6 sm:!pt-8">
      <Container className="max-w-6xl">
        <Reveal>
          <nav aria-label="Legal documents" className="-mx-1 flex flex-wrap gap-1 print:hidden">
            {DOCUMENTS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={href === path ? "page" : undefined}
                className={cn("focus-ring inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors", href === path ? "bg-[#17607f] text-[#fff]" : "text-muted hover:text-navy")}
              >
                {label}
              </Link>
            ))}
          </nav>
          <h1 className="heading-display mt-8 text-4xl font-bold text-navy sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{intro}</p>
          <p className="mt-4 text-sm text-muted">
            Effective {effectiveDate} · {siteConfig.company.legalName}, provider of EMPAYRO
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 print:block">
          <aside className="lg:sticky lg:top-28 lg:self-start print:hidden">
            <PolicyToc label={`${title} sections`} sections={sections.map(({ id, title }, i) => ({ id, title, num: numberOf(i) }))} />
          </aside>
          <article className="max-w-3xl min-w-0 divide-y divide-border">
            {sections.map(({ id, title, short, content }, i) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 space-y-5 py-10 first:pt-0">
                <h2 id={`${id}-title`} className="heading-display flex items-baseline gap-3 text-2xl font-bold text-navy sm:text-3xl">
                  <span aria-hidden className="text-sm font-semibold text-[#17607f] tabular-nums">
                    {numberOf(i)}
                  </span>
                  {title}
                </h2>
                <Marked>{short}</Marked>
                <div className="space-y-4 text-[15px] leading-[1.8] text-zinc-600">{content}</div>
              </section>
            ))}
          </article>
        </div>
      </Container>
    </div>
  );
}
