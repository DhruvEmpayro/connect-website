"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/tokens";
import { SpotlightScene } from "@/components/connect-ui/ConnectScenes";
import { Container } from "@/components/ui/Container";
import { spotlightFeatures, type SpotlightFeature } from "@/config/featureSpotlight";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";

/*
 * Feature spotlight as a stacked-card scroll story (desktop).
 * Every feature is a full-height card that docks under the navbar. While it is docked, scrolling
 * walks through its steps one by one (the matching line lights up and fills). Then the next card
 * slides up over it, tilting flat as it lands, and the docked card shrinks back into a tab, so the
 * earlier features stay stacked at the top like a deck.
 * Only transforms are animated, and a scene plays only while its card is the one on top.
 * Phones and reduced motion get the same cards, simply one after another.
 */

const N = spotlightFeatures.length;
/** Accent per feature: the tones of the real app's sidebar icons. */
const ACCENT: Record<string, string> = {
  chat: "#0ea5e9",
  groups: "#6366f1",
  vc: "#f97316",
  meetings: "#a855f7",
  files: "#f59e0b",
  todos: "#22c55e",
  reminders: "#eab308",
};
/** Where the first card docks (just under the floating navbar) and how far each next one steps down. */
const DOCK = 100;
const PEEK = 14;
/** Card height: always fits the viewport under the navbar and the stacked tabs. */
const CARD_H = `min(700px, calc(100vh - ${DOCK + PEEK * (N - 1) + 24}px))`;
/** Scroll spent on each card while it is docked: its steps play over this distance. */
const DWELL = "60vh";

