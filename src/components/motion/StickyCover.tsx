"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useIsDesktop } from "@/hooks/useIsDesktop";

export function StickyCover({
  hero,
  children,
  className = "",
}: {
  hero: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const isDesktop = useIsDesktop();
  const reduce = useReducedMotion();

  if (!isDesktop || reduce) {
    return (
      <div className={className}>
        {hero}
        {children}
      </div>
    );
  }

  return (
    <StickyCoverInner hero={hero} className={className}>
      {children}
    </StickyCoverInner>
  );
}

function StickyCoverInner({
  hero,
  children,
  className,
}: {
  hero: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const heroBoxRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const el = heroBoxRef.current;
    if (!el) return;
    const measure = () =>
      setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ["start end", "start start"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });
  const heroY = useTransform(p, [0, 1], [0, -56]);
  const heroScale = useTransform(p, [0, 1], [1, 0.97]);
  const shade = useTransform(p, [0, 1], [0, 0.48]);

  return (
    <div className={`relative ${className}`}>
      <div ref={heroBoxRef} className="sticky z-0" style={{ top }}>
        <motion.div
          className="relative"
          style={{ y: heroY, scale: heroScale, willChange: "transform" }}
        >
          {hero}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20 bg-[#0F2747]"
            style={{ opacity: shade }}
          />
        </motion.div>
      </div>

      <div
        ref={coverRef}
        className="relative z-10 overflow-clip rounded-t-[2.75rem] bg-white shadow-[0_-28px_80px_-24px_rgba(15,39,71,0.3)]"
      >
        {children}
      </div>
    </div>
  );
}
