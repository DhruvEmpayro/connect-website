"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { cn } from "@/lib/utils";

export type TocSection = { id: string; num: string; title: string };


/** Sticky "On this page" list with scroll-spy, mobile dropdown. */
export function PolicyToc({ sections, label }: { sections: TocSection[]; label: string }) {
  const [active, setActive] = useState(sections[0]?.id);
  const programmatic = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (programmatic.current) return;
      const triggerY = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= triggerY) {
          setActive(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [sections]);

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    setActive(id);
    programmatic.current = true;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    smoothScrollTo(el);
    window.history.replaceState(null, "", `#${id}`);
    timeoutRef.current = setTimeout(() => {
      programmatic.current = false;
    }, 1300);
  };

  return (
    <nav aria-label={label}>
      <p className="hidden text-sm font-semibold text-navy lg:block">On this page</p>
      <ol className="mt-3 hidden border-l border-border lg:block">
        {sections.map((sec) => {
          const on = active === sec.id;
          return (
            <li key={sec.id} className="relative">
              {on ? <motion.span layoutId="toc-marker" className="absolute inset-y-0 -left-0.5 w-[3px] rounded-full bg-[#17607f]" transition={{ type: "spring", stiffness: 380, damping: 34 }} /> : null}
              <a
                href={`#${sec.id}`}
                onClick={(e) => goTo(e, sec.id)}
                aria-current={on ? "location" : undefined}
                className={cn("focus-ring block rounded-r-lg py-1.5 pl-4 text-[13.5px] leading-snug transition-colors duration-300", on ? "font-semibold text-navy" : "text-muted hover:text-navy")}
              >
                {sec.title}
              </a>
            </li>
          );
        })}
      </ol>

      <details className="group rounded-2xl border border-border bg-[#fff] lg:hidden">
        <summary className="focus-ring flex min-h-12 cursor-pointer list-none items-center justify-between rounded-2xl px-5 text-[15px] font-semibold text-navy">
          On this page
          <ChevronDown className="h-5 w-5 text-[#17607f] transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <ol className="px-2 pb-2">
          {sections.map((sec) => (
            <li key={sec.id}>
              <a href={`#${sec.id}`} onClick={(e) => goTo(e, sec.id)} className="focus-ring flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] text-muted">
                <span className="text-xs font-semibold text-[#17607f] tabular-nums">{sec.num}</span>
                {sec.title}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
