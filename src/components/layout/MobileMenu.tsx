"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { isNavItemActive } from "@/components/layout/navActive";
import { Button } from "@/components/ui/Button";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

// Only downloaded when the menu is opened.
const MenuPeek = dynamic(() => import("@/components/layout/MenuPeek").then((file) => file.MenuPeek), { ssr: false });

/** Where the menu opens from: the button in the top right corner. */
const CLOSED = "circle(0% at calc(100% - 2.5rem) 2.5rem)";
const OPEN = "circle(150% at calc(100% - 2.5rem) 2.5rem)";

/** Full-screen menu for phones and tablets. It spreads out of the menu button, under the bar, which stays usable. */
export function MobileMenu({ open, pathname, onClose }: { open: boolean; pathname: string; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    // Turning a tablet or widening the window brings the desktop bar back, so the menu has to go.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && onClose();
    desktop.addEventListener("change", onChange);
    document.body.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", onChange);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const flip = (i: number) => ({
    initial: { opacity: 0, y: 40, rotateX: -50 },
    animate: { opacity: 1, y: 0, rotateX: 0 },
    transition: { type: "spring" as const, stiffness: 260, damping: 24, delay: 0.14 + i * 0.035 },
  });

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-label="Mobile navigation"
          data-lenis-prevent
          className="fixed inset-0 z-[100] h-dvh overflow-y-auto overscroll-contain bg-paper lg:hidden"
          initial={{ clipPath: CLOSED }}
          animate={{ clipPath: OPEN }}
          exit={{ clipPath: CLOSED, transition: { duration: 0.35, ease: [0.5, 0, 0.75, 0] } }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav aria-label="Mobile" className="mx-auto flex min-h-full max-w-3xl flex-col gap-5 px-4 pt-[5.5rem] pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:gap-8 sm:px-6 sm:pt-28">
            {mainNav.map((item) =>
              item.type === "dropdown" ? (
                <section key={item.label}>
                  <p className="mb-2.5 text-xs font-bold tracking-[0.18em] text-muted uppercase">{item.label}</p>
                  <ul className="grid grid-cols-2 gap-2 [perspective:900px] sm:gap-3">
                    {item.items.map(({ href, label, description, icon: Icon }, i) => {
                      const active = isNavItemActive(pathname, href);
                      return (
                        <motion.li key={href} {...flip(i)}>
                          <Link
                            href={href}
                            onClick={onClose}
                            aria-current={active ? "page" : undefined}
                            className={cn("focus-ring flex h-full items-center gap-2.5 rounded-2xl border p-2.5 transition active:scale-95 sm:gap-3.5 sm:p-4", active ? "border-orange-500 bg-orange-50" : "border-line bg-ivory")}
                          >
                            {Icon ? (
                              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11", active ? "bg-orange-500 text-[#fff]" : "bg-orange-50 text-orange-600")}>
                                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                              </span>
                            ) : null}
                            <span className="min-w-0">
                              <span className="block text-sm leading-tight font-semibold text-navy sm:text-base">{label}</span>
                              <span className="mt-0.5 hidden text-sm leading-snug text-muted sm:block">{description}</span>
                            </span>
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>
                </section>
              ) : null,
            )}

            <ul className="[perspective:900px]">
              {mainNav.map((item, i) =>
                item.type === "link" ? (
                  <motion.li key={item.href} {...flip(7 + i)} className="border-b border-line">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isNavItemActive(pathname, item.href) ? "page" : undefined}
                      className={cn("focus-ring heading-display flex items-center justify-between py-2.5 text-2xl font-bold sm:py-4 sm:text-4xl", isNavItemActive(pathname, item.href) ? "text-orange-600" : "text-navy")}
                    >
                      {item.label}
                      <ArrowUpRight className="h-5 w-5 text-orange-500 sm:h-7 sm:w-7" />
                    </Link>
                  </motion.li>
                ) : null,
              )}
            </ul>

            <motion.div {...flip(12)} className="relative mt-auto [@media(min-height:740px)]:pt-10" onClick={onClose}>
              <MenuPeek />
              <Button href="/contact" size="lg" className="w-full">
                Contact Us
              </Button>
            </motion.div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
