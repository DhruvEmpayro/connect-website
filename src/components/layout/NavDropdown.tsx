"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { NavPreview } from "@/components/layout/NavPreview";
import { isNavItemActive } from "@/components/layout/navActive";
import type { NavDropdownItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

/** Mega menu: the features on the left, and on the right a scene that acts out the one being pointed at. */
export function NavDropdown({ items, pathname, onPick }: { items: NavDropdownItem[]; pathname: string; onPick: () => void }) {
  const [shown, setShown] = useState(() => items.find((item) => item.href === pathname)?.href ?? items[0].href);

  return (
    <div className="grid grid-cols-[1fr_15rem] gap-3 rounded-3xl border border-line bg-ivory p-3 shadow-[0_40px_90px_-30px_rgba(64,46,22,0.55),0_4px_12px_rgba(64,46,22,0.06)] xl:grid-cols-[1fr_17rem]">
      <ul className="grid grid-cols-2 gap-1">
        {items.map(({ href, label, description, icon: Icon }, i) => {
          const active = isNavItemActive(pathname, href);
          const pointed = shown === href;
          return (
            <motion.li key={href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 380, damping: 26, delay: 0.03 + i * 0.025 }}>
              <Link
                href={href}
                prefetch
                onClick={onPick}
                onMouseEnter={() => setShown(href)}
                onFocus={() => setShown(href)}
                aria-current={active ? "page" : undefined}
                className="focus-ring relative flex h-full items-center gap-3.5 rounded-2xl px-3 py-3"
              >
                {pointed ? <motion.span layoutId="nav-feature" className="absolute inset-0 rounded-2xl border border-line bg-paper" transition={{ type: "spring", stiffness: 480, damping: 36 }} /> : null}
                {Icon ? (
                  <span className={cn("relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition duration-300", pointed ? "scale-110 -rotate-6 bg-orange-500 text-[#fff]" : "bg-orange-50 text-orange-600")}>
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                ) : null}
                <span className="relative min-w-0">
                  <span className="flex items-center gap-1.5 text-sm leading-tight font-semibold text-navy">
                    {label}
                    {active ? <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> : null}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted">{description}</span>
                </span>
              </Link>
            </motion.li>
          );
        })}
      </ul>
      <NavPreview href={shown} />
    </div>
  );
}
