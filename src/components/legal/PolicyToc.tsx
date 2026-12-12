"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Printer } from "lucide-react";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { cn } from "@/lib/utils";

export type TocSection = { id: string; num: string; title: string };


/** Sticky "On this page" list with scroll-spy, mobile dropdown and print. */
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
    <nav aria-label={label} className="rounded-[22px] border border-border bg-white p-5 shadow-sm print:hidden">
      <p className="text-xs font-bold tracking-[0.14em] text-orange-600 uppercase">On this page</p>
      <ol className="mt-4 hidden space-y-0.5 lg:block">
        {sections.map((sec) => {
          const on = active === sec.id;
          return (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                onClick={(e) => goTo(e, sec.id)}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "flex items-start gap-3 rounded-xl px-3 py-2 text-[13.5px] leading-snug transition-colors duration-300",
                  on ? "bg-orange-50 text-navy" : "text-muted hover:bg-orange-50/60 hover:text-navy",
                )}
              >
                <span className={cn("mt-px font-mono text-[11px] tracking-[0.1em]", on ? "text-orange-600" : "text-zinc-400")}>
                  {sec.num}
                </span>
                <span className={cn(on && "font-medium")}>{sec.title}</span>
              </a>
            </li>
          );
        })}
      </ol>

      <details className="group mt-3 lg:hidden">
        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between rounded-xl bg-orange-50 px-4 text-[14px] font-medium text-navy">
          Jump to a section
          <span aria-hidden className="text-muted transition-transform group-open:rotate-180">▾</span>
        </summary>
        <ol className="mt-2 space-y-0.5">
          {sections.map((sec) => (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                onClick={(e) => goTo(e, sec.id)}
                className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[14px] text-muted hover:bg-orange-50 hover:text-navy"
              >
                <span className="font-mono text-[11px] text-zinc-400">{sec.num}</span>
                {sec.title}
              </a>
            </li>
          ))}
        </ol>
      </details>

      <button
        type="button"
        onClick={() => window.print()}
        className="mt-4 hidden min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full text-[13px] font-medium text-muted ring-1 ring-border transition ring-inset hover:bg-orange-50 hover:text-navy lg:inline-flex"
      >
        <Printer className="h-4 w-4" aria-hidden /> Print policy
      </button>
    </nav>
  );
}
