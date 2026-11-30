"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "light";
};

const variants = {
  primary:
    "!bg-primary !text-white shadow-[0_16px_40px_rgba(30,91,184,0.28)] hover:!bg-[#184a9a] hover:!text-white",
  outline:
    "border border-white/50 !bg-white/10 !text-white backdrop-blur-md hover:!bg-white/20 hover:!text-white",
  light:
    "border border-border !bg-white !text-navy shadow-[0_12px_30px_rgba(15,39,71,0.08)] hover:border-primary/35",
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
          "focus-ring group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-2xl px-6 text-base font-semibold transition-colors",
          variants[variant],
          className,
        )}
      >
        <span className="relative z-10">{children}</span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      </Link>
    </motion.div>
  );
}
