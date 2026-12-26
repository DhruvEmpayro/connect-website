"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SectionReveal({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const isDesktop = useIsDesktop();
  const reduce = useReducedMotion();

  if (!isDesktop || reduce) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <SectionRevealInner id={id} className={className}>
      {children}
    </SectionRevealInner>
  );
}

function SectionRevealInner({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.72"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });
  const y = useTransform(p, [0, 1], [64, 0]);
  const scale = useTransform(p, [0, 1], [0.965, 1]);
  const opacity = useTransform(p, [0, 0.55], [0.15, 1]);
  const radius = useTransform(p, [0, 1], [42, 0]);
  const filter = useTransform(p, (v) => (v > 0.995 ? "none" : `blur(${(1 - Math.min(1, v)) * 6}px)`));
  const willChange = useTransform(p, (v) => (v > 0.995 ? "auto" : "transform, opacity, filter"));

  return (
    <motion.div
      id={id}
      ref={ref}
      className={`overflow-clip ${className}`}
      style={{
        y,
        scale,
        opacity,
        borderTopLeftRadius: radius,
        borderTopRightRadius: radius,
        filter,
        transformOrigin: "50% 0%",
        willChange,
      }}
    >
      {children}
    </motion.div>
  );
}
