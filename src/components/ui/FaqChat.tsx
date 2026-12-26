"use client";

import { createElement, useId, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";
import type { AccordionItem } from "@/components/ui/Accordion";
import { EASE } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { faqIconFor } from "./faqIcons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * FAQ: a stack of cards that fold up into place one by one. The open question turns into a dark,
 * glowing card with its answer in large type. One answer is open at a time.
 */
export function FaqChat({
  items,
  title = "Frequently asked questions",
  eyebrow = "FAQ",
}: {
  items: AccordionItem[];
  title?: string;
  eyebrow?: string;
}) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const uid = useId();

  return (
    <div className="relative">
      <motion.div
        className="mx-auto max-w-4xl text-center"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <Eyebrow icon={MessageCircleQuestion}>{eyebrow}</Eyebrow>
        <h2 className="heading-display mt-4 text-3xl font-bold text-navy sm:text-4xl">
          {title}
        </h2>
      </motion.div>

      <ul className="mx-auto mt-10 max-w-4xl space-y-3">
        {items.map((it, i) => (
          <motion.li
            key={it.id}
            className="origin-top"
            initial={reduce ? false : { opacity: 0, transform: "perspective(1100px) rotateX(-70deg)" }}
            whileInView={{ opacity: 1, transform: "perspective(1100px) rotateX(0deg)", transitionEnd: { transform: "none" } }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ type: "spring", stiffness: 120, damping: 15, delay: Math.min(i, 4) * 0.08 }}
          >
            <Question item={it} id={`${uid}-${i}`} on={open === it.id} still={!!reduce} onToggle={() => setOpen(open === it.id ? null : it.id)} />
          </motion.li>
        ))}
      </ul>

      <p className="mt-10 text-center text-muted">
        Still have a question?{" "}
        <Link href="/contact" className="focus-ring inline-flex items-center gap-1 font-semibold text-orange-600 underline-offset-4 hover:underline">
          Ask our team <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </p>
    </div>
  );
}

function Question({ item, id, on, still, onToggle }: { item: AccordionItem; id: string; on: boolean; still: boolean; onToggle: () => void }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[1.75rem] border transition-[background-color,border-color,box-shadow] duration-500",
        on ? "border-transparent bg-[#12222c] shadow-[0_40px_80px_-40px_rgba(10,45,65,0.8)]" : "border-border bg-[#fff] shadow-[0_14px_34px_-28px_rgba(31,29,26,0.5)] hover:border-[#3f8cb5]/50 hover:shadow-[0_24px_44px_-28px_rgba(31,29,26,0.55)]",
      )}
    >
      <span aria-hidden className={cn("absolute inset-0 bg-[radial-gradient(60%_120%_at_0%_0%,rgba(63,140,181,0.6),transparent)] transition-opacity duration-500", !on && "opacity-0")} />
      <h3 className="relative">
        <button
          id={`${id}-q`}
          type="button"
          aria-expanded={on}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="focus-ring flex w-full cursor-pointer items-center gap-4 rounded-[1.75rem] p-3.5 text-left sm:gap-5 sm:p-4 sm:pl-5"
        >
          <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-all duration-500 sm:h-12 sm:w-12", on ? "scale-105 -rotate-6 bg-[#8fcbe8] text-[#12222c]" : "bg-[#e3f0f7] text-[#17607f] group-hover:-rotate-6")}>
            {createElement(faqIconFor(item.question), { className: "h-5 w-5 sm:h-6 sm:w-6", strokeWidth: 1.9, "aria-hidden": true })}
          </span>
          <span className={cn("flex-1 text-base leading-snug font-semibold transition-colors duration-500 sm:text-lg", on ? "text-[#fff]" : "text-navy")}>{item.question}</span>
          <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-500", on ? "rotate-[135deg] bg-[#fff]/15 text-[#fff]" : "bg-ink/5 text-navy group-hover:bg-[#e3f0f7]")} aria-hidden>
            <Plus className="h-5 w-5" />
          </span>
        </button>
      </h3>
      {/* Closed answers stay in the page, so search engines and the FAQ schema see them. */}
      <motion.div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!on}
        className="relative overflow-hidden"
        initial={false}
        animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
        transition={{ duration: still ? 0 : 0.5, ease: EASE }}
      >
        <p className="px-5 pb-5 text-sm leading-relaxed text-[#fff]/85 sm:pr-20 sm:pb-6 sm:pl-[5.5rem] sm:text-base">{item.answer}</p>
      </motion.div>
    </div>
  );
}
