"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Demo } from "@/components/features/demos";
import { FillPictures } from "@/components/connect-ui/ConnectWindowPicture";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import type { Story } from "@/config/featureStories";
import { cn } from "@/lib/utils";

/*
 * "Every capability, live." as a scroll story.
 * Desktop: the capabilities are chapters down the left. The chapter on the reading line lights up,
 * its description inks in word by word as you read and its points pop in. On the right a Connect
 * window stays in view and flips to that chapter's live demo, with the chapter's points floating
 * out around it. A rail shows where you are and jumps to any chapter.
 * Phones and reduced motion: each chapter is its text followed by its demo.
 */

/** One glow colour per chapter, cycling. */
const HUES = ["#f97316", "#0ea5e9", "#8b5cf6", "#10b981", "#f59e0b", "#ec4899", "#6366f1", "#14b8a6"];
const NAV_H = 112;

export function CapabilityShowcase({ story }: { story: Story }) {
  const caps = story.capabilities;
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const story3d = desktop && !reduce;
  const [active, setActive] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  const jump = (i: number) => {
    const el = chapterRefs.current[i];
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2 + el.offsetHeight / 2;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section className="section-shell relative !pb-6 sm:!pb-8">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-40 left-1/2 h-[30rem] w-[64rem] -translate-x-1/2 rounded-full bg-orange-300/10 blur-3xl" />
      </div>

      <Container className="relative">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            <Sparkles className="h-3.5 w-3.5" /> See it in action
          </span>
          <h2 className="heading-display mt-5 text-3xl font-bold text-navy sm:text-5xl">Every capability, live.</h2>
          <p className="mt-4 text-muted">
            {caps.length} things your team will use every day. Scroll, and watch each one work in the real app.
          </p>
        </motion.div>

        {story3d ? (
          <div className="relative mt-16 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 xl:gap-16">
            {/* Chapters */}
            <div className="relative">
              {caps.map((cap, i) => (
                <Chapter
                  key={cap.title}
                  cap={cap}
                  index={i}
                  total={caps.length}
                  active={i === active}
                  onActive={() => setActive(i)}
                  setRef={(el) => {
                    chapterRefs.current[i] = el;
                  }}
                />
              ))}
            </div>

            {/* Sticky stage */}
            <div className="relative">
              <div className="sticky" style={{ top: NAV_H, height: `calc(100vh - ${NAV_H + 24}px)` }}>
                <Stage caps={caps} active={active} onJump={jump} />
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {caps.map((cap, i) => (
              <StackedChapter key={cap.title} cap={cap} index={i} total={caps.length} reduce={!!reduce} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

type Cap = Story["capabilities"][number];

/* ------------------------------------------------------------------ */
/* Desktop chapter                                                     */
/* ------------------------------------------------------------------ */

function Chapter({
  cap,
  index,
  total,
  active,
  onActive,
  setRef,
}: {
  cap: Cap;
  index: number;
  total: number;
  active: boolean;
  onActive: () => void;
  setRef: (el: HTMLElement | null) => void;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const hue = HUES[index % HUES.length];
  // On the reading line: the middle band of the viewport.
  const contentRef = useRef<HTMLDivElement>(null);
  // The chapter is current while its text block crosses the middle of the screen.
  const onLine = useInView(contentRef, { margin: "-42% 0px -42% 0px" });
  useEffect(() => {
    if (onLine) onActive();
  }, [onLine, onActive]);

  // Description inks in while the chapter crosses from the bottom to the reading line.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "center 0.5"] });
  const ink = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const words = cap.text.split(" ");

  return (
    <article
      ref={(el) => {
        ref.current = el;
        setRef(el);
      }}
      className="relative flex min-h-[78vh] flex-col justify-center py-10"
    >
      <motion.div
        ref={contentRef}
        animate={{
          opacity: active ? 1 : 0.35,
          x: active ? 0 : -8,
          scale: active ? 1 : 0.97,
          borderColor: active ? `${hue}59` : "rgba(226,232,240,0.9)",
          boxShadow: active
            ? `0 30px 60px -34px ${hue}99, 0 10px 24px -18px rgba(15,23,42,0.25)`
            : "0 10px 24px -22px rgba(15,23,42,0.2)",
        }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative overflow-hidden rounded-[28px] border bg-white/85 p-8 backdrop-blur-sm xl:p-10"
      >
        {/* Accent bar and wash on the current chapter */}
        <motion.span
          aria-hidden
          className="absolute top-6 bottom-6 left-0 w-[4px] origin-top rounded-r-full"
          style={{ background: `linear-gradient(${hue}, ${hue}66)` }}
          initial={false}
          animate={{ scaleY: active ? 1 : 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(80% 70% at 100% 0%, ${hue}14, transparent 65%)` }}
        />
        {/* Ghost number */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-4 right-4 font-mono text-[8rem] leading-none font-black tracking-tighter select-none"
          style={{ color: `${hue}14` }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <span
          className="relative inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase"
          style={{ borderColor: `${hue}40`, color: hue }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: hue }} />
          Capability {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>

        <h3 className="heading-display relative mt-5 text-3xl leading-[1.1] font-bold tracking-tight text-navy xl:text-[2.6rem]">
          {cap.title.split(" ").map((w, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={false}
              animate={active ? { y: 0, opacity: 1, rotateX: 0 } : { y: 6, opacity: 0.9, rotateX: 0 }}
              transition={{ duration: 0.5, delay: active ? i * 0.04 : 0, ease: EASE }}
            >
              {w}&nbsp;
            </motion.span>
          ))}
        </h3>

        <p className="relative mt-4 max-w-xl text-lg leading-relaxed">
          {words.map((w, i) => (
            <InkWord key={i} word={w} p={ink} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>

        <ul className="relative mt-6 flex flex-wrap gap-2">
          {cap.bullets.map((b, j) => (
            <motion.li
              key={b}
              initial={false}
              animate={active ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.5, y: 4, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 22, delay: active ? 0.25 + j * 0.08 : 0 }}
              className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-sm font-medium text-navy shadow-[0_8px_20px_-16px_rgba(15,23,42,0.5)]"
              style={{ borderColor: active ? `${hue}55` : "#e2e8f0" }}
            >
              <span className="grid h-4 w-4 place-items-center rounded-full text-white" style={{ background: hue }}>
                <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
              </span>
              {b}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </article>
  );
}

function InkWord({ word, p, range }: { word: string; p: MotionValue<number>; range: [number, number] }) {
  const color = useTransform(p, range, ["#cbd5e1", "#475569"]);
  return (
    <motion.span style={{ color }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop sticky stage                                                */
/* ------------------------------------------------------------------ */

function Stage({ caps, active, onJump }: { caps: Cap[]; active: number; onJump: (i: number) => void }) {
  const cap = caps[active];
  const hue = HUES[active % HUES.length];
  // Flip direction follows the scroll direction (derived state, updated during render).
  const [prev, setPrev] = useState(active);
  const [dir, setDir] = useState(1);
  if (prev !== active) {
    setDir(active > prev ? 1 : -1);
    setPrev(active);
  }

  return (
    <div className="relative flex h-full items-center">
      {/* Progress rail */}
      <nav aria-label="Capabilities" className="absolute top-1/2 -right-6 z-20 flex -translate-y-1/2 flex-col items-center gap-2 xl:-right-8">
        {caps.map((c, i) => (
          <button
            key={c.title}
            type="button"
            onClick={() => onJump(i)}
            aria-label={`Show ${c.title}`}
            aria-current={i === active ? "step" : undefined}
            className="group relative flex h-5 w-5 items-center justify-center"
          >
            <motion.span
              className="block rounded-full"
              animate={{
                height: i === active ? 22 : 7,
                width: 7,
                backgroundColor: i <= active ? HUES[i % HUES.length] : "#cbd5e1",
              }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
            />
            <span className="pointer-events-none absolute right-7 rounded-md bg-zinc-900 px-2 py-1 text-[11px] font-semibold whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">
              {c.title}
            </span>
          </button>
        ))}
      </nav>

      {/* Glow that shifts colour per chapter */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[6%] rounded-[3rem] blur-3xl"
        animate={{ background: `radial-gradient(60% 60% at 50% 45%, ${hue}40, transparent 70%)` }}
        transition={{ duration: 0.8, ease: EASE }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[4%] rounded-[3rem] opacity-60"
        style={{
          backgroundImage: "radial-gradient(rgba(15,23,42,0.14) 1px, transparent 1.4px)",
          backgroundSize: "20px 20px",
          maskImage: "radial-gradient(70% 70% at 50% 50%, #000, transparent)",
          WebkitMaskImage: "radial-gradient(70% 70% at 50% 50%, #000, transparent)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[600px]" style={{ perspective: 1600 }}>
        {/* Live label */}
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: hue }} />
              <span className="relative h-2 w-2 rounded-full" style={{ background: hue }} />
            </span>
            Live preview
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-xs text-slate-400"
            >
              {String(active + 1).padStart(2, "0")} / {String(caps.length).padStart(2, "0")} · {cap.title}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* The demo, flipping between chapters */}
        <div className="relative grid">
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div
              key={active}
              custom={dir}
              className="[grid-area:1/1]"
              initial={{ opacity: 0, y: 90 * dir, rotateX: -16 * dir, scale: 0.9, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
              exit={{ opacity: 0, y: -70 * dir, rotateX: 14 * dir, scale: 0.92, filter: "blur(6px)" }}
              transition={{ type: "spring", stiffness: 140, damping: 22, mass: 0.9 }}
              style={{ transformOrigin: "50% 50%" }}
            >
              <FillPictures.Provider value={true}>
                <Demo id={cap.demo} />
              </FillPictures.Provider>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* The chapter's points, popping in under the window */}
        {/* <div className="mt-5 flex min-h-[34px] flex-wrap items-center justify-center gap-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {cap.bullets.slice(0, 3).map((b, j) => (
              <motion.span
                key={`${active}-${b}`}
                layout="position"
                className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap text-navy shadow-[0_14px_30px_-18px_rgba(15,23,42,0.5)]"
                style={{ borderColor: `${hue}55` }}
                initial={{ opacity: 0, y: 16, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.8, transition: { duration: 0.15 } }}
                transition={{ type: "spring", stiffness: 340, damping: 18, delay: 0.4 + j * 0.1 }}
              >
                <motion.span
                  className="grid h-4 w-4 place-items-center rounded-full text-white"
                  style={{ background: hue }}
                  initial={{ rotate: -90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 14, delay: 0.55 + j * 0.1 }}
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                </motion.span>
                {b}
              </motion.span>
            ))}
          </AnimatePresence>
        </div> */}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Phones / reduced motion                                             */
/* ------------------------------------------------------------------ */

function StackedChapter({ cap, index, total, reduce }: { cap: Cap; index: number; total: number; reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.2 });
  const hue = HUES[index % HUES.length];
  return (
    <article ref={ref}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={shown ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <span className="text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: hue }}>
          Capability {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <h3 className="heading-display mt-2 text-2xl font-bold text-navy">{cap.title}</h3>
        <p className="mt-2 text-muted">{cap.text}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {cap.bullets.map((b) => (
            <li key={b} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[13px] font-medium text-navy">
              <Check className="h-3.5 w-3.5" style={{ color: hue }} />
              {b}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div
        className={cn("relative mt-6")}
        initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
        animate={shown ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-4 rounded-[2rem] blur-2xl"
          style={{ background: `radial-gradient(60% 60% at 50% 50%, ${hue}30, transparent 70%)` }}
        />
        <div className="relative">{shown ? <Demo id={cap.demo} /> : <div className="aspect-[560/440]" />}</div>
      </motion.div>
    </article>
  );
}
