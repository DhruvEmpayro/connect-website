"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeIndianRupee, BellRing, CalendarDays, FileSearch, Headphones, type LucideIcon, MessagesSquare, MonitorSmartphone, Rocket, Search, ShieldCheck, SlidersHorizontal, Video } from "lucide-react";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { faqTopics } from "@/config/faq";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { FaqMessage } from "./FaqMessage";
import { FaqThinker } from "./FaqThinker";
import type { PerformerHandle } from "@/components/ui/Performer";
import { idea } from "@/components/ui/jumperTurns";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ICONS: Record<string, LucideIcon> = {
  "getting-started": Rocket,
  messaging: MessagesSquare,
  calls: Video,
  meetings: CalendarDays,
  files: FileSearch,
  "daily-work": BellRing,
  admin: SlidersHorizontal,
  security: ShieldCheck,
  pricing: BadgeIndianRupee,
  apps: MonitorSmartphone,
  support: Headphones,
};

/** The FAQ as one long chat, topic by topic: send a question and Connect answers it. */
export function FaqExplorer() {
  const reduce = !!useReducedMotion();
  const [query, setQuery] = useState("");
  // Several answers can stay open: closing one above would make the page jump.
  const [open, setOpen] = useState([faqTopics[0].items[0].id]);
  // The first question is sent a moment after the page opens, to show how it works.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(timer);
  }, []);

  const words = query.trim().toLowerCase();
  const topics = faqTopics.map((topic) => ({ ...topic, items: topic.items.filter((item) => `${item.question}\n${item.answer}`.toLowerCase().includes(words)) }));
  const found = topics.filter((topic) => topic.items.length);
  const total = found.reduce((sum, topic) => sum + topic.items.length, 0);
  const active = useActiveSection(found.map((topic) => topic.id).join(" "));

  // On phones the topics are one row: keep the one being read in view.
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const chip = row.current?.querySelector<HTMLElement>("[aria-current]");
    if (chip) row.current!.scrollTo({ left: chip.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  const goTo = (id: string) => {
    const section = document.getElementById(id);
    if (section) smoothScrollTo(section);
  };
  // One beside the topics on large screens, one on the search field on small ones. Only one is ever on the screen.
  const beside = useRef<PerformerHandle>(null);
  const above = useRef<PerformerHandle>(null);
  const toggle = (id: string) => {
    setOpen((now) => (now.includes(id) ? now.filter((other) => other !== id) : [...now, id]));
    if (!open.includes(id)) for (const person of [beside, above]) person.current?.play(idea());
  };

  return (
    <div>
      <div className="relative mx-auto max-w-2xl max-lg:mt-28">
        <FaqThinker ref={above} className="right-8 bottom-full -mb-0.5 h-24 w-24 lg:hidden" />
        <Search className="pointer-events-none absolute top-1/2 left-6 h-5 w-5 -translate-y-1/2 text-[#17607f]" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for a word, like “guest”"
          aria-label="Search FAQs"
          className="focus-ring h-16 w-full rounded-full border border-border bg-[#fff] pr-6 pl-15 text-base text-navy shadow-[0_24px_50px_-34px_rgba(31,29,26,0.6)] outline-none"
        />
      </div>
      <p role="status" className="mt-4 h-5 text-center text-sm text-muted">
        {words && total ? `${total} ${total === 1 ? "question" : "questions"} found` : ""}
      </p>

      <div className="mx-auto mt-6 grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-8 lg:mt-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        <nav aria-label="Topics" className="sticky top-20 z-20 min-w-0 lg:top-28 lg:self-start">
          <div ref={row} className="relative flex gap-1 overflow-x-auto rounded-full border border-border bg-[#fff] p-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
            {topics.map(({ id, title, items }) => {
              const Icon = ICONS[id];
              const on = id === active;
              return (
                <button
                  key={id}
                  type="button"
                  disabled={!items.length}
                  aria-current={on ? "location" : undefined}
                  onClick={() => goTo(id)}
                  className={cn("focus-ring relative flex h-10 shrink-0 cursor-pointer items-center gap-3 rounded-full px-4 text-sm font-semibold transition-colors disabled:cursor-default disabled:opacity-40", on ? "text-[#fff]" : "text-navy enabled:hover:text-[#17607f]")}
                >
                  {on ? <motion.span layoutId="faq-topic" className="absolute inset-0 rounded-full bg-[#17607f]" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }} /> : null}
                  <Icon className="relative h-4 w-4 shrink-0" aria-hidden />
                  <span className="relative whitespace-nowrap">{title}</span>
                </button>
              );
            })}
          </div>
          {/* Below the topics, where the screen is tall enough for both. */}
          <div className="relative mt-6 hidden h-32 border-b-2 border-[#17607f]/25 lg:[@media(min-height:760px)]:block">
            <FaqThinker ref={beside} className="bottom-0 left-4 h-32 w-32" />
          </div>
        </nav>

        <div className="min-w-0 space-y-14 lg:min-h-[32rem]">
          {found.map(({ id, title, items }) => {
            const Icon = ICONS[id];
            return (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-40 lg:scroll-mt-28">
                <h2 id={`${id}-title`} className="heading-display text-2xl font-bold text-navy sm:text-3xl">
                  {title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {items.map((item, i) => (
                    <motion.li
                      key={item.id}
                      initial={reduce ? false : { opacity: 0, x: -28 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 26, delay: i * 0.05 }}
                    >
                      <FaqMessage item={item} icon={Icon} open={open.includes(item.id)} sent={open.includes(item.id) && (ready || reduce)} still={reduce} onToggle={() => toggle(item.id)} />
                    </motion.li>
                  ))}
                </ul>
              </section>
            );
          })}
          {found.length ? null : (
            <div>
              <p className="heading-display text-2xl font-bold text-navy">No answer for “{query.trim()}”</p>
              <p className="mt-2 text-muted">Try another word, or ask our team directly.</p>
              <Link href="/contact" className="focus-ring mt-5 inline-flex h-11 items-center rounded-full bg-[#17607f] px-5 text-sm font-semibold text-[#fff]">
                Ask our team
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
