"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Mobile navigation: a floating drawer. Features are a compact two-column grid of tiles, the other
 * pages a short list; everything staggers in as the drawer slides open.
 */
export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Stagger index across the whole drawer.
  let order = 0;
  const rise = () => {
    const i = order++;
    return reduceMotion
      ? {}
      : {
          initial: { opacity: 0, x: 18 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.32, delay: 0.08 + Math.min(i, 14) * 0.03, ease: [0.16, 1, 0.3, 1] as const },
        };
  };

  const links = mainNav.filter((item) => item.type === "link");
  const groups = mainNav.flatMap((item) => (item.type === "dropdown" ? [item] : []));

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 z-[110] cursor-pointer bg-zinc-950/40 backdrop-blur-[2px] lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[120] flex h-dvh w-[min(100%,20rem)] flex-col overflow-hidden rounded-l-2xl border-y-0 border-r-0 paper-grain border-l border-line bg-paper shadow-[0_30px_80px_-20px_rgba(64,46,22,0.45)] lg:hidden"
            initial={reduceMotion ? false : { x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <BrandLogo />
              <button
                type="button"
                className="focus-ring flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-navy transition hover:bg-orange-50 hover:text-orange-600"
                onClick={onClose}
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="connect-mockup-scroll flex-1 overflow-y-auto px-3 pb-3" aria-label="Mobile">
              {groups.map((item) => (
                  <section key={item.label} className="mb-3">
                    <motion.p {...rise()} className="px-1.5 pb-2 text-[10.5px] font-bold tracking-[0.14em] text-slate-400 uppercase">
                      {item.label}
                    </motion.p>
                    <ul className="grid grid-cols-1 gap-1.5">
                      {item.items.map((sub, i) => {
                        const Icon = sub.icon;
                        const isActive = pathname === sub.href;
                        const lead = i === 0;
                        return (
                          <motion.li
                            key={sub.href}
                            {...rise()}
                            className={cn(
                              !lead &&
                                "relative ml-5 before:absolute before:top-[-0.4rem] before:bottom-[-0.4rem] before:-left-3 before:w-px before:bg-slate-200",
                            )}
                          >
                            <Link
                              href={sub.href}
                              onClick={onClose}
                              className={cn(
                                "group flex h-full items-center gap-2 rounded-xl px-2.5 py-2 text-[13px] font-semibold transition-colors",
                                lead
                                  ? "bg-zinc-950 text-white"
                                  : isActive
                                    ? "bg-orange-50 text-orange-600 ring-1 ring-orange-200"
                                    : "bg-slate-50 text-navy active:bg-orange-50",
                              )}
                            >
                              {Icon ? (
                                <span
                                  className={cn(
                                    "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                                    lead || isActive
                                      ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white"
                                      : "bg-white text-orange-600 shadow-xs",
                                  )}
                                >
                                  <Icon className="h-3.5 w-3.5" />
                                </span>
                              ) : null}
                              <span className="min-w-0 flex-1 leading-tight">{sub.label}</span>
                              {lead ? <ArrowUpRight className="h-4 w-4 text-orange-400" /> : null}
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </section>
              ))}

              <ul className="space-y-1 border-t border-slate-100 pt-3">
                {links.map((item) => {
                  if (item.type !== "link") return null;
                  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <motion.li key={item.href} {...rise()}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-colors",
                          isActive ? "bg-orange-50 text-orange-600" : "text-navy active:bg-slate-50",
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 opacity-40" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-slate-100 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]" onClick={onClose}>
              <Button href="/contact" className="w-full justify-center">
                Contact Us
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
