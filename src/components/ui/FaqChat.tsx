"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircleQuestion, Plus } from "lucide-react";
import type { AccordionItem } from "@/components/ui/Accordion";
import { EASE } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

/**
 * FAQ: questions and answers only. Cards spring in one by one; opening one slides its answer down
 * with the words rising in, a glowing orange edge marks the open question and the plus turns into
 * a cross. One answer is open at a time.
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
      {/* Heading */}
      <div className="mx-auto max-w-2xl text-center">
        <motion.span
          initial={reduce ? false : { opacity: 0, y: 14, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase"
        >
          <MessageCircleQuestion className="h-3.5 w-3.5" /> {eyebrow}
        </motion.span>
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
          className="heading-display mt-4 text-3xl font-bold text-navy sm:text-4xl"
        >
          {title.split(" ").slice(0, -1).join(" ")}{" "}
          <span className="text-shimmer">{title.split(" ").slice(-1)}</span>
        </motion.h2>
      </div>

      <ul className="mx-auto mt-10 max-w-5xl space-y-3">
        {items.map((it, i) => {
          const on = open === it.id;
          const panelId = `${uid}-a-${i}`;
          const btnId = `${uid}-q-${i}`;
          return (
            <motion.li
              key={it.id}
              initial={reduce ? false : { opacity: 0, y: 34, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 150, damping: 19, delay: i * 0.06 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-500",
                on
                  ? "border-orange-200 shadow-[0_22px_50px_-28px_rgba(249,115,22,0.55)]"
                  : "border-slate-200/90 shadow-[0_8px_24px_-20px_rgba(15,23,42,0.25)] hover:border-orange-200/70",
              )}
            >
              {/* Glowing edge on the open question */}
              <motion.span
                aria-hidden
                className="absolute top-0 bottom-0 left-0 w-[3px] origin-top bg-gradient-to-b from-orange-500 to-amber-400"
                initial={false}
                animate={{ scaleY: on ? 1 : 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              />
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={on}
                  aria-controls={panelId}
                  onClick={() => setOpen(on ? null : it.id)}
                  className="focus-ring flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span
                    className={cn(
                      "font-mono text-xs font-bold tabular-nums transition-colors duration-300",
                      on ? "text-orange-500" : "text-slate-400",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-[15px] font-semibold transition-colors duration-300 sm:text-base",
                      on ? "text-navy" : "text-slate-700 group-hover:text-navy",
                    )}
                  >
                    {it.question}
                  </span>
                  <motion.span
                    aria-hidden
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                      on
                        ? "bg-orange-500 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:bg-orange-50 group-hover:text-orange-500",
                    )}
                    animate={{ rotate: on ? 135 : 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on ? (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    key="a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 pl-[3.25rem] text-[15px] leading-relaxed text-muted sm:px-6 sm:pl-[3.6rem]">
                      {reduce
                        ? it.answer
                        : it.answer.split(" ").map((w, j) => (
                            <motion.span
                              key={j}
                              className="inline-block"
                              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                              transition={{ duration: 0.35, delay: 0.08 + Math.min(j, 40) * 0.012, ease: EASE }}
                            >
                              {w}&nbsp;
                            </motion.span>
                          ))}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
              {/* Closed answers stay in the HTML (hidden) so search engines and the FAQ schema see them. */}
              {on ? null : (
                <div hidden>
                  <p>{it.answer}</p>
                </div>
              )}
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
