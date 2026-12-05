"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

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

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 z-[110] cursor-pointer bg-zinc-950/50 backdrop-blur-sm lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[120] flex w-[min(100%,22rem)] flex-col border-l border-border bg-white shadow-2xl lg:hidden"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
              <BrandLogo />
              <button
                type="button"
                className="focus-ring flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-white text-navy transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
                onClick={onClose}
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Navigation Links */}
            <nav
              className="connect-mockup-scroll flex-1 overflow-y-auto px-4 py-4"
              aria-label="Mobile"
            >
              <ul className="space-y-4">
                {mainNav.map((item) => {
                  if (item.type === "link") {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href));
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={cn(
                            "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition",
                            isActive
                              ? "border-orange-200 bg-orange-50/70 text-orange-600"
                              : "border-transparent text-navy hover:border-orange-200/70 hover:bg-orange-50/40 hover:text-orange-600",
                          )}
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li key={item.label} className="space-y-2">
                      <p className="px-2 text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                        {item.label}
                      </p>
                      <ul className="space-y-1">
                        {item.items.map((sub) => {
                          const Icon = sub.icon;
                          const isActive = pathname === sub.href;
                          return (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                onClick={onClose}
                                className={cn(
                                  "group flex items-center gap-3 rounded-xl border px-2.5 py-2 text-sm transition",
                                  isActive
                                    ? "border-orange-200 bg-orange-50/70 font-semibold text-orange-600"
                                    : "border-transparent text-navy/90 hover:border-orange-200/70 hover:bg-orange-50/40 hover:text-orange-600",
                                )}
                              >
                                {Icon ? (
                                  <span
                                    className={cn(
                                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition",
                                      isActive
                                        ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xs"
                                        : "bg-orange-50 text-orange-600 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white",
                                    )}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </span>
                                ) : null}
                                <span className="min-w-0 truncate">
                                  {sub.label}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer Footer CTA */}
            <div className="border-t border-border bg-zinc-50/70 px-5 py-4" onClick={onClose}>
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
