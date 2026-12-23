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
          className="relative mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2 rounded-2xl border border-line bg-paper/80 px-3 py-2 shadow-[0_18px_40px_-28px_rgba(64,46,22,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl backdrop-saturate-150 sm:gap-3 sm:px-5 sm:py-3 lg:px-6"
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
                      "focus-ring relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[11.5px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 xl:px-3.5 xl:text-xs",
                      active
                        ? "text-ink after:absolute after:bottom-0.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-orange-500"
                        : "text-ink/60 hover:text-ink",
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
                      "focus-ring relative flex items-center gap-1 rounded-lg px-2.5 py-2 text-[11.5px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 xl:px-3.5 xl:text-xs",
                      groupActive
                        ? "text-ink after:absolute after:bottom-0.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-orange-500"
                        : isOpen
                        ? "text-ink"
                        : "text-ink/60 hover:text-ink",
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
              <div className="pointer-events-none absolute inset-x-0 top-full z-50 hidden justify-center pt-2 lg:flex">
                <motion.div
                  key={activeDropdown.label}
                  initial={reduceMotion ? false : { opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.12 } }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  style={{ transformOrigin: "top center" }}
                  onMouseEnter={() => openMenu(activeDropdown.label)}
                  onMouseLeave={scheduleClose}
                  className="pointer-events-auto w-[min(880px,calc(100vw-3rem))]"
                >
                  {(() => {
                    const [lead, ...rest] = activeDropdown.items;
                    const LeadIcon = lead.icon;
                    const close = () => requestAnimationFrame(() => setOpenDropdown(null));
                    return (
                      <div className="flex gap-3 rounded-2xl border border-line bg-ivory p-3 shadow-[0_30px_70px_-24px_rgba(64,46,22,0.45),0_4px_12px_rgba(64,46,22,0.06)]">
                        {/* Lead tile: the overview page */}
                        <Link
                          href={lead.href}
                          prefetch
                          onClick={close}
                          className="focus-ring group relative flex w-[210px] shrink-0 flex-col justify-between overflow-hidden rounded-xl bg-zinc-950 p-4 text-white"
                        >
                          <span
                            aria-hidden
                            className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-orange-500/40 blur-2xl transition-transform duration-500 group-hover:scale-125"
                          />
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-0 opacity-30"
                            style={{
                              backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1.3px)",
                              backgroundSize: "14px 14px",
                            }}
                          />
                          {LeadIcon ? (
                            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-ink shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)]">
                              <LeadIcon className="h-4 w-4" />
                            </span>
                          ) : null}
                          <span className="relative mt-8 block">
                            <span className="block text-sm font-semibold">{lead.label}</span>
                            {lead.description ? (
                              <span className="mt-1 block text-xs leading-relaxed text-white/60">{lead.description}</span>
                            ) : null}
                            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-orange-400">
                              Explore
                              <ChevronDown className="h-3 w-3 -rotate-90 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </span>
                        </Link>

                        {/* The rest: compact two-column list */}
                        <div className="grid flex-1 grid-cols-2 content-start gap-1">
                          {rest.map((sub, i) => {
                            const active = isNavItemActive(pathname, sub.href);
                            const Icon = sub.icon;
                            return (
                              <motion.div
                                key={sub.href}
                                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25, delay: 0.03 + i * 0.025, ease: "easeOut" }}
                              >
                                <Link
                                  href={sub.href}
                                  prefetch
                                  onClick={close}
                                  className={cn(
                                    "focus-ring group flex h-full items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-150",
                                    active
                                      ? "border-orange-200 bg-orange-50"
                                      : "border-transparent hover:border-line hover:bg-paper",
                                  )}
                                >
                                  {Icon ? (
                                    <span
                                      className={cn(
                                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-150",
                                        active
                                          ? "bg-orange-500 text-white"
                                          : "bg-orange-50 text-orange-600 group-hover:bg-orange-500 group-hover:text-white",
                                      )}
                                    >
                                      <Icon className="h-4 w-4" />
                                    </span>
                                  ) : null}
                                  <span className="min-w-0">
                                    <span
                                      className={cn(
                                        "block text-[13px] leading-tight font-semibold",
                                        active ? "text-orange-600" : "text-navy",
                                      )}
                                    >
                                      {sub.label}
                                    </span>
                                    {sub.description ? (
                                      <span className="mt-0.5 line-clamp-2 block text-[11.5px] leading-snug text-muted">{sub.description}</span>
                                    ) : null}
                                  </span>
                                </Link>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              </div>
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
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-ivory text-navy transition active:bg-paper-2 lg:hidden"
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
