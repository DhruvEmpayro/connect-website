"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "light" | "accent" | "white";
};

const variants = {
  primary:
    "!bg-primary !text-ivory shadow-[0_18px_36px_-16px_rgba(31,29,26,0.65)] hover:!bg-[#3a352f] hover:!text-ivory",
  outline:
    "border border-ivory/35 !bg-ivory/5 !text-ivory backdrop-blur-md hover:!bg-ivory/15 hover:!text-ivory",
  light:
    "border border-line-2 !bg-ivory/70 !text-navy backdrop-blur hover:border-ink/40 hover:!bg-ivory",
  /** Petrol accent: the colour button, for dark panels and key calls to action. */
  accent:
    "!bg-[#17607f] !text-ivory shadow-[0_18px_40px_-16px_rgba(23,96,127,0.8)] hover:!bg-[#1d7396] hover:!text-ivory",
  /** Solid white, for coloured panels. */
  white: "!bg-[#fff] !text-[#0f445a] shadow-[0_18px_40px_-16px_rgba(3,25,35,0.7)] hover:!bg-[#e4f0f4] hover:!text-[#0f445a]",
};

export function MagneticButton({
  href,
  children,
  className,
  variant = "primary",
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const onMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.28);
    y.set(dy * 0.28);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ x: springX, y: springY }} className="inline-flex">
      <Link
        ref={ref}
        href={href}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cn(
          "focus-ring group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full px-7 text-base font-semibold transition-colors duration-300",
          variants[variant],
          className,
        )}
      >
        <span className="relative z-10">{children}</span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-orange-200/25 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
        />
      </Link>
    </motion.div>
  );
}
