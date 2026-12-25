"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useMotionValueEvent, useTransform } from "framer-motion";
import { Check, Star } from "lucide-react";
import { SpotlightScene } from "@/components/connect-ui/ConnectScenes";
import { DESK_W } from "@/components/connect-ui/ConnectStoryScenes";
import { ScreenWidth } from "@/components/connect-ui/ConnectWindowPicture";
import { FeatureCopy, FeaturePoints, GiantWord, SpiralScreen, USABLE, Wash } from "@/components/home/SpotlightParts";
import { clamp, COUNT, INTRO, rushAt, TOTAL, turnAt } from "@/components/home/spotlightTimeline";
import { useSpiralRide } from "@/components/home/useSpiralRide";
import { Container } from "@/components/ui/Container";
import { spotlightFeatures, type SpotlightFeature } from "@/config/featureSpotlight";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useStillLayout } from "@/hooks/useStillLayout";

/** Accent per feature, close to the tones of the real app's sidebar icons. */
const ACCENT: Record<SpotlightFeature["id"], string> = {
  chat: "#0369a1",
  groups: "#4f46e5",
  vc: "#17607f",
  meetings: "#9333ea",
  files: "#0f766e",
  todos: "#15803d",
  reminders: "#a16207",
};
const ACCENTS = spotlightFeatures.map((f) => ACCENT[f.id]);

export function ProductShowcase() {
  return useStillLayout() ? <StillSpotlight /> : <SpiralSpotlight />;
}

