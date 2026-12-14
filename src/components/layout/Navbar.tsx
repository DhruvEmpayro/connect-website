"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

function isNavItemActive(pathname: string, href: string) {
  if (pathname === href) return true;
  // Avoid "/features" matching every "/features/..." child route.
  if (href !== "/" && href !== "/features" && pathname.startsWith(`${href}/`)) {
    return true;
  }
  return false;
}

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  const openMenu = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenDropdown(null), 120);
  };

  const activeDropdown = mainNav.find(
    (item) => item.type === "dropdown" && item.label === openDropdown,
  );

  return (
    <>
      <header
        ref={navRef}
        className="fixed top-2 right-0 left-0 z-[101] px-2 sm:top-4 sm:px-4"
      >
        <nav
          className="relative mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2 rounded-2xl border border-border/80 bg-white/95 px-3 py-2 shadow-[0_8px_30px_rgba(15,23,42,0.12),0_2px_8px_rgba(15,23,42,0.06)] backdrop-blur-xl backdrop-saturate-150 sm:gap-3 sm:px-5 sm:py-3 lg:px-6"
          aria-label="Primary"
        >
          <BrandLogo className="min-w-0 flex-1 lg:flex-none" />

          <div className="hidden items-center gap-1 lg:flex xl:gap-2">
            {mainNav.map((item) => {
              if (item.type === "link") {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "focus-ring inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-all xl:px-3 xl:text-base",
                      active
                        ? "font-semibold text-orange-600"
                        : "text-slate-600 hover:text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.label;
              const groupActive = item.items.some((sub) =>
                isNavItemActive(pathname, sub.href),
              );

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => openMenu(item.label)}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    className={cn(
                      "focus-ring flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-medium xl:px-3 xl:text-base",
                      groupActive
                        ? "font-semibold text-orange-600"
                        : isOpen
                        ? "text-primary"
                        : "text-slate-600 hover:bg-slate-50 hover:text-primary",
                    )}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          <AnimatePresence>
            {activeDropdown && activeDropdown.type === "dropdown" ? (
              <motion.div
                key={activeDropdown.label}
                initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                onMouseEnter={() => openMenu(activeDropdown.label)}
                onMouseLeave={scheduleClose}
                className="absolute inset-x-0 top-full z-50 mt-1 hidden w-full lg:block"
              >
                <div className="overflow-hidden rounded-2xl border border-border/80 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.18),0_4px_12px_rgba(15,23,42,0.06)] backdrop-blur-xl">
                  <div className="mb-4 flex items-center justify-between border-b border-slate-100/80 pb-3">
                    <span className="text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">
                      {activeDropdown.label}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "grid gap-3",
                      activeDropdown.items.length > 4
                        ? "grid-cols-3 xl:grid-cols-4"
                        : "grid-cols-2 xl:grid-cols-3",
                    )}
                  >
                    {activeDropdown.items.map((sub) => {
                      const active = isNavItemActive(pathname, sub.href);
                      const Icon = sub.icon;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          prefetch
                          className={cn(
                            "focus-ring group flex items-start gap-3 rounded-xl border px-3 py-3 transition-all duration-200",
                            active
                              ? "border-orange-200 bg-orange-50/50"
                              : "border-transparent hover:border-orange-200/80 hover:bg-orange-50/35",
                          )}
                          onClick={() => {
                            // Close after Link starts navigation — immediate unmount can cancel it.
                            requestAnimationFrame(() => setOpenDropdown(null));
                          }}
                        >
                          {Icon ? (
                            <span
                              className={cn(
                                "mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200",
                                active
                                  ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-sm"
                                  : "bg-orange-50 text-orange-600 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white group-hover:shadow-md",
                              )}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                          ) : null}
                          <span className="min-w-0">
                            <span
                              className={cn(
                                "block text-sm font-semibold transition-colors duration-200",
                                active
                                  ? "text-orange-600"
                                  : "text-navy group-hover:text-orange-600",
                              )}
                            >
                              {sub.label}
                            </span>
                            {sub.description ? (
                              <span className="mt-0.5 block text-xs leading-relaxed text-muted transition-colors duration-200 group-hover:text-navy/75">
                                {sub.description}
                              </span>
                            ) : null}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden lg:block">
              <Button href="/contact" size="sm">
                Contact Us
              </Button>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-navy transition active:bg-slate-100 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <div className="h-[4.75rem] sm:h-[5.75rem] md:h-[6.5rem]" aria-hidden />

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
