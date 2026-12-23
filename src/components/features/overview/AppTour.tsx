"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { StackedTour } from "@/components/features/overview/StackedTour";
import { DOCK_STEP, DockIcon, LaunchedPoints, LaunchedScreen, LaunchedText } from "@/components/features/overview/TourParts";
import { tourPages } from "@/components/features/overview/tourPages";
import { between, COUNT, featureAt, floodAt, REST, START, TOTAL } from "@/components/features/overview/tourTimeline";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { useIsDesktop } from "@/hooks/useIsDesktop";

/** The seven features. Wide screens get the pinned dock; phones and reduced motion get a plain list. */
export function AppTour() {
  const wide = useIsDesktop(1024);
  const reduce = useReducedMotion();
  return wide && !reduce ? <DockTour /> : <StackedTour />;
}

/** How far down the section feature i is open, as a share of its scroll length. */
const restOf = (i: number) => (START + i + REST) / TOTAL;

/** Seven icons settle into a dock. As you scroll, each one leaps out and opens into its screen of the app, on its own colour. */
function DockTour() {
  const ref = useRef<HTMLElement>(null);
  const arrive = useScroll({ target: ref, offset: ["start end", "start start"] }).scrollYProgress;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const eased = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  const u = useTransform(eased, (v) => v * TOTAL);
  const [current, setCurrent] = useState(-1);
  useMotionValueEvent(u, "change", (v) => setCurrent(featureAt(v)));

  // Build the screens one at a time while the section is still below the fold, so nothing heavy happens mid-leap.
  const close = useInView(ref, { once: true, margin: "150% 0px" });
  const [ready, setReady] = useState(0);
  useEffect(() => {
    if (!close || ready >= COUNT) return;
    const t = setTimeout(() => setReady(ready + 1), 150);
    return () => clearTimeout(t);
  }, [close, ready]);

  const headingOpacity = useTransform(u, (v) => 1 - between(v, 0.08, 0.34));
  const headingTransform = useTransform(u, (v) => `translateY(${between(v, 0, 0.4) * -18}svh)`);
  const dock = useTransform(u, (v) => {
    const away = 1 - between(v, 0.04, START);
    if (away === 0) return "none";
    const big = Math.min(1.75, (window.innerWidth - 80) / (COUNT * DOCK_STEP * 16));
    return `translateY(calc(${away} * (5.5rem - 42svh))) scale(${1 + (big - 1) * away})`;
  });

  // Its box and the marker under the open feature.
  const boxOpacity = useTransform(u, (v) => between(v, 0.3, START));
  const marker = useTransform(u, (v) => {
    const f = featureAt(v);
    return `translateX(${Math.max(0, f - 1 + between(v - START - f, 0, 0.3)) * DOCK_STEP}rem)`;
  });

  // The colour already there, and the next one spreading over it from the icon that leaps.
  const base = useTransform(u, (v) => (featureAt(v) < 1 ? "rgba(0,0,0,0)" : tourPages[featureAt(v) - 1].accent));
  const flood = useTransform(u, (v) => tourPages[Math.max(0, featureAt(v))].accent);
  const floodLeft = useTransform(u, (v) => `calc(50% + ${(Math.max(0, featureAt(v)) - 3) * DOCK_STEP}rem)`);
  const floodScale = useTransform(u, (v) => (featureAt(v) < 0 ? 0 : floodAt(v)));
  const shade = useTransform(u, (v) => (featureAt(v) < 1 ? floodScale.get() ** 2 : 1));

  const goTo = (i: number) => {
    const el = ref.current;
    if (el) smoothScrollTo(el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * restOf(i));
  };

  return (
    <section ref={ref} aria-label="The seven features" className="relative border-t border-line" style={{ height: `calc(100svh + ${TOTAL * 100}svh)` }}>
      {tourPages.map(({ slug }, i) => (
        <span key={slug} id={slug} aria-hidden className="absolute scroll-mt-px" style={{ top: `${restOf(i) * TOTAL * 100}svh` }} />
      ))}

      <div className="sticky top-0 h-svh overflow-hidden [--drop:calc(50svh-6.5rem)] [--h:min(calc(100svh-19.25rem),calc((100vw-24rem)/1.684))] [--w:calc(var(--h)*1.684)] [@media(min-width:1536px)_and_(min-height:1000px)]:[--h:calc(100svh-22rem)]">
        <motion.div aria-hidden className="absolute inset-0" style={{ backgroundColor: base }} />
        <motion.div
          aria-hidden
          className="absolute bottom-[3.5rem] -mb-[30vmax] -ml-[30vmax] h-[60vmax] w-[60vmax] rounded-full will-change-transform"
          style={{ left: floodLeft, backgroundColor: flood, scale: useTransform(floodScale, (s) => s * 4.6) }}
        />
        <motion.div aria-hidden className="absolute inset-0" style={{ opacity: shade, background: "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(255,255,255,0.26), transparent 70%), linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.28))" }} />

        <motion.div className="absolute inset-x-0 top-[24svh] px-4 text-center" style={{ opacity: headingOpacity, transform: headingTransform }}>
          <h2 className="heading-display text-5xl font-bold text-navy xl:text-7xl">
            Seven features. <span className="text-orange-500">One app.</span>
          </h2>
        </motion.div>

        <div className="absolute inset-x-0 top-[6.25rem] grid px-4">
          {tourPages.map((page, i) => (
            <LaunchedText key={page.slug} page={page} index={i} u={u} />
          ))}
        </div>

        {/* The window is 960 × 570 (1.684 : 1). Its middle sits 3rem under the middle of the section: --drop is the way from there to the dock. */}
        <div className="absolute top-[calc(50%+3rem)] left-1/2 h-(--h) w-(--w) -translate-x-1/2 -translate-y-1/2">
          {tourPages.map((page, i) => (
            <LaunchedScreen key={page.slug} page={page} index={i} u={u} ready={i < ready} open={i === current} />
          ))}
          {tourPages.map((page, i) => (
            <LaunchedPoints key={page.slug} page={page} index={i} u={u} open={i === current} />
          ))}
        </div>

        <motion.nav aria-label="Features" className="absolute inset-x-0 bottom-3 mx-auto flex w-max gap-2 px-5 py-2" style={{ transform: dock }}>
          <motion.div aria-hidden className="absolute inset-0 rounded-3xl border border-white/15 bg-[#14120f]/85 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.12)]" style={{ opacity: boxOpacity }}>
            <motion.div className="absolute inset-y-2 left-5 w-[6.75rem] rounded-2xl bg-[#fff]/20" style={{ transform: marker }} />
          </motion.div>
          {tourPages.map((page, i) => (
            <DockIcon key={page.slug} page={page} index={i} current={current} arrive={arrive} onClick={() => goTo(i)} />
          ))}
        </motion.nav>
      </div>
    </section>
  );
}
