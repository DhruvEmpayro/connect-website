"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import type { FaqItem } from "@/config/faq";
import { cn } from "@/lib/utils";

/** How long Connect "types" before it answers, in ms. */
const TYPING = 1000;
const DOTS = "inset(0% calc(100% - 4.5rem) calc(100% - 3rem) 0% round 1.5rem)";
const FULL = "inset(0% 0rem 0rem 0% round 1.5rem)";

/**
 * One question. Opening it sends it: the bubble crosses to the right, Connect types, and the typing
 * bubble opens into the answer. `open` makes the room, `sent` plays the messages.
 */
export function FaqMessage({ item, icon: Icon, open, sent, still, onToggle }: { item: FaqItem; icon: LucideIcon; open: boolean; sent: boolean; still: boolean; onToggle: () => void }) {
  const id = useId();
  // One switch for both: the dots leave the page in the same moment the answer starts to show.
  const [typed, setTyped] = useState(false);
  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setTyped(true), TYPING);
    return () => {
      clearTimeout(timer);
      setTyped(false);
    };
  }, [sent]);
  const answered = sent && (typed || still);
  const show = (duration: number, delay = 0) => (still || !sent ? { duration: 0 } : { duration, delay, ease: EASE });

  return (
    <div>
      <h3 className={cn("relative w-fit max-w-[92%] transition-[left,translate] ease-[cubic-bezier(0.16,1,0.3,1)] sm:max-w-[85%]", still ? "duration-0" : "duration-700", sent ? "left-full -translate-x-full" : "left-0 translate-x-0")}>
        <button
          id={`${id}-q`}
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className={cn(
            "focus-ring flex min-h-14 cursor-pointer items-center gap-3 rounded-3xl border px-5 py-3 text-left text-[15px] leading-snug font-semibold transition-colors duration-500 sm:text-lg",
            sent ? "rounded-br-md border-transparent bg-[#17607f] text-[#fff]" : "rounded-bl-md border-border bg-[#fff] text-navy hover:border-[#17607f]/50 hover:text-[#17607f]",
          )}
        >
          <Icon className={cn("h-5 w-5 shrink-0 transition-colors duration-500", sent ? "text-[#8fcbe8]" : "text-[#17607f]")} aria-hidden />
          {item.question}
        </button>
      </h3>

      {/* Closed answers stay in the page, so search engines and the FAQ schema see them. */}
      <motion.div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!open}
        className="overflow-hidden"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: still ? 0 : 0.5, ease: EASE }}
      >
        <div className="flex max-w-3xl items-start gap-3 pt-3 pb-5">
          <motion.span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-[#fff]" initial={false} animate={{ scale: sent ? 1 : 0 }} transition={show(0.5, 0.25)}>
            <Image src="/images/connect-mark.webp" alt="" width={52} height={27} className="h-auto w-6" />
          </motion.span>
          <motion.div initial={false} animate={{ opacity: sent ? 1 : 0 }} transition={show(0.2, 0.35)} className="relative min-w-0">
            <motion.p className="min-h-12 bg-[#dcebf2] px-5 py-4 text-[15px] leading-relaxed text-navy sm:px-6 sm:text-base" initial={false} animate={{ clipPath: answered ? FULL : DOTS }} transition={show(0.7)}>
              <motion.span initial={false} animate={{ opacity: answered ? 1 : 0 }} transition={show(0.4, answered ? 0.15 : 0)}>
                {item.answer}
              </motion.span>
            </motion.p>
            {sent && !answered ? (
              <span aria-hidden className="absolute top-0 left-0 flex h-12 w-18 items-center justify-center gap-1.5">
                {[0, 1, 2].map((dot) => (
                  <motion.span key={dot} className="h-2 w-2 rounded-full bg-[#17607f]" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.45, delay: 0.2 + dot * 0.1, repeat: Infinity }} />
                ))}
              </span>
            ) : null}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
