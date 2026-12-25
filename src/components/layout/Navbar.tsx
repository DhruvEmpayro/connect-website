"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { isNavItemActive } from "@/components/layout/navActive";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { Button } from "@/components/ui/Button";
import { mainNav } from "@/config/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

const LINK = "focus-ring relative inline-flex items-center rounded-full px-3.5 py-2.5 text-[11.5px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 xl:px-5 xl:text-xs";

/** Floating bar: wide at the top of a page, and drawn in to a compact pill once the page scrolls. */
export function Navbar() {
  const pathname = usePathname();
  const compact = useScrolled(60);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  /** The link under the pointer; the highlight glides to it. */
  const [pointed, setPointed] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef(0);

  // A new page closes whatever was open.
  const [page, setPage] = useState(pathname);
  if (page !== pathname) {
    setPage(pathname);
    setMobileOpen(false);
    setOpenLabel(null);
  }

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenLabel(null);
      setMobileOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenLabel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  const openMenu = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenLabel(label);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenLabel(null), 160);
  };

  const dropdown = mainNav.find((item) => item.type === "dropdown" && item.label === openLabel);

  return (
    <MotionConfig reducedMotion="user">
      <header ref={navRef} data-lenis-prevent={mobileOpen || undefined} className="fixed inset-x-0 top-2 z-[101] px-2 sm:top-4 sm:px-4">
        <nav
          aria-label="Primary"
          className={cn(
            "relative mx-auto flex w-full items-center justify-between gap-2 border border-line px-3 backdrop-blur-xl transition-[max-width,padding,border-radius,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-5",
            compact
              ? "max-w-[1600px] rounded-[1.75rem] bg-paper/95 py-2 shadow-[0_24px_50px_-24px_rgba(30,22,10,0.6),inset_0_1px_0_rgba(255,255,255,0.7)] lg:max-w-[88rem] lg:py-3 lg:pr-3.5"
              : "max-w-[1600px] rounded-2xl bg-paper/80 py-2 shadow-[0_18px_40px_-28px_rgba(64,46,22,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] sm:py-3 lg:px-6",
          )}
        >
          <BrandLogo className={cn("shrink-0 origin-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", compact && "lg:-my-1 lg:scale-[0.92]")} />

          <div className="hidden items-center lg:flex" onMouseLeave={() => setPointed(null)}>
            {mainNav.map((item) => {
              const isOpen = openLabel === item.label;
              const active = item.type === "link" ? isNavItemActive(pathname, item.href) : item.items.some((sub) => isNavItemActive(pathname, sub.href));
              const className = cn(LINK, active || isOpen ? "text-ink" : "text-ink/60 hover:text-ink");
              const face = (
                <LinkFace label={item.label} lit={(pointed ?? openLabel) === item.label} active={active}>
                  {item.type === "dropdown" ? <ChevronDown className={cn("ml-1 h-3.5 w-3.5 transition-transform duration-300", isOpen && "rotate-180")} /> : null}
                </LinkFace>
              );
              return item.type === "link" ? (
                <Link key={item.label} href={item.href} aria-current={active ? "page" : undefined} className={className} onMouseEnter={() => setPointed(item.label)}>
                  {face}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={className}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse") return;
                    setPointed(item.label);
                    openMenu(item.label);
                  }}
                  onPointerLeave={(event) => event.pointerType === "mouse" && scheduleClose()}
                  // A mouse has already opened it by pointing, so only the keyboard and touch toggle it.
                  onClick={(event) => {
                    const byMouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
                    if (byMouse || !isOpen) openMenu(item.label);
                    else setOpenLabel(null);
                  }}
                >
                  {face}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {dropdown?.type === "dropdown" ? (
              <div key={dropdown.label} className="pointer-events-none absolute inset-x-0 top-full hidden justify-center pt-2.5 [perspective:1400px] lg:flex">
                <motion.div
                  initial={{ opacity: 0, rotateX: -28, y: -14, scale: 0.94 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateX: -14, y: -8, scale: 0.97, transition: { duration: 0.16 } }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  onMouseEnter={() => openMenu(dropdown.label)}
                  onMouseLeave={scheduleClose}
                  className="pointer-events-auto w-[min(60rem,calc(100vw-3rem))] shrink-0 origin-top"
                >
                  <NavDropdown items={dropdown.items} pathname={pathname} onPick={() => setOpenLabel(null)} />
                </motion.div>
              </div>
            ) : null}
          </AnimatePresence>

          <div className="hidden lg:block">
            <Button href="/contact" size={compact ? "md" : "sm"}>
              Contact Us
            </Button>
          </div>
          <Burger open={mobileOpen} onClick={() => setMobileOpen((open) => !open)} />
        </nav>
      </header>

      <div className="h-[4.75rem] sm:h-[5.75rem] md:h-[6.5rem]" aria-hidden />

      <MobileMenu open={mobileOpen} pathname={pathname} onClose={closeMobile} />
    </MotionConfig>
  );
}

/** Link text that rolls over like a counter, on a highlight that glides between links. */
function LinkFace({ label, lit, active, children }: { label: string; lit: boolean; active: boolean; children?: ReactNode }) {
  return (
    <>
      {lit ? <motion.span layoutId="nav-highlight" className="absolute inset-0 rounded-full bg-ink/[0.07]" transition={{ type: "spring", stiffness: 420, damping: 32 }} /> : null}
      <span className="relative block h-[1.3em] overflow-hidden leading-[1.3]">
        <span className={cn("block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", lit && "-translate-y-1/2")}>
          <span className="block">{label}</span>
          <span aria-hidden className="block text-orange-600">
            {label}
          </span>
        </span>
      </span>
      {children}
      {active ? <span aria-hidden className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange-500" /> : null}
    </>
  );
}

/** Three lines that fold into a cross. */
function Burger({ open, onClick }: { open: boolean; onClick: () => void }) {
  const line = "absolute left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none";
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      onClick={onClick}
      className={cn("focus-ring relative h-11 w-11 shrink-0 rounded-full transition-colors duration-300 lg:hidden", open ? "bg-navy text-ivory" : "bg-ink/[0.07] text-navy")}
    >
      <span className={cn(line, open ? "top-[21px] w-5 rotate-45" : "top-[15px] w-5")} />
      <span className={cn(line, "top-[21px]", open ? "w-0 opacity-0" : "w-3.5")} />
      <span className={cn(line, open ? "top-[21px] w-5 -rotate-45" : "top-[27px] w-5")} />
    </button>
  );
}