export function ProductShowcase() {
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const stacked = desktop && !reduce;
  // Each card reports how far it is covered by the next, so the next can tilt in on the same value.
  const [covers, setCovers] = useState<(MotionValue<number> | undefined)[]>([]);
  const register = (i: number, mv: MotionValue<number>) =>
    setCovers((prev) => {
      if (prev[i] === mv) return prev;
      const next = [...prev];
      next[i] = mv;
      return next;
    });

  return (
    <section className="section-shell relative bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 45% 18% at 85% 12%, rgba(249,115,22,0.08), transparent 62%), radial-gradient(ellipse 40% 18% at 10% 50%, rgba(0,120,212,0.06), transparent 60%), radial-gradient(ellipse 45% 18% at 85% 88%, rgba(249,115,22,0.08), transparent 62%)",
        }}
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            Feature spotlight
          </span>
          <h2 className="heading-display mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Built for how your team
            <span className="mt-1 block bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              actually works
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Seven everyday jobs, one at a time. Keep scrolling and each one plays out, step by step, in the real Empayro
            Connect app.
          </p>
        </Reveal>

        <div className={cn("relative mx-auto mt-12 max-w-[1400px] lg:mt-16", !stacked && "space-y-8")}>
          {spotlightFeatures.map((f, i) => (
            <FeatureCard
              key={f.id}
              feature={f}
              index={i}
              stacked={stacked}
              enter={i > 0 ? covers[i - 1] : undefined}
              onCover={register}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeatureCard({
  feature: f,
  index,
  stacked,
  enter,
  onCover,
}: {
  feature: SpotlightFeature;
  index: number;
  stacked: boolean;
  enter?: MotionValue<number>;
  onCover: (i: number, mv: MotionValue<number>) => void;
}) {
  const accent = ACCENT[f.id] ?? "#f97316";
  const last = index === N - 1;
  const cardRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);

  // The spacer after the card is what scrolls while the card is docked.
  // dwell: 0 → 1 while docked (steps play); cover: 0 → 1 while the next card slides over it.
  const { scrollYProgress: dwellRaw } = useScroll({ target: spacerRef, offset: ["start end", "end end"] });
  const { scrollYProgress: coverRaw } = useScroll({ target: spacerRef, offset: ["end end", "end start"] });
  const dwell = useSpring(dwellRaw, { stiffness: 160, damping: 32, mass: 0.4 });
  const cover = useSpring(coverRaw, { stiffness: 160, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (!last) onCover(index, cover);
  }, [cover, index, last, onCover]);

  // Covered: shrink back into a tab. Arriving: tilt flat as it lands.
  const scale = useTransform(cover, [0, 1], [1, last ? 1 : 0.94]);
  const zero = useMotionValue(1);
  const rotateX = useTransform(enter ?? zero, [0, 0.85], [14, 0]);

  // Which step is lit.
  const steps = f.highlights.length;
  const [step, setStep] = useState(0);
  useMotionValueEvent(dwell, "change", (v) => {
    const s = Math.min(steps - 1, Math.max(0, Math.floor(v * steps)));
    if (s !== step) setStep(s);
  });

  // The scene plays only while this card is the one on top.
  const visible = useInView(cardRef, { margin: "200px 0px 200px 0px" });
  const [buried, setBuried] = useState(false);
  useMotionValueEvent(cover, "change", (v) => {
    const b = !last && v > 0.97;
    if (b !== buried) setBuried(b);
  });
  const live = visible && !buried;

  // Copy arrives once the card is mostly on screen.
  const shown = useInView(cardRef, { once: true, amount: 0.45 });

  return (
    <>
      <motion.div
        ref={cardRef}
        className={stacked ? "sticky origin-top" : "relative"}
        style={
          stacked
            ? { top: DOCK + index * PEEK, height: CARD_H, scale, rotateX, transformPerspective: 1600, zIndex: index + 1 }
            : undefined
        }
        transformTemplate={
          stacked
            ? ({ scale: sc, rotateX: rx }, generated) =>
                // At rest the card is drawn flat and unscaled, so its text is rasterised sharp.
                Math.abs(parseFloat(String(rx ?? 0))) < 0.05 && Math.abs(Number(sc ?? 1) - 1) < 0.001 ? "none" : generated
            : undefined
        }
      >
        <article
          className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-[0_-12px_40px_-24px_rgba(15,23,42,0.25),0_40px_80px_-40px_rgba(15,23,42,0.35)]"
        >
          {/* Tab strip: this is what stays visible once the card is stacked */}
          <header
            className="relative flex h-[46px] shrink-0 items-center gap-3 border-b border-slate-100 px-5"
            style={{ background: `linear-gradient(90deg, ${accent}14, transparent 55%)` }}
          >
            <span
              className="grid h-[24px] min-w-[24px] place-items-center rounded-full px-1.5 font-mono text-[11px] font-bold text-white"
              style={{ background: accent }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.12em] text-slate-700 uppercase">              {f.eyebrow}
            </span>
            <span className="hidden truncate text-[13px] text-slate-400 md:inline">— {f.title}</span>
            <span className="ml-auto flex items-center gap-1" aria-hidden>
              {spotlightFeatures.map((g, j) => (
                <span
                  key={g.id}
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{
                    width: j === index ? 22 : 6,
                    background: j <= index ? accent : "#e2e8f0",
                    opacity: j < index ? 0.45 : 1,
                  }}
                />
              ))}
            </span>
          </header>

          <div className="grid min-h-0 flex-1 gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1.32fr)] lg:gap-6 lg:p-4 lg:pl-8">
            {/* Copy and steps */}
            <div className="flex min-h-0 flex-col justify-center">
              <motion.h3
                className="heading-display text-2xl leading-[1.12] font-bold tracking-tight text-navy sm:text-3xl xl:text-[2.15rem]"
                initial={stacked ? { opacity: 0, y: 28, filter: "blur(8px)" } : false}
                animate={shown ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
                transition={{ duration: 0.75, ease: EASE }}
              >
                {f.title}
              </motion.h3>
              <motion.p
                className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted"
                initial={stacked ? { opacity: 0, y: 18 } : false}
                animate={shown ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              >
                {f.description}
              </motion.p>

              <Steps
                items={f.highlights}
                accent={accent}
                step={stacked ? step : -1}
                progress={stacked ? dwell : undefined}
                shown={shown || !stacked}
              />

              <motion.div
                className="mt-5"
                initial={stacked ? { opacity: 0, y: 14 } : false}
                animate={shown ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
              >
                <Link
                  href={f.primaryCta.href}
                  className="focus-ring group inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ boxShadow: `0 14px 30px -14px ${accent}` }}
                >
                  {f.primaryCta.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </div>

            {/* The real screen, on a tinted stage */}
            <div
              className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-[22px] p-3 sm:p-4 lg:p-3"
              style={{
                background: `radial-gradient(70% 60% at 70% 30%, ${accent}2e, transparent 70%), radial-gradient(60% 60% at 20% 90%, rgba(249,115,22,0.14), transparent 70%), #f8fafc`,
              }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage: `radial-gradient(${accent}55 1px, transparent 1.4px)`,
                  backgroundSize: "18px 18px",
                  maskImage: "radial-gradient(75% 75% at 50% 50%, #000, transparent)",
                  WebkitMaskImage: "radial-gradient(75% 75% at 50% 50%, #000, transparent)",
                }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -right-3 -bottom-10 font-mono text-[150px] leading-none font-black tracking-tighter select-none"
                style={{ color: `${accent}1c` }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <motion.div
                className="relative aspect-[560/440] w-full"
                style={{ maxWidth: stacked ? `calc((${CARD_H} - 46px - 32px - 24px) * 560 / 440)` : 620 }}
                initial={stacked ? { opacity: 0, scale: 0.86, y: 40, rotate: index % 2 ? 2.5 : -2.5 } : false}
                animate={shown ? { opacity: 1, scale: 1, y: 0, rotate: 0 } : undefined}
                transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
              >
                {visible || !stacked ? (
                  <div className="absolute inset-0 flex items-center">
                    <div className="relative w-full">
                      <span aria-hidden className="pointer-events-none absolute inset-x-[6%] top-[12%] -bottom-3 rounded-[24px] bg-slate-900/25 blur-2xl" />
                      <SpotlightScene id={f.id} active={live} />
                    </div>
                  </div>
                ) : null}
              </motion.div>
            </div>
          </div>
        </article>
      </motion.div>

      {/* Scroll spent while this card is docked */}
      {stacked ? <div ref={spacerRef} aria-hidden style={{ height: DWELL }} /> : <div ref={spacerRef} hidden />}
    </>
  );
}

/**
 * The feature's points as a vertical track. A rail on the left fills with scroll; one soft highlight
 * glides from point to point (it never jumps or reflows), the reached dots fill in with a check and the
 * current dot pulses.
 */
function Steps({
  items,
  accent,
  step,
  progress,
  shown,
}: {
  items: string[];
  accent: string;
  /** Current point while scroll-driven; -1 shows every point as done. */
  step: number;
  progress?: MotionValue<number>;
  shown: boolean;
}) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [box, setBox] = useState<{ y: number; h: number } | null>(null);
  const zero = useMotionValue(1);
  const railScale = useTransform(progress ?? zero, [0, 1], [0.04, 1]);

  useLayoutEffect(() => {
    const el = step >= 0 ? itemRefs.current[step] : null;
    setBox(el ? { y: el.offsetTop, h: el.offsetHeight } : null);
  }, [step, items.length]);

  return (
    <ol ref={listRef} className="relative mt-5">
      {/* Rail behind the dots */}
      <span aria-hidden className="absolute top-5 bottom-5 left-[23px] w-[2px] rounded-full bg-slate-200/80" />
      <motion.span
        aria-hidden
        className="absolute top-5 bottom-5 left-[23px] w-[2px] origin-top rounded-full"
        style={{ background: `linear-gradient(${accent}, ${accent}99)`, scaleY: railScale }}
      />
      {/* The gliding highlight */}
      {box ? (
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 rounded-xl"
          style={{ background: `linear-gradient(90deg, ${accent}1f, ${accent}08 70%, transparent)` }}
          initial={false}
          animate={{ y: box.y, height: box.h }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30, mass: 0.8 }}
        >
          <span className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full" style={{ background: accent }} />
        </motion.span>
      ) : null}

      {items.map((text, j) => {
        const active = j === step;
        const done = step < 0 || j < step;
        return (
          <motion.li
            key={text}
            ref={(el) => {
              itemRefs.current[j] = el;
            }}
            className="relative flex items-center gap-3 py-2.5 pr-3 pl-3"
            initial={reduce ? false : { opacity: 0, x: -14 }}
            animate={shown ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.2 + j * 0.08, ease: EASE }}
          >
            <span className="relative grid h-[22px] w-[22px] shrink-0 place-items-center">
              {active && !reduce ? (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 rounded-full"
                  style={{ background: accent }}
                  animate={{ scale: [1, 1.9], opacity: [0.35, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                />
              ) : null}
              <span
                className="relative grid h-[22px] w-[22px] place-items-center rounded-full border-2 text-[10px] font-bold transition-[background-color,border-color,color] duration-500"
                style={{
                  background: done || active ? accent : "#fff",
                  borderColor: done || active ? accent : "#e2e8f0",
                  color: done || active ? "#fff" : "#94a3b8",
                }}
              >
                {done ? <Check className="h-3 w-3" strokeWidth={3.5} /> : j + 1}
              </span>
            </span>
            <span
              className={cn(
                "text-[14.5px] leading-snug transition-colors duration-500",
                active ? "font-semibold text-navy" : done ? "font-medium text-slate-600" : "font-medium text-slate-400",
              )}
            >
              {text}
            </span>
          </motion.li>
        );
      })}
    </ol>
  );
}
