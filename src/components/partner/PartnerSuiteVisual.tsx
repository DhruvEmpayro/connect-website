"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChartLine, ClipboardCheck, Layers3, Package, Users, Wallet, type LucideIcon } from "lucide-react";
import { hiringMarkUrl } from "@/config/brandLogos";
import { cn } from "@/lib/utils";

type Product = {
  title: string;
  description: string;
  /** Product page; Connect stays on this site, the rest open on empayro.com */
  href: string;
  accent: string;
  /** Gradient icon tile, or the product's own logo */
  icon?: LucideIcon;
  from?: string;
  to?: string;
  logo?: string;
};

/** The EMPAYRO product line — same names, copy and colours as the empayro.com Products menu. */
const EMPAYRO_URL = "https://empayro.com";

const CONNECT: Product = {
  title: "Empayro Connect",
  href: "/",
  description: "Keep every conversation connected to your workplace.",
  accent: "#F97316",
  logo: "https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/CONNECT/512-by-512.png",
};

const PRODUCTS: Product[] = [
  { title: "EMPAYRO HRMS", href: `${EMPAYRO_URL}/hrms`, description: "Manage employees, attendance, leave, onboarding, and HR operations.", accent: "#0078D4", icon: Users, from: "#0078D4", to: "#4DA2E8" },
  { title: "EMPAYRO Payroll", href: `${EMPAYRO_URL}/payroll`, description: "Run compliant payroll with automated salary processing.", accent: "#059669", icon: Wallet, from: "#059669", to: "#34D399" },
  { title: "EMPAYRO Projects", href: `${EMPAYRO_URL}/pms`, description: "Plan projects, assign tasks, and track progress from one workspace.", accent: "#EA580C", icon: ClipboardCheck, from: "#EA580C", to: "#FB923C" },
  { title: "EMPAYRO Performance", href: `${EMPAYRO_URL}/performance`, description: "Set goals, run continuous reviews, and track team performance in one workspace.", accent: "#4F46E5", icon: ChartLine, from: "#4F46E5", to: "#818CF8" },
  { title: "EMPAYRO Assets", href: `${EMPAYRO_URL}/asset`, description: "Track company assets, ownership, maintenance, and lifecycle.", accent: "#7C3AED", icon: Package, from: "#7C3AED", to: "#A78BFA" },
  { title: "EMPAYRO Hiring", href: `${EMPAYRO_URL}/hiring`, description: "Hire faster with candidate tracking, interview scheduling, and automated recruitment workflows.", accent: "#DB2777", logo: hiringMarkUrl },
];

const ALL = [CONNECT, ...PRODUCTS];
const STEP_MS = 2000;

function ProductIcon({ p, size = "md" }: { p: Product; size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-12 w-12 rounded-2xl" : "h-10 w-10 rounded-xl";
  if (p.logo) {
    return (
      <span className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-white p-1.5", box)}>
        <Image src={p.logo} alt="" width={48} height={48} className="h-full w-full object-contain" />
      </span>
    );
  }
  const Icon = p.icon!;
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center text-white", box)}
      style={{ background: `linear-gradient(145deg, ${p.from} 0%, ${p.to} 100%)` }}
    >
      <Icon className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} />
    </span>
  );
}

/** Hero visual: every EMPAYRO product a partner can refer. Fixed grid — only the highlight moves. */
export function PartnerSuiteVisual() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % ALL.length), STEP_MS);
    return () => window.clearInterval(t);
  }, [reduce]);

  const tile = (p: Product, i: number, featured = false) => {
    const on = !reduce && i === active;
    return (
      <li
        key={p.title}
        className={cn(
          "group relative flex items-start gap-3 overflow-hidden rounded-2xl border p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:!border-orange-500/70 hover:shadow-[0_0_0_1px_rgba(249,115,22,0.25),0_14px_30px_-18px_rgba(249,115,22,0.55)]",
          featured && "sm:col-span-2 sm:items-center sm:p-4",
          on ? "border-transparent" : "border-white/[0.07] bg-white/[0.03]",
        )}
        style={on ? { borderColor: `${p.accent}80` } : undefined}
      >
        {on ? (
          <motion.span
            layoutId="product-active"
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="absolute inset-0"
            style={{ background: `linear-gradient(135deg, ${p.accent}33 0%, transparent 75%)` }}
          />
        ) : null}
        <a
          href={p.href}
          {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={p.title}
          className="focus-ring absolute inset-0 z-10 rounded-2xl"
        />
        <ProductIcon p={p} size={featured ? "lg" : "md"} />
        <div className="relative min-w-0">
          <p className={cn("font-semibold", featured ? "text-base" : "text-sm")}>
            {p.title}
            {featured ? (
              <span className="ml-2 rounded-full bg-orange-500/15 px-2 py-0.5 align-middle text-[10px] font-bold tracking-wide text-orange-300 uppercase">
                This site
              </span>
            ) : null}
          </p>
          <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-zinc-400">{p.description}</p>
        </div>
      </li>
    );
  };

  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-5 rounded-[2.75rem] bg-gradient-to-br from-orange-400/25 via-amber-300/20 to-transparent blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950 p-5 text-white shadow-[0_36px_80px_-30px_rgba(9,9,11,0.55)] sm:p-7">
        <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />

        <div className="relative flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-orange-300 uppercase">Products you can partner for</p>
            <p className="mt-0.5 text-base font-bold">The complete EMPAYRO suite</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-zinc-200">
            <Layers3 className="h-3.5 w-3.5 text-orange-400" /> {ALL.length} products
          </span>
        </div>

        <ul className="relative mt-5 grid gap-2.5 sm:grid-cols-2">
          {tile(CONNECT, 0, true)}
          {PRODUCTS.map((p, i) => tile(p, i + 1))}
        </ul>
      </div>
    </div>
  );
}
