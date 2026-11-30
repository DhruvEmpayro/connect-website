"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { faqCategories, faqItems } from "@/config/faq";
import { cn } from "@/lib/utils";

export function FaqExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof faqCategories)[number] | "All">(
    "All",
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return faqItems.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        !normalized ||
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search FAQs"
          aria-label="Search FAQs"
          className="focus-ring h-12 w-full rounded-xl border border-border bg-white pr-4 pl-10 text-sm outline-none"
        />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {(["All", ...faqCategories] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={cn(
              "focus-ring rounded-full px-3 py-1.5 text-xs font-semibold transition",
              category === item
                ? "bg-primary text-white"
                : "border border-border bg-white text-navy hover:bg-primary/5",
            )}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        {filtered.length ? (
          <Accordion
            items={filtered.map((item) => ({
              id: item.id,
              question: item.question,
              answer: item.answer,
            }))}
          />
        ) : (
          <p className="rounded-2xl border border-border bg-white px-5 py-8 text-center text-sm text-muted">
            No FAQs match your search. Try another keyword or category.
          </p>
        )}
      </div>
    </div>
  );
}