/** Pinned scroll story: the app's screens sit on a 3D spiral that turns and climbs as you scroll. */
function SpiralSpotlight() {
  const ref = useRef<HTMLElement>(null);
  const { u, pull, settled, riding, rideTo } = useSpiralRide(ref);
  /** Matches the xl: classes below, where the screens are drawn wider. */
  const wide = useIsDesktop(1280);
  const [current, setCurrent] = useState(0);
  useMotionValueEvent(u, "change", (v) => setCurrent(Math.max(0, Math.round(turnAt(v)))));

  // Build the screens one at a time while the section is still below the fold, so nothing heavy happens mid-ride.
  const close = useInView(ref, { once: true, margin: "150% 0px" });
  const [ready, setReady] = useState(0);
  useEffect(() => {
    if (!close || ready >= COUNT) return;
    const t = setTimeout(() => setReady(ready + 1), 120);
    return () => clearTimeout(t);
  }, [close, ready]);

  const ringSpin = useTransform(u, (v) => `rotateX(74deg) rotateZ(${turnAt(v) * -54}deg)`);
  const controls = useTransform(u, (v) => clamp(1 - rushAt(v) * 4));

  const camera = useTransform(pull, (v) => (v < 0.001 ? "none" : `perspective(1600px) translateY(${v * 3}svh) scale(${1 - v * 0.34}) rotateX(${v * -14}deg)`));

  const introLeft = useTransform(u, [0.12, INTRO * 0.8], ["0vw", "-70vw"]);
  const introRight = useTransform(u, [0.12, INTRO * 0.8], ["0vw", "70vw"]);
  const introScale = useTransform(u, [0.12, INTRO * 0.8], [1, 1.6]);
  const introOpacity = useTransform(u, [0.2, INTRO * 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative" style={{ height: `${100 + TOTAL * 95}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col items-center overflow-hidden px-4 pt-[5.75rem] pb-6 [--free:calc(100svh-22.5rem)] [--r:calc(var(--w)*1.2)] [--w:min(92vw,calc(var(--free)*1.27))] sm:pt-[7rem] lg:[--free:calc(100svh-20.5rem)] lg:[--r:max(calc(var(--w)*1.7),46vw)] lg:[--w:min(44rem,46vw,calc(var(--free)*1.27))] xl:[--r:max(calc(var(--w)*1.35),46vw)] xl:[--w:min(60rem,calc(100vw-36rem),calc(var(--free)*1.63))] lg:[@media(max-height:800px)]:[--free:calc(100svh-17.5rem)]">
        {/* Backdrop: the feature's colour, its name in giant letters, and the rings the spiral turns on */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {spotlightFeatures.map((f, i) => (
            <Wash key={f.id} index={i} u={u} accent={ACCENTS[i]} />
          ))}
          {spotlightFeatures.map((f, i) => (
            <GiantWord key={f.id} feature={f} index={i} u={u} settled={settled} accent={ACCENTS[i]} />
          ))}
          <div className="absolute inset-0 flex items-center justify-center [perspective:1400px]">
            {["h-[62vw] w-[62vw]", "h-[84vw] w-[84vw]"].map((size) => (
              <motion.span
                key={size}
                className={cn("absolute mt-[34svh] rounded-full border-2 border-dashed border-amber-500 opacity-35 will-change-transform", size)}
                style={{ transform: ringSpin }}
              />
            ))}
          </div>
        </div>

        {/* Opening heading: its two lines part and the spiral rushes through */}
        <motion.div className="pointer-events-none absolute inset-x-0 top-[17svh] z-20 px-4 text-center" style={{ opacity: introOpacity }}>
          <Eyebrow icon={Star} className="flex justify-center">Feature spotlight</Eyebrow>
          <h2 className="heading-display mt-3 text-[1.75rem] leading-[1.05] font-bold text-navy sm:text-6xl lg:text-7xl">
            <motion.span className="block" style={{ x: introLeft, scale: introScale }}>
              Built for how your team
            </motion.span>{" "}
            <motion.span className="block text-orange-500" style={{ x: introRight, scale: introScale }}>
              actually works
            </motion.span>
          </h2>
        </motion.div>

        <div className="relative z-10 grid w-full">
          {spotlightFeatures.map((f, i) => (
            <FeatureCopy key={f.id} feature={f} index={i} u={u} accent={ACCENTS[i]} />
          ))}
        </div>

        <div className="relative my-auto grid w-full grid-cols-1 place-items-center py-3">
          <motion.div className="pointer-events-none isolate grid place-items-center [grid-area:1/1]" style={{ transform: camera }}>
            <ScreenWidth value={wide ? 720 : DESK_W}>
              {spotlightFeatures.map((f, i) => (
                <SpiralScreen key={f.id} feature={f} index={i} u={u} ready={i < ready} front={i === current && !riding} />
              ))}
            </ScreenWidth>
          </motion.div>
          <div className="mt-3 grid w-full grid-cols-1 max-lg:row-start-2 lg:mt-0 lg:h-full lg:[grid-area:1/1]">
            {spotlightFeatures.map((f, i) => (
              <FeaturePoints key={f.id} feature={f} index={i} u={u} settled={settled} accent={ACCENTS[i]} />
            ))}
          </div>
        </div>

        <motion.div className="relative z-20" style={{ opacity: controls }}>
          <div className="flex w-52 gap-1 lg:w-auto lg:rounded-full lg:border lg:border-border lg:bg-white lg:p-1 lg:shadow-md">
            {spotlightFeatures.map((f, i) => {
              const Icon = f.icon;
              const on = i === current;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => rideTo(i)}
                  aria-label={`Show ${f.label}`}
                  aria-current={on ? "step" : undefined}
                  className={cn(
                    "focus-ring flex h-6 flex-1 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 lg:h-10 lg:flex-none lg:px-3",
                    on ? "lg:bg-(--accent) lg:text-[#fff]" : "text-muted lg:hover:bg-zinc-100",
                  )}
                  style={{ "--accent": ACCENTS[current] } as CSSProperties}
                >
                  <span className={cn("h-1.5 w-full rounded-full transition-colors lg:hidden", i <= current ? "bg-(--accent)" : "bg-zinc-300")} />
                  <Icon className="hidden h-4 w-4 lg:block" />
                  <span
                    className={cn(
                      "hidden text-sm font-semibold transition-[grid-template-columns] duration-500 ease-out lg:grid",
                      on ? "grid-cols-[1fr]" : "grid-cols-[0fr]",
                    )}
                  >
                    <span className="overflow-hidden whitespace-nowrap">
                      <span className="px-2">{f.label}</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Reduced motion: every feature with its screen, one after another. */
function StillSpotlight() {
  return (
    <section className="section-shell">
      <Container>
        <h2 className="heading-display text-center text-4xl font-bold text-navy sm:text-5xl">Built for how your team actually works</h2>
        <div className="mx-auto mt-14 max-w-3xl space-y-20">
          {spotlightFeatures.map((f, i) => (
            <article key={f.id}>
              <h3 className="heading-display text-3xl font-bold text-navy">{f.title}</h3>
              <p className="mt-2 text-base text-muted">{f.description}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {f.highlights.map((text) => (
                  <li key={text} className="flex items-center gap-2 text-base text-navy">
                    <Check className="h-4 w-4 shrink-0" style={{ color: ACCENTS[i] }} /> {text}
                  </li>
                ))}
              </ul>
              <div aria-hidden={!USABLE.includes(f.id)} className="mt-6">
                <SpotlightScene id={f.id} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
